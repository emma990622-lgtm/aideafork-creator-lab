"""Original harbor props. Blender --background --factory-startup -P src/models.py -- A01 A02 ...
Coordinates in decimetres in the design helpers, metres in output. No input meshes.
"""
import bpy, bmesh, json, math, random, sys
from mathutils import Vector
from math import pi, radians, sin, cos, sqrt
from pathlib import Path
BASE=Path(__file__).resolve().parents[1]
pick=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
def chosen(key): return not pick or key in pick
def read(name):
    return json.loads((BASE/'inputs'/'briefs'/(name+'.json')).read_text(encoding='utf-8'))['attempts']
def folder(key):
    d=BASE/'cases'/key
    d.mkdir(parents=True,exist_ok=True)
    return d
def report(key,x): (folder(key)/'metrics.json').write_text(json.dumps(x,indent=2)+'\n',encoding='utf-8')
def v(p):return Vector(p)*.1
def lin(rgb):
    def f(t):return t/12.92 if t<=.04045 else ((t+.055)/1.055)**2.4
    return tuple(f(k/255) for k in bytes.fromhex(rgb))+(1.,)
def mat(name,hex,rough=.48,metal=0):
    m=bpy.data.materials.new(name)
    m.use_nodes=True
    n=m.node_tree.nodes.get("Principled BSDF")
    n.inputs['Base Color'].default_value=lin(hex)
    n.inputs['Roughness'].default_value=rough
    n.inputs['Metallic'].default_value=metal
    m.diffuse_color=lin(hex)
    m.use_backface_culling=True
    return m
def place(obj,xyz,material,bevel=0,rotation=(0,0,0),name='Part'):
    obj.name=name
    obj.data.name=name
    obj.location=v(xyz)
    obj.rotation_euler=rotation
    obj.data.materials.append(material)
    if bevel>0:
        mod=obj.modifiers.new("Rolled edges",'BEVEL')
        mod.width=bevel*.1
        mod.segments=5 if bevel>.03 else 3
        mod.use_clamp_overlap=True
        mod.limit_method='ANGLE'
        mod.harden_normals=True
        w=obj.modifiers.new('Keep flat faces','WEIGHTED_NORMAL')
        w.keep_sharp=True
    return obj
def box(xyz,dim,m,r=0,rot=(0,0,0),name='Plate'):
    bpy.ops.mesh.primitive_cube_add(size=1)
    ob=bpy.context.object
    for p in ob.data.vertices:
        p.co.x*=dim[0]*.1
        p.co.y*=dim[1]*.1
        p.co.z*=dim[2]*.1
    return place(ob,xyz,m,r,rot,name)
def cyl(xyz,r,h,m,b=.005,rot=(pi/2,0,0),name='Dial',num=48):
    bpy.ops.mesh.primitive_cylinder_add(vertices=num,radius=r*.1,depth=h*.1)
    ob=bpy.context.object
    for p in ob.data.polygons:
        if abs(p.normal.z)<.05:p.use_smooth=True
    return place(ob,xyz,m,b,rot,name)
def capsule(xyz,scale,m,rot=(0,0,0),name='Leaf'):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12,radius=.1)
    ob=bpy.context.object
    for p in ob.data.vertices:
        for i in range(3):p.co[i]*=scale[i]
    for p in ob.data.polygons:p.use_smooth=True
    return place(ob,xyz,m,0,rot,name)
def rod(a,b,r,m,name='Pin'):
    delta=Vector(b)-Vector(a)
    return cyl((Vector(a)+Vector(b))/2,r,delta.length,m,.002,delta.to_track_quat('Z','Y').to_euler(),name,24)
def look(o,t):
    o.rotation_euler=(v(t)-o.location).to_track_quat('-Z','Y').to_euler()
def light(xyz,size,power,col,short=None):
    bpy.ops.object.light_add(type='AREA',location=v(xyz))
    l=bpy.context.object
    l.data.energy=power
    l.data.shape='RECTANGLE' if short else 'DISK'
    l.data.size=size*.1
    if short:l.data.size_y=short*.1
    l.data.color=col
    look(l,(0,0,1))
def stage(cam=(4.8,-10,4.3),at=(0,0,1.42),span=4.7,ground='e7dac1',width=900,height=760):
    global brass,cream,dark,red,oak,steel,sage,scene
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene=bpy.context.scene
    scene.render.engine='CYCLES'
    scene.cycles.device='CPU'
    scene.cycles.samples=12
    scene.cycles.use_denoising=True
    scene.cycles.seed=19
    scene.render.resolution_x=width
    scene.render.resolution_y=height
    scene.render.resolution_percentage=100
    scene.render.image_settings.file_format='PNG'
    scene.render.image_settings.color_mode='RGB'
    scene.render.use_stamp=False
    scene.view_settings.view_transform='AgX'
    scene.view_settings.look='AgX - Medium High Contrast'
    world=bpy.data.worlds.new('Workshop sky')
    world.use_nodes=True
    world.node_tree.nodes['Background'].inputs['Color'].default_value=(.76,.84,1,1)
    world.node_tree.nodes['Background'].inputs['Strength'].default_value=.42
    scene.world=world
    light((-4,-5,7),4.3,6,(1,.88,.69))
    light((4.5,-2,3.6),3.6,2.8,(.67,.82,1),1.1)
    light((-1.5,4,5),3.3,7.5,(1,.91,.68),1.7)
    bpy.ops.object.camera_add(location=v(cam))
    scene.camera=camOb=bpy.context.object
    camOb.data.type='ORTHO'
    camOb.data.ortho_scale=span*.1
    camOb.data.clip_start=.002
    look(camOb,at)
    box((0,0,-.05),(80,80,.1),mat('Parchment',ground),name="Stage")
    brass=mat('Brushed brass','f2b85f',.24,.87)
    cream=mat('Warm porcelain','fff0c9',.36)
    dark=mat('Dry black rubber','192b34',.72)
    red=mat('Tomato lacquer','fc563a',.27)
    oak=mat('Oiled oak','b86234',.43)
    steel=mat('Aluminium','bacdd1',.29,.93)
    sage=mat('Sage enamel','4d9a8e',.32)
def startprops():
    global existing
    existing=set(bpy.context.scene.objects)
def props():return [o for o in bpy.context.scene.objects if o not in existing and o.type=='MESH']
def render(key,name):
    scene.render.filepath=str(folder(key)/(name+'.png'))
    bpy.ops.render.render(write_still=True)
def export(key,name,objs=None):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs if objs is not None else props():o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=str(folder(key)/(name+'.glb')),export_format='GLB',
      use_selection=True,export_apply=True,export_animations=False,export_cameras=False,export_lights=False,export_extras=False)
def extreme(objects,axis=2):
    bpy.context.view_layer.update()
    deps=bpy.context.evaluated_depsgraph_get()
    return min((obj.matrix_world@p.co)[axis] for o in objects for obj in [o.evaluated_get(deps)] for p in obj.data.vertices)
def importer(key,name):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(folder(key)/(name+'.glb')))
    parts=[o for o in bpy.context.scene.objects if o.type=='MESH']
    assert parts
    return parts
def saved(key,name):
    parts=importer(key,name)
    return dict(mesh_count=len(parts),triangles=sum(len(o.data.polygons) for o in parts),
      lowest_mm=round(extreme(parts)*1000,4))

def radio(case,finish):
    brief=read('radio')[0]['data']
    assert brief==dict(palette='marine',profile='tall',grille='vertical',pointer='coral')
    global brass,dark
    paint=mat('Marine enamel','176087',finish['satin'],.16)
    brass=mat('Polished brass','eeb057',finish['brass'],.92)
    dark=mat('Marine rubber','172831',finish['rubber'])
    deep=mat('Tuner glass','113b46',.16,.07)
    edge=case*.01
    for x in (-1.14,1.14):
        for y in (-.344,.344):
            cyl((x,y,.075),.147,.15,dark,.028,(0,0,0),'Foot')
            cyl((x,y,.133),.15,.038,brass,.008,(0,0,0),'Ferrule')
    box((0,0,1.34),(3,1.12,2.40),paint,edge,name='Shell')
    box((0,.485,1.34),(2.93,.19,2.29),dark,min(.07,edge),name='Seal')
    box((0,.532,1.34),(2.89,.166,2.24),paint,min(.07,edge),name='Back plate')
    box((0,-.565,1.35),(2.78,.12,2.157),cream,min(.052,edge),name='Bakelite')
    box((0,-.631,2.035),(2.49,.066,.538),brass,.030,name='Scale rim')
    box((0,-.672,2.035),(2.39,.045,.442),deep,.021,name='Scale')
    box((0,-.696,2.009),(2.21,.008,.012),cream,.002)
    for j in range(41):
        length=[.115,.047,.047,.047,.047][j%5]
        box((-1.07+j*.0535,-.698,2.045+length/2),(.015,.01,length),cream,.003,name='Tick')
    for j in range(9):cyl((-1.07+j*.2675,-.70,1.942),.017,.01,brass,.002,name='Station',num=16)
    box((.371,-.704,2.04),(.043,.024,.361),red,.01,name='Coral pointer')
    box((-.425,-.636,1.045),(1.62,.063,1.206),dark,.031,name='Dust guard')
    for j in range(12):
        box((-1.156+j*.133,-.675,1.059),(.076,.081,1.262),cream,.035,name='Grille rib')
    for z,r,angle in ((1.355,.309,.56),(.696,.239,-.74)):
        cyl((.819,-.641,z),r+.059,.102,paint,.029,name='Knob recess')
        cyl((.819,-.708,z),r+.022,.103,dark,.019,name='Knob tyre')
        cyl((.819,-.786,z),r,.134,brass,.022,name='Knob cap')
        cyl((.819,-.855,z),r*.72,.021,brass,.009,name='Reflector')
        box((.819+r*.55*sin(angle),-.872,z+r*.55*cos(angle)),(.029,.015,r*.65),red,.006,(0,angle,0),'Index')
    for x in (-1.126,1.126):
        box((x,.031,2.716),(.144,.235,.459),brass,.048,name='Handle support')
        box((x,0,2.545),(.265,.328,.077),dark,.022,name='Gasket')
        cyl((x,-.098,2.744),.04,.034,steel,.009,name='Rivet')
    box((0,.031,2.948),(2.38,.249,.175),brass,.071,name='Handle bar')
    box((0,.031,2.948),(1.687,.31,.229),oak,.106,name='Grip')
    for x in (-.8,.8):box((x,.031,2.948),(.035,.316,.236),brass,.015,name='Grip ring')
    cyl((1.5,-.114,1.864),.146,.05,brass,.016,(0,pi/2,0),'Jack')
    cyl((1.533,-.114,1.864),.081,.028,dark,.009,(0,pi/2,0),'Socket')
    for z in (.4,2.266):
        for x in (-1.276,1.276):
            cyl((x,-.63,z),.046,.03,steel,.007,name='Screw')
            box((x,-.649,z),(.06,.014,.014),dark,.003,(0,.55,0),'Slot')
variants=['before','after']
for key in ['A01','A02','A03']:
    if not chosen(key):continue
    data={}
    for j,name in enumerate(variants):
        case=[0,5][j] if key=='A01' else 5
        finish=read('finish')[j if key=='A02' else 1]['data']
        if key=='A02':stage((5,-8,5.1),(.48,-.27,1.506),3.29,width=900,height=810)
        elif key=='A03':stage((3.2,-9,2.21),(0,0,1.68),4.68,width=910,height=810)
        else:stage((5,-9,5.14),(0,-.04,1.52),4.83)
        startprops()
        radio(case,finish)
        if key=='A03':
            for o in props():o.location.z+=.022
            gap=extreme(props())
            if j:
                for o in props():o.location.z-=gap
        export(key,name)
        render(key,name)
        record=saved(key,name)
        record.update(case_radius_mm=case,roughness={k:v for k,v in finish.items() if k!='bevel'})
        data[name]=record
    if key=='A02':
        def ok(x):
            x=x['data']
            return min(x['satin']-x['brass'],x['rubber']-x['satin'])>=.2-1e-6
        data['brief_pass']={k:[s['seed'] for s in read('finish') if s['variant']==k and ok(s)] for k in ('base','brief')}
    if key=='A03': assert data['before']['lowest_mm']==22 and abs(data['after']['lowest_mm'])<.001
    report(key,data)

# A04 / A05 use two independent mesh faults on a reproducible lifebuoy.
R=.99
r=.293
M=80
N=24
Z=1.323
def torus(cut=False,inverted=False):
    def vert(i,j):
        t=2*pi*i/M
        u=2*pi*j/N
        rho=R+r*cos(u)
        return v((rho*cos(t),-r*sin(u),Z+rho*sin(t)))
    coords=[vert(i,j) for i in range(M+int(cut)) for j in range(N)]
    faces=[]
    for i in range(M):
        next_i=(i+1) if cut else (i+1)%M
        for j in range(N):
            k=(j+1)%N
            q=[i*N+j,next_i*N+j,next_i*N+k,i*N+k]
            if inverted and (6<=i<23 or 46<=i<54):q.reverse()
            faces.append(q)
    me=bpy.data.meshes.new('Buoy core')
    me.from_pydata(coords,[],faces)
    me.update()
    ob=bpy.data.objects.new('Buoy',me)
    scene.collection.objects.link(ob)
    for m in (red,cream): me.materials.append(m)
    for p in me.polygons:
        p.material_index=int((p.index//N+3)%20<6)
        p.use_smooth=True
    return ob
def flip_count(ob):
    bad=0
    for p in ob.data.polygons:
        c=ob.matrix_world@p.center
        radial=Vector((c.x,0,c.z-Z*.1)).normalized()
        diff=c-(Vector((0,0,Z*.1))+radial*(R*.1))
        n=ob.matrix_world.to_3x3().inverted().transposed()@p.normal
        bad+=int(n.dot(diff)<0)
    return bad
def culling(m):
    tree=m.node_tree
    geometry=tree.nodes.new('ShaderNodeNewGeometry')
    trans=tree.nodes.new('ShaderNodeBsdfTransparent')
    mix=tree.nodes.new('ShaderNodeMixShader')
    tree.links.new(geometry.outputs['Backfacing'],mix.inputs[0])
    tree.links.new(tree.nodes['Principled BSDF'].outputs[0],mix.inputs[1])
    tree.links.new(trans.outputs[0],mix.inputs[2])
    tree.links.new(mix.outputs[0],tree.nodes['Material Output'].inputs[0])
def boundary(me,draw=False):
    bm=bmesh.new()
    bm.from_mesh(me)
    invalid=[e for e in bm.edges if not e.is_manifold]
    if draw:
        for e in invalid:
            a,b=[p.co*10 for p in e.verts]
            rod(a,b,.019,red)
        # Compact wire overlay along the equator for orientation. The front arc shows
        # a red/open or teal/closed join at the same point in both images.
        for i in range(0,M,5):
            for j in range(N):
                pts=[]
                for h in (j,j+1):
                    t=i*2*pi/M
                    u=h*2*pi/N
                    rho=R+(r+.003)*cos(u)
                    pts.append((rho*cos(t),-(r+.003)*sin(u),Z+rho*sin(t)))
                rod(*pts,.016 if not i else .004,(red if invalid else sage) if not i else dark)
    ans=dict(vertices=len(bm.verts),faces=len(bm.faces),non_manifold=len(invalid),boundary=sum(e.is_boundary for e in bm.edges))
    bm.free()
    return ans
def rawobj(me,path):
    lines=['# metres, Z up','o buoy']
    lines.extend('v %.8f %.8f %.8f'%tuple(pt.co) for pt in me.vertices)
    lines.extend('f '+' '.join(str(i+1) for i in p.vertices) for p in me.polygons)
    path.write_text('\n'.join(lines)+'\n',encoding='ascii')
def stand():
    for x in (-.43,.43):
        box((x,0,.066),(.36,.475,.134),dark,.035)
    box((0,0,.117),(1.3,.525,.114),brass,.03)
if chosen('A04'):
    data={}
    for j,name in enumerate(variants):
        stage((3,-10,4),(0,0,Z),3.86,ground='b6cfd2')
        stand()
        startprops()
        ob=torus(inverted=True)
        if j:
            bm=bmesh.new()
            bm.from_mesh(ob.data)
            bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:])
            bm.to_mesh(ob.data)
            bm.free()
            ob.data.update()
        bpy.context.view_layer.update()
        d=dict(inward_quads=flip_count(ob),faces=len(ob.data.polygons))
        export('A04',name)
        for m in ob.data.materials:culling(m)
        render('A04',name)
        obs=importer('A04',name)
        d['inward_triangles_after_import']=sum(map(flip_count,obs))
        d['triangles']=sum(len(x.data.polygons) for x in obs)
        data[name]=d
    assert data['before']['inward_quads']==600 and data['after']['inward_triangles_after_import']==0
    report('A04',data)
if chosen('A05'):
    data={}
    for j,name in enumerate(variants):
        stage((6,-9,5),(.35,0,Z),3.63,ground='ddd5b9')
        stand()
        startprops()
        ob=torus(cut=True)
        if j:
            bm=bmesh.new()
            bm.from_mesh(ob.data)
            bmesh.ops.remove_doubles(bm,verts=bm.verts[:],dist=.00001)
            bm.to_mesh(ob.data)
            bm.free()
            ob.data.update()
        d=boundary(ob.data)
        path=folder('A05')/(name+'.obj')
        rawobj(ob.data,path)
        ob.data.materials[0]=mat('Inspection porcelain','f6ddac',.54)
        boundary(ob.data,True)
        render('A05',name)
        bpy.ops.wm.read_factory_settings(use_empty=True)
        bpy.ops.wm.obj_import(filepath=str(path),up_axis='Z',forward_axis='NEGATIVE_Y')
        recheck=boundary(bpy.context.selected_objects[0].data)
        assert recheck==d
        data[name]=recheck
    assert data['before']['boundary']==48 and data['after']['non_manifold']==0
    report('A05',data)

def chest(j,name):
    from mathutils import Matrix
    stage((5.8,-6.3,5.44),(0,0,1.065),4.59,ground='d2ded2',width=864,height=760)
    startprops()
    box((0,0,.095),(2.78,1.68,.17),oak,.05)
    for y in (-.78,.78):box((0,y,.611),(2.76,.12,1.02),sage,.035)
    for x in (-1.316,1.316):
        box((x,0,.611),(.13,1.475,1.02),sage,.035)
        for y in (-.78,.78):
            box((x,y,.17),(.204,.18,.309),brass,.034)
            cyl((x,y-.094,.24),.038,.013,dark,.002)
    for x in (-.9,.9):cyl((x,.84,1.12),.086,.302,brass,.013,(0,pi/2,0),'Hinge')
    for y in (-.78,.78):box((0,y,1.103),(2.81,.137,.055),brass,.02)
    box((0,-.878,.84),(.331,.083,.452),brass,.028)
    cyl((0,-.927,.784),.063,.03,dark)
    # Spools and rolled documents are fixed inside the tea chest.
    for i,m in enumerate((red,cream,brass)):
        x=-.82+i*.8
        cyl((x,0,.534),.312,.706,m,.022,(0,0,0),'Spool')
        for z in (.208,.937):cyl((x,0,z),.364,.095,oak,.02,(0,0,0),'Spool lip')
        cyl((x,0,.99),.084,.022,dark,.006,(0,0,0),'Bore')
    static=props()
    box((0,0,1.23),(2.83,1.716,.216),oak,.054,name='Lid')
    for x in (-.98,.98):box((x,0,1.249),(.106,1.742,.223),brass,.019,name='Band')
    box((0,-.861,1.184),(.299,.081,.297),brass,.025,name='Hasp')
    box((0,0,1.106),(2.372,1.343,.067),cream,.031,name='Lining')
    box((0,0,1.347),(1.133,.477,.035),sage,.013,name='Badge')
    for x in (-.42,0,.42):cyl((x,0,1.38),.092,.028,cream,.007,(0,0,0),'Dot')
    lid=[x for x in props() if x not in static]
    axis=v((0,.84,1.12))
    pivot=axis if j else v((0,0,1.23))
    root=bpy.data.objects.new('Lid pivot',None)
    scene.collection.objects.link(root)
    root.location=pivot
    for ob in lid:
        ob.parent=root
        ob.location-=pivot
    scene.render.fps=24
    scene.frame_start=1
    scene.frame_end=25
    expected=[]
    for n in range(25):
        a=-radians(65)*(.5-.5*cos(n*pi/24))
        root.rotation_euler=(a,0,0)
        root.keyframe_insert(data_path='rotation_euler',frame=n+1)
        expected.append(round(((pivot+Matrix.Rotation(a,3,'X')@(axis-pivot))-axis).length*1000,4))
    bpy.ops.object.select_all(action='DESELECT')
    for o in [root]+static+lid:o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=str(folder('A06')/(name+'.glb')),export_format='GLB',use_selection=True,
      export_apply=True,export_animations=True,export_frame_range=True,export_force_sampling=True)
    scene.frame_set(25)
    render('A06',name)
    scene.render.resolution_percentage=50
    scene.cycles.samples=6
    cache=BASE/'runs'/'hinge'/name
    cache.mkdir(parents=True,exist_ok=True)
    for n in range(13):
        scene.frame_set(2*n+1)
        scene.render.filepath=str(cache/('%02d.png'%n))
        bpy.ops.render.render(write_still=True)
    importer('A06',name)
    ro=bpy.data.objects['Lid pivot']
    assert ro.animation_data and ro.animation_data.action
    sc=bpy.context.scene
    first=int(ro.animation_data.action.frame_range[0])
    sc.frame_set(first)
    base=ro.matrix_world.inverted()@axis
    measured=[]
    for n in range(25):
        sc.frame_set(first+n)
        measured.append(round(((ro.matrix_world@base)-axis).length*1000,4))
    assert max(abs(x-y) for x,y in zip(expected,measured))<.02
    return dict(frames=25,duration_s=1,opening_degrees=65,reloaded_max_gap_mm=max(measured),reloaded_by_frame_mm=measured)
if chosen('A06'):
    report('A06',{name:chest(j,name) for j,name in enumerate(variants)})
def fern(center,size,turn,leaf):
    x,y=center
    def pos(offset):
        u,vv,z=offset
        return x+size*(cos(turn)*u-sin(turn)*vv),y+size*(sin(turn)*u+cos(turn)*vv),z*size
    def cup(z,radius,h,m):
        cyl(pos((0,0,z)),radius*size,h*size,m,.025*size,(0,0,0),'Clay')
    bpy.ops.mesh.primitive_cone_add(vertices=32,radius1=.302*size*.1,radius2=.429*size*.1,depth=.59*size*.1)
    place(bpy.context.object,pos((0,0,.295)),oak,.019*size,name='Planter')
    cup(.564,.467,.129,oak)
    cup(.62,.392,.048,dark)
    cup(.414,.406,.041,cream)
    for i in range(9):
        a=i*2.4+turn
        theta=.32+i*.099
        ln=(.465-.021*i)*size
        width=.138*size
        half=ln*.76
        off=half*sin(theta)
        capsule((x+off*cos(a),y+off*sin(a),.632*size+half*cos(theta)),(.072*size,width,ln),
            leaf[i%3],(0,theta,a),'Agave')
    rod(pos((0,0,.67)),pos((.226,.096,1.649)),.018*size,leaf[1],'Stem')
    capsule(pos((.226,.096,1.652)),(.089*size,.089*size,.163*size),red,(0,.34,turn),'Flower')
if chosen('A07'):
    data={}
    for j,name in enumerate(variants):
        stage((3,-12,6.05),(0,0,.889),6.02,ground='eadcbd',width=1024,height=624)
        startprops()
        leaf=[mat('Leaf','297261'),mat('Leaf','82bd6c'),mat('Leaf','3f9b8d')]
        rows=[]
        # Independent seeds per planting slot keep neighbours stable when one slot is edited.
        def transform(i):
            rng=random.Random(720+i)
            return (rng.randint(0,359),rng.randint(86,113)/100) if j else (0,1)
        unchanged={i:transform(i) for i in reversed(range(8)) if i!=4}
        for i in range(8):
            turn,size=transform(i)
            if i!=4:assert unchanged[i]==(turn,size)
            center=((i%4-1.5)*1.33+(i//4-.5)*.24,(i//4-.5)*1.46)
            fern(center,size,radians(turn),leaf)
            rows.append(dict(id=i,center=list(center),yaw=turn,scale=size))
        def d(a,b):
            return (math.dist(a['center'],b['center'])-.467*(a['scale']+b['scale']))*100
        gap=min(d(a,b) for a in rows for b in rows if a['id']<b['id'])
        assert gap>0
        export('A07',name)
        render('A07',name)
        data[name]=dict(**saved('A07',name),transforms=rows,
          unique_transform_pairs=len({(a['yaw'],a['scale']) for a in rows}),min_pot_clearance_mm=round(gap,2))
    report('A07',data)
