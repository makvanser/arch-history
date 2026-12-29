"""Machu Picchu local terrain correction; deterministic native .mesh postprocessor.
The native packed baseline is verified and only its flat lowest base faces are removed.
No external code is executed. Coordinates are inherited from the earlier OSU plan recipe.
"""
import collections,hashlib,json,math,pathlib,struct
import numpy as np
P=pathlib.Path(__file__).resolve().parent
SOURCE=P/'baseline/meshes/inca.mesh';OUT=P/'inca.mesh'
BASE_SHA='88e4242cf5243ef08996e2599412ccfb1f4be0926e14e621ba9b2fe9528799fb'
def sha(b):return hashlib.sha256(b).hexdigest()
b=SOURCE.read_bytes();assert sha(b)==BASE_SHA
nv,nf=struct.unpack_from('<HH',b);assert len(b)==4+6*nv+6*nf
v0=np.frombuffer(b,dtype='<u2',count=nv*3,offset=4).reshape(-1,3).astype(np.int64)
f0=np.frombuffer(b,dtype='<u2',offset=4+6*nv).reshape(-1,3).astype(np.int64)
fidx=f0&32767
# Invert original pack's normalized coordinates using known original plan extent 87 to 474 and y=-16 datum.
# Packed native orientation [x,z,plan-y]; preserve all spatial relations before requantization.
oldspan=387.
v=v0/65535.*oldspan+np.array([87.,-16.,146.-oldspan/2])
keep=(v0[fidx,1]>0).all(1);ret=fidx[keep];retflags=f0[keep]&32768
assert len(ret)==2587
# Exactly 17 directed top-rim seams after removing 49 base slab triangles.
E=collections.defaultdict(list)
for i,f in enumerate(ret):
 for k,a in enumerate(f):
  c=f[(k+1)%3];E[tuple(sorted((int(a),int(c))))].append((int(a),int(c),i,k))
bd=[t[0] for t in E.values() if len(t)==1];assert len(bd)==17
next_=dict((a,c) for a,c,_,_ in bd);start=min(next_,key=lambda i:v0[i,0]);ring=[start];a=next_[start]
while a!=start:ring.append(a);a=next_[a]
assert len(ring)==17 and all(v0[i,1]==1355 for i in ring)
old_v=v.copy()
# Only the 16 rim vertices with exclusively flat apron faces are adjusted; the one
# rim vertex that meets a terrace retaining wall remains exactly unchanged.
apron_heights=[0,-4,-7,-10,-14,-10,-8,-12,-10,-5,-3,-6,-12,-10,-7,-4,-8]
adjusted=[]
for i,h in zip(ring,apron_heights):
 incident=ret[(ret==i).any(1)]
 if np.all(v0[incident,1]==1355):
  v[i,1]=h;adjusted.append(int(i))
assert len(adjusted)==16
apron_faces=np.flatnonzero(np.isin(ret,adjusted).any(1))
assert np.all(v0[ret[apron_faces],1]==1355)

# Existing architecture and terrace faces/flags retained. Terrain is cutaway local geological mass,
# NOT a measured DEM, not separate Huayna Picchu peak or whole Urubamba canyon.
# The first ring hugs the edge, irregular exposures, higher near north spur (x low).
# Downward hillside ring has broad irregular shoulders and subtle terrain gullies; no pedestal.
center=np.array([280.,146.]);N=len(ring)
base_plan=v[ring][:,[0,2]]
# 17 corner elevations, modulated by site sides and northern ridge shoulder.
z1=np.array([5.,-10.,-26.,-22.,-38.,-31.,-39.,-42.,-35.,-24.,-17.,-24.,-35.,-38.,-24.,-20.,-6.])
# topographic shoulder offset: uniform outward x/z expansion around center, modest sinusoidal perturbations.
# Corner ground at -86 establishes schematic cropped site extent; north minimum has shallow attached spur.
# Terrain rings are simple star-shaped relative to site plan; retain overall readable urban mass.
r1_corner=center+(base_plan-center)*np.array([1.07,1.27])
r2_corner=center+(base_plan-center)*np.array([1.14,1.48])
# Asymmetric shoulders and folds (small relative to continuous perimeter; no fantasy mountain peak).
r1_corner+=np.array([[-4,-1],[-4,2],[-2,1],[1,4],[1,3],[1,2],[1,0],[2,3],[3,1],[3,0],[3,-1],[0,-2],[0,-2],[0,-3],[-1,-3],[-2,-2],[-2,-1]])
r2_corner+=np.array([[-10,0],[-8,3],[-1,3],[-1,6],[1,4],[4,4],[5,0],[4,5],[7,0],[8,-2],[4,-4],[3,-6],[2,-5],[-1,-5],[-2,-8],[-6,-5],[-7,-2]])
# 34 vertices per ring via midpoints, pushed tangentially 1–4 units to form facets.
V=[tuple(x) for x in v];F=[tuple(map(int,x)) for x in ret];FLAGS=[tuple(map(int,x)) for x in retflags]
def vertex(p,z):V.append((float(p[0]),float(z),float(p[1])));return len(V)-1
def add(a,b,c):assert len({a,b,c})==3;F.append((int(a),int(b),int(c)));FLAGS.append((0,0,0))
rings=[]
for corners,heights,level in [(r1_corner,z1,1),(r2_corner,np.full(N,-67.),2)]:
 ids=[]
 for i in range(N):
  j=(i+1)%N;a,b=corners[i],corners[j];p=(a+b)*.5
  # outward perturbation tied to radial direction, lower ring remains a flat cropped underside.
  rad=p-center;rad=rad/(np.linalg.norm(rad) or 1)
  p=p+rad*((2.4 if level==1 else 3.2)*math.sin(i*2.31+level))
  h=(heights[i]+heights[j])*.5+(3.0*math.sin(i*1.8+.3) if level==1 else 0)
  ids.extend([vertex(a,heights[i]),vertex(p,h)])
 rings.append(ids)
a,b=rings
for i in range(N):
 j=(i+1)%N;k=2*i;l=(2*i+2)%(2*N);m=k+1
 # reverse retained seam boundary direction; triangulate each strip across two outer points.
 add(ring[j],ring[i],a[m]);add(ring[i],a[k],a[m]);add(ring[j],a[m],a[l])
for i in range(2*N):
 j=(i+1)%(2*N);add(a[j],a[i],b[i]);add(a[j],b[i],b[j])
# Ear clipping for irregular bottom ring. Bottom normal -vertical. Ring ordering clockwise in xz
# gives +vertical, so reverse triangulated face winding for the underside.
def cross(a,b,c):
 return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def inside(p,a,b,c):
 return max(cross(a,b,p),cross(b,c,p),cross(c,a,p)) < 1e-7
poly=b.copy();plan=lambda i:(V[i][0],V[i][2]);loops=0
while len(poly)>3:
 found=False
 for k in range(len(poly)):
  i,j,l=poly[k-1],poly[k],poly[(k+1)%len(poly)];A,B,C=map(plan,(i,j,l))
  if cross(A,B,C)>=-1e-8:continue
  if any(inside(plan(q),A,B,C) for q in poly if q not in [i,j,l]):continue
  add(l,j,i);poly.pop(k);found=True;break
 assert found,'bottom polygon failed ear clipping'
 loops+=1
add(poly[2],poly[1],poly[0])
V=np.asarray(V,float);F=np.asarray(F,int);FLAGS=np.asarray(FLAGS,int)
assert np.isfinite(V).all()
# Remove unused old ground-base vertices; retained coordinates/faces untouched here.
used=np.unique(F);remap=np.full(len(V),-1,int);remap[used]=np.arange(len(used));Vnew=V[used];Fnew=remap[F]
# Check no NEW topology problems. Original mesh had 36 edges at multiplicity four, preexisting.
def edge_stats(f):
 q=collections.Counter(tuple(sorted((int(a),int(b)))) for row in f for a,b in zip(row,np.roll(row,-1)))
 return q,collections.Counter(q.values())
old_ec,old_hist=edge_stats(fidx);new_ec,new_hist=edge_stats(Fnew)
assert new_hist.get(1,0)==0 and new_hist.get(4,0)==old_hist.get(4,0)
assert all(n in (2,4) for n in new_ec.values())
# Verify face area and no duplicate triangles introduced.
coords=Vnew[Fnew];norm=np.cross(coords[:,1]-coords[:,0],coords[:,2]-coords[:,0]);lens=np.linalg.norm(norm,axis=1)
assert np.all(lens>1e-9);norm/=lens[:,None]
assert len(set(tuple(sorted(map(int,t))) for t in Fnew[len(ret):]))==len(Fnew)-len(ret)
# Native edge bit assigned once per geometric edge. Preserve old edge flags up to the new rim,
# then derive terrain edge flags from face normals (same .92 rule as native packer).
edgeuses=collections.defaultdict(list)
for i,row in enumerate(Fnew):
 for k,a in enumerate(row):edgeuses[tuple(sorted((int(a),int(row[(k+1)%3]))))].append((i,k))
for edge,uses in edgeuses.items():
 if any(i>=len(ret) for i,k in uses):
  for i,k in uses:FLAGS[i,k]=0
  if len(uses)==1 or min(float(np.dot(norm[i],norm[j])) for i,k in uses for j,l in uses)<.92:
   i,k=uses[0];FLAGS[i,k]=32768
lo,hi=Vnew.min(0),Vnew.max(0);span=float(max(hi-lo));off=(1-(hi-lo)/span)/2;off[1]=0
packed=np.rint(65535*((Vnew-lo)/span+off)).astype(np.int64)
assert packed.min()>=0 and packed.max()<=65535 and len(Vnew)<32768 and len(Fnew)<65536
# Ensure no new quantization degeneracy and exact architectural relative geometry within quantization tolerance.
assert len({tuple(x) for x in packed})==len(packed)
decoded=(packed/65535.-off)*span+lo
error=float(np.abs(decoded-Vnew).max())
assert error<=span/65535/2+1e-8
qcoord=decoded[Fnew];assert np.all(np.linalg.norm(np.cross(qcoord[:,1]-qcoord[:,0],qcoord[:,2]-qcoord[:,0]),axis=1)>1e-9)
out=struct.pack('<HH',len(Vnew),len(Fnew))+packed.astype('<u2').tobytes()+(Fnew|FLAGS).astype('<u2').tobytes();OUT.write_bytes(out)
# Decoded arrays from actual deliverable for deterministic visual QA; retained original placement from old pack.
np.savez(P/'mesh_views.npz',oldV=old_v,oldF=fidx,oldFlags=f0&32768,newV=decoded,newF=Fnew,newFlags=FLAGS,coreFaces=len(ret),apronFaces=apron_faces,lo=lo,hi=hi)
metrics={'baselineSHA':BASE_SHA,'meshSHA':sha(out),'oldBytes':SOURCE.stat().st_size,'newBytes':len(out),'oldVertices':nv,'newVertices':len(Vnew),'oldTriangles':nf,'newTriangles':len(Fnew),'retainedTriangles':len(ret),'unchangedArchitecturalTriangles':len(ret)-len(apron_faces),'adjustedFlatApronTriangles':len(apron_faces),'adjustedOnlyFlatApronVertices':len(adjusted),'removedFlatBaseTriangles':int(nf-len(ret)),'addedTerrainTriangles':len(Fnew)-len(ret),'exactSeamEdges':len(bd),'newOpenEdges':new_hist.get(1,0),'preexistingNonmanifoldEdges':old_hist.get(4,0),'newNonmanifoldEdges':new_hist.get(4,0)-old_hist.get(4,0),'maxRequantizationErrorInInheritedPlanUnits':error,'oldPhysicalBounds':[old_v.min(0).tolist(),old_v.max(0).tolist()],'newPhysicalBounds':[lo.tolist(),hi.tolist()],'scope':'Schematic local ridge skirt and irregular nonarchitectural apron supporting unchanged urban core/terraces; no survey-scale mountain landscape or full Huayna Picchu. Card unchanged.'}
(P/'metrics.json').write_text(json.dumps(metrics,indent=2));print(json.dumps(metrics,indent=2))
