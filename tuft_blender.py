# SPDX-License-Identifier: MIT
"""Import a Tuft .tuft guide snapshot into Blender as native hair curves.

Run this text in Blender, then use File > Import > Tuft curves.
Alternatively call import_tuft(path) directly from a Blender Python script.
For rounded ends, set the Cycles curve shape to 3D Curves after import.
The importer creates objects in the active collection. It leaves the
camera, renderer, lighting, unit settings and existing objects alone.
"""
bl_info = {
    "name": "Tuft curves",
    "author": "Briton Baker",
    "version": (0, 1, 0),
    "blender": (5, 2, 0),
    "location": "File > Import",
    "category": "Import-Export",
}
import json
import os
import struct

import bpy
from bpy_extras.io_utils import ImportHelper
from bpy.props import BoolProperty, StringProperty
import numpy as np


def read_layers(path):
    """Check the layout, then read native arrays before changing the scene."""
    with open(path, 'rb') as stream:
        size = os.fstat(stream.fileno()).st_size
        if size < 12:
            raise ValueError("Truncated Tuft file")
        magic, n = struct.unpack('<4sI', stream.read(8))
        if magic != b'TFT1' or not 4 <= n <= 1_000_000:
            raise ValueError("Expected a Tuft guide snapshot (TFT1)")
        header = json.loads(stream.read(n))
        layers = header.get('layers')
        if not isinstance(layers, list) or not 0 < len(layers) <= 4096:
            raise ValueError('Expected at least one layer')
        total = 0
        for l in layers:
            a, b = l['curves'], l['count']
            if type(a) is not int or type(b) is not int or a < 1 or not 2 <= b <= 49:
                raise ValueError('Invalid guide count')
            total += a * (4 + 16 * b)
        if 8 + n + total != size or size > 1024**3:
            raise ValueError("Unexpected guide payload size")
        data = []
        for layer in layers:
            a, b = layer['curves'], layer['count']
            color = np.fromfile(stream, dtype='u1', count=a*4).reshape((a, 4))
            points = np.fromfile(stream, dtype='<f4', count=a*b*4).reshape((-1, 4))
            if not np.isfinite(points).all() or not (points[:, 3] > 0).all():
                raise ValueError('Invalid radius or coordinates')
            data.append((layer, color, points))
        return str(header.get('name', 'Tuft'))[:48], data


def material_for(name):
    mat = bpy.data.materials.new(name + " · dyed fibres")
    if not mat.node_tree:
        mat.use_nodes = True
    nodes = mat.node_tree.nodes
    nodes.clear()
    out = nodes.new('ShaderNodeOutputMaterial')
    out.location = (560, 80)
    hair = nodes.new('ShaderNodeBsdfHairPrincipled')
    hair.parametrization = 'COLOR'
    hair.inputs['Roughness'].default_value = .54
    hair.inputs['Radial Roughness'].default_value = .55
    hair.inputs['IOR'].default_value = 1.51
    hair.inputs['Random Roughness'].default_value = .085
    hair.location = (-55, -85)
    dye = nodes.new('ShaderNodeAttribute')
    dye.attribute_name = "tuft_dye"
    dye.location = (-350, 105)
    mat.node_tree.links.new(dye.outputs['Color'], hair.inputs['Color'])
    # A guide stands for a whole dyed bundle. Most of the light scatters
    # inside the staple fibres, with a softer directional lobe at the edge.
    scatter = nodes.new('ShaderNodeBsdfDiffuse')
    scatter.location = (-55, 165)
    scatter.inputs['Roughness'].default_value = .71
    blend = nodes.new('ShaderNodeMixShader')
    blend.location = (272, 80)
    blend.label = "Fibre sheen"
    blend.inputs[0].default_value = .055
    mat.node_tree.links.new(dye.outputs['Color'], scatter.inputs['Color'])
    mat.node_tree.links.new(scatter.outputs[0], blend.inputs[1])
    mat.node_tree.links.new(hair.outputs[0], blend.inputs[2])
    mat.node_tree.links.new(blend.outputs[0], out.inputs['Surface'])
    return mat


def wool_layers(layer, color, points, seed, total):
    """Optional render fibres follow the exported centre lines, not a new groom."""
    rng = np.random.default_rng(seed)
    long = layer['style'] == 'yarn'
    plied = long or total <= 40000
    guides = points.reshape((layer['curves'], layer['count'], 4))
    steps = layer['count']
    # Work in blocks to limit temporary storage for large floor patches.
    for start in range(0, len(guides), 24000):
        p = guides[start:start + 24000]
        dye = color[start:start + len(p)]
        num = len(p)
        count = min(81, max(9, (steps - 1) * (3 if long else 1) + 1))
        t = np.linspace(0, 1, count, dtype=np.float32)[None, :, None]
        s = t * (steps - 1)
        idx = np.minimum(s[0, :, 0].astype(int), steps - 2)
        u = s - idx.astype(np.float32)[None, :, None]
        base = p[:, idx] * (1-u) + p[:, idx + 1] * u
        v = base[:, :, :3]
        r = base[:, :, 3:]

        def norm(a):
            return a / np.maximum(np.linalg.norm(a, axis=-1, keepdims=True), 1e-10)

        def rand():
            return rng.random((num, 1, 1), dtype=np.float32)

        tangent = norm(np.gradient(v, axis=1))
        axis = np.eye(3, dtype=np.float32)[np.argmin(np.abs(tangent[:, 0]), axis=1)]
        normal = np.empty_like(tangent)
        for j in range(count):
            direction = tangent[:, j]
            axis = norm(axis - np.sum(axis*direction, axis=1, keepdims=True) * direction)
            normal[:, j] = axis
        side = np.cross(tangent, normal)
        phase = 6.2831853 * rand()
        arc = np.linalg.norm(np.diff(v, axis=1, prepend=v[:, :1]), axis=2, keepdims=True).cumsum(axis=1)
        twist = phase + arc * (215 + 86 * rand())

        def fibre(theta, excursion, radius, extension, value, cap=False):
            delta = np.cos(theta) * normal + np.sin(theta) * side
            path = np.empty_like(base)
            path[:, :, :3] = v + r * (delta * excursion + tangent * extension)
            path[:, :, 3:] = np.maximum(.000001, r * radius)
            if cap:
                # Cycles 3D curves leave the last ring open. Run the last
                # few control points inward across a softly sheared end.
                tip = path[:, -1:, :]
                cap_r = tip[:, :, 3:]
                end = np.empty((num, 3, 4), dtype=np.float32)
                levels = np.array([.09, .24, .35], dtype=np.float32)[None, :, None]
                widths = np.array([.94, .66, .008], dtype=np.float32)[None, :, None]
                end[:, :, :3] = tip[:, :, :3] + tangent[:, -1:] * cap_r * levels
                end[:, :, 3:] = cap_r * widths
                path = np.concatenate((path, end), axis=1)
            shade = dye.copy()
            shade[:, :3] = np.clip(value[:, 0] * dye[:, :3], 0, 255)
            return dict(layer, curves=num, count=path.shape[1]), shade, path.reshape((-1, 4))

        if plied:
            for k in range(3):
                angle = twist + k*2.0943951
                length = (.72*rand()-.52)*t**6
                offset = .52 + .058*np.sin(2.3*angle) + (.35*rand()-.16)*t**5
                yield "Ply " + str(k+1), fibre(angle, offset, (.55+.12*rand())*(1-.07*t**9),
                                               length, .9+.18*rand(), True)
        else:
            yield "Cut ends", fibre(phase, .04*t**4, 1, -.12*t**5, 1 + 0*phase, True)
        for k in range(4 if plied else 2):
            angle = twist + 6.2831853 * rand() + .46*np.sin(phase+10*t)
            fuzz = .25 + .66*rand() + .18*np.sin(phase+12*t) + (.23 + .56*rand())*t**4
            width = (.049 + .080*rand()) * (1-.84*t**4)
            yield "Staple " + str(k+1), fibre(angle, fuzz, width, (rand()*1.1+.17)*t**5,
                                                 .97+.22*rand())
        if plied and not long:
            # Short lighter ends emerge from inside the cut, like a fray,
            # without enlarging the whole yarn or displacing its knot.
            for k in range(9):
                theta = phase + k*2.39996
                off = .16 + .7*rand()
                delta = np.cos(theta)*normal[:, -1:] + np.sin(theta)*side[:, -1:]
                curve = np.empty((num, 5, 4), dtype=np.float32)
                f = np.linspace(0, 1, 5, dtype=np.float32)[None, :, None]
                z = -.51 + f*(.7+.66*rand())
                curl = np.sin(f*3.9)*(.2-.4*rand()) + (.72*rand()-.19)*f*f
                curve[:, :, :3] = v[:, -1:] + r[:, -1:] * (tangent[:, -1:]*z + delta*(off+curl))
                curve[:, :, 3:] = r[:, -1:]*(.044+.077*rand())*(1-.9*f**3)
                yield "Fray " + str(k+1), (dict(layer, curves=num, count=5), dye, curve.reshape((-1, 4)))


def import_tuft(filepath, collection=None, wool=False):
    name, layers = read_layers(filepath)
    target = collection or bpy.context.collection
    objects = []
    guides = []
    material = material_for(name)
    created = []

    def make(label, layer, color, p):
        c = bpy.data.hair_curves.new(label)
        created.append(c)
        c.add_curves([layer['count']] * layer['curves'])
        c.set_types(type='CATMULL_ROM')
        c.attributes['position'].data.foreach_set('vector', np.ascontiguousarray(p[:, :3]).ravel())
        radius = c.attributes.new("radius", 'FLOAT', 'POINT')
        radius.data.foreach_set('value', np.ascontiguousarray(p[:, 3]))
        attr = c.attributes.new("tuft_dye", 'FLOAT_COLOR', 'CURVE')
        attr.data.foreach_set('color', np.square(color.astype(np.float32) / 255).ravel())
        c.materials.append(material)
        c.update_tag()
        obj = bpy.data.objects.new(label, c)
        objects.append(obj)
        obj["tuft_look"] = str(layer.get('style') or layer.get('look', 'pile'))
        target.objects.link(obj)
        return obj

    try:
        total = sum(l['curves'] for l, _, _ in layers)
        finish = wool and total <= 250000
        for k, (layer, color, p) in enumerate(layers):
            label = name + (" · %02d" % (k+1) if len(layers) > 1 else "")
            guide = make(label, layer, color, p)
            guides.append(guide)
            if finish and layer.get('look') == 'rope' and layer.get('style') in ('pile', 'yarn'):
                guide.hide_render = True
                for part, bundle in wool_layers(layer, color, p, k+17, total):
                    extra = make(label + " · " + part, *bundle)
                    extra.parent = guide
                    extra.hide_set(True)  # leave only the editable guides in the viewport
        return guides
    except Exception:
        for obj in reversed(objects):
            bpy.data.objects.remove(obj, do_unlink=True)
        for c in created:
            bpy.data.hair_curves.remove(c)
        bpy.data.materials.remove(material)
        raise


class IMPORT_OT_tuft_curves(bpy.types.Operator, ImportHelper):
    bl_idname = 'import_curve.tuft'
    bl_label = 'Import Tuft curves'
    bl_options = {'REGISTER', 'UNDO'}
    filename_ext = ".tuft"
    filter_glob: StringProperty(default="*.tuft", options={'HIDDEN'})

    wool: BoolProperty(name="Wool finish", default=False, description=(
        "Add render-only wisps or plies to pile or yarn snapshots up to 250,000 guides. "
        "These are separate curves. Sculpting the guides will not reshape them"))

    def execute(self, context):
        try:
            items = import_tuft(self.filepath, context.collection, self.wool)
        except (KeyError, ValueError, OSError, TypeError, AttributeError, RuntimeError) as error:
            self.report({'ERROR'}, str(error))
            return {'CANCELLED'}
        total = sum(len(o.data.curves) for o in items)
        if self.wool and total > 250000:
            self.report({'WARNING'}, f"Imported {total:,} guides. Wool finish is limited to 250,000.")
        else:
            self.report({'INFO'}, f"Imported {total:,} Tuft guides. Use Cycles 3D Curves for round ends.")
        return {'FINISHED'}


def menu(self, context):
    self.layout.operator(IMPORT_OT_tuft_curves.bl_idname, text='Tuft curves (.tuft)')


def register():
    bpy.utils.register_class(IMPORT_OT_tuft_curves)
    bpy.types.TOPBAR_MT_file_import.append(menu)


def unregister():
    bpy.types.TOPBAR_MT_file_import.remove(menu)
    bpy.utils.unregister_class(IMPORT_OT_tuft_curves)


if __name__ == '__main__':
    register()
