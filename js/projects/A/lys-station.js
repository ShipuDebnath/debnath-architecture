/* Debnath Studio · Lys Station (lys-station) · project model, from the draft sketches (sketches/lys-station-c1..c6.jpg).
   A metro station in Malmö under the roof of the homepage point cloud of the old Terrace Market, made sixteen times bigger in plan:
   y = 16 + 9·(.55 sin(1.05x/16 + .35z/16) + .2 cos(1.7z/16) + .18 sin(2.2x/16)), over 172.8 × 83.2 m, 7.6–24 m high.
   The street is cut open: an island platform 10.5 m down, two tracks, four timber bridges with escalators, stairs and lifts.
   Five great glulam trees rise from the platform (the cloud's centre row), each with four arms forking to eight; a lighter row at the
   eaves carries the cantilever tips. A glass seam runs down each trough of the swell. The cloud's ten coloured stalls are pavilions
   on the square. Geometry is shared with the sketches (tools/concept-sketch/metro2/geo.js). x east along the line, z south, y up, m. */
Studio.register('lys-station',function(K){'use strict';
const {box,mesh,inst,asset,T,ZQ}=K;
let M,R;
const D2R=Math.PI/180,V=(x,y,z)=>new T.Vector3(x,y,z);
/* ---------- design geometry (identical to the sketches) ---------- */
const KS=16,Y0=16,AMP=9;
const PC=(x,z)=>3.4+.55*Math.sin(x*1.05+z*.35)+.2*Math.cos(z*1.7)+.18*Math.sin(x*2.2);
const H=(x,z)=>Y0+AMP*(PC(x/KS,z/KS)-3.4);
const RF={x0:-86.4,x1:86.4,z0:-41.6,z1:41.6},TH=.6,LT=.3;          /* roof: skin, soffit at H-TH, two lath layers of LT each */
const SLAB={x0:-96,x1:96,z0:-48,z1:48};
const CUT={x0:-74,x1:74,z0:-12,z1:12,y:-10.5,wt:.8};
const ISL={z0:-4.6,z1:4.6,y:-9.4},TRK=[-8,8];
const TREES=[-64,-32,0,32,64],EAVE=[];for(const x of[-48,-16,16,48])for(const z of[-30,30])EAVE.push([x,z]);
const BRIDGES=[-58,-26,6,38],BW=6;
const STALLC=[0xe07a4f,0xe9c25a,0x7fbf98,0x9aa8e0];
const STALLS=Array.from({length:10},(_,i)=>({x:(-5+i*1.12)*KS,z:(i%2?1.5:-1.5)*KS,c:STALLC[i%4],use:['Tickets and travel','Café','Flowers','Bike repair','Bakery','Kiosk','Shoe and key repair','Market hall','Books and papers','Information'][i]}));
const SEAMW=3;
/* the troughs of the swell, as lines across the roof: for each z, the local minimum of H near the cloud's two troughs */
const seamX=(x0,z)=>{let x=x0-.333*z;for(let it=0;it<30;it++){const d=(H(x+.05,z)-H(x-.05,z))/.1,dd=(H(x+.05,z)-2*H(x,z)+H(x-.05,z))/.0025;if(Math.abs(dd)<1e-6)break;const nx=x-d/dd;if(!isFinite(nx))break;x=Math.max(x0-30,Math.min(x0+30,nx))}return x};
const SEAMS=[-16.9,76.6];
const inSeam=(x,z)=>SEAMS.some(s=>Math.abs(x-seamX(s,z))<SEAMW);
/* ---------- merged-geometry builders (shared with the other models) ---------- */
function Geo(){return{p:[],u:[],i:[]}}
function quad(g,a,b,c,d,out){const n=g.p.length/3;for(const q of[a,b,c,d]){g.p.push(q.x,q.y,q.z)}g.u.push(0,0,1,0,1,1,0,1);
 const e1=V().subVectors(b,a),e2=V().subVectors(d,a),nn=V().crossVectors(e1,e2);if(out&&nn.dot(out)<0)g.i.push(n,n+3,n+2,n,n+2,n+1);else g.i.push(n,n+1,n+2,n,n+2,n+3)}
function beam(g,A,B,up,w,h){const t=V().subVectors(B,A),L=t.length();if(L<1e-3)return;t.normalize();const n=V().copy(up).addScaledVector(t,-up.dot(t));if(n.lengthSq()<1e-6)n.set(1,0,0);n.normalize();const b=V().crossVectors(t,n).normalize();
 const c=(P,sb,sn)=>V().copy(P).addScaledVector(b,sb*w/2).addScaledVector(n,sn*h/2);const a00=c(A,-1,-1),a10=c(A,1,-1),a11=c(A,1,1),a01=c(A,-1,1),b00=c(B,-1,-1),b10=c(B,1,-1),b11=c(B,1,1),b01=c(B,-1,1);
 const nb=V().copy(b).negate(),nn=V().copy(n).negate(),nt=V().copy(t).negate();
 quad(g,a10,b10,b11,a11,b);quad(g,a00,a01,b01,b00,nb);quad(g,a01,a11,b11,b01,n);quad(g,a00,b00,b10,a10,nn);quad(g,a00,a10,a11,a01,nt);quad(g,b00,b01,b11,b10,t)}
/* a tapered beam along a quadratic Bézier */
function arm(g,P0,P1,P2,w0,h0,w1,h1,n=8){let prev=P0;for(let i=1;i<=n;i++){const t=i/n,a=(1-t)*(1-t),b=2*(1-t)*t,c=t*t;const P=V(a*P0.x+b*P1.x+c*P2.x,a*P0.y+b*P1.y+c*P2.y,a*P0.z+b*P1.z+c*P2.z);const f=(i-.5)/n;
  const up=V().subVectors(P,prev).cross(V(0,1,0)).cross(V().subVectors(P,prev));if(up.y<0)up.negate();beam(g,prev,P,up.lengthSq()>1e-6?up.normalize():V(0,1,0),w0+(w1-w0)*f,h0+(h1-h0)*f);prev=P}}
function emit(parent,g,role,o={}){if(!g.i.length)return null;const G2=new T.BufferGeometry();G2.setAttribute('position',new T.Float32BufferAttribute(g.p,3));G2.setAttribute('uv',new T.Float32BufferAttribute(g.u,2));G2.setIndex(g.i);G2.computeVertexNormals();return mesh(parent,G2,role,{edge:false,...o})}
function prism(parent,role,pts,y0,y1,o={}){const sh=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z)));(o.holes||[]).forEach(hp=>sh.holes.push(new T.Path(hp.map(([x,z])=>new T.Vector2(x,-z)))));
 const g=new T.ExtrudeGeometry(sh,{depth:y1-y0,bevelEnabled:false,curveSegments:12});g.rotateX(-Math.PI/2);const m=mesh(parent,g,role,{edge:o.edge!==false,use:o.use});m.position.y=y0;return m}
/* a ribbon that follows the roof: polyline of [x,z], width w, at H+dy, thickness th */
function ribbon(g,pts,w,dy,th){const n=pts.length;for(let i=0;i<n-1;i++){const [xa,za]=pts[i],[xb,zb]=pts[i+1],tx=xb-xa,tz=zb-za,l=Math.hypot(tx,tz)||1,nx=-tz/l*w/2,nz=tx/l*w/2;
  const A=(x,z,d)=>V(x,H(x,z)+dy+d,z);const a0=A(xa+nx,za+nz,0),a1=A(xa-nx,za-nz,0),b0=A(xb+nx,zb+nz,0),b1=A(xb-nx,zb-nz,0),c0=A(xa+nx,za+nz,th),c1=A(xa-nx,za-nz,th),d0=A(xb+nx,zb+nz,th),d1=A(xb-nx,zb-nz,th);
  quad(g,c0,d0,d1,c1,V(0,1,0));quad(g,a0,b0,d0,c0,V(nx,0,nz));quad(g,a1,c1,d1,b1,V(-nx,0,-nz))}}
const skin=m=>{if(m){if(Array.isArray(m)){m.forEach(skin);return m}m.userData.skin=1;M.skins.push(m)}return m};
const LAT=55.6;
const SUN=(h,dec=23.44)=>{const r=D2R,Hh=(h-12)*15*r,L=LAT*r,D=dec*r;const alt=Math.asin(Math.sin(L)*Math.sin(D)+Math.cos(L)*Math.cos(D)*Math.cos(Hh));
 const az=Math.atan2(Math.sin(Hh),Math.cos(Hh)*Math.sin(L)-Math.tan(D)*Math.cos(L))/r+180;return{alt:alt/r,az}};
const SDIR=h=>{const s=SUN(h),a=s.az*D2R,e=s.alt*D2R;return[-Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)]};
const PEOPLE=['man_walk','woman_walk','man_stand','woman_stand','woman_walk_bag','man_walk_backpack','man_phone','woman_phone','child_walk','child_stand','woman_walk_2','man_walk_2'],PCOL=[0x2b2f36,0x5b6b78,0x8a3a2a,0xd9d4cb,0x3f5e3c,0x6d655a,0xc4532f,0x2f5f8d,0xe8b24a];
const people=(n,x,z,w,d,y=0,ok)=>{let k=0,t=0;while(k<n&&t<n*14){t++;const px=x+(R()-.5)*w,pz=z+(R()-.5)*d;if(ok&&!ok(px,pz))continue;asset(PEOPLE[(R()*PEOPLE.length)|0],px,y,pz,R()*6.283,1,PCOL[(R()*PCOL.length)|0]);k++}};
const gen=()=>{
 const G0=M.L.ground,CX=M.L.context;
 const mk=(lv,y0=0)=>{const g=new T.Group();g.userData.level=lv;g.userData.y0=0;g.userData.yb=y0;M.L.building.add(g);M.floors.push(g);return g};
 const L0=mk(0),L1=mk(1),L2=mk(2);
 M.sunFn=h=>{const d=SDIR(h);return d};
 /* =================== the ground, opened for the line =================== */
 {const sh=new T.Shape([new T.Vector2(-1500,-1500),new T.Vector2(1500,-1500),new T.Vector2(1500,1500),new T.Vector2(-1500,1500)]);
  const e=CUT.wt;sh.holes.push(new T.Path([[CUT.x0-e,CUT.z0-e],[CUT.x1+e,CUT.z0-e],[CUT.x1+e,CUT.z1+e],[CUT.x0-e,CUT.z1+e]].map(([x,z])=>new T.Vector2(x,-z))));
  const g=new T.ShapeGeometry(sh);g.rotateX(-Math.PI/2);mesh(G0,g,'ground',{shadow:false})}
 /* =================== L0 · the cut, the platform, the trains =================== */
 const cy=CUT.y,cl=CUT.x1-CUT.x0;
 box(L0,'concrete',0,cy-.3,0,cl+2*CUT.wt,.6,CUT.z1-CUT.z0+2*CUT.wt,{edge:false});
 for(const s of[-1,1]){const z=s*(CUT.z1+CUT.wt/2);box(L0,'concrete',0,cy/2,z,cl+2*CUT.wt,-cy,CUT.wt);
  /* board marks and a planted ledge half way down the walls */
  for(let y=cy+1.2;y<-.4;y+=1.2)inst(L0,'concrete',0,y,s*(CUT.z1+.01),cl,.04,.03,0,0xc4bfb5);
  box(L0,'concrete',0,-5.2,s*(CUT.z1-.35),cl-4,.3,.7,{edge:false});for(let x=CUT.x0+4;x<CUT.x1-4;x+=2.2)asset(R()<.5?'grass_tuft':'reeds_clump',x+R(),-5.05,s*(CUT.z1-.4),R()*6,.9,0x5d7a3c)}
 /* end walls with the tunnel mouths */
 for(const ex of[CUT.x0-CUT.wt/2,CUT.x1+CUT.wt/2]){const sx=Math.sign(ex);
  const segs=[[CUT.z0-CUT.wt,TRK[0]-3],[TRK[0]+3,TRK[1]-3],[TRK[1]+3,CUT.z1+CUT.wt]];for(const [a,b] of segs)box(L0,'concrete',ex,cy/2,(a+b)/2,CUT.wt,-cy,b-a);
  for(const t of TRK){box(L0,'concrete',ex,(cy+6.4+0)/2,t,CUT.wt,-(cy+6.4),6);
   /* the tunnel beyond: walls, vault and a dark end */
   for(const s of[-1,1])box(L0,'concrete',ex+sx*15,cy+3.2,t+s*3.15,30,6.4,.3,{edge:false});box(L0,'concrete',ex+sx*15,cy+6.55,t,30,.3,6.6,{edge:false});box(L0,'roofdark',ex+sx*29.5,cy+3.2,t,.2,6.4,6,{edge:false});
   for(let k=0;k<7;k++)inst(L0,'lamp',ex+sx*(3+k*4),cy+6.2,t,.8,.08,.2,0)}}
 /* the track: slab, plinths, rails; drainage */
 for(const t of TRK){for(const s of[-1,1]){inst(L0,'concrete',0,cy+.12,t+s*.72,cl+36,.24,.5,0,0xbdb8ae);inst(L0,'rail',0,cy+.32,t+s*.72,cl+36,.16,.08,0)}
  inst(L0,'rail',0,cy+.3,t+(t<0?-1.5:1.5),cl+36,.1,.1,0,0x9aa2a8);for(let x=CUT.x0;x<CUT.x1;x+=.65)inst(L0,'concrete',x,cy+.06,t,.24,.12,2.2,0,0xa9a49a)}
 /* the island platform */
 box(L0,'stone',0,(cy+ISL.y)/2,0,cl-8,ISL.y-cy,ISL.z1-ISL.z0,{edge:true});
 for(const s of[-1,1]){inst(L0,'paint',0,ISL.y+.012,s*(ISL.z1-.55),cl-9,.02,.4,0,0xe8c54a);
  /* platform screen doors */
  const z=s*(ISL.z1-.12);inst(L0,'frame',0,ISL.y+2.45,z,cl-10,.35,.14,0);for(let x=CUT.x0+5.5;x<CUT.x1-5.4;x+=2.6){inst(L0,'frame',x,ISL.y+1.15,z,.08,2.3,.12,0);inst(L0,'glass',x+1.3,ISL.y+1.15,z,2.45,2.2,.04,0)}
  for(let x=CUT.x0+8;x<CUT.x1-8;x+=13){inst(L0,'win',x,ISL.y+2.45,z+s*.08,1.6,.25,.02,0,0x2b6f9a)}}
 for(let x=CUT.x0+10;x<CUT.x1-10;x+=11){if(TREES.some(t=>Math.abs(t-x)<3)||BRIDGES.some(b=>x>b-4&&x<b+24))continue;asset('bench_timber',x,ISL.y,0,Math.PI/2,1);asset('bin_litter',x+2.2,ISL.y,.6,0,1)}
 for(let x=CUT.x0+14;x<CUT.x1;x+=22){inst(L0,'frame',x,ISL.y+1.3,1.6,.12,2.6,.12,0);inst(L0,'win',x,ISL.y+2.4,1.6,.12,.7,1.3,0,0x22303c)}
 /* the trains: Malmö metro red, three cars */
 const train=(x0,n,z)=>{const L=18.6;for(let k=0;k<n;k++){const xa=x0+k*(L+.6),xc=xa+L/2;inst(L0,'paint',xc,cy+2.15,z,L,2.9,2.65,0,0xc4532f);inst(L0,'steel',xc,cy+3.68,z,L-.6,.18,2.3,0);
   for(const s of[-1,1]){inst(L0,'win',xc,cy+2.55,z+s*1.335,L-1.4,1,.02,0);for(let d=0;d<3;d++)inst(L0,'frame',xa+3.3+d*6,cy+1.95,z+s*1.34,1.4,2.3,.02,0,0x8a8f96);inst(L0,'paint',xc,cy+1.25,z+s*1.335,L,.2,.02,0,0xf0ece4)}
   inst(L0,'frame',xa-.3,cy+2.1,z,.6,2.4,2.2,0,0x2b2f36);for(const w of[3,L-3])for(const s of[-1,1])inst(L0,'rail',xa+w,cy+.55,z+s*.72,1.4,.5,.12,0)}
  inst(L0,'win',x0-.05,cy+2.6,z,.05,1.2,2.2,0);inst(L0,'lamp',x0-.06,cy+1.3,z-.8,.04,.18,.35,0);inst(L0,'lamp',x0-.06,cy+1.3,z+.8,.04,.18,.35,0)};
 train(-46,3,TRK[0]);train(44,3,TRK[1]);
 /* lights along the platform, hung under the bridges and from the screen-door header */
 for(let x=CUT.x0+6;x<CUT.x1-6;x+=6)inst(L0,'lamp',x,ISL.y+2.7,0,2.4,.06,.16,0);
 /* =================== L1 · the square, the pavilions, the bridges =================== */
 const S=SLAB,ez=CUT.z1+CUT.wt,ex=CUT.x1+CUT.wt;
 for(const [x0,x1,z0,z1] of[[S.x0,S.x1,S.z0,-ez],[S.x0,S.x1,ez,S.z1],[S.x0,-ex,-ez,ez],[ex,S.x1,-ez,ez]])box(L1,'stone',(x0+x1)/2,.06,(z0+z1)/2,x1-x0,.12,z1-z0,{edge:false});
 for(const s of[-1,1])box(L1,'kerb',0,.1,s*S.z1,S.x1-S.x0,.2,.3,{edge:false});
 /* parapets of the cut: low concrete upstand, glass, oak handrail — open at the bridges */
 for(const s of[-1,1]){let a=CUT.x0-CUT.wt;const stops=[...BRIDGES.map(b=>[b-BW/2-.2,b+BW/2+.2]),[CUT.x1+CUT.wt,1e9]];for(const [b0,b1] of stops){const L=b0-a,cx=(a+b0)/2,z=s*(CUT.z1+CUT.wt/2);if(L>.5){inst(L1,'concrete',cx,.3,z,L,.6,CUT.wt,0);inst(L1,'balu',cx,1.05,z,L,.9,.04,0);inst(L1,'timber',cx,1.52,z,L,.06,.14,0)}a=b1}}
 for(const ex2 of[CUT.x0-CUT.wt/2,CUT.x1+CUT.wt/2]){inst(L1,'concrete',ex2,.3,0,CUT.wt,.6,CUT.z1-CUT.z0+2*CUT.wt,0);inst(L1,'balu',ex2,1.05,0,.04,.9,CUT.z1-CUT.z0+2*CUT.wt,0)}
 /* the bridges: glulam decks, glass sides; escalator and stair to the platform; a glass lift */
 {const gS=Geo(),gT=Geo(),gB=Geo();BRIDGES.forEach((bx,bi)=>{const bz=CUT.z1+CUT.wt+1.2;
   box(L1,'timber',bx,-.35,0,BW,.7,2*bz,{edge:true});for(const s of[-1,1]){inst(L1,'timber',bx+s*(BW/2-.6),-1.15,0,.5,.9,2*bz,0);inst(L1,'balu',bx+s*(BW/2-.03),.55,0,.04,1.1,2*bz,0);inst(L1,'timber',bx+s*(BW/2-.03),1.13,0,.14,.06,2*bz,0)}
   for(let z=-bz+1;z<bz;z+=2)inst(L1,'paint',bx,.005,z,BW-.4,.01,.04,0,0x8a6a4a);
   /* escalator down to the east, at z = -2.4 */
   const run=16.3,x0=bx+BW/2,x1=x0+run,ez2=-2.4,y0=0,y1=ISL.y;beam(gS,V(x0+1,y0-.55,ez2),V(x1-1,y1-.55,ez2),V(0,1,0),1.7,1.1);
   for(const s of[-1,1]){beam(gB,V(x0,y0+.55,ez2+s*.82),V(x1,y1+.55,ez2+s*.82),V(0,1,0),.04,1)}
   const st=Math.ceil((y0-y1)/.2);for(let k=0;k<st;k++){const f=(k+.5)/st;inst(L1,'rail',x0+run*f,y0+(y1-y0)*f+.02,ez2,run/st+.02,.06,1,0)}
   inst(L1,'steel',x0-.6,-.02,ez2,1.4,.06,1.8,0);inst(L0,'steel',x1+.8,y1+.02,ez2,1.8,.06,1.8,0);
   /* stair at z = +2.4, oak treads on steel stringers */
   for(let k=0;k<st;k++){const f=(k+.5)/st;inst(L1,'timber',x0+run*f,y0+(y1-y0)*f-.06,2.4,run/st+.03,.08,1.9,0)}for(const s of[-1,1])beam(gT,V(x0,-.3,2.4+s*1),V(x1,y1-.3,2.4+s*1),V(0,1,0),.12,.4);
   for(const s of[-1,1])beam(gB,V(x0,.55,2.4+s*1.02),V(x1,y1+.55,2.4+s*1.02),V(0,1,0),.03,.95);
   /* the lift, in a glass shaft through the bridge */
   const lz=bi%2?2.4:-2.4;for(const [dx,dz] of[[-1,-1],[1,-1],[-1,1],[1,1]])inst(L1,'frame',bx+dx*1.15,(ISL.y+4)/2,lz+dz*1.15,.12,4-ISL.y,.12,0);
   for(const s of[-1,1]){inst(L1,'glass',bx,(ISL.y+4)/2,lz+s*1.15,2.2,4-ISL.y,.03,0);inst(L1,'glass',bx+s*1.15,(ISL.y+4)/2,lz,.03,4-ISL.y,2.2,0)}inst(L1,'frame',bx,4.05,lz,2.5,.12,2.5,0);
   inst(L1,'steel',bx,.9+(R()*3),lz,2,2.4,2,0,0xbfc5cb)});
  emit(L1,gS,'steel');emit(L1,gT,'steel');emit(L1,gB,'balu')}
 for(const sx of[-1,1])box(G0,'site',sx*104.75,.03,0,17.5,.06,104,{edge:false,plain:true});
 /* the ten pavilions: the cloud's stalls, in its four colours */
 STALLS.forEach(s=>{const {x,z,c}=s,w=10,d=7,h=3.6,face=z<0?1:-1;
  box(L1,'paint',x,h+.25,z,12,.22,9,{use:c,edge:true});inst(L1,'paint',x,h+.06,z,11.6,.14,8.6,0,0xf2eee5);
  for(const [dx,dz] of[[-1,-1],[1,-1],[-1,1],[1,1]])inst(L1,'paint',x+dx*(w/2-.08),h/2+.06,z+dz*(d/2-.08),.16,h,.16,0,c);
  for(const s2 of[-1,1]){inst(L1,'glass',x,h/2+.06,z+s2*(d/2-.08),w-.3,h-.1,.04,0);inst(L1,'glass',x+s2*(w/2-.08),h/2+.06,z,.04,h-.1,d-.3,0)}
  for(let k=1;k<5;k++)for(const s2 of[-1,1])inst(L1,'paint',x-w/2+k*w/5,h/2+.06,z+s2*(d/2-.08),.08,h,.1,0,c);
  inst(L1,'timber',x,.55,z+face*1.6,w-2,1.1,.7,0);inst(L1,'timber',x,.04,z,w-.4,.08,d-.4,0);for(let k=0;k<5;k++)inst(L1,'paint',x-3.6+k*1.8,1.5+R()*.6,z-face*2.6,1.4,.9,.5,0,[0xd8cfbf,0x8a3a2a,0x3f5e3c,0x3d5a6e,0xb2823a][k]);
  inst(L1,'paint',x,2.3,z+face*(d/2+.05),3.2,.6,.06,0,c);
  if(s.use==='Café'||s.use==='Bakery')for(let k=0;k<6;k++)asset('cafe_set',x-5+k*2,.12,z+face*(d/2+2.8),R()*3,1,c);
  if(s.use==='Flowers')for(let k=0;k<8;k++)asset('shrub_flowering',x-4.5+k*1.3,.12,z+face*(d/2+1.2),R()*6,.6,[0xe07a4f,0xe9c25a,0xc46e9a][k%3])});
 /* square: bikes at the west end, benches under the roof, drinking fountains, bins */
 for(let i=0;i<10;i++){const bx=-94+i*0,bz=-40+i*8;asset('bike_rack',-91,.12,bz,Math.PI/2,1);for(let k=0;k<4;k++)asset('bicycle',-91+(k%2?.7:-.7),.12,bz-2+k*1.2,Math.PI/2+(R()-.5)*.2,1,[0x2b2f36,0x8a3a2a,0x3d5a6e,0xd9d4cb,0x3f5e3c][(R()*5)|0])}
 for(let x=-80;x<=80;x+=16)for(const z of[-36,36])if(!STALLS.some(s=>Math.abs(s.x-x)<8&&Math.abs(s.z-z)<9))asset('bench_timber',x,.12,z,0,1);
 for(const [x,z] of[[-20,-18],[20,18],[60,-18],[-60,18]]){asset('drinking_fountain',x,.12,z,0,1);asset('bin_litter',x+1.5,.12,z,0,1)}
 people(150,0,0,190,94,.12,(x,z)=>Math.abs(z)>CUT.z1+2.5&&!STALLS.some(s=>Math.abs(s.x-x)<6.5&&Math.abs(s.z-z)<5)&&!EAVE.some(([a,b])=>Math.hypot(a-x,b-z)<1.5));
 people(46,0,0,cl-12,ISL.z1*2-2.4,ISL.y,(x,z)=>!TREES.some(t=>Math.abs(t-x)<1.5&&Math.abs(z)<1.5)&&!BRIDGES.some(b=>x>b+2&&x<b+20&&Math.abs(Math.abs(z)-2.4)<1.4));
 BRIDGES.forEach(b=>people(5,b,0,BW-1.6,24,.0));
 /* =================== details: signs, clocks, boards, stairs, benches, bands, the Saturday stalls =================== */
 const FONT={M:['10001','11011','10101','10001','10001'],L:['10000','10000','10000','10000','11111'],Y:['10001','01010','00100','00100','00100'],S:['01111','10000','01110','00001','11110'],
  T:['11111','00100','00100','00100','00100'],A:['01110','10001','11111','10001','10001'],I:['111','010','010','010','111'],O:['01110','10001','10001','10001','01110'],N:['10001','11001','10101','10011','10001'],' ':['00','00','00','00','00']};
 /* pixel letters on a vertical face: (x,y,z) centre, ry turns the face, px the pixel size */
 const letters=(g,str,x,y,z,ry,px,col,depth=.04)=>{let W=0;for(const ch of str)W+=(FONT[ch][0].length+1)*px;let u=-W/2+px/2;const c=Math.cos(ry),sn=Math.sin(ry);
  for(const ch of str){const f=FONT[ch];for(let r=0;r<5;r++)for(let k=0;k<f[r].length;k++)if(f[r][k]==='1'){const lx=u+k*px;inst(g,'paint',x+lx*c,y+(2-r)*px,z-lx*sn,px*.92,px*.92,depth,ry,col)}u+=(f[0].length+1)*px}};
 /* metro pylons at every bridge head: a red column with a white M */
 BRIDGES.forEach(bx=>{for(const s of[-1,1]){const z=s*(CUT.z1+CUT.wt+3.2),x=bx-BW/2-1.4;inst(L1,'paint',x,2.2,z,1.1,4.4,1.1,0,0xc4532f);inst(L1,'lamp',x,4.5,z,1.1,.12,1.1,0);
   for(const f of[-1,1])letters(L1,'M',x,3.4,z+f*.57,f<0?Math.PI:0,.17,0xffffff);
   /* ticket validators */for(let k=0;k<3;k++)inst(L1,'frame',bx-1.5+k*1.5,.65,s*(CUT.z1+CUT.wt+1.6),.25,1.1,.3,0,0x2b2f36)}});
 /* station name on the platform screen-door header, both sides */
 for(const sd of[-1,1])for(let x=CUT.x0+18;x<CUT.x1-12;x+=26){inst(L0,'paint',x,ISL.y+2.45,sd*(ISL.z1-.02),5.2,.3,.03,0,0x1f5f8f);letters(L0,'LYS',x,ISL.y+2.45,sd*(ISL.z1+.0),sd>0?0:Math.PI,.05,0xffffff,.02)}
 /* departure boards under each bridge, a clock on every great tree */
 BRIDGES.forEach(bx=>{for(const sd of[-1,1]){inst(L0,'frame',bx,-2.3,sd*1.4,.06,1.2,.06,0);inst(L0,'win',bx,-3.1,sd*1.4,3.2,.9,.12,0,0x111820);for(let r=0;r<3;r++)inst(L0,'lamp',bx,-2.86-r*.22,sd*1.4+(sd>0?.07:-.07),2.6,.05,.01,0)}});
 for(const tx of TREES)for(const f of[-1,1]){const z=f*.62;inst(L0,'paint',tx,ISL.y+4.2,z,.9,.9,.06,0,0xf2eee5);inst(L0,'frame',tx,ISL.y+4.35,z+f*.04,.05,.32,.02,0);inst(L0,'frame',tx+.1,ISL.y+4.2,z+f*.04,.24,.04,.02,0)}
 /* emergency stairs at both ends of the island, rising to a landing over the end wall */
 for(const sx of[-1,1]){const n=47,ri=(-ISL.y)/n,tr=11.5/n,xs=sx*58.5,z=2.6;for(let k=0;k<n;k++){const x=xs+sx*(k+.5)*tr,y=ISL.y+(k+1)*ri;inst(L0,'concrete',x,y-.09,z,tr+.02,.18,1.4,0,0xbdb8ae)}
  const g=Geo();for(const d of[-1,1])beam(g,V(xs,ISL.y+.5,z+d*.74),V(xs+sx*11.5,.5,z+d*.74),V(0,1,0),.04,1);emit(L0,g,'balu');
  inst(L0,'concrete',sx*72.4,-.25,z,4.8,.5,1.6,0,0xbdb8ae);for(const d of[-1,1])inst(L0,'balu',sx*72.4,.5,z+d*.78,4.8,1,.03,0)}
 /* timber benches round the eave trees */
 for(const [x,z] of EAVE){for(let k=0;k<8;k++){const a=k/8*Math.PI*2;inst(L1,'timber',x+Math.cos(a)*1.6,.46,z+Math.sin(a)*1.6,1.3,.08,.45,-a)}inst(L1,'concrete',x,.22,z,3.6,.2,3.6,0,0xb9b4aa)}
 /* granite bands in the square, on the lattice lines (12 m) */
 for(let x=-84;x<=84;x+=12)for(const [z0,z1] of[[SLAB.z0,-(CUT.z1+CUT.wt)],[CUT.z1+CUT.wt,SLAB.z1]])inst(L1,'kerb',x,.125,(z0+z1)/2,.5,.01,z1-z0,0,0x9a958c);
 for(const z of[-24,24,-40,40])inst(L1,'kerb',0,.125,z,SLAB.x1-SLAB.x0,.01,.5,0,0x9a958c);
 /* the Saturday stalls beside the market hall pavilion */
 {const m=STALLS[7];for(let k=0;k<6;k++){const x=m.x-12+k*4.6,z=m.z+(m.z<0?-8:8);inst(L1,'timber',x,.8,z,3.4,.9,1.6,0);inst(L1,'fabric',x,2.5,z,3.8,.06,2.4,0,[0xf2eee5,0xc4532f,0x3d5a6e][k%3]);for(const d of[-1,1])inst(L1,'frame',x+d*1.7,1.25,z+d*.9,.06,2.5,.06,0);
   for(let j=0;j<4;j++)inst(L1,'paint',x-1.2+j*.8,1.33,z,.6,.16,1.1,0,[0xd9a03a,0x8a3a2a,0x6f8a46,0xe07a4f][(j+k)%4])}}
 /* bins and bike pumps along the cut parapet; drainage grates */
 for(let x=CUT.x0+8;x<CUT.x1;x+=16)for(const sd of[-1,1]){if(BRIDGES.some(b=>Math.abs(b-x)<6))continue;inst(L1,'rail',x,.13,sd*(CUT.z1+CUT.wt+.9),1.2,.02,.4,0,0x3a3f45)}
 /* =================== L2 · the swell and its trees =================== */
 const RL=new T.Group();L2.add(RL);
 {const st=.8,nx=Math.round((RF.x1-RF.x0)/st),nz=Math.round((RF.z1-RF.z0)/st);const top=Geo(),sof=Geo(),gl=Geo();
  const P=(i,j,dy)=>{const x=RF.x0+i*st,z=RF.z0+j*st;return V(x,H(x,z)+dy,z)};
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const xc=RF.x0+(i+.5)*st,zc=RF.z0+(j+.5)*st;if(inSeam(xc,zc))continue;
   quad(top,P(i,j,0),P(i+1,j,0),P(i+1,j+1,0),P(i,j+1,0),V(0,1,0));quad(sof,P(i,j,-TH),P(i+1,j,-TH),P(i+1,j+1,-TH),P(i,j+1,-TH),V(0,-1,0))}
  skin(emit(RL,top,'shell',{edge:false}));skin(emit(RL,sof,'timber'));
  /* glass in the seams, steel glazing bars and zinc gutters either side */
  const bars=Geo(),gut=Geo();for(const s0 of SEAMS){const zs=[];for(let z=RF.z0;z<=RF.z1+1e-6;z+=st)zs.push(z);const cols=12;
   for(let j=0;j<zs.length-1;j++){const za=zs[j],zb=zs[j+1],xa=seamX(s0,za),xb=seamX(s0,zb);for(let k=0;k<cols;k++){const u0=-SEAMW+2*SEAMW*k/cols,u1=-SEAMW+2*SEAMW*(k+1)/cols;
     const pa=(u,z,x)=>{const xx=Math.max(RF.x0,Math.min(RF.x1,x+u));return V(xx,H(xx,z)+.03,z)};quad(gl,pa(u0,za,xa),pa(u1,za,xa),pa(u1,zb,xb),pa(u0,zb,xb),V(0,1,0))}}
   for(let u=-SEAMW;u<=SEAMW+1e-6;u+=1.5){const pts=zs.map(z=>[Math.max(RF.x0,Math.min(RF.x1,seamX(s0,z)+u)),z]);ribbon(bars,pts,.08,.02,.12)}
   for(let j=0;j<zs.length;j+=2){const z=zs[j],x=seamX(s0,z);const a=Math.max(RF.x0,x-SEAMW),b=Math.min(RF.x1,x+SEAMW);const pts=[];for(let k=0;k<=6;k++)pts.push([a+(b-a)*k/6,z]);ribbon(bars,pts,.06,.02,.1)}
   for(const s of[-1,1]){const pts=zs.map(z=>[Math.max(RF.x0,Math.min(RF.x1,seamX(s0,z)+s*(SEAMW+.25))),z]);ribbon(gut,pts,1.1,-.02,.14)}}
  skin(emit(RL,gl,'glass',{edge:false}));emit(RL,bars,'steel',{edge:true});emit(RL,gut,'zinc');
  /* the lattice: two crossed layers of glulam laths at 4 m, under the soffit */
  const lat=Geo(),up=V(0,1,0);for(let x=-84;x<=84.01;x+=4){let prev=null;for(let z=RF.z0+.3;z<=RF.z1-.3+1e-6;z+=2){const p=V(x,H(x,z)-TH-LT/2,z);if(prev)beam(lat,prev,p,up,.16,LT);prev=p}}
  for(let z=-40;z<=40.01;z+=4){let prev=null;for(let x=RF.x0+.3;x<=RF.x1-.3+1e-6;x+=2){const p=V(x,H(x,z)-TH-1.5*LT,z);if(prev)beam(lat,prev,p,up,.16,LT);prev=p}}
  emit(RL,lat,'timber',{edge:true});
  /* the edge: a timber fascia and a zinc cap all round */
  const fas=Geo(),cap=Geo();const edge=(xa,za,xb,zb,o)=>{const n=Math.ceil(Math.hypot(xb-xa,zb-za)/1.6);for(let k=0;k<n;k++){const x0=xa+(xb-xa)*k/n,z0=za+(zb-za)*k/n,x1=xa+(xb-xa)*(k+1)/n,z1=za+(zb-za)*(k+1)/n;
   quad(fas,V(x0,H(x0,z0)-TH-2*LT,z0),V(x1,H(x1,z1)-TH-2*LT,z1),V(x1,H(x1,z1)+.12,z1),V(x0,H(x0,z0)+.12,z0),o)}
   const pts=[];for(let k=0;k<=n;k++)pts.push([xa+(xb-xa)*k/n,za+(zb-za)*k/n]);ribbon(cap,pts,.7,.1,.08)};
  edge(RF.x0,RF.z0,RF.x1,RF.z0,V(0,0,-1));edge(RF.x1,RF.z0,RF.x1,RF.z1,V(1,0,0));edge(RF.x1,RF.z1,RF.x0,RF.z1,V(0,0,1));edge(RF.x0,RF.z1,RF.x0,RF.z0,V(-1,0,0));
  emit(RL,fas,'ftimber',{edge:true});emit(RL,cap,'frame');
  /* zinc ribs over the lattice lines every 8 m, and a dark gutter all round the eaves */
  const rib=Geo(),gtr=Geo();const runs=(pts)=>{if(pts.length>1)ribbon(rib,pts,.2,0,.07)};
  for(let x=-80;x<=80.01;x+=8){let pts=[];for(let z=RF.z0+.6;z<=RF.z1-.6+1e-6;z+=.8){if(!inSeam(x,z))pts.push([x,z]);else{runs(pts);pts=[]}}runs(pts)}
  for(let z=-40;z<=40.01;z+=8){let pts=[];for(let x=RF.x0+.6;x<=RF.x1-.6+1e-6;x+=.8){if(!inSeam(x,z))pts.push([x,z]);else{runs(pts);pts=[]}}runs(pts)}
  const per=(xa,za,xb,zb,ox,oz)=>{const n=Math.ceil(Math.hypot(xb-xa,zb-za)/1.6),pts=[];for(let k=0;k<=n;k++)pts.push([xa+(xb-xa)*k/n+ox,za+(zb-za)*k/n+oz]);ribbon(gtr,pts,.7,0,.09)};
  per(RF.x0+.6,RF.z0,RF.x1-.6,RF.z0,0,.4);per(RF.x0+.6,RF.z1,RF.x1-.6,RF.z1,0,-.4);per(RF.x0,RF.z0+.6,RF.x0,RF.z1-.6,.4,0);per(RF.x1,RF.z0+.6,RF.x1,RF.z1-.6,-.4,0);
  emit(RL,rib,'zinc',{edge:true});emit(RL,gtr,'roofdark',{edge:true});
  /* pendant lights from the lattice nodes */
  for(let x=-76;x<=76;x+=12)for(let z=-36;z<=36;z+=12){if(Math.abs(z)<14)continue;const y=H(x,z)-TH-2*LT;inst(RL,'frame',x,y-1.5,z,.02,3,.02,0);inst(RL,'lamp',x,y-3.1,z,.5,.25,.5,0)}}
 /* the five great trees */
 {const gq=Geo(),ga=Geo(),gf=Geo(),gs=Geo(),gp=Geo();const soff=-TH-2*LT;
  for(const tx of TREES){const top=H(tx,0)-7.5,yb=ISL.y;
   for(const [dx,dz] of[[-1,-1],[1,-1],[-1,1],[1,1]])beam(gq,V(tx+dx*.24,yb,dz*.24),V(tx+dx*.2,top,dz*.2),V(1,0,0),.4,.4);
   beam(gp,V(tx,yb,0),V(tx,top,0),V(1,0,0),.18,.18);
   for(let y=yb+3;y<top-1;y+=3)inst(L2,'steel',tx,y,0,.95,.08,.95,0);
   inst(L2,'steel',tx,yb+.15,0,1.3,.3,1.3,0);inst(L2,'steel',tx,top+.3,0,1.5,.6,1.5,0);
   for(const [dx,dz] of[[1,0],[-1,0],[0,1],[0,-1]]){const P0=V(tx+dx*.6,top+.4,dz*.6),Kp=V(tx+dx*6,top+3.2,dz*6);
    const kh=Math.min(top+3.2,H(tx+dx*6,dz*6)+soff-2.2);Kp.y=kh;arm(ga,P0,V(tx+dx*3.4,top+.9,dz*3.4),Kp,.55,.85,.48,.72,8);
    inst(L2,'steel',Kp.x,Kp.y,Kp.z,.8,.8,.8,0);
    for(const s of[-1,1]){const fx=tx+dx*12+(dz?s*5:0),fz=dz*12+(dx?s*5:0),fy=H(fx,fz)+soff;const E=V(fx,fy,fz);
     const C1=V((Kp.x+fx)/2,(Kp.y+fy)/2+.6,(Kp.z+fz)/2);arm(gf,Kp,C1,E,.42,.62,.32,.48,6);inst(L2,'steel',fx,fy-.12,fz,.6,.24,.6,0)}}
   for(const [dx,dz] of[[1,0],[-1,0],[0,1],[0,-1]])inst(L2,'lamp',tx+dx*.7,top-1.2,dz*.7,.25,.6,.25,0)}
  for(const [ex2,ez2] of EAVE){const top=H(ex2,ez2)-4.5;beam(gq,V(ex2,0,ez2),V(ex2,top,ez2),V(1,0,0),.5,.5);inst(L2,'steel',ex2,.12,ez2,.8,.24,.8,0);inst(L2,'steel',ex2,top+.15,ez2,.7,.3,.7,0);
   for(const s of[-1,1]){const fx=ex2+s*7,fy=H(fx,ez2)+soff;arm(gf,V(ex2+s*.3,top+.2,ez2),V(ex2+s*3.5,top+1.4,ez2),V(fx,fy,ez2),.3,.45,.26,.38,6)}}
  emit(L2,gq,'timber',{edge:true});emit(L2,ga,'timber',{edge:true});emit(L2,gf,'timber',{edge:true});emit(L2,gp,'steel')}

 /* =================== details =================== */
 /* rain chains at the low points of the eaves, into planted rain basins */
 {const lows=[];const scan=(xa,za,xb,zb)=>{const n=200;let prev=null,pp=null;for(let k=0;k<=n;k++){const x=xa+(xb-xa)*k/n,z=za+(zb-za)*k/n,h=H(x,z);if(pp&&prev&&prev.h<pp.h&&prev.h<=h)lows.push([prev.x,prev.z,prev.h]);pp=prev;prev={x,z,h}}};
  scan(RF.x0+2,RF.z0,RF.x1-2,RF.z0);scan(RF.x0+2,RF.z1,RF.x1-2,RF.z1);scan(RF.x0,RF.z0+2,RF.x0,RF.z1-2);scan(RF.x1,RF.z0+2,RF.x1,RF.z1-2);
  for(const [x,z,h] of lows){const ox=Math.abs(x)>86?Math.sign(x)*.6:0,oz=Math.abs(z)>41?Math.sign(z)*.6:0,cx=x+ox,cz=z+oz;
   for(let y=h-1.4;y>.7;y-=.36)inst(L2,'steel',cx,y,cz,.12,.3,.06,(y*7)%3);inst(L2,'frame',cx,h-1.25,cz,.5,.3,.5,0);
   box(L1,'stone',cx+ox*2,.2,cz+oz*2,4.4,.4,4.4,{edge:true});box(L1,'lawn',cx+ox*2,.36,cz+oz*2,3.8,.12,3.8,{edge:false});for(let k=0;k<5;k++)asset(k%2?'reeds_clump':'grass_tuft',cx+ox*2+(R()-.5)*3,.42,cz+oz*2+(R()-.5)*3,R()*6,.9,0x5d7a3c)}}
 /* a timber bench ring round each great tree, a clock on each trunk */
 for(const tx of TREES){for(let k=0;k<10;k++){const a=k/10*6.283;inst(L0,'timber',tx+Math.cos(a)*1.45,ISL.y+.45,Math.sin(a)*1.45,.9,.08,.42,-a);inst(L0,'steel',tx+Math.cos(a)*1.45,ISL.y+.22,Math.sin(a)*1.45,.06,.42,.3,-a)}
  inst(L0,'timber',tx,ISL.y+.06,0,3.6,.12,3.6,0);
  for(const s of[-1,1]){const g=new T.CylinderGeometry(.62,.62,.12,28);g.rotateX(Math.PI/2);const c=mesh(L2,g,'paint',{edge:false,use:0xf4f1ea});c.position.set(tx,ISL.y+5.2,s*.56);
   const r=new T.TorusGeometry(.64,.05,6,28);const rm=mesh(L2,r,'frame',{edge:false});rm.position.set(tx,ISL.y+5.2,s*.62);
   inst(L2,'frame',tx+.2,ISL.y+5.32,s*.63,.4,.05,.02,0);inst(L2,'frame',tx,ISL.y+5.4,s*.63,.04,.42,.02,0)}}
 /* timber acoustic fins on the cut walls at platform level, lights along their head */
 for(const s of[-1,1]){const z=s*(CUT.z1-.06);for(let x=CUT.x0+1;x<CUT.x1-1;x+=.6)inst(L0,'timber',x,cy+3.4,z,.12,4.6,.1,0);inst(L0,'lamp',0,cy+5.8,s*(CUT.z1-.15),cl-2,.08,.12,0);inst(L0,'frame',0,cy+5.95,s*(CUT.z1-.2),cl-2,.12,.25,0)}
 /* departure boards under each bridge, facing both ways along the platform */
 for(const bx of BRIDGES)for(const s of[-1,1]){const x=bx+s*(BW/2+.05);inst(L1,'frame',x,-2.4,0,.1,1.3,6.4,0);for(let k=0;k<4;k++)inst(L1,'lamp',x+s*.06,-1.95-k*.28,-.6+(k%2)*.4,.02,.1,4.2-(k%3)*.8,0,0xffc36b);
  for(const zz of[-2.8,2.8])inst(L1,'frame',x,-1.2,zz,.06,1.2,.06,0)}
 /* fare gates at the head of each escalator and stair */
 for(const bx of BRIDGES)for(const z of[-2.4,2.4]){const x=bx+BW/2-1.2;for(let k=0;k<5;k++){const gz=z-1+k*.5;inst(L1,'paint',x,.55,gz,1.4,1,.14,0,0xd9d4cb);inst(L1,'lamp',x+.5,1.06,gz,.2,.03,.1,0)}for(let k=0;k<4;k++)inst(L1,'glass',x+.1,.75,z-.75+k*.5,.04,.7,.34,0)}
 /* the name, LYS, in lit pixels on both faces of every bridge */
 {const LET={L:['100','100','100','100','111'],Y:['101','101','010','010','010'],S:['111','100','111','001','111']},px=.24;
  for(const bx of BRIDGES)for(const s of[-1,1]){const x=bx+s*(BW/2+.02);let u=-((3*4-1)*px)/2;for(const ch of 'LYS'){const g=LET[ch];for(let r=0;r<5;r++)for(let k=0;k<3;k++)if(g[r][k]==='1')inst(L1,'lamp',x,-.12-r*px-.18,s*(u+k*px)*-1,.03,px*.86,px*.86,0,0xfff1d0);u+=4*px}}}
 /* station totems at the bridge heads on the square */
 for(const bx of BRIDGES)for(const s of[-1,1]){const z=s*(CUT.z1+CUT.wt+3.2);inst(L1,'frame',bx-BW/2-1.4,2.2,z,.36,4.4,.36,0);box(L1,'paint',bx-BW/2-1.4,4.75,z,1.2,1.2,.3,{use:0xc4532f,edge:false});inst(L1,'lamp',bx-BW/2-1.4,4.75,z+s*.16,.8,.8,.02,0)}
 /* paving: darker granite bands that run from the pavilions to the cut */
 for(const st of STALLS){const zs=Math.sign(st.z),z0=zs*(CUT.z1+CUT.wt+.6),z1=st.z-zs*4;inst(L1,'paint',st.x,.124,(z0+z1)/2,2.4,.004,Math.abs(z1-z0),0,0xb9b2a5)}
 /* =================== the city around: two streets, cross streets, perimeter blocks =================== */
 const PAL=[['brick',null],['brick',null],['fbrick',null],['ybrick',null],['stucco',0xe6dccb],['stucco',0xd9c49a],['stucco',0xb9a88e],['stucco',0x8f9a92],['stucco',0xc46e4e],['stucco',0x6f7f8c],['stucco',0xe9e4da],['ftimber',null]];
 const FH=3.05;
 function windows(cx,cz,w,D,fl,ry,shopSide,role,street){const tx=Math.cos(ry),tz2=-Math.sin(ry),nx=Math.sin(ry),nz=Math.cos(ry),nb=Math.max(2,Math.floor(w/2.7));
  for(let f=0;f<fl;f++)for(let k=0;k<nb;k++){const u=-w/2+w*(k+.5)/nb;for(const sv of[1,-1]){const x=cx+tx*u+nx*sv*(D/2),z=cz+tz2*u+nz*sv*(D/2),y=f*FH+(f?1.65:1.5);
   if(f===0&&sv===shopSide){inst(CX,'win',x,1.75,z,w/nb-.5,2.9,.14,ry);if(k%2===0)inst(CX,'stucco',x+nx*sv*.7,3.35,z+nz*sv*.7,w/nb-.3,.08,1.4,ry,[0x8a3a2a,0x3f5e3c,0x2f5f8d,0xd0b04a][(k/2|0)%4]);continue}
   const tall=f>0&&(k+f)%3===0;inst(CX,'win',x,y+(tall?-.25:0),z,1.35,tall?2.3:1.65,.14,ry);
   if(sv===street)inst(CX,'concrete',x+nx*sv*.08,y-(tall?1.45:.92),z+nz*sv*.08,1.6,.08,.16,ry,0xd8d4cc);
   if(sv===-street&&f>0&&k%2===1){inst(CX,'concrete',x+nx*sv*.75,y-1.38,z+nz*sv*.75,2.4,.16,1.5,ry,0xd8d4cc);inst(CX,'balu',x+nx*sv*1.48,y-.82,z+nz*sv*1.48,2.4,1,.04,ry)}}}}
 const GB=new Map();
 function gable(role,col,cx,cy2,cz,ry,lx,D,hg,th){const k=role+'|'+(col??''),ent=GB.get(k)||(GB.set(k,{role,col,g:Geo()}),GB.get(k)),g=ent.g,c=Math.cos(ry),sn=Math.sin(ry);
  const W=(x,y,z)=>V(cx+x*c+z*sn,cy2+y,cz-x*sn+z*c),a0=W(lx,0,-D/2),a1=W(lx,0,D/2),a2=W(lx,hg,0),b0=W(lx+th,0,-D/2),b1=W(lx+th,0,D/2),b2=W(lx+th,hg,0),ox=V(c,0,-sn);
  const t=(p,q,r,o)=>{const n=g.p.length/3;for(const v of[p,q,r])g.p.push(v.x,v.y,v.z);g.u.push(0,0,1,0,.5,1);const nn=V().crossVectors(V().subVectors(q,p),V().subVectors(r,p));if(nn.dot(o)<0)g.i.push(n,n+2,n+1);else g.i.push(n,n+1,n+2)};
  t(a0,a1,a2,ox.clone().negate());t(b0,b1,b2,ox);quad(g,a0,b0,b2,a2,V(-sn,1,-c));quad(g,a1,a2,b2,b1,V(sn,1,c))}
 function roofOn(cx,cz,w,D,h,ry,role,col,t){const W=w-.1,c=Math.cos(ry),sn=Math.sin(ry);
  const gi=(r2,lx,ly,lz,sx,sy,sz,cc,rx)=>inst(CX,r2,cx+lx*c+lz*sn,h+ly,cz-lx*sn+lz*c,sx,sy,sz,ry,cc,rx||0,'YXZ');
  if(t<.22){gi('roofdark',0,.06,0,W-.4,.12,D-.4);gi(role,0,.45,D/2-.15,W,.9,.3,col);gi(role,0,.45,-D/2+.15,W,.9,.3,col);for(let k=0;k<Math.floor(W/14);k++)gi('pv',-W/2+7+k*14,.4,0,8,.1,D*.5,null,-.25)}
  else if(t<.4){gi('lawn',0,.08,0,W-.6,.16,D-.6,0x8a9a5c);gi(role,0,.35,D/2-.15,W,.7,.3,col);gi(role,0,.35,-D/2+.15,W,.7,.3,col)}
  else if(t<.75){const a=.62,sl=D/2/Math.cos(a),rr=t<.6?'tile':'roofdark';for(const sd of[-1,1])gi(rr,0,Math.tan(a)*D/4+.02,sd*D/4,W,.16,sl+.35,null,sd*a);
   for(const sx of[-1,1])gable(role,col,cx,h,cz,ry,sx>0?W/2-.2:-W/2,D,Math.tan(a)*D/2,.2);gi('brick',W*.25,Math.tan(a)*D/2,0,.7,1.6,.7)}
  else{const a=1.05,hh=2.6;for(const sd of[-1,1])gi('zinc',0,hh/2,sd*(D/2-hh/Math.tan(a)/2),W,.14,hh/Math.sin(a),null,sd*(Math.PI/2-a));gi('zinc',0,hh+.05,0,W,.1,D-2*hh/Math.tan(a)+.2)}}
 function perimBlock(x0,z0,x1,z1,o={}){const D=12,sb=2.2;x0+=sb;x1-=sb;z0+=sb;z1-=sb;
  box(G0,'site',(x0+x1)/2,.05,(z0+z1)/2,x1-x0,.1,z1-z0,{edge:false,plain:true});
  const ci=[x0+D+2,z0+D+2,x1-D-2,z1-D-2];box(G0,'lawn',(ci[0]+ci[2])/2,.12,(ci[1]+ci[3])/2,ci[2]-ci[0]-4,.04,ci[3]-ci[1]-4,{edge:false,plain:true});
  if(R()<.6)asset(R()<.5?'tree_birch':'tree_maple',(ci[0]+ci[2])/2+(R()-.5)*10,.12,(ci[1]+ci[3])/2+(R()-.5)*8,R()*6,.85,0x6f8a46);asset('play_swing',ci[0]+6,.12,ci[1]+5,0,1,0xd8d4cc);
  for(let k=0;k<3;k++)asset('picnic_table',ci[0]+4+R()*(ci[2]-ci[0]-8),.12,ci[1]+4+R()*(ci[3]-ci[1]-8),R()*3,1,0xb37b4a);
  const segs=[];const side=(xa,za,xb,zb,nx,nz,shop)=>{const L=Math.hypot(xb-xa,zb-za);let s=0;while(s<L-3){let w=Math.min(L-s,12+R()*14);if(L-s-w<9)w=L-s;segs.push([xa+(xb-xa)*(s+w/2)/L,za+(zb-za)*(s+w/2)/L,w,nx,nz,(xb-xa)/L,(zb-za)/L,shop]);s+=w}};
  side(x0,z0,x1,z0,0,-1,o.shopN);side(x0,z1,x1,z1,0,1,o.shopS);side(x0,z0+D,x0,z1-D,-1,0,o.shopW);side(x1,z0+D,x1,z1-D,1,0,o.shopE);
  segs.forEach(([cx,cz,w,nx,nz,tx,tz2,shop])=>{const px=cx-nx*D/2,pz=cz-nz*D/2,fl=(o.fl||5)+((R()*3)|0),[role,col]=PAL[(R()*PAL.length)|0],ry=-Math.atan2(tz2,tx);const h=fl*FH+(shop?1.2:.3),ww=w-.02;
   inst(CX,role,px,h/2,pz,ww,h,D,ry,col);if(shop)inst(CX,'concrete',px,.6,pz,ww-.04,1.2,D+.04,ry,0x6d655a);inst(CX,'concrete',px,h-.2,pz,ww-.04,.3,D+.3,ry,0xd8d4cc);
   const sgn=(nx*Math.sin(ry)+nz*Math.cos(ry))>0?1:-1;windows(px,pz,ww,D,fl,ry,shop?sgn:0,role,sgn);roofOn(px,pz,ww,D,h,ry,role,col,R())})}
 const street=(x,z,len,W2,alongX,o={})=>{if(alongX){box(G0,'road',x,.04,z,len,.12,W2,{edge:false,plain:true});for(let xx=x-len/2;xx<x+len/2;xx+=9)inst(G0,'paint',xx,.106,z,3,.01,.14,0,0xf3ebd9);
   for(const s of[-1,1]){box(G0,'stucco',x,.07,z+s*(W2/2+1.15),len,.14,2.3,{use:0x4e5256,edge:false});box(G0,'kerb',x,.09,z+s*(W2/2+.07),len,.18,.14,{edge:false,plain:true});box(G0,'site',x,.1,z+s*(W2/2+2.3+2),len,.2,4,{edge:false,plain:true})}}
  else{box(G0,'road',x,.045,z,W2,.13,len,{edge:false,plain:true});for(const s of[-1,1])box(G0,'site',x+s*(W2/2+2),.09,z,4,.18,len,{edge:false,plain:true})}};
 const ZS=58,W2=12;street(0,-ZS,640,W2,true);street(0,ZS,640,W2,true);for(const x of[-118,118])street(x,0,2*ZS-W2,9,false);
 const XS=[-300,-196,-118,-40,40,118,196,300];for(const x of[-196,-40,40,196])for(const s of[-1,1])street(x,s*(ZS+48),84,9,false);
 for(let i=0;i<XS.length-1;i++){const xa=XS[i]+5,xb=XS[i+1]-5;perimBlock(xa,-ZS-96,xb,-ZS-W2/2-4.6,{shopS:true,fl:5});perimBlock(xa,ZS+W2/2+4.6,xb,ZS+96,{shopN:true,fl:5})}
 for(const s of[-1,1]){perimBlock(s>0?123:-196+4,-ZS+W2/2+4.6,s>0?196-4:-123,ZS-W2/2-4.6,{shopE:s<0,shopW:s>0,fl:4});
  perimBlock(s>0?200:-296,-ZS+W2/2+4.6,s>0?296:-200,ZS-W2/2-4.6,{fl:4})}
 for(const z of[-ZS,ZS]){for(let x=-300;x<300;x+=26)asset('cyclist',x+R()*10,.14,z+(R()<.5?-1:1)*(W2/2+1.15),R()<.5?Math.PI/2:-Math.PI/2,1,[0x2b2f36,0x3d5a6e,0x8a3a2a][(R()*3)|0]);
  for(let x=-300;x<300;x+=30)asset(['car_hatchback','car_sedan','car_estate','van','car_compact_ev'][(R()*5)|0],x+R()*8,.1,z+(R()<.5?-1.8:1.8),R()<.5?0:Math.PI,1,[0xe9e6df,0x2b2f36,0x9aa2a8,0x7a2e2a,0x31476b][(R()*5)|0]);
  for(let x=-290;x<300;x+=40)asset('lamp_street',x,.2,z+Math.sign(z)*(-W2/2-3.4),Math.PI/2,1);
  for(let x=-104;x<=104;x+=26)asset('tree_lime',x,.2,z+Math.sign(z)*(-W2/2-3.2),R()*6,.9,0x6f8a46)}
 asset('bus_city',30,.1,ZS-2.4,0,1,0xe8b24a);asset('bus_shelter',30,.2,ZS-W2/2-3.6,0,1,0x8b95a0);asset('bus_city',-60,.1,-ZS+2.4,Math.PI,1,0x5b8a3c);asset('bus_shelter',-60,.2,-ZS+W2/2+3.6,Math.PI,1,0x8b95a0);
 GB.forEach(({role,col,g})=>emit(CX,g,role,{use:col,edge:true}));
 /* =================== floors, footprints, zones =================== */
 L0.userData.info={t:'The line · island platform, two tracks',s:'−9.4 m · platform 140 × 9.2 m'};
 L0.userData.fl={name:'Platform',lv:0,y:ISL.y,area:1290,fg:L0,rooms:[{nm:'Island platform · 140 m',use:'transport',ar:1290,local:V(0,ISL.y+1.4,0)},{nm:'Tracks to Triangeln and Hyllie',use:'transport',ar:2200,local:V(-40,cy+2,TRK[0])}]};
 L1.userData.info={t:'Lys Square · ten pavilions, four bridges',s:'±0.0 · 15,000 m² of square'};
 L1.userData.fl={name:'Square',lv:1,y:.12,area:15000,fg:L1,rooms:[...STALLS.map(s=>({nm:s.use,use:'retail',ar:70,local:V(s.x,1.6,s.z)})),...BRIDGES.map((b,i)=>({nm:`Bridge ${i+1} · escalator, stair, lift`,use:'transport',ar:156,local:V(b,1,0)}))]};
 L2.userData.info={t:'The swell · five great trees, eight eave trees',s:'+7.6 to +24 m · 14,400 m² of glulam lattice'};
 L2.userData.fl={name:'Roof',lv:2,y:H(0,0),area:14380,fg:L2,rooms:TREES.map((t,i)=>({nm:`Great tree ${i+1}`,use:'transport',ar:0,local:V(t,H(t,0)-8,0)}))};
 M.floorList.push(L0,L1,L2);
 M.fps.push({name:'The swell',x:0,z:0,w:RF.x1-RF.x0,d:RF.z1-RF.z0,ry:0,floors:1,top:24,lvTop:2,kind:'vol',label:false,use:'transport',y0:0,area:14380},
  {name:'The open cut',x:0,z:0,w:cl,d:CUT.z1-CUT.z0,ry:0,floors:1,top:0,lvTop:0,kind:'vol',label:false,use:'transport',y0:cy,area:Math.round(cl*(CUT.z1-CUT.z0))},
  ...STALLS.map(s=>({name:s.use,x:s.x,z:s.z,w:10,d:7,ry:0,floors:1,top:3.9,lvTop:1,kind:'vol',label:false,use:'retail',y0:0,area:70})));
 ZQ('Lys Square · 15,000 m²',0,-30,120,12);ZQ('Island platform · 140 m',0,0,140,9,null,-7.4);ZQ('Lysgatan',0,-ZS,160,W2);ZQ('Stationsgatan',0,ZS,160,W2);
 M.R1=112;M.cy=2;M.hk=1.15};
return function(p,Rr){M=K.M;R=Rr||M.R;gen();};
});
