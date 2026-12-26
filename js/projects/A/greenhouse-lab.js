/* Debnath Studio · Greenhouse Lab (greenhouse-lab) · project model, from the approved draft (sketches/greenhouse-lab-c1..c8, option C3).
   Four glass arms turn round an open court with a seed tower in the middle. Every arm is one glass roof that bends: the same
   22 m steel arch (R 11 m) repeated every 4 m on straight legs whose length changes, so the roof is 12 m at the court and rises in an
   S-curve to 26 m over a glass lab house at the far end. The glass is flat between straight ribs; a flat glass gable closes each end.
   Each lab house has four floors (potting and growth rooms, wet labs, offices and dry labs, and a research greenhouse on top, inside
   the arm's roof). A canopy walk at +6.0 runs down every arm and bridges to the tower. Climates: E tropical, N Nordic crops,
   W Mediterranean, S desert. Geometry is shared with the sketches (tools/concept-sketch/greenhouse3/geo.js).
   x east, z south, y up, metres. Arm-local u runs from the court outwards, s across the arm (the sketches' frame). */
Studio.register('greenhouse-lab',function(K){'use strict';
const {box,mesh,inst,asset,T,ZQ}=K;
let M,R;
const V=(x,y,z)=>new T.Vector3(x,y,z),D2R=Math.PI/180,PI=Math.PI;
/* ---------- design geometry (identical to the sketches) ---------- */
const NOSE=62,HC=12,HH=26,SP=11,NA=24;
const hU=u=>{const t=Math.min(1,Math.max(0,(u-8)/38));return HC+(HH-HC)*t*t*(3-2*t)};   /* crown height along the arm */
const wU=u=>hU(u)-SP;                                                                         /* leg height: the only thing that changes */
const prof=u=>{const w=wU(u),o=[[SP,0],[SP,w]];for(let i=1;i<NA;i++){const t=PI*i/NA;o.push([SP*Math.cos(t),w+SP*Math.sin(t)])}o.push([-SP,w],[-SP,0]);return o};
const yIn=(u,s)=>wU(u)+Math.sqrt(Math.max(0,SP*SP-s*s));                                     /* underside of the glass at s */
const ARMS=[
 {id:'E',name:'Tropical',ry:0,L:(u,s)=>[15+u,-4+s]},
 {id:'N',name:'Nordic crops & research',ry:PI/2,L:(u,s)=>[4-s,15+u]},
 {id:'W',name:'Mediterranean',ry:PI,L:(u,s)=>[-15-u,4-s]},
 {id:'S',name:'Desert',ry:-PI/2,L:(u,s)=>[-4+s,-15-u]}];
const WP=(a,u,s,y=0)=>{const [x,zn]=a.L(u,s);return V(x,y,-zn)};
const HOUSE={u0:40,u1:56,s:10.8},FLY=[0,6,10.2,14.4],FRONT=[40,40.2,41.6,43],SLAB=.35;      /* lab house: floors, slab fronts (stepping back as they rise) */
const FACADE=[40,41.4,42.8];                                                                   /* glass line of floors 0, 6, 10.2 */
const CORE={u0:48.6,u1:55.6,s0:-1,s1:2,lu0:48.6,lu1:51,ls0:2.4,ls1:4.8,top:18.4};
const WALK={u0:0,u1:40,s0:4.7,s1:7.7,y:6};
const BEDS=[[.8,12],[14,26],[28,39.2]],BS=[[-10.4,-1.8],[1.8,10.4]];
const CT=15,CLW=3.2,CLH=3.6,TW={r:7,fl:[-6,0,6,10,14,18,22]};
/* ---------- merged-geometry builders (as in the other models) ---------- */
function Geo(){return{p:[],u:[],i:[]}}
function quad(g,a,b,c,d,out){const n=g.p.length/3;for(const q of[a,b,c,d])g.p.push(q.x,q.y,q.z);g.u.push(0,0,1,0,1,1,0,1);
 const e1=V().subVectors(b,a),e2=V().subVectors(d,a),nn=V().crossVectors(e1,e2);if(out&&nn.dot(out)<0)g.i.push(n,n+3,n+2,n,n+2,n+1);else g.i.push(n,n+1,n+2,n,n+2,n+3)}
function tri(g,a,b,c,out){const n=g.p.length/3;for(const q of[a,b,c])g.p.push(q.x,q.y,q.z);g.u.push(0,0,1,0,0,1);const nn=V().crossVectors(V().subVectors(b,a),V().subVectors(c,a));if(out&&nn.dot(out)<0)g.i.push(n,n+2,n+1);else g.i.push(n,n+1,n+2)}
function beam(g,A,B,up,w,h){const t=V().subVectors(B,A),L=t.length();if(L<1e-3)return;t.normalize();const n=V().copy(up).addScaledVector(t,-up.dot(t));if(n.lengthSq()<1e-6)n.set(1,0,0);n.normalize();const b=V().crossVectors(t,n).normalize();
 const c=(P,sb,sn)=>V().copy(P).addScaledVector(b,sb*w/2).addScaledVector(n,sn*h/2);const a00=c(A,-1,-1),a10=c(A,1,-1),a11=c(A,1,1),a01=c(A,-1,1),b00=c(B,-1,-1),b10=c(B,1,-1),b11=c(B,1,1),b01=c(B,-1,1);
 quad(g,a10,b10,b11,a11,b);quad(g,a00,a01,b01,b00,V().copy(b).negate());quad(g,a01,a11,b11,b01,n);quad(g,a00,b00,b10,a10,V().copy(n).negate());quad(g,a00,a10,a11,a01,V().copy(t).negate());quad(g,b00,b01,b11,b10,t)}
function cube(g,c,w,h,d,ry=0){const cs=Math.cos(ry),sn=Math.sin(ry),P=(x,y,z)=>V(c.x+x*cs+z*sn,c.y+y,c.z-x*sn+z*cs),X=w/2,Y=h/2,Z=d/2;
 const p=[P(-X,-Y,-Z),P(X,-Y,-Z),P(X,Y,-Z),P(-X,Y,-Z),P(-X,-Y,Z),P(X,-Y,Z),P(X,Y,Z),P(-X,Y,Z)],o=(i)=>V().subVectors(p[i],c);
 quad(g,p[4],p[5],p[6],p[7],o(6).add(o(4)));quad(g,p[1],p[0],p[3],p[2],o(2).add(o(0)));quad(g,p[5],p[1],p[2],p[6],o(1).add(o(6)));quad(g,p[0],p[4],p[7],p[3],o(0).add(o(7)));quad(g,p[3],p[7],p[6],p[2],V(0,1,0));quad(g,p[0],p[1],p[5],p[4],V(0,-1,0))}
function emit(parent,g,role,o={}){if(!g.i.length)return null;const G2=new T.BufferGeometry();G2.setAttribute('position',new T.Float32BufferAttribute(g.p,3));G2.setAttribute('uv',new T.Float32BufferAttribute(g.u,2));G2.setIndex(g.i);G2.computeVertexNormals();return mesh(parent,G2,role,{edge:false,...o})}
function prism(parent,role,pts,y0,y1,o={}){const sh=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z)));(o.holes||[]).forEach(hp=>sh.holes.push(new T.Path(hp.map(([x,z])=>new T.Vector2(x,-z)))));
 const g=new T.ExtrudeGeometry(sh,{depth:y1-y0,bevelEnabled:false,curveSegments:12});g.rotateX(-PI/2);const m=mesh(parent,g,role,{edge:o.edge!==false,use:o.use});m.position.y=y0;return m}
const circ=(r,n=48,x=0,z=0)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(i/n*2*PI),z+r*Math.sin(i/n*2*PI)]);
const skin=m=>{if(m){m.userData.skin=1;M.skins.push(m)}return m};
/* one merged mesh per (group, role, colour, edge, skin) */
let GBS;const gb=(parent,role,col=null,edge=true,sk=false)=>{const k=parent.uuid+'|'+role+'|'+col+'|'+edge+'|'+sk;let e=GBS.get(k);if(!e){e={parent,role,col,edge,sk,g:Geo()};GBS.set(k,e)}return e.g};
const PLAINUSE=new Set(['field','stucco','paint','container']);
const flushGB=()=>GBS.forEach(e=>{const m=emit(e.parent,e.g,e.role,{use:e.col!=null?(PLAINUSE.has(e.role)?+e.col:'c:'+e.col):undefined,edge:e.edge});if(e.sk)skin(m)});
/* arm-local helpers */
const abox=(g,a,u0,u1,s0,s1,y0,y1)=>cube(g,WP(a,(u0+u1)/2,(s0+s1)/2,(y0+y1)/2),Math.abs(u1-u0),y1-y0,Math.abs(s1-s0),a.ry);
const ai=(par,kind,a,u,s,y,du,dy,ds,col,dry=0,rx,ord)=>{const p=WP(a,u,s,y);inst(par,kind,p.x,p.y,p.z,du,dy,ds,a.ry+dry,col,rx,ord)};
const aa=(name,a,u,s,y,ry,sc,col,par)=>{const p=WP(a,u,s,y);return asset(name,p.x,p.y,p.z,a.ry+ry,sc,col,par)};
/* colours */
const C={white:0xeef0ee,steelW:0xe6e9ea,alu:0xc9ced2,dark:0x2b2f36,oak:0xc89a62,soil:0x5a4632,sand:0xd8c095,stain:0xb9bfc4,terra:0xb4583a,leaf:0x4f7e40,leaf2:0x3f6a35,leaf3:0x6f9a4a,olive:0x8b9a6c,purple:0x9d8fc0,led:0xe6b8ff,red:0xc4532f,blue:0x3d5a6e,cream:0xe9e2d4};
/* ---------- the sun over Lund ---------- */
const LAT=55.7;
const SUN=(h,dec=23.44)=>{const r=D2R,Hh=(h-12)*15*r,L=LAT*r,D=dec*r;const alt=Math.asin(Math.sin(L)*Math.sin(D)+Math.cos(L)*Math.cos(D)*Math.cos(Hh));
 const az=Math.atan2(Math.sin(Hh),Math.cos(Hh)*Math.sin(L)-Math.tan(D)*Math.cos(L))/r+180;return{alt:alt/r,az}};
const SDIR=h=>{const s=SUN(h),a=s.az*D2R,e=s.alt*D2R;return[-Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)]};
/* ---------- people ---------- */
const WALKERS=['man_walk','woman_walk','woman_walk_bag','man_walk_backpack','man_walk_2','woman_walk_2','man_phone','woman_phone'],STAND=['man_stand','woman_stand','man_stand_2','woman_stand_2'],PCOL=[0x2b2f36,0x5b6b78,0x8a3a2a,0xd9d4cb,0x3f5e3c,0x6d655a,0xc4532f,0x2f5f8d,0xe8b24a];
const pick=a=>a[(R()*a.length)|0];
const person=(a,u,s,y,par,o={})=>aa(o.sit?pick(['man_sit','woman_sit']):pick(o.stand?STAND:R()<.55?WALKERS:STAND),a,u,s,y,o.ry!=null?o.ry:R()*6.283,1,o.col!=null?o.col:pick(PCOL),par);
const personW=(x,z,y,par,o={})=>asset(pick(o.stand?STAND:R()<.6?WALKERS:STAND),x,y,z,o.ry!=null?o.ry:R()*6.283,1,o.col!=null?o.col:pick(PCOL),par);

const gen=()=>{
 GBS=new Map();
 const G0=M.L.ground,CX=M.L.context;
 const mk=(lv,y0=0)=>{const g=new T.Group();g.userData.level=lv;g.userData.y0=0;g.userData.yb=y0;/* geometry is absolute: the group sits at 0 */M.L.building.add(g);M.floors.push(g);return g};
 const L0=mk(0),L1=mk(1,6),L2=mk(2,10.2),L3=mk(3,14.4),L4=mk(4,12);
 const LV=[L0,L1,L2,L3];
 M.sunFn=h=>{const d=SDIR(h);return d};
 /* =================== ground and site =================== */
 {const sh=new T.Shape([new T.Vector2(-1500,-1500),new T.Vector2(1500,-1500),new T.Vector2(1500,1500),new T.Vector2(-1500,1500)]);
  sh.holes.push(new T.Path(circ(TW.r+.05,48).map(([x,z])=>new T.Vector2(x,-z)).reverse()));
  const g=new T.ShapeGeometry(sh);g.rotateX(-PI/2);mesh(G0,g,'ground',{shadow:false})}
 /* lawn round the building, a gravel drain strip at the foot of every arm, paths from the entrances */
 prism(G0,'lawn',[[-95,-95],[95,-95],[95,95],[-95,95]],0,.06,{holes:[circ(TW.r+.05,48)],edge:false});
 const gGrav=gb(G0,'path',0xb9b2a2,false),gPath=gb(G0,'site',null,false);
 for(const a of ARMS){abox(gGrav,a,-.2,NOSE+.4,-12.2,-11.25,.06,.1);abox(gGrav,a,-.2,NOSE+.4,11.25,12.2,.06,.1);
  abox(gPath,a,NOSE,NOSE+30,-3,3,.06,.12);abox(gPath,a,NOSE,NOSE+12,-8,8,.06,.11)}
 const inBed=(u,s,m=.6)=>BEDS.some(([u0,u1])=>u>u0+m&&u<u1-m)&&BS.some(([s0,s1])=>s>s0+m&&s<s1-m);
 const clearWalk=(u,s,r=.6)=>!(s>WALK.s0-r&&s<WALK.s1+r)&&!((Math.hypot(u-4,s-9.2)<1.9+r)||(Math.hypot(u-36,s-9.2)<1.9+r));
 const scatter=(a,n,f,ok)=>{let k=0,t=0;while(k<n&&t<n*30){t++;const u=1+R()*38,s=(R()-.5)*20.6;if(!inBed(u,s))continue;if(ok&&!ok(u,s))continue;f(u,s);k++}};
 /* =================== the arms =================== */
 ARMS.forEach(a=>armShell(a));
 ARMS.forEach(a=>armFloor(a));
 ARMS.forEach(a=>walk(a));
 ARMS.forEach(a=>house(a));
 tower();court();context();
 flushGB();
 meta();

 /* ---------------------------------------------------------------- the glass arm: one arch, many legs */
 function armShell(a){
  const gGl=gb(L4,'glass',null,false,true),gRib=gb(L4,'steel','0xe6e9ea',true),gBar=gb(L4,'frame','0xd6dadd',false),gCap=gb(L4,'frame','0xbfc5c9',true),gPl=gb(L0,'concrete',null,true);
  const NRM=(s,y,u)=>{const w=wU(u);if(y<=w+1e-6)return V(0,0,0).add(WP(a,u,Math.sign(s)||1,0)).sub(WP(a,u,0,0)).normalize();const p=WP(a,u,s,y),c=WP(a,u,0,w);return p.sub(c).normalize()};
  const inP=(u,s,y,d)=>{const n=NRM(s,y,u);return WP(a,u,s,y).addScaledVector(n,-d)};
  /* glass: flat panels between glazing bars every 2 m */
  for(let u=0;u<NOSE-1e-6;u+=2){const u2=Math.min(NOSE,u+2),P0=prof(u),P1=prof(u2);for(let k=0;k<P0.length-1;k++){const A=WP(a,u,...P0[k]),B=WP(a,u2,...P1[k]),Cc=WP(a,u2,...P1[k+1]),D=WP(a,u,...P0[k+1]);quad(gGl,A,B,Cc,D,NRM(P0[k][0]+P0[k+1][0],(P0[k][1]+P0[k+1][1])/2,u))}}
  /* ribs: the same arch every 4 m (and the end frame); legs are straight */
  const ribs=[];for(let u=0;u<=NOSE-2;u+=4)ribs.push(u);ribs.push(NOSE);
  for(const u of ribs){const P=prof(u),end=u===0||u===NOSE;for(let k=0;k<P.length-1;k++){const [s0,y0]=P[k],[s1,y1]=P[k+1];const A=inP(u,s0,y0,.28),B=inP(u,s1,y1,.28);beam(gRib,A,B,NRM((s0+s1)/2,(y0+y1)/2,u),end?.4:.28,.5)}
   /* base plate and pad */for(const s of[-SP,SP])cube(gRib,WP(a,u,s*.985,.35),.7,.1,.7,a.ry)}
  /* glazing bars: longitudinal (following the bend) and across at mid-bay */
  for(let u=0;u<NOSE-1e-6;u+=2){const u2=Math.min(NOSE,u+2),P0=prof(u),P1=prof(u2);for(let k=1;k<P0.length-1;k++){beam(gBar,inP(u,...P0[k],.05),inP(u2,...P1[k],.05),NRM(P0[k][0],P0[k][1],u),.07,.12)}
   for(const y of[1.5,3,4.5,6,7.5,9,10.5,12,13.5,15]){if(y>wU(u)-.2||y>wU(u2)-.2)continue;for(const s of[-SP,SP])beam(gBar,inP(u,s,y,.05),inP(u2,s,y,.05),NRM(s,y,u),.07,.12)}}
  for(let u=2;u<NOSE;u+=4){const P=prof(u);for(let k=0;k<P.length-1;k++)beam(gBar,inP(u,...P[k],.05),inP(u,...P[k+1],.05),NRM((P[k][0]+P[k+1][0])/2,(P[k][1]+P[k+1][1])/2,u),.06,.1)}
  /* crown: a ridge vent all the way, with its actuator bars; low vents in the legs */
  for(let u=0;u<NOSE-1e-6;u+=2){const u2=Math.min(NOSE,u+2);for(const sd of[-1,1]){const k=NA/2+sd,P0=prof(u)[k+1],P1=prof(u2)[k+1];
    const A=WP(a,u,P0[0],P0[1]+.18),B=WP(a,u2,P1[0],P1[1]+.18),C2=WP(a,u2,0,hU(u2)+.32),D=WP(a,u,0,hU(u)+.32);quad(gCap,A,B,C2,D,V(0,1,0))}
   for(const s of[-SP,SP]){cube(gCap,WP(a,u+1,s*1.004,.95),1.9,.55,.05,a.ry)}}
  /* concrete upstand along both legs */
  for(const s of[-1,1])abox(gPl,a,-.2,NOSE+.2,s*SP-.22,s*SP+.22,0,.6);
  /* flat glass gables at both ends, with mullions and transoms */
  for(const u of[0,NOSE]){const P=prof(u),c0=WP(a,u,0,0),out=V().subVectors(WP(a,u+(u?1:-1),0,0),c0);for(let k=0;k<P.length-1;k++)tri(gGl,c0,WP(a,u,...P[k]),WP(a,u,...P[k+1]),out);
   for(let s=-10;s<=10;s+=2){if(Math.abs(s)<2&&u===NOSE)continue;beam(gBar,WP(a,u,s,0),WP(a,u,s,yIn(u,s)-.1),out,.09,.16)}
   for(const y of[3,6,9,12,15,18,21,24]){if(y>hU(u)-.4)continue;const w=wU(u),sx=y<=w?SP:Math.sqrt(SP*SP-(y-w)**2);beam(gBar,WP(a,u,-sx+.05,y),WP(a,u,sx-.05,y),out,.09,.16)}}
  /* doors: double doors to the court at u = 0, a revolving drum and swing doors under a steel canopy at the far end */
  {const gF=gb(L0,'frame','0x3a3f45',true);for(const s of[-1.6,0,1.6])abox(gF,a,-.06,.06,s-.06,s+.06,0,2.8);abox(gF,a,-.06,.06,-1.66,1.66,2.75,2.95);
   const c=WP(a,NOSE,0,1.3),dr=mesh(L0,new T.CylinderGeometry(1.7,1.7,2.6,28,1,true),'glass');dr.position.copy(c);skin(dr);
   const gD=gb(L0,'frame','0x8b95a0',true);cube(gD,WP(a,NOSE,0,2.7),3.6,.2,3.6,a.ry);for(let i=0;i<4;i++)ai(L0,'balu',a,NOSE,0,1.3,3.2,2.4,.04,null,i*PI/4);ai(L0,'steel',a,NOSE,0,1.3,.12,2.6,.12,null);
   for(const s of[-3.2,3.2]){abox(gF,a,NOSE-.06,NOSE+.06,s-1.1,s-1.04,0,2.8);abox(gF,a,NOSE-.06,NOSE+.06,s+1.04,s+1.1,0,2.8)}
   abox(gD,a,NOSE,NOSE+4.5,-5,5,3.4,3.6);for(const s of[-4.6,4.6])ai(L0,'steel',a,NOSE+4.2,s,1.7,.16,3.4,.16,null);
   ai(L0,'container',a,NOSE+.4,0,.01,3.4,.02,2.2,0x4e5256)}
 }
 /* ---------------------------------------------------------------- the floor of each arm: beds, path, water, planting */
 function armFloor(a){
  const gEdge=gb(L0,'concrete',null,true),gPave=gb(L0,'stone','0xc9c2b4',false),gSoil=gb(L0,'field',a.id==='S'?'0xd8c095':a.id==='W'?'0x8a6e4f':'0x4f3d2c',false);
  abox(gPave,a,0,40,-1.8,1.8,.06,.16);for(const [u0,u1] of[[12,14],[26,28]])abox(gPave,a,u0,u1,-10.8,10.8,.06,.16);abox(gPave,a,0,.8,-10.8,10.8,.06,.16);abox(gPave,a,39.2,40,-10.8,10.8,.06,.16);
  for(const [u0,u1] of BEDS)for(const [s0,s1] of BS){if(!(a.id==='E'&&u0===14&&s0<0))abox(gSoil,a,u0+.15,u1-.15,s0+.15,s1-.15,.06,.5);
   abox(gEdge,a,u0,u1,s0,s0+.15,0,.62);abox(gEdge,a,u0,u1,s1-.15,s1,0,.62);abox(gEdge,a,u0,u0+.15,s0+.15,s1-.15,0,.62);abox(gEdge,a,u1-.15,u1,s0+.15,s1-.15,0,.62)}
  /* edge strips along the glass legs */abox(gPave,a,0,40,-10.8,-10.4,.06,.16);abox(gPave,a,0,40,10.4,10.8,.06,.16);
  /* heating pipes along both legs, the classic glasshouse way */
  for(const sd of[-1,1])for(const y of[.32,.52]){const c=WP(a,20,sd*10.62,y);inst(L0,'body',c.x,c.y,c.z,.1,40,.1,a.ry+PI/2,0xd8dde0,PI/2,'YXZ')}
  for(const u of[7,20,33])aa('bench_timber',a,u,-2.25,.16,PI,1,0xb37b4a,L0);
  /* hose reels, irrigation risers and signs along the path */
  for(let u=3;u<40;u+=6){ai(L0,'body',a,u,-1.95,.5,.08,1,.08,0x8b95a0);ai(L0,'container',a,u+.6,1.95,.75,.5,.3,.04,0xf3ebd9);ai(L0,'steel',a,u+.6,1.95,.4,.04,.6,.04,null)}
  if(a.id==='E')tropical(a);else if(a.id==='W')mediterranean(a);else if(a.id==='S')desert(a);else nordic(a);
  /* people on the path */
  for(let i=0;i<7;i++)person(a,2+R()*36,(R()-.5)*2.4,.16,L0);
 }
 function banana(a,u,s,h){ai(L0,'body',a,u,s,.5+h/2,.26,h,.26,0x6f7a3a);for(let i=0;i<7;i++){const ph=i/7*2*PI+R(),al=.25+R()*.35,Ln=2.2+R()*.8,d=V(Math.sin(ph)*Math.cos(al),Math.sin(al),Math.cos(ph)*Math.cos(al));
   const p=WP(a,u,s,.5+h);inst(L0,'container',p.x+d.x*Ln/2,p.y+d.y*Ln/2,p.z+d.z*Ln/2,.7,.03,Ln,a.ry+ph,R()<.5?C.leaf:C.leaf3,-al,'YXZ')}}
 function tropical(a){
  /* a pond in the middle bed on the south side, with a stone rim, stepping stones and reeds */
  const gW=gb(L0,'water',null,false);abox(gW,a,14.15,25.85,-10.25,-1.95,.06,.4);abox(gb(L0,'stone','0x8f8778',false),a,14.15,25.85,-10.25,-1.95,.02,.06);
  for(let i=0;i<6;i++)ai(L0,'head',a,15.6+i*1.8,-6.1+Math.sin(i)*.6,.42,.55,.1,.45,0xa59b8c);
  for(let i=0;i<14;i++)aa('reeds_clump',a,14.8+R()*10.4,-9.7+R()*1.2*(R()<.5?1:5.8),.4,R()*6,.6+R()*.3,0x5d7a3c,L0);
  /* palms sized to the glass above them; bananas; tree ferns */
  scatter(a,16,(u,s)=>{const sc=Math.min(1.6,Math.max(.55,(yIn(u,s)-1.6)/11.5*(.7+R()*.22)));aa('tree_palm',a,u,s,.5,R()*6,sc,pick([0x4c7a3e,0x3f6a35,0x5a8546]),L0)},(u,s)=>clearWalk(u,s,1.6)&&!(u>14&&u<26&&s<-1.8));
  scatter(a,12,(u,s)=>banana(a,u,s,2.4+R()*1.6),(u,s)=>clearWalk(u,s,.8)&&!(u>14&&u<26&&s<-1.8));
  scatter(a,10,(u,s)=>{const h=2.4+R()*1.8;ai(L0,'body',a,u,s,.5+h/2,.3,h,.3,0x4d3b2c);for(let i=0;i<9;i++){const ph=i/9*2*PI,al=-.15-R()*.3,Ln=1.8,d=V(Math.sin(ph)*Math.cos(al),Math.sin(al),Math.cos(ph)*Math.cos(al));const p=WP(a,u,s,.5+h);inst(L0,'container',p.x+d.x*Ln/2,p.y+d.y*Ln/2,p.z+d.z*Ln/2,.5,.03,Ln,a.ry+ph,0x3f6a35,-al,'YXZ')}},(u,s)=>clearWalk(u,s,.6));
  scatter(a,38,(u,s)=>aa(pick(['shrub_flowering','shrub_round']),a,u,s,.5,R()*6,.6+R()*.5,pick([0x4c7a3e,0x35602f,0x66894a]),L0),(u,s)=>!(u>14&&u<26&&s<-1.8));
  scatter(a,70,(u,s)=>aa('grass_tuft',a,u,s,.5,R()*6,1+R()*.8,0x4f7e40,L0),(u,s)=>!(u>14&&u<26&&s<-1.8));
  /* misting line under the walk */for(let u=2;u<40;u+=2)ai(L1,'body',a,u,WALK.s0+.2,WALK.y-.6,.04,.08,.04,0xd8dde0);
 }
 function mediterranean(a){
  const olive=(u,s,sc)=>{for(let i=0;i<3;i++){const tx=(R()-.5)*.5,tz=(R()-.5)*.5;ai(L0,'body',a,u+tx*.6,s+tz*.6,.5+1.1*sc,.34*sc,2.2*sc,.34*sc,0x6d5a48,0,(R()-.5)*.4)}
   for(let i=0;i<5;i++)ai(L0,'canopy',a,u+(R()-.5)*2.2*sc,s+(R()-.5)*2.2*sc,.5+2.6*sc+R()*.8*sc,1.15*sc,.9*sc,1.15*sc,pick([0x8b9a6c,0x7d8b5e,0x9aa67c]))};
  const citrus=(u,s,pot)=>{const y0=pot?.95:.5;if(pot){ai(L0,'body',a,u,s,.5,.9,.9,.9,C.terra)}ai(L0,'body',a,u,s,y0+.5,.12,1,.12,0x5d4a38);ai(L0,'canopy',a,u,s,y0+1.5,.85,.8,.85,0x2f5a2c);
   for(let i=0;i<9;i++){const ph=R()*2*PI,el=(R()-.3)*1.2;ai(L0,'head',a,u+Math.cos(ph)*.8,s+Math.sin(ph)*.8,y0+1.5+el*.5,.07,.07,.07,R()<.5?0xe88a2a:0xf0c23a)}};
  scatter(a,9,(u,s)=>olive(u,s,.9+R()*.5),(u,s)=>clearWalk(u,s,1.6));
  scatter(a,14,(u,s)=>citrus(u,s,false),(u,s)=>clearWalk(u,s,.8));
  scatter(a,8,(u,s)=>aa('tree_cypress',a,u,s,.5,0,Math.min(1,(yIn(u,s)-1)/11*.8),0x2f5a2c,L0),(u,s)=>clearWalk(u,s,.8));
  aa('tree_stonepine',a,33.5,-6,.5,0,.95,0x4c7a3e,L0);
  /* lavender and rosemary in rows */
  for(const [u0,u1] of BEDS)for(const [s0,s1] of BS)for(let s=s0+.6;s<s1-.4;s+=.9){if(!clearWalk((u0+u1)/2,s,.3))continue;if(R()<.45)continue;for(let u=u0+.6;u<u1-.4;u+=.8)ai(L0,'canopy',a,u+(R()-.5)*.2,s,.62,.38,.26,.38,R()<.7?C.purple:0x7d8b5e)}
  /* terracotta pots with lemons along the path */for(let u=3;u<38;u+=5)for(const s of[-2.6,2.6])citrus(a===a?u:u,s,true);
 }
 function desert(a){
  const saguaro=(u,s,h)=>{ai(L0,'body',a,u,s,.5+h/2,.5,h,.5,0x5f7a3c);ai(L0,'head',a,u,s,.5+h,.25,.18,.25,0x5f7a3c);const n=(R()*3)|0;for(let i=0;i<n;i++){const ph=R()*2*PI,y=1.4+R()*(h-2.2),dx=Math.cos(ph),dz=Math.sin(ph);
    ai(L0,'body',a,u+dx*.5,s+dz*.5,.5+y,.3,.9,.3,0x5f7a3c,-ph+PI/2,PI/2,'YXZ');ai(L0,'body',a,u+dx*.9,s+dz*.9,.5+y+.7,.32,1.4,.32,0x5f7a3c);ai(L0,'head',a,u+dx*.9,s+dz*.9,.5+y+1.4,.16,.12,.16,0x5f7a3c)}};
  const agave=(u,s,sc)=>{for(let i=0;i<11;i++){const ph=i/11*2*PI+R()*.2,al=.5+R()*.4,Ln=1.1*sc,d=V(Math.sin(ph)*Math.cos(al),Math.sin(al),Math.cos(ph)*Math.cos(al));const p=WP(a,u,s,.52);
   inst(L0,'container',p.x+d.x*Ln/2,p.y+d.y*Ln/2,p.z+d.z*Ln/2,.16*sc,.04,Ln,a.ry+ph,0x7f9a86,-al,'YXZ')}};
  scatter(a,13,(u,s)=>saguaro(u,s,Math.min(yIn(u,s)-2,2.6+R()*3)),(u,s)=>clearWalk(u,s,.8));
  scatter(a,34,(u,s)=>agave(u,s,.55+R()*.45),(u,s)=>clearWalk(u,s,.4));
  scatter(a,46,(u,s)=>ai(L0,'head',a,u,s,.62,.3+R()*.2,.26+R()*.12,.3+R()*.2,pick([0x6f8a4a,0x5f7a3c,0x8a9a5c])),(u,s)=>clearWalk(u,s,.3));
  scatter(a,40,(u,s)=>ai(L0,'head',a,u,s,.5,.3+R()*.5,.18+R()*.25,.3+R()*.5,pick([0xb59a78,0xa58a6a,0xc4ad8a])),null);
  scatter(a,9,(u,s)=>{const h=2.2+R()*1.2;ai(L0,'body',a,u,s,.5+h/2,.2,h,.2,0x9aa67c,0,(R()-.5)*.3);for(let i=0;i<3;i++){const ph=i/3*2*PI+R();ai(L0,'body',a,u+Math.cos(ph)*.6,s+Math.sin(ph)*.6,.5+h+.4,.1,1.4,.1,0x9aa67c,ph,.6,'YXZ')}for(let i=0;i<10;i++)ai(L0,'canopy',a,u+(R()-.5)*2.6,s+(R()-.5)*2.6,.5+h+.9+R()*.8,.55+R()*.3,.4,.55+R()*.3,pick([0xb9c27a,0xa9b46c,0xc4c98a]))},(u,s)=>clearWalk(u,s,1.2));
  /* ocotillo */scatter(a,10,(u,s)=>{for(let i=0;i<9;i++){const ph=R()*2*PI,al=.12+R()*.25;ai(L0,'body',a,u+Math.cos(ph)*.35,s+Math.sin(ph)*.35,.5+1.5,.06,3,.06,0x6d5a48,ph,al,'YXZ')}},(u,s)=>clearWalk(u,s,.6));
 }
 function nordic(a){
  /* research plots: cereals, berries and roots in labelled strips, on low rolling benches near the walk */
  for(const [u0,u1] of BEDS)for(const [s0,s1] of BS){const wS=s1-s0;for(let k=0;k<Math.floor(wS/1.4);k++){const s=s0+.6+k*1.4;if(!clearWalk((u0+u1)/2,s,.1)&&s>WALK.s0-.4&&s<WALK.s1+.4){}
    const col=pick([0x7d9a46,0xa3a052,0x5f8a4a,0xc9b46a,0x4f7e40,0x8a9a5c]);ai(L0,'field',a,(u0+u1)/2,s,.52,u1-u0-.8,.06,.9,col);
    for(let u=u0+.6;u<u1-.5;u+=.36)for(const ds of[-.22,.22])ai(L0,'reed',a,u+(R()-.5)*.1,s+ds,.68,.14,.32+R()*.1,.14,col)}}
  for(let i=0;i<7;i++){const u=3+i*5.4,s=-6.5+(i%2)*2;if(!inBed(u,s))continue;aa('tree_birch',a,u,s,.5,R()*6,Math.min(.85,(yIn(u,s)-1)/12.7),0x6f8a46,L0)}
  /* espaliered apples on wires along the legs */for(let u=2.5;u<39;u+=3){if(!inBed(u,-10,.2))continue;ai(L0,'body',a,u,-10.05,1.4,.1,1.8,.1,0x5d4a38);for(const y of[1.3,1.9,2.4]){ai(L0,'body',a,u,-10.05,.5+y,.06,2.4,.06,0x5d4a38,PI/2,PI/2,'YXZ');for(let k=-2;k<=2;k++){ai(L0,'canopy',a,u+k*.5,-10.05,.62+y,.24,.2,.16,C.leaf);if(R()<.4)ai(L0,'head',a,u+k*.5+.1,-9.95,.5+y,.05,.05,.05,0xc4532f)}}}
 }
 /* ---------------------------------------------------------------- canopy walk, spiral stairs, bridge to the tower */
 function walk(a){
  const gDeck=gb(L1,'timber',null,true),gSt=gb(L1,'steel','0xe6e9ea',true),y=WALK.y;
  abox(gDeck,a,WALK.u0,WALK.u1,WALK.s0,WALK.s1,y-.12,y);abox(gSt,a,WALK.u0,WALK.u1,WALK.s0+.1,WALK.s1-.1,y-.42,y-.12);
  for(let u=2;u<40;u+=4)for(const s of[WALK.s0+.25,WALK.s1-.25])ai(L0,'steel',a,u,s,(y-.42)/2,.2,y-.42,.2,null);
  for(const s of[WALK.s0+.02,WALK.s1-.02]){ai(L1,'balu',a,(WALK.u0+WALK.u1)/2,s,y+.55,WALK.u1-WALK.u0,1.1,.03,null);ai(L1,'timber',a,(WALK.u0+WALK.u1)/2,s,y+1.12,WALK.u1-WALK.u0,.06,.12,null)}
  /* hanging planters under the deck, with trailing plants */for(let u=1.5;u<40;u+=3){ai(L1,'container',a,u,WALK.s0-.25,y-.6,1.4,.4,.4,0x6d655a);ai(L1,'canopy',a,u,WALK.s0-.25,y-.95,.5,.5,.4,C.leaf3);ai(L1,'canopy',a,u+.3,WALK.s0-.25,y-1.45,.22,.5,.22,C.leaf)}
  /* two spiral stairs to the walk */
  for(const uc of[4,36]){const c=WP(a,uc,9.2,0),n=20;ai(L0,'body',a,uc,9.2,y/2,.22,y,.22,0xe6e9ea);const pts=[];
   for(let i=0;i<n;i++){const th=a.ry+PI/2+i/n*1.25*2*PI,yy=(i+1)*y/n;const cx=c.x+Math.cos(th)*.8,cz=c.z-Math.sin(th)*.8;inst(L0,'timber',cx,yy-.03,cz,1.4,.06,.36,th,null);pts.push(V(c.x+Math.cos(th)*1.5,yy+1,c.z-Math.sin(th)*1.5))}
   for(let i=0;i<pts.length-1;i++){beam(gSt,pts[i],pts[i+1],V(0,1,0),.05,.05);if(i%2===0)inst(L0,'steel',pts[i].x,pts[i].y-.5,pts[i].z,.03,1,.03,0,null)}}
  /* the bridge from the seed tower, at +6.0 */
  {const t=WP(a,0,6.2,y),d=V(t.x,0,t.z).normalize(),s=V(d.x*TW.r,y,d.z*TW.r),L=V(t.x,0,t.z).length()-TW.r,mid=V().addVectors(s,t).multiplyScalar(.5),ry=Math.atan2(-d.z,d.x);
   cube(gDeck,V(mid.x,y-.06,mid.z),L,.12,2.8,ry);cube(gSt,V(mid.x,y-.3,mid.z),L,.36,2.4,ry);
   for(const sd of[-1,1]){const o=V(-d.z,0,d.x).multiplyScalar(sd*1.38);inst(L1,'balu',mid.x+o.x,y+.55,mid.z+o.z,L,1.1,.03,ry,null);inst(L1,'timber',mid.x+o.x,y+1.12,mid.z+o.z,L,.06,.12,ry,null)}}
  for(let i=0;i<4;i++)person(a,3+R()*34,WALK.s0+.6+R()*1.8,y,L1);
 }
 /* ---------------------------------------------------------------- the glass lab house at the end of every arm */
 function house(a){
  const gSl=gb(L0,'slab',null,true),gC=gb(L0,'concrete','0xcfcac0',true),gF=gb(L0,'frame','0x3a3f45',false),u1=HOUSE.u1,S2=HOUSE.s;
  const slab=(lv,u0,y)=>{const par=LV[lv],g=gb(par,'slab',null,true);
   abox(g,a,u0,CORE.u0,-S2,S2,y-SLAB,y);abox(g,a,CORE.u0,CORE.u1,-S2,CORE.s0,y-SLAB,y);abox(g,a,CORE.u0,CORE.u1,CORE.s1,S2,y-SLAB,y);abox(g,a,CORE.u1,u1,-S2,S2,y-SLAB,y);
   const gE=gb(par,'concrete','0xd8d4cc',true);abox(gE,a,u0-.03,u0+.03,-S2,S2,y-SLAB-.02,y+.02)};
  /* ground floor: polished concrete, entrance hall in stone */
  abox(gb(L0,'concrete','0xcfcac0',false),a,HOUSE.u0,u1,-S2,S2,.06,.16);abox(gb(L0,'stone','0xd9d2c4',false),a,u1,NOSE,-S2,S2,.06,.16);
  slab(1,FRONT[1],FLY[1]);slab(2,FRONT[2],FLY[2]);slab(3,FRONT[3],FLY[3]);
  /* glass façades towards the vault (stepping back), with mullions every 1.8 m and planted terraces */
  for(let f=0;f<3;f++){const par=LV[f],y0=FLY[f]+(f?0:.16),y1=FLY[f+1]-SLAB,u=FACADE[f],g=gb(par,'glass',null,false,true);
   quad(g,WP(a,u,-S2,y0),WP(a,u,S2,y0),WP(a,u,S2,y1),WP(a,u,-S2,y1),V().subVectors(WP(a,u-1,0,0),WP(a,u,0,0)));
   for(let s=-S2;s<=S2+1e-6;s+=1.8)ai(par,'frame',a,u,s,(y0+y1)/2,.08,y1-y0,.12,0x3a3f45);ai(par,'frame',a,u,0,y0+2.8,.08,.08,2*S2,0x3a3f45);ai(par,'frame',a,u,0,y1-.05,.1,.1,2*S2,0x3a3f45);
   if(f===0)for(const s of[-.9,.9])ai(par,'frame',a,u-.02,s,y0+1.25,.05,2.5,1.7,0x2b2f36);
   /* the terrace in front of the next floor up: planter, shrubs and trailing green */
   const pu=FRONT[f+1],py=FLY[f+1],pp=LV[f+1];ai(pp,'container',a,pu+.4,0,py+.3,.7,.6,2*S2,0x6d655a);for(let s=-S2+.5;s<S2;s+=.9){ai(pp,'canopy',a,pu+.4,s,py+.75,.42,.38,.42,pick([C.leaf,C.leaf2,C.leaf3]));if(R()<.55){ai(pp,'canopy',a,pu-.12,s,py-.35,.22,.45,.3,C.leaf2);ai(pp,'canopy',a,pu-.14,s+.15,py-.95,.16,.4,.2,C.leaf3)}}}
  /* linear lights under every slab */
  for(let f=0;f<3;f++){const yc=FLY[f+1]-SLAB-.03;for(let s2=-8.4;s2<=8.4;s2+=2.4)ai(LV[f],'container',a,(FACADE[f]+u1)/2,s2,yc,u1-FACADE[f]-1.2,.04,.12,0xf7f4ea)}
  /* glass balustrades: front edge of the top floor, edges onto the entrance hall, the stair void */
  for(let f=1;f<4;f++){const par=LV[f],y=FLY[f];ai(par,'balu',a,u1-.03,0,y+.55,.03,1.1,2*S2,null);ai(par,'steel',a,u1-.03,0,y+1.1,.05,.05,2*S2,null)}
  ai(L3,'balu',a,FRONT[3]+.85,0,FLY[3]+.55,.03,1.1,2*S2,null);
  /* the core: a concrete lift shaft and an open steel stair in a glass-edged void */
  abox(gC,a,CORE.lu0,CORE.lu1,CORE.ls0,CORE.ls1,.16,CORE.top);for(let f=0;f<4;f++)ai(LV[f],'frame',a,CORE.lu0-.03,(CORE.ls0+CORE.ls1)/2,FLY[f]+(f?0:.16)+1.1,.04,2.2,1.1,0x9aa2a8);
  const LF=[0,1,2].map(f=>{const y0=FLY[f]+(f?0:.16),y1=FLY[f+1];return Math.round((y1-y0)/.18/2)*.3});
  for(let f=0;f<3;f++){const y0=FLY[f]+(f?0:.16),y1=FLY[f+1],n=Math.round((y1-y0)/.18/2)*2,rs=(y1-y0)/n,half=n/2,g=.3,Lf=half*g,uL=54.6,par=LV[f];
   const sA=[CORE.s0+.05,.45],sB=[.55,CORE.s1-.05];
   for(let i=0;i<half;i++){const uu=uL-Lf+i*g+g/2;ai(par,'timber',a,uu,(sA[0]+sA[1])/2,y0+(i+1)*rs-.03,g+.02,.06,sA[1]-sA[0],null);ai(par,'timber',a,uL-i*g-g/2,(sB[0]+sB[1])/2,y0+(half+i+1)*rs-.03,g+.02,.06,sB[1]-sB[0],null)}
   const gS=gb(par,'steel','0x6a6d71',true);abox(gS,a,uL,CORE.u1,CORE.s0,CORE.s1,y0+half*rs-.25,y0+half*rs);
   const ym=y0+half*rs;for(const s of[sA[0],.5])beam(gS,WP(a,uL-Lf,s,y0),WP(a,uL,s,ym),V(0,1,0),.06,.3);for(const s of[.5,sB[1]])beam(gS,WP(a,uL,s,ym),WP(a,uL-Lf,s,y1),V(0,1,0),.06,.3);
   {const gBa=gb(par,'balu',null,false),o=V().subVectors(WP(a,0,1,0),WP(a,0,0,0));quad(gBa,WP(a,uL-Lf,.5,y0+.05),WP(a,uL,.5,ym+.05),WP(a,uL,.5,ym+1.05),WP(a,uL-Lf,.5,y0+1.05),o);quad(gBa,WP(a,uL,.5,ym+.05),WP(a,uL-Lf,.5,y1+.05),WP(a,uL-Lf,.5,y1+1.05),WP(a,uL,.5,ym+1.05),o)}
   /* landing at the top of this run: beside the arriving flight, and up to the start of the next */
   const gL=gb(LV[f+1],'slab',null,true);abox(gL,a,CORE.u0,f<2?uL-LF[f+1]:CORE.u1,CORE.s0,.5,y1-SLAB,y1);abox(gL,a,CORE.u0,uL-Lf,.5,CORE.s1,y1-SLAB,y1)}
  for(let f=1;f<4;f++)ai(LV[f],'balu',a,(CORE.u0+CORE.u1)/2,CORE.s0-.02,FLY[f]+.55,CORE.u1-CORE.u0,1.1,.03,null);
  /* ---- floor 0: potting hall, growth chambers ---- */
  {const p=L0,y=.16;for(const s of[-8.4,-5.2,6.2,9.2]){ai(p,'steel',a,44.2,s,y+.9,5.4,.05,1.2,C.stain);ai(p,'container',a,44.2,s,y+.3,5.2,.04,1.1,0x9aa2a8);for(const uu of[41.7,46.7])for(const ss of[-.5,.5])ai(p,'steel',a,uu,s+ss,y+.45,.05,.9,.05,null);
    for(let k=0;k<12;k++){ai(p,'body',a,42+k*.42,s+(R()-.5)*.6,y+.98,.16,.14,.16,C.terra);ai(p,'head',a,42+k*.42,s+(R()-.5)*.6,y+1.12,.12,.12,.12,pick([C.leaf,C.leaf3]))}}
   for(const [s0,s1] of[[-10.7,-8.9],[8.9,10.7]])for(let k=0;k<3;k++){const uu=48.8+k*2.4;ai(p,'partition',a,uu,(s0+s1)/2,y+1.3,2.2,2.6,1.8,0xf2f0ea);ai(p,'container',a,uu,s0<0?s1+.01:s0-.01,y+1.5,1.2,.9,.02,C.led);ai(p,'frame',a,uu+.7,s0<0?s1+.02:s0-.02,y+1.1,.6,2.1,.02,0x9aa2a8)}
   for(let k=0;k<5;k++){const uu=41.5+k*1.6,ss=-1.2+(k%2)*1.4;ai(p,'steel',a,uu,ss,y+1,.6,2,1.3,null);for(let t=0;t<4;t++)ai(p,'container',a,uu,ss,y+.3+t*.5,.62,.04,1.32,0x5f8a4a)}
   ai(p,'partition',a,53.6,3.6,y+1.4,4,2.8,2.4,0xf2f0ea);ai(p,'frame',a,51.7,3.6,y+1.05,.03,2.1,.9,0x9aa2a8);
   for(let k=0;k<3;k++)ai(p,'container',a,53+k*.9,-6,y+.45,.8,.9,1,0x6d655a);ai(p,'steel',a,52.4,6.5,y+.45,2,.9,.7,C.stain);
   for(let i=0;i<4;i++)person(a,41.5+R()*6,-7+R()*14,y,p,{stand:true,col:0xf2f2ee})}
  /* ---- floor 6: wet labs ---- */
  {const p=L1,y=FLY[1];for(const s of[-8.6,-5,6.6]){const uc=45.6;ai(p,'container',a,uc,s,y+.45,4.2,.9,1.5,0xe6e2da);ai(p,'container',a,uc,s,y+.92,4.3,.04,1.6,0x2b2f36);
    for(const uu of[uc-1.9,uc+1.9])for(const ss of[-.3,.3])ai(p,'steel',a,uu,s+ss,y+1.6,.04,1.3,.04,null);ai(p,'balu',a,uc,s,y+1.75,4,.02,.5,null);ai(p,'balu',a,uc,s,y+2.2,4,.02,.5,null);
    for(let k=0;k<10;k++)ai(p,'body',a,uc-1.8+k*.4,s+(R()-.5)*.3,y+1.84,.08,.18,.08,pick([0xf2f2ee,0x9ac4d8,0xe8b24a]));ai(p,'container',a,uc+1.4,s+.4,y+.95,.5,.02,.35,0x9aa2a8);
    for(const ss of[-1.05,1.05])for(const uu of[uc-1.2,uc,uc+1.2]){ai(p,'body',a,uu,s+ss,y+.35,.36,.06,.36,0x2b2f36);ai(p,'steel',a,uu,s+ss,y+.17,.04,.34,.04,null)}}
   for(const sd of[-1,1]){ai(p,'container',a,47,sd*10.25,y+.45,7.6,.9,.75,0xe6e2da);ai(p,'container',a,47,sd*10.25,y+.92,7.7,.04,.8,0x2b2f36);ai(p,'container',a,47,sd*10.55,y+1.8,7.6,.7,.3,0xf2f0ea)}
   for(let k=0;k<2;k++){const uu=52.6+k*1.6;ai(p,'container',a,uu,-10.05,y+1.25,1.5,2.5,1.1,0xd8dde0);ai(p,'balu',a,uu,-9.48,y+1.4,1.3,.9,.02,null);ai(p,'container',a,uu,-10.05,y+2.55,1.5,.1,1.1,0x9aa2a8)}
   for(let k=0;k<2;k++){ai(p,'container',a,53.4+k*1.3,7.4,y+1,1.1,2,.8,0xf2f0ea)}
   for(let i=0;i<6;i++)person(a,43+R()*6,(R()<.5?-1:1)*(3+R()*6),y,p,{stand:true,col:0xf2f2ee})}
  /* ---- floor 10.2: offices and dry labs ---- */
  {const p=L2,y=FLY[2];const desk=(uu,ss,rot)=>{ai(p,'timber',a,uu,ss,y+.74,1.6,.04,.8,null,rot);for(const du of[-.75,.75])ai(p,'steel',a,uu+du,ss,y+.37,.04,.72,.7,null,rot);
    ai(p,'container',a,uu,ss+(rot?0:.2),y+1.06,.56,.34,.03,0x1e2934,rot);ai(p,'steel',a,uu,ss+(rot?0:.24),y+.85,.05,.2,.05,null,rot);
    ai(p,'container',a,uu,ss-.55,y+.46,.5,.06,.5,0x2b2f36,rot);ai(p,'container',a,uu,ss-.78,y+.78,.5,.6,.06,0x2b2f36,rot);ai(p,'steel',a,uu,ss-.55,y+.22,.06,.44,.06,null,rot)};
   for(let k=0;k<3;k++)for(const ss of[-8.2,-6.4])desk(43.9+k*1.7,ss,0);for(let k=0;k<3;k++)desk(43.9+k*1.7,-3.6,0);
   ai(p,'timber',a,45,7.6,y+.74,4,.05,1.4,null);ai(p,'steel',a,45,7.6,y+.37,.12,.72,.12,null);for(let k=0;k<4;k++)for(const sd of[-1,1]){ai(p,'container',a,43.5+k,7.6+sd*1,y+.46,.48,.06,.48,C.red);ai(p,'container',a,43.5+k,7.6+sd*1.22,y+.75,.48,.55,.06,C.red)}
   for(let k=0;k<4;k++)ai(p,'container',a,52.6+k*.9,10.4,y+1.1,.85,2.2,.4,0xc89a62);for(let k=0;k<4;k++)for(let t=0;t<5;t++)ai(p,'container',a,52.6+k*.9,10.18,y+.3+t*.42,.8,.32,.02,pick([C.red,C.blue,0xe8b24a,0x3f5e3c,0xd9d4cb]));
   ai(p,'container',a,44.4,2.6,y+.3,2.2,.6,.9,0x5b6b78);ai(p,'container',a,44.4,3.1,y+.65,2.2,.7,.2,0x5b6b78);ai(p,'container',a,46,3.6,y+.25,.8,.5,.8,0xc89a62);
   for(let i=0;i<7;i++)person(a,43+R()*7,-9+R()*18,y,p,{sit:i<4})}
  /* ---- floor 14.4: the research greenhouse, inside the arm's roof ---- */
  {const p=L3,y=FLY[3];const bench=(uu0,uu1,s0,s1)=>{const uc=(uu0+uu1)/2,sc=(s0+s1)/2,du=uu1-uu0,ds=s1-s0;ai(p,'steel',a,uc,sc,y+.85,du,.06,ds,C.alu);ai(p,'container',a,uc,sc,y+.92,du-.1,.08,ds-.1,0x6d655a);
    for(const ee of[[-1,-1],[1,-1],[-1,1],[1,1]])ai(p,'steel',a,uc+ee[0]*(du/2-.1),sc+ee[1]*(ds/2-.1),y+.42,.05,.84,.05,null);
    for(let uu=uu0+.25;uu<uu1-.1;uu+=.42)for(let ss=s0+.25;ss<s1-.1;ss+=.42){const r=R();if(r<.5)ai(p,'head',a,uu,ss,y+1.08,.15,.12+R()*.08,.15,pick([C.leaf,C.leaf3,0x7d9a46]));else ai(p,'reed',a,uu,ss,y+1.15,.2,.32+R()*.2,.2,pick([C.leaf,0x5f8a4a,0x8a9a5c]))}
    /* grow lights hung from the arch */ai(p,'container',a,uc,sc,y+3.4,du-.4,.06,.14,C.led);ai(p,'frame',a,uc,sc,y+3.47,du-.3,.06,.18,0x6a6d71);for(const du2 of[-du/2+.3,du/2-.3])ai(p,'steel',a,uc+du2,sc,(y+3.5+yIn(uc,sc))/2,.015,yIn(uc,sc)-y-3.5,.015,null)};
   for(const [s0,s1] of[[-9.6,-6.4],[-5.2,-2],[2,5.2],[6.4,9.6]]){bench(43.4,47,s0,s1);if(!(s0===2))bench(48.2,51.4,s0,s1)}
   /* glass compartments: partitions shaped to the arch, with a door */
   for(const up of[47.6,51.8]){const g=gb(p,'balu',null,false),o=[];for(let s=-S2;s<=S2+1e-6;s+=S2/10)o.push([s,Math.min(yIn(up,s)-.15,y+9)]);const c0=WP(a,up,0,y),out=V().subVectors(WP(a,up+1,0,0),WP(a,up,0,0));
    for(let k=0;k<o.length-1;k++)quad(g,WP(a,up,o[k][0],y),WP(a,up,o[k+1][0],y),WP(a,up,o[k+1][0],o[k+1][1]),WP(a,up,o[k][0],o[k][1]),out);
    for(let s=-S2+1.2;s<S2;s+=2.4)ai(p,'frame',a,up,s,(y+Math.min(yIn(up,s),y+9))/2,.05,Math.min(yIn(up,s),y+9)-y,.06,0x9aa2a8);ai(p,'frame',a,up-.02,-.6,y+1.15,.04,2.3,1.2,0x3d5a6e)}
   /* research office beyond the last screen */
   for(let k=0;k<3;k++){const uu=53+k*.95;ai(p,'timber',a,uu,-7.6,y+.74,.8,.04,1.6,null);ai(p,'container',a,uu,-7,y+1.05,.03,.34,.56,0x1e2934);ai(p,'container',a,uu-.5,-7.8,y+.46,.48,.06,.48,0x2b2f36)}
   ai(p,'container',a,55.4,7.2,y+1,.5,2,3.2,0xc89a62);
   for(let i=0;i<6;i++)person(a,43+R()*8,(R()<.5?-1:1)*(1+R()*8),y,p,{stand:i<4,col:i<3?0xf2f2ee:undefined})}
  /* ---- the entrance hall ---- */
  {const p=L0,y=.16;ai(p,'timber',a,57.6,0,y+.55,1.2,1.1,5,null);ai(p,'container',a,57.6,0,y+1.12,1.4,.04,5.2,0xe9e2d4);ai(p,'container',a,58.6,-5,y+1.4,.1,2.8,1.8,0x1e2934);
   for(const s of[-8.4,7.6])for(let k=0;k<2;k++)aa('bench_timber',a,58.6+k*2.2,s,y,0,1,0xb37b4a,p);
   for(let k=0;k<3;k++)aa('cafe_set',a,59+k*1.4,4.4+(k%2),y,R()*6,1,0x2b2f36,p);ai(p,'container',a,56.6,8,y+.55,1.2,1.1,3,0xc89a62);
   for(let s=-9;s<=9;s+=3)aa('planter_box',a,61.2,s,y,0,.6,0x6d655a,p)===false||ai(p,'canopy',a,61.2,s,y+1.4,.5,.5,.5,C.leaf);
   for(let i=0;i<8;i++)person(a,56.6+R()*5,-9+R()*18,y,p);person(a,57,1.2,y,p,{stand:true,ry:a.ry-PI/2})}
  /* outside: bikes and a bench at each entrance */
  for(let k=0;k<5;k++)aa('bike_rack',a,NOSE+6+k*2.8,-7,0.06,PI/2,1,0x8b95a0);for(let k=0;k<8;k++)aa('bicycle',a,NOSE+5.6+k*1.6,-6.7,.06,PI/2,1,pick([0x2b2f36,0x3d5a6e,0x8a3a2a]));
  for(let i=0;i<5;i++)person(a,NOSE+2+R()*20,(R()-.5)*5,.12,M.L.land);
 }
 /* ---------------------------------------------------------------- the seed tower */
 function tower(){
  const r=TW.r,top=22;
  const gl=mesh(L4,new T.CylinderGeometry(r,r,top,48,1,true),'glass');gl.position.y=top/2;skin(gl);
  for(let i=0;i<36;i++){const t=i/36*2*PI;inst(L4,'frame',Math.cos(t)*(r+.03),top/2,-Math.sin(t)*(r+.03),.12,top,.06,t,0xd6dadd)}
  const ringL=(y,par)=>{const g=gb(par,'concrete','0xd8d4cc',true);const pts=circ(r+.06,48);for(let i=0;i<48;i++){const [x0,z0]=pts[i],[x1,z1]=pts[(i+1)%48];beam(g,V(x0,y,z0),V(x1,y,z1),V(x0,0,z0),.4,.36)}};
  const slabs=[[.16,L0],[6,L1],[10,L1],[14,L2],[18,L3],[22,L3]];for(const [y,par] of slabs){prism(par,'slab',circ(r,48),y-.35,y,{holes:[circ(3.75,32)]});ringL(y-.18,par)}
  prism(L0,'concrete',circ(r,48),-6.4,-6,{holes:[circ(2.2,24)]});{const g=gb(L0,'concrete',null,true),pts=circ(r+.2,48);for(let i=0;i<48;i++){const [x0,z0]=pts[i],[x1,z1]=pts[(i+1)%48];quad(g,V(x0,-6.4,z0),V(x1,-6.4,z1),V(x1,-.02,z1),V(x0,-.02,z0),V(-(x0+x1),0,-(z0+z1)))}}
  const core=mesh(L0,new T.CylinderGeometry(2.2,2.2,31.6,28),'concrete',{use:'c:0xcfcac0'});core.position.y=-6+15.8;core.userData.edge=true;
  /* the spiral stair round the core, all the way up */
  {const n=Math.round(28/.18),g=gb(L0,'steel','0x6a6d71',true);let prev=null;for(let i=0;i<n;i++){const y=-6+(i+1)*28/n,th=i*2*PI/18,par=y<6?L0:y<14?L1:y<18?L2:L3;
    inst(par,'timber',Math.cos(th)*2.95,y-.03,-Math.sin(th)*2.95,1.3,.06,.55,th,null);const pt=V(Math.cos(th)*3.62,y+1,-Math.sin(th)*3.62);if(prev)beam(g,prev,pt,V(0,1,0),.05,.05);if(i%3===0)inst(par,'steel',pt.x,pt.y-.5,pt.z,.03,1,.03,0,null);prev=pt}}
  /* the glass dome: eight meridians and three rings */
  const dm=mesh(L4,new T.SphereGeometry(r,40,12,0,2*PI,0,PI/2),'glass');dm.position.y=top;skin(dm);
  {const g=gb(L4,'steel','0xe6e9ea',true);for(let m=0;m<8;m++){const ph=m/8*2*PI;let prev=null;for(let k=0;k<=10;k++){const t=k/10*PI/2,p=V(Math.cos(ph)*Math.cos(t)*(r-.15),top+Math.sin(t)*(r-.15),-Math.sin(ph)*Math.cos(t)*(r-.15));if(prev)beam(g,prev,p,V(p.x,p.y-top,p.z),.18,.26);prev=p}}
   for(const t of[PI/8,PI/4,3*PI/8]){let prev=null;for(let k=0;k<=32;k++){const ph=k/32*2*PI,p=V(Math.cos(ph)*Math.cos(t)*(r-.15),top+Math.sin(t)*(r-.15),-Math.sin(ph)*Math.cos(t)*(r-.15));if(prev)beam(g,prev,p,V(p.x,p.y-top,p.z),.12,.18);prev=p}}
   const oc=mesh(L4,new T.CylinderGeometry(.9,.9,.5,16),'steel');oc.position.y=top+r-.1}
  /* doors at the foot, one to each arm */
  for(const a of ARMS){const d=V().copy(WP(a,0,0,0));d.y=0;d.normalize();const ry=Math.atan2(d.x,d.z);inst(L0,'frame',d.x*(r+.06),1.3,d.z*(r+.06),2.4,2.6,.12,ry,0x2b2f36)}
  /* -6 · the seed bank: mobile shelving in a cold room */
  {const p=L0,y=-6;for(let x=-5.6;x<=5.6;x+=1.1){if(Math.abs(x)<2.8)continue;const hz=Math.sqrt(Math.max(0,(r-.6)**2-x*x));inst(p,'container',x,y+1.25,0,.55,2.5,2*hz,0,0xd8dde0);for(let t=0;t<6;t++)inst(p,'container',x,y+.3+t*.4,0,.57,.03,2*hz-.1,0,0x9aa2a8)}
   for(let i=0;i<2;i++)personW(-4+i*8,1.5,y,p,{stand:true,col:0xf2f2ee})}
  /* 0 · foyer */
  {const p=L0,y=0;inst(p,'timber',0,.55,4.6,3.6,1.1,.8,0,null);inst(p,'container',0,1.12,4.6,3.8,.04,1,0,0xe9e2d4);for(let i=0;i<5;i++)personW(-5+R()*10,(R()-.5)*10,y,p);
   for(const t of[.6,2.2,3.8,5.4]){inst(p,'timber',Math.cos(t)*5.6,.25,-Math.sin(t)*5.6,1.8,.45,.5,t+PI/2,null)}}
  /* 6 · exhibition: seed jars in glass cases; 10 · herbarium cabinets */
  {for(let i=0;i<8;i++){const t=i/8*2*PI+.2,x=Math.cos(t)*5.4,z=-Math.sin(t)*5.4;inst(L1,'container',x,6.5,z,1,1,.6,t+PI/2,0xe9e2d4);inst(L1,'balu',x,7.3,z,1,.6,.6,t+PI/2,null);for(let k=0;k<4;k++)inst(L1,'body',x+(k-1.5)*.2*Math.sin(t),7.15,z+(k-1.5)*.2*Math.cos(t),.12,.22,.12,0,pick([0xe8b24a,0xc4532f,0x8a6e4f,0xd9d4cb]))}
   for(let i=0;i<4;i++)personW(-4+R()*8,(R()-.5)*8,6,L1);
   for(let i=0;i<12;i++){const t=i/12*2*PI,x=Math.cos(t)*5.9,z=-Math.sin(t)*5.9;inst(L1,'container',x,11.1,z,1.6,2.2,.7,t+PI/2,0xd8c9a8)}inst(L1,'timber',0,10.8,-5,2.4,.05,1,0,null);personW(1,-4.6,10,L1,{stand:true})}
  /* 14 · library; 18 · seminar; 22 · reading room under the dome */
  {for(let i=0;i<10;i++){const t=i/10*2*PI,x=Math.cos(t)*5.3,z=-Math.sin(t)*5.3;inst(L2,'container',x,15.1,z,.45,2.2,2.2,t,0xc89a62);for(let k=0;k<5;k++)inst(L2,'container',x+Math.cos(t)*.24,14.4+k*.4,z-Math.sin(t)*.24,.02,.3,2,t,pick([C.red,C.blue,0xe8b24a,0x3f5e3c]))}
   for(let i=0;i<4;i++)personW(-3+R()*6,(R()-.5)*6,14,L2);
   for(let i=0;i<10;i++){const t=i/10*2*PI,x=Math.cos(t)*5,z=-Math.sin(t)*5;inst(L3,'timber',x,18.74,z,1.2,.04,.6,t+PI/2,null);inst(L3,'container',x*1.12,18.46,z*1.12,.45,.06,.45,t,C.red);if(i<7)personW(x*1.12,z*1.12,18,L3,{stand:false,ry:t})}
   for(let i=0;i<12;i++){const t=i/12*2*PI,x=Math.cos(t)*6.1,z=-Math.sin(t)*6.1;inst(L3,'timber',x,22.74,z,1.4,.04,.6,t+PI/2,null);inst(L3,'steel',x,23.1,z,.03,.7,.03,0,null);inst(L3,'head',x,23.45,z,.12,.08,.12,0,0xffe7b0);inst(L3,'container',x*.86,22.46,z*.86,.45,.06,.45,t,0x5b6b78)}
   for(let i=0;i<5;i++)personW(-3+R()*6,(R()-.5)*6,22,L3)}
 }
 /* ---------------------------------------------------------------- the court and its glazed cloister */
 function court(){
  const c=CT,w=CLW,ci=c-w;
  const gLawn=gb(L0,'lawn',null,false),gSt=gb(L0,'stone','0xd2ccc0',false);
  prism(L0,'lawn',[[-ci,-ci],[ci,-ci],[ci,ci],[-ci,ci]],.06,.16,{holes:[circ(9.4,48)],edge:false});prism(L0,'stone',circ(9.4,48),.16,.2,{holes:[circ(TW.r,48)],use:'c:0xd2ccc0',edge:false});
  for(const a of ARMS){const p=WP(a,-.5,0,0),d=V(p.x,0,p.z).normalize(),L=V(p.x,0,p.z).length()-9.4,m=V(d.x*(9.4+L/2),.18,d.z*(9.4+L/2));cube(gSt,m,L,.04,2.4,Math.atan2(-d.z,d.x))}
  /* cloister: a covered glass walk round all four sides, green roof */
  const gR=gb(L0,'slab',null,true),gG=gb(L0,'lawn',null,false),gGl=gb(L0,'glass',null,false,true);
  for(const [x,z,ww,dd] of[[0,-(c-w/2),2*c,w],[0,c-w/2,2*c,w],[-(c-w/2),0,w,2*ci],[c-w/2,0,w,2*ci]]){cube(gR,V(x,CLH-.15,z),ww,.3,dd);cube(gG,V(x,CLH+.05,z),ww-.2,.1,dd-.2);cube(gSt,V(x,.14,z),ww,.06,dd)}
  for(const sd of[-1,1]){const y0=.17,y1=CLH-.3;quad(gGl,V(-ci,y0,sd*ci),V(ci,y0,sd*ci),V(ci,y1,sd*ci),V(-ci,y1,sd*ci),V(0,0,-sd));quad(gGl,V(sd*ci,y0,-ci),V(sd*ci,y0,ci),V(sd*ci,y1,ci),V(sd*ci,y1,-ci),V(-sd,0,0));
   for(let t=-ci;t<=ci+1e-6;t+=2.4){inst(L0,'frame',t,(y0+y1)/2,sd*ci,.08,y1-y0,.1,0,0x3a3f45);inst(L0,'frame',sd*ci,(y0+y1)/2,t,.1,y1-y0,.08,0,0x3a3f45)}}
  for(const [x,z] of[[-8,8],[8.5,-8],[8.5,8.5],[-8.5,-8.5]])asset(R()<.5?'tree_cherry':'tree_maple',x,.16,z,R()*6,.62,0x6f8a46,L0);
  for(const [x,z,ry] of[[-9.8,3.4,PI/2],[9.8,-3.4,-PI/2],[3.4,9.8,0],[-3.4,-9.8,PI]])asset('bench_timber',x,.16,z,ry,1,0xb37b4a,L0);
  for(let i=0;i<10;i++){const t=R()*2*PI,rr=8+R()*2.5;personW(Math.cos(t)*rr,Math.sin(t)*rr,.16,L0)}
  for(let i=0;i<6;i++){const sd=R()<.5?-1:1,t=(R()-.5)*2*ci;R()<.5?personW(t,sd*(c-w/2),.16,L0):personW(sd*(c-w/2),t,.16,L0)}
 }
 /* ---------------------------------------------------------------- the science campus, Sölvegatan, the test plots */
 function context(){
  if(M.noCtx)return;
  /* Sölvegatan, north of the site */
  const ZR=-104,RW=12;box(CX,'road',0,.04,ZR,700,.12,RW,{edge:false,plain:true});for(let x=-340;x<340;x+=9)inst(CX,'paint',x,.106,ZR,3,.01,.14,0,0xf3ebd9);
  for(const sd of[-1,1]){box(CX,'stucco',0,.07,ZR+sd*(RW/2+1.15),700,.14,2.3,{use:0x4e5256,edge:false});box(CX,'kerb',0,.09,ZR+sd*(RW/2+.07),700,.18,.14,{edge:false,plain:true});box(CX,'site',0,.1,ZR+sd*(RW/2+4.3),700,.2,4,{edge:false,plain:true})}
  for(let x=-320;x<330;x+=28)asset(pick(['car_hatchback','car_sedan','car_estate','van','car_compact_ev']),x+R()*8,.1,ZR+(R()<.5?-1.8:1.8),R()<.5?0:PI,1,pick([0xe9e6df,0x2b2f36,0x9aa2a8,0x7a2e2a,0x31476b]));
  for(let x=-320;x<330;x+=24)asset('cyclist',x+R()*10,.14,ZR+(R()<.5?-1:1)*(RW/2+1.15),R()<.5?PI/2:-PI/2,1,pick([0x2b2f36,0x3d5a6e,0x8a3a2a]));
  for(let x=-300;x<310;x+=40)asset('lamp_street',x,.2,ZR+RW/2+3.4,PI/2,1);asset('bus_city',-30,.1,ZR+2.4,0,1,0xe8b24a);asset('bus_shelter',-30,.2,ZR+RW/2+3.6,0,1,0x8b95a0);
  /* campus buildings: labs and lecture halls, brick, concrete and glass */
  const win=(x0,x1,z,y0,fl,fh,nx)=>{for(let f=0;f<fl;f++)for(let x=x0+2;x<x1-1;x+=3)inst(CX,'win',x,y0+f*fh+1.7,z+nx*.06,1.6,1.8,.1,0,null)};
  const blocks=[[-150,-90,-118,-170,22,'brick',0xa65a3f],[-80,-20,-118,-150,16,'concrete',null],[-10,60,-118,-176,26,'facade',0xe9e2d4],[72,132,-118,-158,18,'brick',0xb4583a],[142,200,-118,-168,14,'concrete',null],[-230,-162,-118,-160,20,'facade',0xd8cdb0]];
  for(const [x0,x1,z0,z1,h,role,col] of blocks){box(CX,role,(x0+x1)/2,h/2,(z0+z1)/2,x1-x0,h,Math.abs(z1-z0),{use:col!=null?'c:'+col:undefined});box(CX,'roof',(x0+x1)/2,h+.2,(z0+z1)/2,x1-x0+.3,.4,Math.abs(z1-z0)+.3,{edge:false});
   win(x0,x1,z0+.0,0,Math.floor(h/3.6),3.6,1);box(CX,'site',(x0+x1)/2,.08,z0+3,x1-x0,.16,6,{edge:false,plain:true})}
  /* existing botanical test plots: east and south of the site */
  const plots=(x0,x1,z0,z1,n,alongX)=>{const cols=[0x8a9a5c,0xa3a052,0x6e8957,0xc9b46a,0x7d9a46,0x9c8f5a,0xb7a35e];for(let i=0;i<n;i++){const t0=i/n,t1=(i+.86)/n;
   if(alongX){const xa=x0+(x1-x0)*t0,xb=x0+(x1-x0)*t1,c=pick(cols);box(CX,'field',(xa+xb)/2,.08,(z0+z1)/2,xb-xa,.06,z1-z0,{use:c,edge:false,plain:true});for(let x=xa+.6;x<xb-.3;x+=1)inst(CX,'field',x,.13,(z0+z1)/2,.35,.05,z1-z0-1,0,0x5d7a3c)}
   else{const za=z0+(z1-z0)*t0,zb=z0+(z1-z0)*t1,c=pick(cols);box(CX,'field',(x0+x1)/2,.08,(za+zb)/2,x1-x0,.06,zb-za,{use:c,edge:false,plain:true});for(let z=za+.6;z<zb-.3;z+=1)inst(CX,'field',(x0+x1)/2,.13,z,x1-x0-1,.05,.35,0,0x5d7a3c)}}};
  plots(98,140,-80,80,7,false);plots(-120,120,92,134,16,true);
  /* the gardeners' shed and glasshouse yard by the plots */box(CX,'timber',150,2,0,10,4,16,{});box(CX,'roof',150,4.3,0,10.6,.4,16.6,{edge:false});
  /* a car park to the west, bikes, a few trees */
  box(CX,'road',-118,.05,-10,34,.12,60,{edge:false,plain:true});for(let k=0;k<11;k++)for(const sd of[-1,1]){if(R()<.3)continue;asset(pick(['car_hatchback','car_sedan','car_estate','car_suv','car_compact_ev']),-118+sd*9,.11,-34+k*4.8,PI/2*sd,1,pick([0xe9e6df,0x2b2f36,0x9aa2a8,0x7a2e2a,0x31476b]))}
  for(let k=0;k<22;k++)inst(CX,'paint',-118+(k%2?9:-9),.116,-36.4+((k/2)|0)*4.8,5,.01,.1,0,0xf3ebd9);
  for(const [x,z] of[[-96,-60],[-140,40],[-60,96],[60,-92],[-36,-94],[88,96],[110,-96],[-100,70],[96,-56],[-150,-70]])asset(pick(['tree_oak','tree_lime','tree_birch']),x,.06,z,R()*6,.9,0x6f8a46);
  for(let i=0;i<26;i++)personW(-90+R()*180,ZR+RW/2+3+R()*3,.2,M.L.land);
 }
 /* ---------------------------------------------------------------- floors, footprints, labels */
 function meta(){
  const armA=Math.round(40*22),houseA=Math.round(16*21.6);
  L0.userData.info={t:'Ground · four climates, four potting halls, the court',s:'±0.0 · 3,520 m² of glasshouse floor'};
  L0.userData.fl={name:'Ground',lv:0,y:.16,area:4*armA+4*houseA+4*130+700,fg:L0,rooms:[...ARMS.map(a=>({nm:a.name+' vault',use:'green',ar:armA,local:WP(a,20,0,1.4)})),...ARMS.map(a=>({nm:'Potting hall and growth chambers',use:'work',ar:houseA,local:WP(a,48,-6,1.4)})),...ARMS.map(a=>({nm:'Entrance hall',use:'civic',ar:130,local:WP(a,59,0,1.4)})),{nm:'Seed tower foyer',use:'culture',ar:110,local:V(0,1.4,0)},{nm:'The court',use:'green',ar:500,local:V(-8,1.4,0)}]};
  L1.userData.info={t:'+6.0 · canopy walks, bridges, wet labs',s:'four 40 m walks, four bridges to the tower'};
  L1.userData.fl={name:'+6.0',lv:1,y:6,area:4*Math.round(13*21.6)+4*120+2*150,fg:L1,rooms:[...ARMS.map(a=>({nm:'Wet laboratories',use:'work',ar:Math.round(13*21.6),local:WP(a,47,-6,7.4)})),...ARMS.map(a=>({nm:'Canopy walk',use:'green',ar:120,local:WP(a,20,6.2,7.4)})),{nm:'Exhibition · seed collections',use:'culture',ar:150,local:V(0,7.4,0)},{nm:'Herbarium',use:'culture',ar:150,local:V(0,11.4,0)}]};
  L2.userData.info={t:'+10.2 · offices and dry labs',s:'four floors of 312 m², the library in the tower'};
  L2.userData.fl={name:'+10.2',lv:2,y:10.2,area:4*312+150,fg:L2,rooms:[...ARMS.map(a=>({nm:'Offices and dry labs',use:'work',ar:312,local:WP(a,47,-6,11.6)})),{nm:'Library',use:'culture',ar:150,local:V(0,15.4,0)}]};
  L3.userData.info={t:'+14.4 · research greenhouses inside the roof',s:'the top of every house is greenhouse · 4 × 280 m²'};
  L3.userData.fl={name:'+14.4',lv:3,y:14.4,area:4*280+300,fg:L3,rooms:[...ARMS.map(a=>({nm:'Research greenhouse',use:'green',ar:280,local:WP(a,46,-6,15.8)})),{nm:'Seminar room',use:'culture',ar:150,local:V(0,19.4,0)},{nm:'Reading room under the dome',use:'culture',ar:150,local:V(0,23.4,0)}]};
  L4.userData.info={t:'The roof · 64 identical arches',s:'R 11 m steel arches every 4 m, 12 m to 26 m high, flat glass'};
  L4.userData.fl={name:'Roof',lv:4,y:26,area:4*62*22,fg:L4,rooms:ARMS.map(a=>({nm:a.name+' roof',use:'green',ar:62*22,local:WP(a,30,0,hU(30)+1)}))};
  M.floorList.push(L0,L1,L2,L3,L4);
  M.fps.push(...ARMS.flatMap(a=>{const v=WP(a,20,0,0),h=WP(a,48,0,0),e=WP(a,59,0,0);return[{name:a.name+' vault',x:v.x,z:v.z,w:40,d:22,ry:a.ry,floors:1,top:hU(20),lvTop:4,kind:'vol',label:false,use:'green',y0:0,area:880},{name:a.name+' lab house',x:h.x,z:h.z,w:16,d:21.6,ry:a.ry,floors:4,top:HH,lvTop:4,kind:'vol',label:false,use:'work',y0:0,area:346},{name:a.name+' entrance hall',x:e.x,z:e.z,w:6,d:21.6,ry:a.ry,floors:1,top:HH,lvTop:4,kind:'vol',label:false,use:'civic',y0:0,area:130}]}),
   {name:'Seed tower',x:0,z:0,w:12.4,d:12.4,ry:0,floors:7,top:29,lvTop:3,kind:'vol',label:false,use:'culture',y0:-6,area:154});
  ZQ('The court',0,0,23.6,23.6);ZQ('Sölvegatan',0,-104,160,12);ZQ('Botanical test plots',119,0,40,150);ZQ('Botanical test plots',0,113,230,40);
  M.R1=100;M.cy=8;M.hk=1.1}
};
return function(p,Rr){M=K.M;R=Rr||M.R;gen();};
});
