# The Airdrop Pass landing field: turf at night with a bullseye painted on it and LED rings set in it.
# usage: field.py <state off|lit|land> <percent> <samples> <out.png>
import bpy, sys, math, numpy as np
state, pct, spp, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
W, H = 2400, 896            # 1500 x 560 at 1.6x; the bullseye is centred, so any crop works
PX = 1500; F = 560; HZ, CY = 70, 220
R = 3.0; X0 = 0.0
D = R * F / 235; h = D * (CY - HZ) / F
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co); sc.camera = co
cam.sensor_width = 36; cam.lens = F / PX * 36; cam.shift_y = -(280 - HZ) / PX; cam.clip_end = 600
co.location = (0, -D, h); co.rotation_euler = (math.pi / 2, 0, 0)
LV = ['off', 'r1', 'r2', 'r3', 'land'].index(state)

def mat(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); return m, nt
def paint(nt, dark, white, indigo, lime):
    """base colour by distance from the bullseye's centre, with a frayed edge"""
    N, L = nt.nodes, nt.links
    g = N.new('ShaderNodeNewGeometry'); sep = N.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Position'], sep.inputs[0])
    comb = N.new('ShaderNodeCombineXYZ'); L.new(sep.outputs[0], comb.inputs[0]); L.new(sep.outputs[1], comb.inputs[1])
    sub = N.new('ShaderNodeVectorMath'); sub.operation = 'SUBTRACT'; sub.inputs[1].default_value = (X0, 0, 0); L.new(comb.outputs[0], sub.inputs[0])
    ln = N.new('ShaderNodeVectorMath'); ln.operation = 'LENGTH'; L.new(sub.outputs[0], ln.inputs[0])
    ns = N.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value = 26; L.new(comb.outputs[0], ns.inputs['Vector'])
    ad = N.new('ShaderNodeMath'); ad.operation = 'MULTIPLY_ADD'; L.new(ns.outputs[0], ad.inputs[0]); ad.inputs[1].default_value = 0.10; ad.inputs[2].default_value = -0.05
    s = N.new('ShaderNodeMath'); L.new(ln.outputs['Value'], s.inputs[0]); L.new(ad.outputs[0], s.inputs[1])
    dv = N.new('ShaderNodeMath'); dv.operation = 'DIVIDE'; L.new(s.outputs[0], dv.inputs[0]); dv.inputs[1].default_value = 4.0
    cr = N.new('ShaderNodeValToRGB'); L.new(dv.outputs[0], cr.inputs[0]); e = cr.color_ramp; e.interpolation = 'CONSTANT'
    stops = [(0, lime), (.6, white), (1.2, indigo), (1.8, white), (2.4, indigo), (3.0, dark)]
    e.elements[0].position = 0; e.elements[0].color = (*lime, 1); e.elements[1].position = stops[1][0] / 4; e.elements[1].color = (*white, 1)
    for r, c in stops[2:]:
        x = e.elements.new(r / 4); x.color = (*c, 1)
    return cr, comb
DARK, WHITE, INDIGO, LIME = (.045, .115, .062), (.80, .80, .88), (.060, .050, .74), (.60, .78, .05)
# blades
bm, nt = mat('blade'); cr, comb = paint(nt, DARK, WHITE, INDIGO, LIME)
N, L = nt.nodes, nt.links
oi = N.new('ShaderNodeAttribute'); oi.attribute_name = 'tone'
hsv = N.new('ShaderNodeMix'); hsv.data_type = 'RGBA'; hsv.blend_type = 'MULTIPLY'; hsv.inputs['Factor'].default_value = 1
L.new(cr.outputs[0], hsv.inputs[6]); L.new(oi.outputs['Color'], hsv.inputs[7])
bs = N.new('ShaderNodeBsdfPrincipled'); L.new(hsv.outputs[2], bs.inputs['Base Color']); bs.inputs['Roughness'].default_value = .42; bs.inputs['Specular IOR Level'].default_value = .5
tr = N.new('ShaderNodeBsdfTranslucent'); L.new(hsv.outputs[2], tr.inputs['Color'])
mx = N.new('ShaderNodeMixShader'); mx.inputs[0].default_value = .3; L.new(bs.outputs[0], mx.inputs[1]); L.new(tr.outputs[0], mx.inputs[2])
om = N.new('ShaderNodeOutputMaterial'); L.new(mx.outputs[0], om.inputs[0])
# soil
gm, nt = mat('soil'); cr, _ = paint(nt, (.016, .034, .022), (.30, .30, .36), (.018, .016, .25), (.2, .27, .02)); N, L = nt.nodes, nt.links
bs = N.new('ShaderNodeBsdfDiffuse'); L.new(cr.outputs[0], bs.inputs[0]); om = N.new('ShaderNodeOutputMaterial'); L.new(bs.outputs[0], om.inputs[0])
me = bpy.data.meshes.new('g'); s = 160; me.from_pydata([(-s, -20, 0), (s, -20, 0), (s, 2 * s, 0), (-s, 2 * s, 0)], [], [(0, 1, 2, 3)]); me.materials.append(gm); o = bpy.data.objects.new('g', me); sc.collection.objects.link(o)

def patch(seed, n, hh, ww):
    r = np.random.default_rng(seed); x = r.random((n, 2)) - .5; a = r.random(n) * 6.283; lean = r.normal(0, .35, n) ; H_ = hh * r.uniform(.6, 1.15, n)
    d = np.stack([np.cos(a), np.sin(a)], 1); p = np.stack([-d[:, 1], d[:, 0]], 1); w = ww * r.uniform(.7, 1.3, n)[:, None]
    v = np.zeros((n, 5, 3))
    v[:, 0, :2] = x - d * w; v[:, 1, :2] = x + d * w
    m = x + p * (H_ * lean * .35)[:, None]; v[:, 2, :2] = m - d * w * .8; v[:, 3, :2] = m + d * w * .8; v[:, 2:4, 2] = (H_ * .58)[:, None]
    v[:, 4, :2] = x + p * (H_ * lean)[:, None]; v[:, 4, 2] = H_
    base = np.arange(n)[:, None] * 5; f = np.concatenate([base + [0, 1, 3], base + [0, 3, 2], base + [2, 3, 4]], 1).reshape(-1, 3)
    me = bpy.data.meshes.new('p'); me.vertices.add(n * 5); me.vertices.foreach_set('co', v.reshape(-1).astype('f4'))
    me.loops.add(len(f) * 3); me.loops.foreach_set('vertex_index', f.reshape(-1).astype('i4')); me.polygons.add(len(f)); me.polygons.foreach_set('loop_start', np.arange(len(f), dtype='i4') * 3)
    t = r.uniform(.45, 1.25, n); c = np.ones((n, 5, 4)); g = np.array([.30, .30, .75, .75, 1.1]); c[..., :3] = (t[:, None] * g)[..., None]
    at = me.color_attributes.new('tone', 'FLOAT_COLOR', 'POINT'); at.data.foreach_set('color', c.reshape(-1).astype('f4')); me.update(); me.validate(); me.materials.append(bm); return me
rng = np.random.default_rng(5)
near = [patch(i, 8000, .085, .0026) for i in range(6)]; mid = [patch(40 + i, 5200, .087, .0036) for i in range(5)]; far = [patch(20 + i, 2600, .09, .005) for i in range(4)]
def pick(y, P):
    if P is None: P = near if rng.random() > (y - 5) / 17 else mid if rng.random() > (y - 20) / 22 else far
    return P[rng.integers(len(P))]
def lay(y0, y1, step, P):
    y = y0
    while y < y1:
        dep = D + y; hw = int((dep * 1.42 + 1) / step) + 1
        for ix in range(-hw, hw + 1):
            o = bpy.data.objects.new('t', pick(y, P)); o.location = (ix * step + rng.uniform(-.06, .06) * step, y + rng.uniform(-.06, .06) * step, 0); o.rotation_euler[2] = rng.integers(4) * math.pi / 2; z = 1.16 * step; o.scale = (z, z, rng.uniform(.8, 1.2) * (1 if step == 1 else step * .45)); sc.collection.objects.link(o)
        y += step
lay(-5.6, 40, 1, None); lay(40, 80, 1.6, far); lay(80, 190, 5, far)
# a low ridge of trees on the horizon
rm, nt = mat('ridge'); b_ = nt.nodes.new('ShaderNodeBsdfDiffuse'); b_.inputs[0].default_value = (.03, .035, .08, 1); om = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(b_.outputs[0], om.inputs[0])
n = 1600; xs = np.linspace(-330, 330, n); r2 = np.random.default_rng(11)
def smooth(k): 
    v = np.convolve(r2.normal(0, 1, n + 4 * k), np.hanning(2 * k + 1), 'same')[2 * k:2 * k + n]; return v / v.std()
top = 7.5 + 2.2 * smooth(120) + .9 * smooth(22) + .45 * smooth(4); top += 6 * np.clip(np.abs(xs) / 230, 0, 1) ** 1.6; top = np.clip(top, 2, None)
v = [(x, 205, -1) for x in xs] + [(x, 205, t) for x, t in zip(xs, top)]; me = bpy.data.meshes.new('r'); me.from_pydata(v, [], [(i, i + 1, n + i + 1, n + i) for i in range(n - 1)]); me.materials.append(rm); sc.collection.objects.link(bpy.data.objects.new('r', me))

# LED rings set in the turf, just proud of it
def led(col, seen, power, on):
    """what the camera sees of it, and how much it lights the grass, set apart"""
    m, nt = mat('led'); N, L = nt.nodes, nt.links; em = N.new('ShaderNodeEmission'); lp = N.new('ShaderNodeLightPath'); mx = N.new('ShaderNodeMix'); mx.data_type = 'FLOAT'
    em.inputs[0].default_value = (*col, 1); L.new(lp.outputs['Is Camera Ray'], mx.inputs['Factor']); mx.inputs[2].default_value = power if on else 0; mx.inputs[3].default_value = seen if on else .10; L.new(mx.outputs[0], em.inputs[1])
    om = N.new('ShaderNodeOutputMaterial'); L.new(em.outputs[0], om.inputs[0]); return m
def ring(r, col, seen, power, on, t=.02):
    bpy.ops.mesh.primitive_torus_add(location=(0, 0, .085), major_radius=r, minor_radius=t, major_segments=260, minor_segments=10); bpy.context.object.data.materials.append(led(col, seen, power, on))
V = (.13, .085, 1.0); LM = (.66, 1.0, .05)
ring(3.06, V, 5, 60, LV >= 1); ring(1.8, V, 5, 46, LV >= 2); ring(.6, LM, 1.1, 34, LV >= 3, .017)
# twelve marker lamps round the target, as on a helipad
post, nt = mat('post'); b_ = nt.nodes.new('ShaderNodeBsdfPrincipled'); b_.inputs['Base Color'].default_value = (.05, .05, .08, 1); b_.inputs['Metallic'].default_value = .6; b_.inputs['Roughness'].default_value = .55; om = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(b_.outputs[0], om.inputs[0])
lamp = led(LM, 1.15, 120, LV >= 1)
for i in range(12):
    a = (i + .5) / 12 * math.tau; p = (4.05 * math.cos(a), 4.05 * math.sin(a))
    bpy.ops.mesh.primitive_cylinder_add(radius=.055, depth=.20, location=(*p, .10)); bpy.context.object.data.materials.append(post)
    bpy.ops.mesh.primitive_cylinder_add(radius=.047, depth=.045, location=(*p, .222)); bpy.context.object.data.materials.append(lamp)
    bpy.ops.mesh.primitive_cylinder_add(radius=.06, depth=.018, location=(*p, .253)); bpy.context.object.data.materials.append(post)

def area(loc, size, col, e, aim=(X0, 0, 0)):
    l = bpy.data.lights.new('a', 'AREA'); l.size = size; l.color = col; l.energy = e; o = bpy.data.objects.new('a', l); o.location = loc; sc.collection.objects.link(o)
    import mathutils; o.rotation_euler = (mathutils.Vector(aim) - mathutils.Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return l
area((-70, 175, 75), 34, (.44, .38, 1), 1000000)          # the moon behind, violet
area((6, -13, 12), 9, (.70, .74, 1), 2100)            # a soft key, so the grass and the bands read
area((0, 150, 40), 60, (.42, .36, 1), 90000, (0, 205, 5))
if LV >= 4:
    l = area((0, 0, 1.55), .9, (.62, 1, .16), 105); l.spread = math.radians(140)   # the crate's own landing light
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground'); bg.inputs[0].default_value = (.035, .03, .16, 1); bg.inputs[1].default_value = .5
wo = next((n for n in w.node_tree.nodes if n.type == 'OUTPUT_WORLD'), None) or w.node_tree.nodes.new('ShaderNodeOutputWorld'); w.node_tree.links.new(bg.outputs[0], wo.inputs[0])

sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.device = 'CPU'; cy.samples = spp; cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'; cy.max_bounces = 5; cy.seed = 3; cy.sample_clamp_indirect = 4
sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'
sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = W, H, pct
sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'; sc.render.image_settings.color_depth = '16'
sc.render.filepath = out; bpy.ops.render.render(write_still=True)
