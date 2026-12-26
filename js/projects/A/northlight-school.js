/* Debnath Studio · Northlight School (northlight-school) · project model, redesigned from the concept sketches (sketches/northlight-school-c1..c4.jpg).
   Malmö. A two-storey timber ring, 100 m across, drawn round a 120-year-old oak on the old allotments. The roof ignores the circle:
   eighteen parallel sawtooth teeth run east–west across it, so every glazed face looks due north and all 36 classrooms get the same
   soft light; the south slopes carry PV. Each glazed face is a Warren truss. On the south side the ring lifts on a 35 m timber truss
   bridge: the library sits on it and the yard runs out under it into the park. Six houses of 150 children, six colours, six stairs
   that point at the oak. West: a sports hall with 26 m trusses in its north glass, open to the neighbourhood in the evening.
   Around it a planned Malmö edge: a bus route, perimeter blocks, 1960s slabs, row houses, a park with a pitch and a pond.
   Geometry is shared with the sketches (tools/concept-sketch/northlight-school). x east, z south (north is -z), y up, metres. */
Studio.register('northlight-school',function(K){'use strict';
const {box,mesh,inst,asset,T,people,ZQ}=K;
let M,R;
const RO=50,RI=35,RE0=32.6,RE1=50.6,GAL=33,FL1=4.2,Y0=8.6,S=6,TH=2.6,GL=.6,Z0=-54,NT=18;
const SOF=Y0-.55;                                   /* underside of the eaves soffit = top of the walls */
const D2R=Math.PI/180,V=(x,y,z)=>new T.Vector3(x,y,z);
const tz=k=>Z0+k*S;
const roofY=z=>{const t=((z-Z0)%S+S)%S;return t<GL?Y0+TH*t/GL:Y0+TH*(1-(t-GL)/(S-GL))};
const PA=(r,a)=>[r*Math.cos(a*D2R),r*Math.sin(a*D2R)];
const TRY=a=>Math.atan2(-Math.cos(a*D2R),-Math.sin(a*D2R));      /* box local x along the tangent, local z pointing to the centre */
const GATE={a0:258,a1:282},BRIDGE={a0:66,a1:114},DINING={a0:210,a1:258};
const HOUSES=[{n:1,a0:282,a1:330,c:0xc9973f},{n:2,a0:330,a1:378,c:0x7f9a74},{n:3,a0:18,a1:66,c:0xc97a66},{n:4,a0:114,a1:162,c:0x5f7f99},{n:5,a0:162,a1:210,c:0xd0b04a},{n:6,a0:210,a1:258,c:0xb5603f}];
const OAKC=0xb98a5a;
const nA=a=>((a%360)+360)%360,inS=(a,s)=>{a=nA(a);const b=a<s.a0?a+360:a;return b>=s.a0&&b<s.a1};
const houseAt=a=>HOUSES.find(h=>inS(a,h));
const OAK=[-6,4],OAKR=7.5;
const HALL={x0:-106,x1:-80,z0:-30,z1:18,H:9,TS:12,TH:4,GL:1};
/* ---------- merged-geometry builders ---------- */
function Geo(){return{p:[],u:[],i:[]}}
function quad(g,a,b,c,d,out){const n=g.p.length/3;for(const q of[a,b,c,d]){g.p.push(q.x,q.y,q.z)}g.u.push(0,0,1,0,1,1,0,1);
 const e1=V().subVectors(b,a),e2=V().subVectors(d,a),nn=V().crossVectors(e1,e2);if(out&&nn.dot(out)<0)g.i.push(n,n+3,n+2,n,n+2,n+1);else g.i.push(n,n+1,n+2,n,n+2,n+3)}
function beam(g,A,B,up,w,h){const t=V().subVectors(B,A),L=t.length();if(L<1e-3)return;t.normalize();const n=V().copy(up).addScaledVector(t,-up.dot(t)).normalize(),b=V().crossVectors(t,n).normalize();
 const c=(P,sb,sn)=>V().copy(P).addScaledVector(b,sb*w/2).addScaledVector(n,sn*h/2);const a00=c(A,-1,-1),a10=c(A,1,-1),a11=c(A,1,1),a01=c(A,-1,1),b00=c(B,-1,-1),b10=c(B,1,-1),b11=c(B,1,1),b01=c(B,-1,1);
 const nb=V().copy(b).negate(),nn=V().copy(n).negate(),nt=V().copy(t).negate();
 quad(g,a10,b10,b11,a11,b);quad(g,a00,a01,b01,b00,nb);quad(g,a01,a11,b11,b01,n);quad(g,a00,b00,b10,a10,nn);quad(g,a00,a10,a11,a01,nt);quad(g,b00,b01,b11,b10,t)}
function emit(parent,g,role,o={}){if(!g.i.length)return null;const G2=new T.BufferGeometry();G2.setAttribute('position',new T.Float32BufferAttribute(g.p,3));G2.setAttribute('uv',new T.Float32BufferAttribute(g.u,2));G2.setIndex(g.i);G2.computeVertexNormals();return mesh(parent,G2,role,{edge:false,...o})}
function tri(g,a,b,c,o){const P=g.p,ax=P[3*a],ay=P[3*a+1],az=P[3*a+2],e1x=P[3*b]-ax,e1y=P[3*b+1]-ay,e1z=P[3*b+2]-az,e2x=P[3*c]-ax,e2y=P[3*c+1]-ay,e2z=P[3*c+2]-az;
 const nx=e1y*e2z-e1z*e2y,ny=e1z*e2x-e1x*e2z,nz=e1x*e2y-e1y*e2x;if(nx*o[0]+ny*o[1]+nz*o[2]<0)g.i.push(a,c,b);else g.i.push(a,b,c)}
function zlist(za,zb,radii){const s=new Set(),n=Math.max(1,Math.ceil((zb-za)/.4));for(let i=0;i<=n;i++)s.add(+(za+(zb-za)*i/n).toFixed(4));
 for(const r of radii)for(let d=-90;d<=90;d+=1){const z=r*Math.sin(d*D2R);if(z>za&&z<zb)s.add(+z.toFixed(4))}return[...s].sort((a,b)=>a-b)}
/* one band of the roof over the annulus r0..r1, between za and zb; height yf(z); both halves, faces toward orient */
function band(g,za,zb,r0,r1,yf,orient,nc=4){za=Math.max(za,-r1+1e-4);zb=Math.min(zb,r1-1e-4);if(zb-za<1e-4)return;const zs=zlist(za,zb,[r0,r1]),nr=zs.length-1;
 for(const s of[-1,1]){const base=g.p.length/3;for(const z of zs){const a=Math.sqrt(Math.max(0,r0*r0-z*z)),b=Math.sqrt(Math.max(0,r1*r1-z*z)),y=yf(z);for(let j=0;j<=nc;j++){g.p.push(s*(a+(b-a)*j/nc),y,z);g.u.push(0,0)}}
  for(let i=0;i<nr;i++)for(let j=0;j<nc;j++){const A=base+i*(nc+1)+j,B=A+nc+1;tri(g,A,B,B+1,orient);tri(g,A,B+1,A+1,orient)}}}
/* a vertical band round the circle r from y0 up to the roof line (+dy), sampled at every tooth break */
function fascia(g,r,y0,dy,outward,yb){const as=[];for(let a=0;a<360;a+=1)as.push(a);for(let k=0;k<=NT;k++)for(const zb of[tz(k),tz(k)+GL]){if(Math.abs(zb)>=r)continue;const f=Math.asin(zb/r)/D2R;as.push(nA(f),nA(180-f))}
 const L=[...new Set(as.map(a=>+a.toFixed(5)))].sort((a,b)=>a-b);L.push(L[0]+360);
 for(let i=0;i<L.length-1;i++){const [xa,za]=PA(r,L[i]),[xb,zb]=PA(r,L[i+1]),am=(L[i]+L[i+1])/2,[ox,oz]=PA(outward?1:-1,am);
  const ya=yb?roofY(za)+yb:y0,ybb=yb?roofY(zb)+yb:y0;quad(g,V(xa,ya,za),V(xb,ybb,zb),V(xb,roofY(zb)+dy,zb),V(xa,roofY(za)+dy,za),V(ox,0,oz))}}
function prism(parent,role,pts,y0,y1,o={}){const sh=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z)));(o.holes||[]).forEach(hp=>sh.holes.push(new T.Path(hp.map(([x,z])=>new T.Vector2(x,-z)))));
 const g=new T.ExtrudeGeometry(sh,{depth:y1-y0,bevelEnabled:false,curveSegments:12});g.rotateX(-Math.PI/2);const m=mesh(parent,g,role,{edge:o.edge!==false,use:o.use});m.position.y=y0;return m}
function secPts(r0,r1,a0,a1,cx=0,cz=0,st=1){const n=Math.max(2,Math.ceil((a1-a0)/st)),o=[],q=[];for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*D2R;o.push([cx+r1*Math.cos(a),cz+r1*Math.sin(a)]);if(r0>0)q.push([cx+r0*Math.cos(a),cz+r0*Math.sin(a)])}return r0>0?[...o,...q.reverse()]:[...o,[cx,cz]]}
function ring(parent,role,r0,r1,a0,a1,y0,y1,o={}){const out=[];let a=a0;while(a<a1-1e-6){const b=Math.min(a1,a+120);out.push(prism(parent,role,secPts(r0,r1,a,b,o.cx||0,o.cz||0,o.st||1),y0,y1,o));a=b}return out}
/* a closed strip along a polyline [x,z], width w, from y0 to y1 */
function strip(parent,role,pts,w,y0,y1,o={}){const g=Geo(),n=pts.length,L=[],Rr=[];for(let i=0;i<n;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)],tx=b[0]-a[0],tz2=b[1]-a[1],l=Math.hypot(tx,tz2)||1,nx=-tz2/l,nz=tx/l;
  L.push([pts[i][0]+nx*w/2,pts[i][1]+nz*w/2]);Rr.push([pts[i][0]-nx*w/2,pts[i][1]-nz*w/2])}
 for(let i=0;i<n-1;i++){const l0=L[i],l1=L[i+1],r0=Rr[i],r1=Rr[i+1];quad(g,V(l0[0],y1,l0[1]),V(l1[0],y1,l1[1]),V(r1[0],y1,r1[1]),V(r0[0],y1,r0[1]),V(0,1,0));
  const ol=V(l0[0]-r0[0],0,l0[1]-r0[1]);quad(g,V(l0[0],y0,l0[1]),V(l1[0],y0,l1[1]),V(l1[0],y1,l1[1]),V(l0[0],y1,l0[1]),ol);quad(g,V(r0[0],y0,r0[1]),V(r1[0],y0,r1[1]),V(r1[0],y1,r1[1]),V(r0[0],y1,r0[1]),ol.clone().negate())}
 for(const [i,j] of[[0,1],[n-1,n-2]]){const d=V(pts[i][0]-pts[j][0],0,pts[i][1]-pts[j][1]);quad(g,V(L[i][0],y0,L[i][1]),V(Rr[i][0],y0,Rr[i][1]),V(Rr[i][0],y1,Rr[i][1]),V(L[i][0],y1,L[i][1]),d)}
 return emit(parent,g,role,o)}
const tbox=(parent,role,r,a,y,sx,sy,sz,o={})=>{const [x,z]=PA(r,a);return box(parent,role,x,y,z,sx,sy,sz,{...o,ry:TRY(a)})};
const tinst=(parent,role,r,a,y,sx,sy,sz,col,rx)=>{const [x,z]=PA(r,a);inst(parent,role,x,y,z,sx,sy,sz,TRY(a),col,rx)};
const skin=m=>{if(m){if(Array.isArray(m)){m.forEach(skin);return m}m.userData.skin=1;M.skins.push(m)}return m};
const kids=(n,x,z,w,d,y=0,ok)=>{const C=[0xc4532f,0x2f5f8d,0xe8b24a,0x3f7f6b,0xd9d4cb,0x7a3e6a,0x2b2f36,0xd46f5a];let k=0,t=0;while(k<n&&t<n*12){t++;const px=x+(R()-.5)*w,pz=z+(R()-.5)*d;if(ok&&!ok(px,pz))continue;asset(R()<.6?'child_walk':'child_stand',px,y,pz,R()*6.283,.9+R()*.2,C[(R()*C.length)|0]);k++}};
const adults=(n,x,z,w,d,y=0,ok)=>{const N=['man_walk','woman_walk','man_stand','woman_stand','woman_walk_bag','man_walk_backpack','man_phone','woman_phone'],C=[0x2b2f36,0x5b6b78,0x8a3a2a,0xd9d4cb,0x3f5e3c,0x6d655a];let k=0,t=0;while(k<n&&t<n*12){t++;const px=x+(R()-.5)*w,pz=z+(R()-.5)*d;if(ok&&!ok(px,pz))continue;asset(N[(R()*N.length)|0],px,y,pz,R()*6.283,1,C[(R()*C.length)|0]);k++}};
const gen=(p)=>{
 K.ground();
 const G0=M.L.ground,LD=M.L.land,CX=M.L.context;
 const L0=new T.Group();L0.userData.level=0;M.L.building.add(L0);M.floors.push(L0);
 const L1=new T.Group();L1.userData.level=1;M.L.building.add(L1);M.floors.push(L1);
 const L2=new T.Group();L2.userData.level=2;M.L.building.add(L2);M.floors.push(L2);
 /* ================= the ring: slabs ================= */
 const NB=[[BRIDGE.a1,GATE.a0],[GATE.a1,BRIDGE.a0+360]];               /* the closed ground floor, gate aside */
 for(const [a0,a1] of NB)ring(L0,'slab',RI,RO,a0,a1,0,.15);
 ring(L0,'lioz',RI,RO,GATE.a0,GATE.a1,0,.15);                          /* the entrance hall floor, limestone */
 ring(L1,'slab',RI+3.6,RO-.45,0,360,FL1-.35,FL1);                      /* level 1: classrooms, open to the street on the yard side */
 ring(L1,'timber',RI-.06,RO,BRIDGE.a0,BRIDGE.a1,FL1-.9,FL1-.36);       /* the bridge deck, deeper */
 ring(L1,'slab',RI-.06,RI+3.6,BRIDGE.a0,BRIDGE.a1,FL1-.35,FL1);ring(L1,'slab',RO-.45,RO-.07,BRIDGE.a0,BRIDGE.a1,FL1-.35,FL1);
 for(const h of HOUSES){const ac=(h.a0+h.a1)/2;ring(L1,'timber',RI-.06,RI+3.6,ac-2.2,ac+2.2,FL1-.32,FL1-.02)}   /* a bridge over the street to each stair */
 ring(L1,'timber',GAL,RI-.06,0,360,FL1-.3,FL1);                        /* the gallery, all round */
 /* ================= outer façade: charred-brown larch, deep coloured window reveals ================= */
 const WALL=[];
 for(const [a0,a1] of NB)WALL.push(...ring(L0,'tar',RO-.45,RO,a0,a1,.15,FL1-.35));
 for(const [a0,a1] of NB)WALL.push(...ring(L1,'tar',RO-.45,RO,a0,a1,FL1-.35,SOF));
 WALL.push(...ring(L1,'tar',RO-.45,RO,GATE.a0,GATE.a1,FL1-.35,SOF));
 skin(WALL);
 for(const [a0,a1] of NB)ring(L0,'concrete',RO-.5,RO+.06,a0,a1,0,.5,{edge:false});                       /* plinth */
 for(const [a0,a1] of[[BRIDGE.a1,BRIDGE.a0+360]])ring(L1,'zinc',RO-.02,RO+.1,a0,a1,FL1-.46,FL1-.12,{edge:false}); /* floor band */
 const TAN=(r,a,u)=>{const [x,z]=PA(r,a),t=TRY(a);return[x+Math.cos(t)*u,z-Math.sin(t)*u]};
 const DOOR=new Set(HOUSES.filter(h=>h.n!==6).map(h=>Math.floor(((h.a0+h.a1)/2)/5)%72));
 for(let i=0;i<72;i++){const ac=2.5+i*5;if(inS(ac,BRIDGE))continue;const h=houseAt(ac),col=h?h.c:OAKC,sunny=Math.sin(ac*D2R)>.2,t=TRY(ac);
  for(const fl of[0,1]){if(fl===0&&inS(ac,GATE))continue;const din=fl===0&&inS(ac,DINING),P2=fl?L1:L0;
   if(fl===0&&DOOR.has(i)){/* each house has its own door to the street: deep coloured frame, a timber canopy, the house number */
    tinst(L0,'win',RO+.02,ac,1.5,2.36,2.7,.2,0x3a2a20);for(const u of[-1.3,1.3]){const [x,z]=TAN(RO+.22,ac,u);inst(L0,'stucco',x,1.55,z,.24,2.9,.48,t,col)}tinst(L0,'stucco',RO+.22,ac,3.06,2.84,.24,.48,col);
    tinst(L0,'timber',RO+1.0,ac,3.42,4.2,.2,2.0,null);tinst(L0,'zinc',RO+2.02,ac,3.42,4.24,.26,.06,null);for(const u of[-1.9,1.9]){const [x,z]=TAN(RO+1.85,ac,u);inst(L0,'steel',x,1.66,z,.1,3.32,.1,t)}
    tinst(L0,'paint',RO+2.06,ac,3.42,.8,.18,.02,0xf3ebd9);const [lx,lz]=TAN(RO+.3,ac,-2.2);inst(L0,'lamp',lx,2.6,lz,.14,.5,.14,t);continue}
   if(fl===1&&i%4===1){/* a window seat: a coloured box pushed out of the wall */
    tinst(L1,'stucco',RO+.32,ac,FL1+1.75,2.7,2.5,.76,col);tinst(L1,'win',RO+.71,ac,FL1+1.78,2.2,1.95,.06,null);tinst(L1,'timber',RO+.55,ac,FL1+.78,2.2,.08,.4,null);
    tinst(L1,'zinc',RO+.34,ac,FL1+3.04,2.8,.06,.84,null);continue}
   const w=din?3.2:2.6,hh=din?3.1:2.6,yc=fl?FL1+.55+hh/2:(din?.42:.62)+hh/2,c2=fl===0&&h&&h.n===6?OAKC:col;
   tinst(P2,'win',RO+.02,ac,yc,w-.04,hh-.04,.2,null);
   tinst(P2,'stucco',RO+.18,ac,yc+hh/2+.07,w+.28,.14,.4,c2);tinst(P2,'zinc',RO+.2,ac,yc-hh/2-.06,w+.28,.12,.44,null);
   for(const sd of[-1,1]){const [x,z]=TAN(RO+.18,ac,sd*(w/2+.07));inst(P2,'stucco',x,yc,z,.14,hh,.4,t,c2)}
   if(!din){const [x,z]=TAN(RO+.13,ac,0);inst(P2,'timber',x,yc,z,.06,hh-.06,.06,t);const [x2,z2]=TAN(RO+.13,ac,0);inst(P2,'timber',x2,yc-hh/2+.72,z2,w-.1,.05,.06,t)}
   if(sunny&&!din)for(let u=-1.04;u<=1.05;u+=.52){const [x,z]=TAN(RO+.52,ac,u);inst(P2,'timber',x,yc,z,.05,hh-.04,.3,t)}            /* sun fins on the sunny side */
   if(fl===0&&!din&&i%3===0){const [x,z]=TAN(RO+.02,ac,-2.18);inst(L0,'win',x,1.9,z,.34,1.9,.2,t);const [x2,z2]=TAN(RO+.14,ac,-2.18);inst(L0,'zinc',x2,.9,z2,.5,.08,.36,t)}}}  /* a slot window by the toilets */
 /* the name over the gate, in brass letters on the rim */
 {const F={N:['10001','11001','10101','10011','10001','10001','10001'],O:['01110','10001','10001','10001','10001','10001','01110'],R:['11110','10001','10001','11110','10100','10010','10001'],T:['11111','00100','00100','00100','00100','00100','00100'],
   H:['10001','10001','10001','11111','10001','10001','10001'],L:['10000','10000','10000','10000','10000','10000','11111'],I:['111','010','010','010','010','010','111'],G:['01110','10001','10000','10111','10001','10001','01111'],
   S:['01111','10000','10000','01110','00001','00001','11110'],K:['10001','10010','10100','11000','10100','10010','10001'],A:['01110','10001','10001','11111','10001','10001','10001'],' ':['000','000','000','000','000','000','000']};
  const str='NORTHLIGHT SKOLA',px=.12,r=RE1+.05;let W=0;for(const ch of str)W+=(F[ch][0].length+1)*px;let u=-W/2;
  for(const ch of str){const g=F[ch];for(let row=0;row<7;row++)for(let c=0;c<g[row].length;c++)if(g[row][c]==='1'){const a=270-(u+c*px)/r/D2R;tinst(L2,'stucco',r,a,SOF+1.06-row*px,px*.92,px*.92,.06,0xc9a45a)}u+=(g[0].length+1)*px}}
 /* the entrance hall: full glass under the staff floor, a timber canopy */
 skin(ring(L0,'glass',RO-.1,RO-.05,GATE.a0,GATE.a1,.15,FL1-.35,{edge:false}));
 for(let a=GATE.a0;a<=GATE.a1+1e-6;a+=2)tinst(L0,'timber',RO-.05,a,(FL1-.35+.15)/2,.12,FL1-.5,.3,null);
 for(const u of[-2.4,-.8,.8,2.4]){const [x,z]=TAN(RO-.07,270,u);inst(L0,'win',x,1.4,z,1.5,2.5,.12,TRY(270),0x2a2420);const [x2,z2]=TAN(RO+.02,270,u);inst(L0,'stucco',x2,2.74,z2,1.62,.12,.16,TRY(270),0x5a4a3a)}
 box(L0,'timber',0,3.62,-52.8,22,.32,8.4);box(L0,'zinc',0,3.62,-57.05,22.2,.44,.12,{edge:false});for(let x=-9;x<=9;x+=3)inst(L0,'lamp',x,3.42,-54.5,.5,.06,.5);
 for(const x of[-10.4,10.4])box(L0,'steel',x,1.73,-56.6,.16,3.46,.16);
 /* ================= the bridge: two curved Warren trusses, glass between ================= */
 {const g=Geo(),up=V(0,1,0);
  for(const r of[RO+.25,RI-.3]){const ch=(y,a0,a1,w,h)=>{for(let a=a0;a<a1-1e-6;a+=1.5){const [xa,za]=PA(r,a),[xb,zb]=PA(r,Math.min(a1,a+1.5));beam(g,V(xa,y,za),V(xb,y,zb),up,w,h)}};
   ch(FL1-.47,BRIDGE.a0-1.2,BRIDGE.a1+1.2,.46,.84);ch(SOF-.3,BRIDGE.a0-1.2,BRIDGE.a1+1.2,.46,.44);
   for(let i=0;i<8;i++){const a=BRIDGE.a0+i*6,[x0,z0]=PA(r,a),[x1,z1]=PA(r,a+3),[x2,z2]=PA(r,a+6);const rad=V(Math.cos((a+3)*D2R),0,Math.sin((a+3)*D2R));
    beam(g,V(x0,FL1-.3,z0),V(x1,SOF-.42,z1),rad,.4,.4);beam(g,V(x1,SOF-.42,z1),V(x2,FL1-.3,z2),rad,.4,.4)}
   for(const a of[BRIDGE.a0,BRIDGE.a1]){const [x,z]=PA(r,a);beam(g,V(x,0,z),V(x,SOF-.08,z),V(Math.cos(a*D2R),0,Math.sin(a*D2R)),.6,.6)}}
  emit(L1,g,'timber',{edge:true})}
 skin(ring(L1,'glass',RO-.06,RO-.02,BRIDGE.a0,BRIDGE.a1,FL1,SOF,{edge:false}));skin(ring(L1,'glass',RI-.04,RI,BRIDGE.a0,BRIDGE.a1,FL1,SOF,{edge:false}));
 for(const a of[BRIDGE.a0,BRIDGE.a1])tbox(L0,'timber',(RI+RO)/2,a,(FL1-.36+.15)/2,.6,FL1-.51,RO-RI-.1);  /* CLT shear walls */
 for(let a=BRIDGE.a0+1.5;a<BRIDGE.a1;a+=3)for(let r=RI+1.5;r<RO;r+=3)tinst(L1,'lamp',r,a,FL1-.95,.9,.05,.18,null);      /* light lines in the soffit */
 {const BK=[0xb5523a,0x2f5f8d,0xe8b24a,0x3f7f6b,0xd9d4cb,0x7a3e6a,0x8a6a4a];for(let a=BRIDGE.a0+2;a<BRIDGE.a1-1;a+=2.4){tinst(L1,'timber',RI+5.5,a,FL1+1.05,.36,2.1,5.2,0xc9a06a);tinst(L1,'timber',RO-2.8,a+1.2,FL1+.8,.36,1.6,3.2,0xc9a06a);
  for(const [r,aa,n,hh] of[[RI+5.5,a,3,2.1],[RO-2.8,a+1.2,2,1.6]])for(let k=0;k<n;k++)for(let j=0;j<4;j++){const rr=r-(n===3?2.6:1.6)+(n===3?5.2:3.2)*(j+.5)/4;tinst(L1,'stucco',rr,aa,FL1+.35+k*.62,.42,.42,(n===3?5.2:3.2)/4-.1,BK[(k*4+j+((a*7)|0))%BK.length])}}}  /* library shelves */
 /* ================= inner façade: glass, glulam fins, coloured slab edge ================= */
 for(const [a0,a1] of NB)skin(ring(L0,'glass',RI-.03,RI,a0,a1,.15,FL1-.35,{edge:false}));
 for(const [a0,a1] of NB)skin(ring(L1,'glass',RI-.03,RI,a0,a1,FL1-.35,SOF,{edge:false}));
 skin(ring(L0,'glass',RI-.03,RI,GATE.a0,GATE.a1,.15,FL1-.35,{edge:false}));skin(ring(L1,'glass',RI-.03,RI,GATE.a0,GATE.a1,FL1-.35,SOF,{edge:false}));
 for(let a=.75;a<360;a+=1.5){if(inS(a,BRIDGE)){tinst(L1,'timber',RI-.21,a,(FL1+SOF)/2,.09,SOF-FL1,.38,null);continue}tinst(L0,'timber',RI-.21,a,(.15+SOF)/2,.09,SOF-.15,.38,null)}
 for(let i=0;i<144;i++){const ac=1.25+i*2.5,h=houseAt(ac);tinst(L1,'stucco',RI-.07,ac,FL1-.2,2*RI*Math.sin(1.25*D2R),.5,.14,h?h.c:OAKC)}
 /* the gallery: columns, glass balustrade, oak handrail; stairs that point at the oak */
 const STAIR=new Set(HOUSES.map(h=>Math.floor(((h.a0+h.a1)/2)/5)%72));
 for(let i=0;i<72;i++){const ab=i*5,ac=ab+2.5;
  if(!inS(ab,BRIDGE))tinst(L0,'timber',GAL+.2,ab,(.06+SOF)/2,.32,SOF-.06,.32,null);
  if(STAIR.has(i))continue;const w=2*GAL*Math.sin(2.5*D2R);tinst(L1,'balu',GAL+.08,ac,FL1+.52,w,1.04,.03,null);tinst(L1,'timber',GAL+.08,ac,FL1+1.08,w,.07,.12,null)}
 HOUSES.forEach((h,hi)=>{const ac=Math.floor(((h.a0+h.a1)/2)/5)*5+2.5,[x,z]=PA(GAL,ac),g=new T.Group();g.position.set(x,0,z);g.rotation.y=TRY(ac);L1.add(g);
  const n=26,rh=FL1/n,tr=.3;for(let k=0;k<n;k++){const y=FL1-(k+1)*rh;inst(g,'timber',0,y+rh/2,.15+k*tr+tr/2,1.9,.06,tr-.01);inst(g,'timber',0,y+rh*.25-.02,.15+k*tr+tr*.95,1.86,rh*.5,.04)}
  const L=n*tr,ang=Math.atan2(FL1,L);for(const s of[-1,1]){const st=box(g,'stucco',s*1.02,FL1/2-.12,.15+L/2,.12,.34,Math.hypot(L,FL1),{use:h.c});st.rotation.x=ang;
   const hr=box(g,'steel',s*1.02,FL1/2+.85,.15+L/2,.05,.05,Math.hypot(L,FL1),{edge:false});hr.rotation.x=ang;for(let k=1;k<6;k++)inst(g,'steel',s*1.02,FL1*(1-k/6)+.45,.15+L*k/6,.04,.9,.04)}
  if(hi%2===0){const sl=box(g,'steel',2.3,FL1/2+.25,1+L*.55,.7,.06,Math.hypot(L*1.1,FL1-.5),{edge:false});sl.rotation.x=Math.atan2(FL1-.5,L*1.1);for(const s of[-1,1]){const lp=box(g,'stucco',2.3+s*.36,FL1/2+.4,1+L*.55,.04,.3,Math.hypot(L*1.1,FL1-.5),{use:h.c,edge:false});lp.rotation.x=sl.rotation.x}
   box(g,'stucco',2.3,FL1+.55,.6,.9,1.1,.9,{use:h.c})}
  box(g,'stucco',-1.7,FL1+.9,-.6,.06,1.6,1.1,{use:h.c});box(g,'paint',-1.66,FL1+1.2,-.6,.02,.7,.7,{use:0xf3ebd9})});   /* a house sign at the top of each stair */
 /* ================= inside: the learning street, classrooms, glimpsed through the glass ================= */
 for(let a=5;a<360;a+=10){if(inS(a,BRIDGE))continue;const [x,z]=PA((RI+6.6+RO-.45)/2,a);for(const [y0,y1] of[[.15,FL1-.35],[FL1,SOF]]){if(y0<1&&inS(a,GATE))continue;inst(L0,'partition',x,(y0+y1)/2,z,.14,y1-y0,RO-.45-RI-6.6,TRY(a))}}
 for(const [a0,a1] of NB)ring(L0,'balu',RI+6.6,RI+6.64,a0,a1,.15,FL1-.35,{edge:false});ring(L1,'balu',RI+6.6,RI+6.64,BRIDGE.a1,BRIDGE.a0+360,FL1,SOF,{edge:false});
 ring(L1,'balu',RI+3.6,RI+3.64,BRIDGE.a1,BRIDGE.a0+360,FL1,FL1+1.05,{edge:false});ring(L1,'timber',RI+3.56,RI+3.7,BRIDGE.a1,BRIDGE.a0+360,FL1+1.05,FL1+1.12,{edge:false});
 for(let a=1;a<360;a+=2.2){if(inS(a,BRIDGE))continue;const h=houseAt(a),c=h?h.c:OAKC;if(R()<.55)tinst(L0,'stucco',RI+6.3,a,.75,1.8,1.2,.5,c);       /* lockers, coloured by house */
  if(R()<.3){const [x,z]=PA(RI+2.6+R()*1.6,a+.8);inst(L0,'timber',x,.85,z,1.2,.06,1.2,R()*3);inst(L0,'stucco',x,.45,z,.12,.7,.12,0,0x2b2f36)}
  if(R()<.35)tinst(L1,'timber',RI+6.3,a,FL1+.6,1.9,1.2,.4,null)}
 for(let a=2.5;a<360;a+=5)tinst(L1,'lamp',RI+1.8,a,6.9,.42,.12,.42,null);
 for(let a=0;a<360;a+=4){if(R()<.68)continue;const [x,z]=PA(RI+1.4+R()*4.4,a+R()*3);if(!inS(a,BRIDGE))asset(R()<.6?'child_walk':'child_stand',x,.15,z,R()*6.3,1,0x2f5f8d,L0);const [x2,z2]=PA(RI+4.4+R()*2,a+R()*3);if(R()<.5)asset('child_walk',x2,FL1,z2,R()*6.3,1,0xc4532f,L1)}
 /* ================= the roof: eighteen north-light teeth across the ring ================= */
 {const gz=Geo(),gg=Geo(),gu=Geo(),gf=Geo(),gt=Geo(),up=[0,1,0],dn=[0,-1,0],north=[0,.25,-1];
  for(let k=0;k<NT;k++){const z0=tz(k);band(gg,z0,z0+GL,RE0,RE1,roofY,north,3);band(gz,z0+GL,z0+S,RE0,RE1,roofY,up,4);band(gu,z0+GL,z0+S,RI,RO,z=>roofY(z)-.3,dn,4)}
  fascia(gf,RE1,0,.14,true,-.12);fascia(gf,RE0,0,.14,false,-.12);const gtar=Geo(),glr=Geo();fascia(gtar,RE1,SOF-.07,-.12,true);fascia(glr,RE0,SOF-.07,-.12,false);emit(L2,gtar,'tar',{edge:true});emit(L2,glr,'timber',{edge:true});const gi=Geo();fascia(gi,RO-.46,SOF-.02,-.28,false);fascia(gi,RI+.02,SOF-.02,-.28,true);emit(L2,gi,'timber');
  /* every glazed face is a Warren truss: valley chord, ridge chord, diagonals, mullions */
  const nG=V(0,GL,-TH).normalize();
  for(let k=0;k<NT;k++){const zb=tz(k),zt=zb+GL;if(Math.abs(zb)>=RE1-.3)continue;
   for(const s of[-1,1]){const lo=Math.max(Math.sqrt(Math.max(0,RE0*RE0-zb*zb)),Math.sqrt(Math.max(0,RE0*RE0-zt*zt)))+.15,hi=Math.min(Math.sqrt(RE1*RE1-zb*zb),Math.sqrt(Math.max(0,RE1*RE1-zt*zt)))-.15;if(hi-lo<1)continue;
    beam(gt,V(s*lo,Y0-.1,zb),V(s*hi,Y0-.1,zb),nG,.2,.3);beam(gt,V(s*lo,Y0+TH-.13,zt),V(s*hi,Y0+TH-.13,zt),nG,.2,.26);
    const n=Math.max(1,Math.round((hi-lo)/2.4)),d=(hi-lo)/n;for(let i=0;i<n;i++){const xa=lo+i*d,xm=xa+d/2,xc=xa+d;beam(gt,V(s*xa,Y0,zb+.02),V(s*xm,Y0+TH-.25,zt-.04),nG,.11,.14);beam(gt,V(s*xm,Y0+TH-.25,zt-.04),V(s*xc,Y0,zb+.02),nG,.11,.14)}
    for(let x=lo+.6;x<hi;x+=1.2)beam(gt,V(s*x,Y0+.05,zb+.012),V(s*x,Y0+TH-.05,zt-.012),nG,.06,.12)}}
  /* the valley gutters */
  for(let k=1;k<NT;k++){const zb=tz(k);if(Math.abs(zb)>=RE1-.3)continue;for(const s of[-1,1]){const lo=Math.sqrt(Math.max(0,RE0*RE0-zb*zb)),hi=Math.sqrt(RE1*RE1-zb*zb);beam(gz,V(s*lo,Y0+.05,zb+.15),V(s*hi,Y0+.05,zb+.15),V(0,1,0),.36,.14)}}
  emit(L2,gz,'zinc',{edge:true});emit(L2,gg,'glass');emit(L2,gu,'timber');emit(L2,gf,'zinc',{edge:true});emit(L2,gt,'timber',{edge:true})}
 ring(L2,'timber',RO,RE1-.03,0,360,SOF-.05,SOF,{edge:false});ring(L2,'timber',RE0+.03,RI,0,360,SOF-.05,SOF,{edge:false});   /* eaves soffits */
 /* PV on every south slope, three panels up the slope, clear of the rim */
 {const len=Math.hypot(S-GL,TH),al=Math.atan2(TH,S-GL),dz=(S-GL)/len,dy=-TH/len,nz=TH/len,ny=(S-GL)/len;
  for(let k=0;k<NT;k++){const zr=tz(k)+GL,yr=Y0+TH;for(const t of[1.15,3.0,4.85]){const cz=zr+dz*t+nz*.12,cy=yr+dy*t+ny*.12,za=cz-dz*.85,zb2=cz+dz*.85;
    for(let x=-RE1;x<RE1;x+=1.06){let ok=true;for(const xx of[x-.5,x+.5])for(const zz of[za,zb2]){const r=Math.hypot(xx,zz);if(r<RE0+.7||r>RE1-.7)ok=false}if(ok)inst(L2,'pv',x,cy,cz,1.0,.04,1.68,0,null,al)}}}}
 /* ================= the link and the sports hall ================= */
 {const H=HALL,LK={x0:H.x1,x1:-49.4,z0:-7,z1:-2};box(L0,'slab',(LK.x0+LK.x1)/2,.075,(LK.z0+LK.z1)/2,LK.x1-LK.x0,.15,LK.z1-LK.z0,{edge:false});box(L0,'zinc',(LK.x0+LK.x1)/2,3.75,(LK.z0+LK.z1)/2,LK.x1-LK.x0+.4,.3,LK.z1-LK.z0+.6);
  for(const z of[LK.z0,LK.z1])skin(box(L0,'glass',(LK.x0+LK.x1)/2,1.9,z,LK.x1-LK.x0,3.5,.04,{edge:false}));for(let x=LK.x0+2;x<LK.x1;x+=2.4)for(const z of[LK.z0,LK.z1])inst(L0,'timber',x,1.9,z,.1,3.5,.2);
  box(L0,'concrete',(H.x0+H.x1)/2,.25,(H.z0+H.z1)/2,H.x1-H.x0+.3,.5,H.z1-H.z0+.3,{edge:false});
  const HW=[],sawZ=[];for(let i=0;i<4;i++){const z=H.z0+i*H.TS;sawZ.push([z,H.H],[z+H.GL,H.H+H.TH])}sawZ.push([H.z1,H.H]);
  const hy=z=>{const t=((z-H.z0)%H.TS+H.TS)%H.TS;return z>=H.z1-1e-6?H.H:t<H.GL?H.H+H.TH*t/H.GL:H.H+H.TH*(1-(t-H.GL)/(H.TS-H.GL))};
  for(const [x,dx] of[[H.x0,.4],[H.x1-.4,.4]]){const sh=new T.Shape();sh.moveTo(-H.z0,.5);sh.lineTo(-H.z1,.5);for(let i=sawZ.length-1;i>=0;i--)sh.lineTo(-sawZ[i][0],sawZ[i][1]);sh.lineTo(-H.z0,.5);
   const g=new T.ExtrudeGeometry(sh,{depth:dx,bevelEnabled:false});g.rotateY(Math.PI/2);const m=mesh(L0,g,'timber',{edge:true});m.position.x=x;HW.push(m)}
  HW.push(box(L0,'timber',(H.x0+H.x1)/2,(H.H+.5)/2,H.z1-.2,H.x1-H.x0-.8,H.H-.5,.4));HW.push(box(L0,'timber',(H.x0+H.x1)/2,(H.H+3.9)/2,H.z0+.2,H.x1-H.x0-.8,H.H-3.9,.4));skin(HW);
  skin(box(L0,'glass',(H.x0+H.x1)/2,2.2,H.z0+.22,H.x1-H.x0-.8,3.4,.06,{edge:false}));for(let x=H.x0+1.6;x<H.x1-1;x+=2.2)inst(L0,'timber',x,2.2,H.z0-.02,.14,3.4,.44);   /* community foyer to the street */
  box(L0,'timber',(H.x0+H.x1)/2,4.0,H.z0-2.4,H.x1-H.x0+2,.3,5.2);for(let x=H.x0+2;x<H.x1;x+=4)inst(L0,'lamp',x,3.87,H.z0-2.6,.4,.06,.4);
  for(let z=H.z0+3;z<H.z1-2;z+=2.6){inst(L0,'timber',H.x0-.13,(H.H+.5)/2,z,.24,H.H-.6,.14);if(Math.abs(z+4.5)>3)inst(L0,'timber',H.x1+.13,(H.H+.5)/2,z,.24,H.H-.6,.14)}
  const gr=Geo(),gg=Geo(),gu=Geo(),gt=Geo(),gc=Geo();
  for(let i=0;i<4;i++){const z=H.z0+i*H.TS,zr=z+H.GL,ye=H.H+H.TH,ze=z+H.TS;
   const xa0=H.x0+.4,xa1=H.x1-.4;quad(gg,V(xa0,H.H,z),V(xa1,H.H,z),V(xa1,ye,zr),V(xa0,ye,zr),V(0,.2,-1));quad(gr,V(xa0,ye,zr),V(xa1,ye,zr),V(xa1,H.H,ze),V(xa0,H.H,ze),V(0,1,.3));quad(gu,V(H.x0+.4,ye-.35,zr+.1),V(H.x1-.4,ye-.35,zr+.1),V(H.x1-.4,H.H-.35,ze),V(H.x0+.4,H.H-.35,ze),V(0,-1,-.3));
   const nG=V(0,H.GL,-H.TH).normalize();beam(gt,V(H.x0+.4,H.H-.2,z+.05),V(H.x1-.4,H.H-.2,z+.05),nG,.32,.5);beam(gt,V(H.x0+.4,ye-.22,zr-.05),V(H.x1-.4,ye-.22,zr-.05),nG,.32,.42);
   const n=10,d=(H.x1-H.x0-.8)/n;for(let j=0;j<n;j++){const xa=H.x0+.4+j*d;beam(gt,V(xa,H.H-.1,z+.08),V(xa+d/2,ye-.3,zr-.08),nG,.24,.26);beam(gt,V(xa+d/2,ye-.3,zr-.08),V(xa+d,H.H-.1,z+.08),nG,.24,.26)}
   for(const x of[H.x0+.2,H.x1-.2]){beam(gc,V(x,ye+.06,zr),V(x,H.H+.06,ze),V(0,1,0),.52,.14);beam(gc,V(x,H.H+.06,z),V(x,ye+.06,zr),V(0,1,0),.52,.14)}}
  emit(L2,gr,'lawn',{edge:true});emit(L2,gg,'glass');emit(L2,gu,'timber');emit(L2,gt,'timber',{edge:true});emit(L2,gc,'zinc');
  box(L0,'timber',(H.x0+H.x1)/2,.54,(H.z0+H.z1)/2,H.x1-H.x0-.8,.08,H.z1-H.z0-.8,{edge:false});
  const cx=(H.x0+H.x1)/2,cz=(H.z0+H.z1)/2;for(const [w,d] of[[22,40],[.12,40],[22,.12]])box(L0,'paint',cx,.585,cz,w,.01,d,{use:0xf3ebd9});box(L0,'paint',cx,.586,cz,14,.01,28,{use:0x3f7f6b});
  for(const s of[-1,1]){box(L0,'steel',cx,1.9,cz+s*20.6,.1,2.8,.1);box(L0,'paint',cx,3.4,cz+s*20.3,1.8,1.05,.05,{use:0xf3ebd9})}
  for(let i=0;i<60;i++)inst(L0,'stucco',H.x0+.48,1+R()*6,H.z0+4+R()*(H.z1-H.z0-8),.12,.25,.3,0,[0xc4532f,0xe8b24a,0x2f5f8d,0x3f7f6b][i%4]);   /* climbing wall */
  for(const x of[H.x0-.05,H.x1+.05])for(let z=H.z0+4.3;z<H.z1-2;z+=2.6){if(x>H.x1-1&&Math.abs(z+4.5)<4)continue;inst(L0,'win',x,6.9,z,.16,1.5,1.7);inst(L0,'zinc',x+(x<H.x0?-.1:.1),6.1,z,.22,.06,1.9)}
  for(const dx of[-.8,.8])box(L0,'win',cx+dx,1.6,H.z0+.2,1.5,2.4,.14,{edge:false,use:0x2a2420});box(L0,'stucco',cx,2.9,H.z0+.24,3.4,.14,.2,{use:0x5a4a3a});
  for(let x=H.x0+3;x<H.x1-2;x+=3.4)asset('bike_rack',x,.1,H.z0-6.2,0,1,0x8b95a0);for(let x=H.x0+3;x<H.x1-2;x+=1.2)if(R()<.5)asset('bicycle',x,.1,H.z0-6.2,Math.PI/2,1,[0x3d5a6e,0x2b2f36,0x8a3a2a][(R()*3)|0]);
  kids(10,cx,cz,18,34,.58)}
 /* ================= the yard round the oak ================= */
 const Y=new T.Group();M.L.land.add(Y);
 ring(G0,'site',0,RI,0,360,-.04,.06,{edge:false});for(const r of[10.5,16.5,22.5,28.5])ring(G0,'lioz',r-.35,r+.35,0,360,-.04,.068,{edge:false,st:2});
 ring(Y,'stucco',17.2,27.6,8,62,.06,.1,{edge:false,use:0xa9583f});ring(Y,'stucco',18.2,28.2,118,160,.06,.1,{edge:false,use:0x557a8e});
 for(const [cx,cz,rx,rz,hh] of[[-10,20,6,4.5,.9],[6,16,4.5,3.4,.6],[0,-27,3.6,2.6,.5]]){const pts=[];for(let i=0;i<24;i++){const a=i/24*6.283;pts.push([cx+rx*Math.cos(a),cz+rz*Math.sin(a)])}prism(Y,'lawn',pts,.06,.06+hh*.5,{edge:false});prism(Y,'lawn',pts.map(([x,z])=>[cx+(x-cx)*.62,cz+(z-cz)*.62]),.06,.06+hh,{edge:false})}                           /* soft play surfaces by the young houses */
 ring(Y,'lawn',0,OAKR-.25,0,360,.06,.12,{cx:OAK[0],cz:OAK[1],edge:false});
 ring(Y,'concrete',OAKR-.2,OAKR+.2,0,360,.06,.4,{cx:OAK[0],cz:OAK[1]});ring(Y,'timber',OAKR-.28,OAKR+.28,0,360,.4,.48,{cx:OAK[0],cz:OAK[1]});
 asset('tree_oak',OAK[0],.12,OAK[1],.6,1.65,0x5f7d3c,Y);for(let i=0;i<16;i++){const aa=R()*6.283,r=2+R()*4.6;asset(R()<.6?'grass_tuft':'shrub_round',OAK[0]+r*Math.cos(aa),.12,OAK[1]+r*Math.sin(aa),R()*6,.5+R()*.3,0x5f7d3c,Y)}
 for(let s=0;s<3;s++){ring(Y,'concrete',12+s*1.1,13.1+s*1.1,196,252,.06,.42+s*.42,{cx:OAK[0],cz:OAK[1]});ring(Y,'timber',12.15+s*1.1,12.7+s*1.1,198,250,.42+s*.42,.48+s*.42,{cx:OAK[0],cz:OAK[1],edge:false})}  /* the outdoor class, three steps */
 {const sx=17,sz=15;ring(Y,'sand',0,4.6,0,360,.06,.12,{cx:sx,cz:sz,edge:false});ring(Y,'timber',4.6,5.0,0,360,.06,.36,{cx:sx,cz:sz});asset('drinking_fountain',sx+5.6,.06,sz,0,1,0xd8d4cc,Y);asset('tree_cherry',sx+7,.06,sz+5,1,.9,0xd99aa8,Y)}
 {const pts=[];for(let z=-21;z<=21;z+=1.5)pts.push([-23+Math.sin(z/8)*3,z]);strip(Y,'lawn',pts,4.6,.06,.11);strip(Y,'stone',pts,1.5,.06,.2);strip(Y,'water',pts,1.0,.06,.21);
  for(let i=0;i<pts.length;i+=2)for(const s of[-1,1])asset(R()<.6?'reeds_clump':'grass_tuft',pts[i][0]+s*(1.3+R()*.8),.11,pts[i][1]+R(),R()*6,.8+R()*.4,0x8a9a5c,Y);
  for(const z of[-13,9])box(Y,'timber',-23+Math.sin(z/8)*3,.3,z,4.4,.08,1.2,{ry:Math.cos(z/8)*.37})}
 {const cx=12,cz=-16,w=18,d=11;box(Y,'stucco',cx,.08,cz,w,.06,d,{use:0x4d7a6a,edge:false});for(const [a,b,c2,e] of[[0,-d/2+.4,w-.8,.08],[0,d/2-.4,w-.8,.08],[-w/2+.4,0,.08,d-.8],[w/2-.4,0,.08,d-.8],[0,0,.08,d-.8]])box(Y,'paint',cx+a,.115,cz+b,c2,.01,e,{use:0xf3ebd9});
  for(const s of[-1,1]){for(const zz of[-1.5,1.5])box(Y,'steel',cx+s*(w/2-.6),.7,cz+zz,.08,1.3,.08,{edge:false});box(Y,'steel',cx+s*(w/2-.6),1.35,cz,.08,.08,3.08,{edge:false})}
  for(let x=-w/2;x<=w/2;x+=2.5)for(const s of[-1,1])inst(Y,'steel',cx+x,.6,cz+s*d/2,.06,1.2,.06);for(const s of[-1,1]){box(Y,'steel',cx,1.18,cz+s*d/2,w,.05,.05,{edge:false});box(Y,'steel',cx+s*w/2,1.18,cz,.05,.05,d,{edge:false})}}
 {const cx=-8,cz=-21;for(const [x,z,h] of[[-2,-2,3.4],[2,-2,3.4],[-2,2,3.4],[2,2,3.4],[5,-2,2.2],[5,2,2.2]])box(Y,'post',cx+x,h/2+.06,cz+z,.16,h,.16);box(Y,'timber',cx,2.1,cz,4.4,.12,4.4);box(Y,'timber',cx+3.5,1.3,cz,3.2,.12,4.4);
  for(const s of[-1,1])box(Y,'stucco',cx,2.6,cz+s*2.1,4.2,.9,.06,{use:0xc4532f});const sl=box(Y,'steel',cx-4.2,1.1,cz,4.6,.08,.9,{edge:false});sl.rotation.z=-.42;asset('play_swing',-14,.06,-8,.8,1,0xd8d4cc,Y);asset('play_slide',-2,.06,24,1.2,1,0xd8d4cc,Y);asset('play_swing',6,.06,26,.4,1,0xd8d4cc,Y)}
 for(let i=0;i<8;i++){const a=(218+i*4.6)*D2R,r=27+(i%2)*2.6;asset('picnic_table',r*Math.cos(a),.06,r*Math.sin(a),a+Math.PI/2,1,0xb37b4a,Y);if(i%2===0){box(Y,'steel',r*Math.cos(a),1.2,r*Math.sin(a),.05,2.4,.05,{edge:false});box(Y,'fabric',r*Math.cos(a),2.42,r*Math.sin(a),2.6,.06,2.6,{edge:false})}}
 asset('tree_birch',-17,.06,-13,0,.9,0x8aa05a,Y);asset('tree_cherry',4,.06,-28,2,.85,0xd99aa8,Y);asset('tree_birch',26,.06,4,1,.8,0x8aa05a,Y);
 kids(95,0,0,60,60,.06,(x,z)=>{const r=Math.hypot(x,z);return r<GAL-1&&Math.hypot(x-OAK[0],z-OAK[1])>OAKR+1&&!(x>2&&x<22&&z>-22&&z<-10)});
 kids(12,12,-16,15,8,.11);adults(8,0,0,50,50,.06,(x,z)=>Math.hypot(x,z)<GAL-2&&Math.hypot(x-OAK[0],z-OAK[1])>OAKR+1);
 /* round the outside: a granite strip, rain beds with shrubs and grasses, and the daily-mile loop for the children */
 {const cuts=[[250,290],[60,120],[178,192]];HOUSES.filter(h=>h.n!==6).forEach(h=>{const ac=Math.floor(((h.a0+h.a1)/2)/5)*5+2.5;cuts.push([ac-3.4,ac+3.4])});
  const free2=(a0,a1)=>{const out=[];let s0=a0;cuts.map(([x,y])=>[x,y]).sort((p,q)=>p[0]-q[0]).forEach(([x,y])=>{if(y<=s0||x>=a1)return;if(x>s0)out.push([s0,x]);s0=Math.max(s0,y)});if(s0<a1)out.push([s0,a1]);return out};
  for(const [a0,a1] of free2(-60,300)){ring(G0,'kerb',RO+.06,RO+1.7,a0,a1,-.03,.08,{edge:false});ring(G0,'lawn',RO+1.7,RO+4.2,a0,a1,-.03,.2,{edge:false});ring(G0,'timber',RO+4.2,RO+4.36,a0,a1,-.03,.3,{edge:false});
   for(let a=a0+.6;a<a1-.4;a+=1.15){const r=RO+2.1+R()*1.8,[x,z]=PA(r,a);const k=R();asset(k<.35?'shrub_round':k<.62?'grass_tuft':k<.86?'shrub_flowering':'grass_tuft',x,.2,z,R()*6,.5+R()*.3,k<.62?[0x5f7d3c,0x6f8a46,0x8a9a5c][(R()*3)|0]:[0xc99ab8,0xd9b35a,0xb88aa8][(R()*3)|0])}}
  for(const h of HOUSES.filter(h=>h.n!==6)){const ac=Math.floor(((h.a0+h.a1)/2)/5)*5+2.5;ring(G0,'lioz',RO+.06,RO+5,ac-3.4,ac+3.4,-.03,.085,{edge:false});
   for(const u of[-4.6,4.6]){const [x,z]=TAN(RO+3,ac,u);asset('bike_rack',x,.085,z,TRY(ac)+Math.PI/2,1,0x8b95a0)}asset('bench_timber',...TAN(RO+4.4,ac,0).flatMap((v,j)=>j?[.085,v]:[v]),TRY(ac)+Math.PI,1,0xb37b4a)}
  ring(G0,'stucco',RO+5,RO+7.4,0,360,-.03,.095,{edge:false,use:0x9c5a44,st:.8});for(let a=0;a<360;a+=1.6)tinst(G0,'paint',RO+6.2,a,.1,.7,.01,.08,0xf3ebd9);
  for(let a=0;a<360;a+=45)tinst(G0,'paint',RO+6.2,a,.101,.12,.01,2.3,0xf3ebd9)}
 /* shade sails over the sand and the dining terrace; hopscotch; planters at the gallery */
 for(const [cx,cz,r0,hs] of[[17,15,6.2,[3.6,2.8,4.2]],[-19,-19,5.5,[3.4,4.2,2.9]]]){const ps=[0,1,2].map(k=>{const a=(k*120+20)*D2R;return V(cx+r0*Math.cos(a),hs[k],cz+r0*Math.sin(a))});
  ps.forEach(q=>{box(Y,'steel',q.x,q.y/2+.03,q.z,.12,q.y+.06,.12,{edge:false});box(Y,'concrete',q.x,.1,q.z,.5,.08,.5,{edge:false})});
  const g=new T.BufferGeometry(),c=V((ps[0].x+ps[1].x+ps[2].x)/3,(ps[0].y+ps[1].y+ps[2].y)/3-.5,(ps[0].z+ps[1].z+ps[2].z)/3),pt=[];for(let k=0;k<3;k++){const A=ps[k],B=ps[(k+1)%3],m=V().addVectors(A,B).multiplyScalar(.5).lerp(c,.16);pt.push(A.x,A.y,A.z,m.x,m.y,m.z,c.x,c.y,c.z,m.x,m.y,m.z,B.x,B.y,B.z,c.x,c.y,c.z)}
  g.setAttribute('position',new T.Float32BufferAttribute(pt,3));g.computeVertexNormals();mesh(Y,g,'fabric',{use:0xf2eee5})}
 for(let k=0;k<8;k++){const x=20+(k<3?k:k<5?3:k<7?k-1:6)*1.05,z=-2+((k===3||k===5)?.55:(k===4||k===6)?-.55:0);box(Y,'paint',x,.072,z,.95,.01,(k===3||k===4||k===5||k===6)?.95:.95,{use:[0xe8b24a,0x2f5f8d,0xc4532f,0x3f7f6b][k%4]})}
 for(let i=0;i<72;i+=3){if(STAIR.has(i)||STAIR.has(i+1)||inS(i*5+2.5,BRIDGE)||inS(i*5+2.5,{a0:128,a1:147})||inS(i*5+2.5,{a0:213,a1:232}))continue;const [x,z]=PA(GAL-1.3,i*5+2.5);box(Y,'timber',x,.42,z,1.6,.72,.9,{ry:TRY(i*5+2.5)});asset(R()<.5?'shrub_round':'grass_tuft',x,.78,z,R()*6,.9,0x5f7d3c,Y)}
 /* a few vents and hatches on the roof */
 for(const k of[2,5,8,11,14])for(const sg of[-1,1]){const z=tz(k)+GL+2.2,r=42;if(Math.abs(z)>=r)continue;const x=sg*Math.sqrt(r*r-z*z);box(L2,'zinc',x,roofY(z)+.55,z,.5,1.1,.5,{edge:false});box(L2,'zinc',x,roofY(z)+1.14,z,.72,.08,.72,{edge:false})}
 /* under the bridge: paving to the park */
 ring(G0,'lioz',RI,RO+2,BRIDGE.a0,BRIDGE.a1,-.04,.08,{edge:false});kids(16,0,42,28,12,.08,(x,z)=>Math.hypot(x,z)>RI+.5&&Math.hypot(x,z)<RO);
 /* ================= the north plaza, bikes, the bus stop, drop-off ================= */
 {const pl=[[-58,-84.5],[58,-84.5],[58,-44],[-58,-44]];prism(G0,'stone',pl,-.04,.06,{edge:false});for(let x=-54;x<=54;x+=12)box(G0,'lioz',x,.03,-64,1.2,.07,41,{edge:false,plain:true});
  for(let i=0;i<4;i++){const cx=-33+i*22,cz=-73;for(const x of[-8.5,0,8.5])for(const z of[-2.6,2.6])box(LD,'steel',cx+x,1.25,cz+z,.12,2.5,.12,{edge:false});box(LD,'zinc',cx,2.55,cz,18.4,.12,6.4);box(LD,'lawn',cx,2.68,cz,17.8,.14,5.8,{edge:false});for(const z of[-3.26,3.26])box(LD,'timber',cx,2.4,cz+z,18.5,.36,.1,{edge:false});
   for(let x=-8.4;x<8.4;x+=.72)for(const z of[-1.4,1.4])asset('bicycle',cx+x,.06,cz+z,Math.PI/2+(R()-.5)*.2,1,[0x3d5a6e,0x2b2f36,0x8a3a2a,0xd9d4cb,0x3f7f6b][(R()*5)|0])}
  for(let x=-50;x<52;x+=3.2)if(Math.abs(x)>10&&R()<.6)asset('bicycle',x,.06,-60,Math.PI/2,1,0x3d5a6e);for(let x=-48;x<50;x+=2.8)asset('bike_rack',x,.06,-60,0,1,0x8b95a0);
  for(const [x,z] of[[-50,-50],[50,-50],[-50,-80],[50,-80],[-20,-52],[20,-52]])asset('tree_street_young',x,.06,z,R()*6,1,0x6f8a46);
  for(let x=-44;x<46;x+=11)asset('bench_timber',x,.06,-56,0,1,0xb37b4a);for(const x of[-40,-14,14,40])asset('lamp_park',x,.06,-64,0,1);
  box(G0,'lioz',0,.07,-50.5,20,.06,5,{edge:false});for(let z=-84;z<-60;z+=3)box(G0,'lioz',0,.065,z,3,.03,1.5,{edge:false});
  kids(45,0,-66,96,28,.06);adults(20,0,-68,100,30,.06)}
 box(G0,'kerb',-93,.04,-38.5,34,.12,16.6,{edge:false,plain:true});strip(G0,'kerb',[[-122.2,-40],[-112,-40],[-106,-38]],3,-.03,.08);
 /* ================= kitchen yard, staff parking, the school garden ================= */
 {box(G0,'site',-56,.05,-58,22,.1,20,{edge:false,plain:true});box(G0,'site',-74,.05,-58,16,.1,7,{edge:false,plain:true});asset('truck_delivery',-58,.1,-60,Math.PI/2,1,0xe9e6df);
  for(let x=-64;x<-48;x+=2.6)inst(LD,'stucco',x,.7,-48.6,1.2,1.3,1,0,0x4f6e43);box(LD,'tar',-46,1.2,-66.5,8,2.4,4.5);box(LD,'zinc',-46,2.5,-66.5,8.4,.2,4.9);
  box(G0,'road',-104,.08,-64,40,.16,34,{edge:false,plain:true});for(let x=-122;x<=-86;x+=2.6){for(const z of[-80.5,-47.5])inst(G0,'paint',x,.165,z,.12,.01,5,0,0xf3ebd9)}
  const CARS=['car_compact_ev','car_hatchback','car_sedan','car_estate','car_suv'],CC=[0xe9e6df,0x2b2f36,0x9aa2a8,0x7a2e2a,0x31476b,0xd8d2c2];
  for(let x=-120.7;x<-86;x+=2.6)for(const z of[-80.5,-47.5])if(R()<.7)asset(CARS[(R()*CARS.length)|0],x,.16,z,Math.PI/2+(z>-60?Math.PI:0),1,CC[(R()*CC.length)|0]);
  box(G0,'road',-124,.085,-64,12,.17,8,{edge:false,plain:true});for(const z of[-82.6,-45.4])box(G0,'kerb',-104,.12,z,40,.24,.3,{edge:false,plain:true});
  for(let x=-120;x<-86;x+=6)if(R()<.5)asset('tree_street_young',x,.16,-64+(R()<.5?-14:14)*0,0,1,0x6f8a46)}
 {box(G0,'lawn',82,.05,0,48,.1,72,{edge:false,plain:true});for(const x of[68.5,77.5,86.5])box(G0,'sand',x,.11,-10,2.6,.04,44,{edge:false,plain:true});box(G0,'sand',82,.115,-36+2,46,.05,2.4,{edge:false,plain:true});for(let i=0;i<12;i++){const x=64+(i%4)*9,z=-30+((i/4)|0)*10;box(LD,'timber',x,.35,z,6,.6,2.4);box(LD,'lawn',x,.66,z,5.6,.04,2,{edge:false});for(let k=0;k<4;k++)asset('grass_tuft',x-2+k*1.3,.68,z,R()*6,1.2,0x6f8a46)}
  const gx=84,gz=20;box(LD,'concrete',gx,.25,gz,16,.3,8,{edge:false});skin(box(LD,'glass',gx,1.6,gz,15.6,2.4,7.6,{edge:false}));for(let x=-7.8;x<=7.8;x+=1.3)inst(LD,'timber',gx+x,1.6,gz+3.85,.08,2.4,.08),inst(LD,'timber',gx+x,1.6,gz-3.85,.08,2.4,.08);
  for(const s of[-1,1]){const r=box(LD,'glass',gx,3.6,gz+s*2,16,.05,4.4,{edge:false});r.rotation.x=s*.42}box(LD,'timber',gx,4.48,gz,16,.12,.16);
  for(const [x,z] of[[100,-24],[100,-8],[66,24]])asset('tree_cherry',x,.1,z,R()*6,.9,0xd99aa8);
  for(let z=-35;z<36;z+=1.6)for(const x of[57.8,106.2])inst(LD,'post',x,.5,z,.08,1,.08);for(const x of[57.8,106.2])box(LD,'timber',x,.95,0,.06,.08,71);kids(8,80,0,40,60,.1)}
 /* ================= streets: a connected grid, kerbs stopped at crossings ================= */
 const EW=[{z:-290,w:9},{z:-196,w:9},{z:-94,w:12,bus:1},{z:186,w:9},{z:280,w:9}],NS=[{x:-262,w:9},{x:-130,w:9,park:1},{x:-6,w:9,z1:-94},{x:116,w:9,park:1},{x:250,w:9}];
 const XL=-330,XR=330,ZT=-330,ZB=330,SW=3.2;
 const gaps=(lo,hi,cuts)=>{const out=[];let s=lo;cuts.filter(c=>c[1]>lo&&c[0]<hi).sort((a,b)=>a[0]-b[0]).forEach(([a,b])=>{if(a>s)out.push([s,a]);s=Math.max(s,b)});if(s<hi)out.push([s,hi]);return out};
 for(const e of EW){box(G0,'road',0,.04,e.z,XR-XL,.12,e.w,{edge:false,plain:true});const cut=NS.filter(n=>n.z1==null||n.z1>=e.z-1).map(n=>[n.x-n.w/2,n.x+n.w/2]),cutS=NS.filter(n=>n.z1==null||n.z1>=e.z-1).map(n=>[n.x-n.w/2-.15,n.x+n.w/2+.15]);
  for(const s of[-1,1]){const ex=e.bus&&s>0?[[17,59]]:[];for(const [a,b] of gaps(XL,XR,[...cut,...ex]))box(G0,'kerb',(a+b)/2,.09,e.z+s*(e.w/2+.075),b-a,.18,.15,{edge:false,plain:true});for(const [a,b] of gaps(XL,XR,[...cutS,...ex]))box(G0,'site',(a+b)/2,.08,e.z+s*(e.w/2+.15+SW/2),b-a,.16,SW,{edge:false,plain:true})}
  for(const [a,b] of gaps(XL,XR,cut.map(([a,b])=>[a-4,b+4])))for(let x=a+2;x<b-3;x+=9)inst(G0,'paint',x+1.5,.111,e.z,3,.01,.14,0,0xf3ebd9);
  if(e.bus)for(const s of[-1,1])for(const [a,b] of gaps(XL,XR,cut))inst(G0,'paint',(a+b)/2,.106,e.z+s*(e.w/2-.9),b-a,.01,1.6,0,0xa8563f);
  for(const n of NS){if(n.z1!=null&&n.z1<e.z-1)continue;for(const s of[-1,1]){const x=n.x+s*(n.w/2+.15+1.7);for(let k=0;k<Math.floor(e.w/.9);k++)inst(G0,'paint',x,.112,e.z-e.w/2+.45+k*.9,2.6,.01,.5,0,0xf3ebd9)}}
  for(let x=XL+10;x<XR;x+=34){if(NS.some(n=>Math.abs(n.x-x)<10))continue;for(const s of[-1,1])asset('lamp_street',x+(s>0?17:0),.16,e.z+s*(e.w/2+SW-.4),s>0?-Math.PI/2:Math.PI/2,1)}}
 for(const n of NS){const z0=ZT,z1=n.z1!=null?n.z1:ZB;box(G0,'road',n.x,.048,(z0+z1)/2,n.w,.136,z1-z0,{edge:false,plain:true});
  const es=EW.filter(e=>e.z<=z1+1),cut=es.map(e=>[e.z-e.w/2-.15,e.z+e.w/2+.15]),cutS=es.map(e=>[e.z-e.w/2-.15-SW,e.z+e.w/2+.15+SW]);
  for(const s of[-1,1]){for(const [a,b] of gaps(z0,z1,cut))if(b-a>.5)box(G0,'kerb',n.x+s*(n.w/2+.075),.09,(a+b)/2,.15,.18,b-a,{edge:false,plain:true});for(const [a,b] of gaps(z0,z1,cutS))if(b-a>.5)box(G0,'site',n.x+s*(n.w/2+.15+SW/2),.08,(a+b)/2,SW,.16,b-a,{edge:false,plain:true})}
  for(const [a,b] of gaps(z0,z1,cut.map(([a,b])=>[a-4,b+4])))for(let z=a+2;z<b-3;z+=9)inst(G0,'paint',n.x,.127,z+1.5,.14,.01,3,0,0xf3ebd9);
  for(const e of es)for(const s of[-1,1]){const z=e.z+s*(e.w/2+.15+1.7);if(z>z1)continue;for(let k=0;k<Math.floor(n.w/.9);k++)inst(G0,'paint',n.x-n.w/2+.45+k*.9,.128,z,.5,.01,2.6,0,0xf3ebd9)}
  if(n.park){const CARS=['car_compact_ev','car_hatchback','car_sedan','car_estate','car_suv','van'],CC=[0xe9e6df,0x2b2f36,0x9aa2a8,0x7a2e2a,0x31476b,0xd8d2c2,0x5b6b4a];for(const s of[-1,1])for(let z=z0+4;z<z1-4;z+=5.6){if(es.some(e=>Math.abs(e.z-z)<16)||R()<.5||(n.x===-130&&s>0&&Math.abs(z+64)<7))continue;asset(CARS[(R()*CARS.length)|0],n.x+s*(n.w/2-1.1),.116,z,s>0?Math.PI/2:-Math.PI/2,1,CC[(R()*CC.length)|0])}}
  for(let z=z0+12;z<z1;z+=34){if(es.some(e=>Math.abs(e.z-z)<10))continue;asset('lamp_street',n.x+(n.w/2+SW-.4),.16,z,Math.PI,1)}}
 /* the bus route: a stop for the school, a bus pulling in, a raised crossing, the drop-off */
 {const z=-94;asset('bus_shelter',-30,.16,z+6+2.6,Math.PI,1,0x8b95a0);asset('bus_shelter',-12,.16,z-6-2.4,0,1,0x8b95a0);asset('bus_city',-30,.1,z+3,0,1,0xc4532f);asset('bus_city',140,.1,z-3,Math.PI,1,0xc4532f);
  box(G0,'site',4,.15,z,8,.1,12,{edge:false,plain:true});for(let k=0;k<12;k++)inst(G0,'paint',4,.203,z-5.5+k,7.4,.01,.5,0,0xf3ebd9);
  box(G0,'road',38,.04,z+7.69,42,.12,3.38,{edge:false,plain:true});box(G0,'kerb',38,.09,z+9.47,42,.18,.15,{edge:false,plain:true});for(const x of[17.07,58.93])box(G0,'kerb',x,.09,z+7.69,.15,.18,3.38,{edge:false,plain:true});for(let x=20;x<=56;x+=6)inst(G0,'paint',x,.106,z+7.7,.12,.01,3.2,0,0xf3ebd9);
  const CC=[0xe9e6df,0x2b2f36,0x9aa2a8,0x31476b];for(let x=23;x<56;x+=6)if(R()<.6)asset(R()<.5?'car_compact_ev':'car_estate',x,.1,z+7.7,0,1,CC[(R()*4)|0]);
  for(let x=-300;x<320;x+=40){if(NS.some(n=>Math.abs(n.x-x)<12)||Math.abs(x)<60)continue;asset(R()<.5?'car_hatchback':'car_sedan',x,.1,z+(R()<.5?-2.6:2.6),R()<.5?0:Math.PI,1,[0xe9e6df,0x2b2f36,0x9aa2a8,0x7a2e2a][(R()*4)|0])}
  for(let x=-310;x<320;x+=30){if(NS.some(n=>Math.abs(n.x-x)<10)||Math.abs(x)<60)continue;asset('tree_street_young',x,.16,z-6-2.2,R()*6,1.1,0x6f8a46)}
  adults(40,0,z-8,600,2,.16);adults(30,0,z+8,600,2,.16);asset('cyclist',-80,.1,z+5.4,0,1,0x2b2f36);asset('cyclist',60,.1,z-5.4,Math.PI,1,0x3d5a6e)}
 /* ================= the park: paths, the pitch and track, the pond ================= */
 {const P={x:4,z:118,w:64,d:42},tw=7.5;
  const stad=(w,d,n=24)=>{const r=d/2,o=[];for(let i=0;i<=n;i++){const a=-Math.PI/2+Math.PI*i/n;o.push([w/2+r*Math.cos(a),r*Math.sin(a)])}for(let i=0;i<=n;i++){const a=Math.PI/2+Math.PI*i/n;o.push([-w/2+r*Math.cos(a),r*Math.sin(a)])}return o.map(([x,z])=>[P.x+x,P.z+z])};
  prism(G0,'play',stad(P.w-4,P.d+2*tw+4),-.04,.08,{edge:false,holes:[stad(P.w-4,P.d+4).reverse()]});prism(G0,'lawn',stad(P.w-4,P.d+4),-.04,.1,{edge:false});
  box(G0,'paint',P.x,.111,P.z,P.w,.01,.12,{use:0xf3ebd9});for(const [a,b,c,d] of[[0,-P.d/2,P.w,.12],[0,P.d/2,P.w,.12],[-P.w/2,0,.12,P.d],[P.w/2,0,.12,P.d],[0,0,.12,P.d]])box(G0,'paint',P.x+a,.112,P.z+b,c,.01,d,{use:0xf3ebd9});
  for(const s of[-1,1]){box(LD,'steel',P.x+s*P.w/2,1,P.z-2.5,.1,2,.1,{edge:false});box(LD,'steel',P.x+s*P.w/2,1,P.z+2.5,.1,2,.1,{edge:false});box(LD,'steel',P.x+s*P.w/2,2,P.z,.1,.1,5.1,{edge:false})}
  kids(20,P.x,P.z,P.w-6,P.d-6,.1);adults(8,P.x,P.z+P.d/2+12,60,4,.08);
  const path=(pts,w)=>strip(G0,'path',pts,w,-.02,.07);
  path([[0,52],[2,60],[4,70],[-14,78],[-40,84],[-70,92],[-110,100],[-124,100]],4);path([[4,70],[34,78],[70,82],[110,86]],3.6);path([[-40,84],[-62,108],[-64,150],[-40,168],[0,172],[50,170],[110,172]],3);
  path([[-124,64],[-90,66],[-60,62],[-36,60],[-20,58],[0,56],[30,60],[60,58],[90,62],[110,62]],3);
  const pond=[];for(let i=0;i<28;i++){const a=i/28*6.283,r=15+3*Math.sin(3*a+1)+2*Math.cos(5*a);pond.push([-92+r*1.25*Math.cos(a),132+r*Math.sin(a)])}
  prism(G0,'sand',pond.map(([x,z])=>[-92+(x+92)*1.12,132+(z-132)*1.12]),-.04,.07,{edge:false});prism(G0,'water',pond,-.04,.09,{edge:false});
  strip(LD,'timber',[[-114,128],[-100,131],[-86,134],[-64,132]],1.8,.32,.42);for(let x=-112;x<-66;x+=3)inst(LD,'post',x,.2,131,.15,.4,.15);
  for(let i=0;i<30;i++){const a=R()*6.283,r=17+R()*3;asset('reeds_clump',-92+r*1.25*Math.cos(a),.07,132+r*Math.sin(a),R()*6,1,0x8a9a5c)}
  for(let i=0;i<18;i++)asset('wildflowers',72+R()*34,0,142+R()*32,R()*6,1,0xc9b0d0);for(let i=0;i<12;i++)asset('wildflowers',-120+R()*26,0,160+R()*16,R()*6,1,0xe8d27a);
  const T2=[['tree_birch',-114,72],['tree_birch',-108,80],['tree_birch',-116,88],['tree_oak',70,150],['tree_plane',-36,162],['tree_birch',96,74],['tree_birch',104,82],['tree_lime',-60,112],['tree_willow',-112,162],['tree_birch',66,96],['tree_cherry',-50,80]];
  for(const [cx,cz,rx,rz] of[[70,150,30,16],[-100,82,16,10],[-36,160,18,9]]){const pts=[];for(let i=0;i<26;i++){const a=i/26*6.283,k=1+.12*Math.sin(3*a+cx);pts.push([cx+rx*k*Math.cos(a),cz+rz*k*Math.sin(a)])}prism(G0,'heather',pts,-.04,.064,{edge:false})}
  T2.forEach(([n,x,z])=>asset(n,x,0,z,R()*6,.9+R()*.2,0x5f7d3c));for(let x=-110;x<110;x+=18)asset('bench_timber',x,.07,60.5,Math.PI,1,0xb37b4a);adults(30,-10,120,220,100,0,(x,z)=>Math.hypot((x+92)/1.25,z-132)>19&&!(Math.abs(x-4)<46&&Math.abs(z-118)<33))}
 /* ================= the neighbourhood ================= */
 const PAL=[['ybrick',null],['ybrick',null],['brick',null],['fbrick',null],['stucco',0xe6dccb],['stucco',0xd9c49a],['stucco',0xb9a88e],['stucco',0x8f9a92],['stucco',0xc46e4e],['stucco',0x6f7f8c],['stucco',0xe9e4da],['ftimber',null]];
 const FH=3.05;
 function windows(cx,cz,w,D,fl,ry,shopSide,role,street){const tx=Math.cos(ry),tz2=-Math.sin(ry),nx=Math.sin(ry),nz=Math.cos(ry),nb=Math.max(2,Math.floor(w/2.7));
  for(let f=0;f<fl;f++)for(let k=0;k<nb;k++){const u=-w/2+w*(k+.5)/nb;for(const sv of[1,-1]){const x=cx+tx*u+nx*sv*(D/2),z=cz+tz2*u+nz*sv*(D/2),y=f*FH+(f?1.65:1.5);
   if(f===0&&sv===shopSide){inst(CX,'win',x,1.75,z,w/nb-.5,2.9,.14,ry);if(k%2===0)inst(CX,'stucco',x+nx*sv*.7,3.35,z+nz*sv*.7,w/nb-.3,.08,1.4,ry,[0x8a3a2a,0x3f5e3c,0x2f5f8d,0xd0b04a][(k/2|0)%4]);continue}
   const tall=f>0&&(k+f)%3===0;inst(CX,'win',x,y+(tall?-.25:0),z,1.35,tall?2.3:1.65,.14,ry);
   if(sv===street)inst(CX,'concrete',x+nx*sv*.08,y-(tall?1.45:.92),z+nz*sv*.08,1.6,.08,.16,ry,0xd8d4cc);
   if(sv===-street&&f>0&&k%2===1){inst(CX,'concrete',x+nx*sv*.75,y-1.38,z+nz*sv*.75,2.4,.16,1.5,ry,0xd8d4cc);inst(CX,'balu',x+nx*sv*1.48,y-.82,z+nz*sv*1.48,2.4,1,.04,ry)}}}}
 const GB=new Map();
 function gable(role,col,cx,cy,cz,ry,lx,D,hg,th){const k=role+'|'+(col??''),ent=GB.get(k)||(GB.set(k,{role,col,g:Geo()}),GB.get(k)),g=ent.g,c=Math.cos(ry),sn=Math.sin(ry);
  const W=(x,y,z)=>V(cx+x*c+z*sn,cy+y,cz-x*sn+z*c),a0=W(lx,0,-D/2),a1=W(lx,0,D/2),a2=W(lx,hg,0),b0=W(lx+th,0,-D/2),b1=W(lx+th,0,D/2),b2=W(lx+th,hg,0),ox=V(c,0,-sn);
  const t=(p,q,r,o)=>{const n=g.p.length/3;for(const v of[p,q,r])g.p.push(v.x,v.y,v.z);g.u.push(0,0,1,0,.5,1);const nn=V().crossVectors(V().subVectors(q,p),V().subVectors(r,p));if(nn.dot(o)<0)g.i.push(n,n+2,n+1);else g.i.push(n,n+1,n+2)};
  t(a0,a1,a2,ox.clone().negate());t(b0,b1,b2,ox);quad(g,a0,b0,b2,a2,V(-sn,1,-c));quad(g,a1,a2,b2,b1,V(sn,1,c))}
 function roofOn(cx,cz,w,D,h,ry,role,col,t){const W=w-.1,c=Math.cos(ry),sn=Math.sin(ry);
  const gi=(r2,lx,ly,lz,sx,sy,sz,cc,rx)=>inst(CX,r2,cx+lx*c+lz*sn,h+ly,cz-lx*sn+lz*c,sx,sy,sz,ry,cc,rx||0,'YXZ');
  if(t<.22){gi('roofdark',0,.06,0,W-.4,.12,D-.4);gi(role,0,.45,D/2-.15,W,.9,.3,col);gi(role,0,.45,-D/2+.15,W,.9,.3,col);for(let k=0;k<Math.floor(W/14);k++)gi('pv',-W/2+7+k*14,.4,0,8,.1,D*.5,null,-.25);gi('concrete',W*.3,.9,0,2.4,1.8,2.4,0xd8d4cc)}
  else if(t<.4){gi('lawn',0,.08,0,W-.6,.16,D-.6,0x8a9a5c);gi(role,0,.35,D/2-.15,W,.7,.3,col);gi(role,0,.35,-D/2+.15,W,.7,.3,col)}
  else if(t<.72){const a=.62,sl=D/2/Math.cos(a),rr=t<.56?'tile':'roofdark';for(const sd of[-1,1])gi(rr,0,Math.tan(a)*D/4+.02,sd*D/4,W,.16,sl+.35,null,sd*a);
   for(const sx of[-1,1])gable(role,col,cx,h,cz,ry,sx>0?W/2-.2:-W/2,D,Math.tan(a)*D/2,.2);
   for(let k=0;k<Math.floor(W/7);k++){gi('roofdark',-W/2+3.5+k*7,Math.tan(a)*D/4+.6,D/4+.3,1.8,1.2,1.4);gi('win',-W/2+3.5+k*7,Math.tan(a)*D/4+.6,D/4+1.02,1.2,.8,.04)}
   gi('brick',W*.25,Math.tan(a)*D/2,0,.7,1.6,.7)}
  else{const a=1.05,hh=2.6;for(const sd of[-1,1])gi('zinc',0,hh/2,sd*(D/2-hh/Math.tan(a)/2),W,.14,hh/Math.sin(a),null,sd*(Math.PI/2-a));gi('zinc',0,hh+.05,0,W,.1,D-2*hh/Math.tan(a)+.2);
   for(let k=0;k<Math.floor(W/3);k++)for(const sd of[-1,1])gi('win',-W/2+1.5+k*3,hh*.45,sd*(D/2-hh/Math.tan(a)*.45+.05),1.1,1.2,.06)}}
 function perimBlock(x0,z0,x1,z1,o={}){const D=12,sb=o.sb??2.2;x0+=sb;x1-=sb;z0+=sb;z1-=sb;
  box(G0,'lawn',(x0+x1)/2,.03,(z0+z1)/2,x1-x0,.06,z1-z0,{edge:false,plain:true});
  box(G0,'site',(x0+x1)/2,.075,(z0+z1)/2,x1-x0-2*D-4,.03,z1-z0-2*D-4,{edge:false,plain:true});
  const ci=[x0+D+2,z0+D+2,x1-D-2,z1-D-2];box(G0,'lawn',(ci[0]+ci[2])/2,.1,(ci[1]+ci[3])/2,ci[2]-ci[0]-6,.04,ci[3]-ci[1]-6,{edge:false,plain:true});
  for(let k=0;k<3;k++)asset(R()<.5?'tree_birch':'tree_maple',ci[0]+5+R()*(ci[2]-ci[0]-10),.12,ci[1]+5+R()*(ci[3]-ci[1]-10),R()*6,.85,0x6f8a46);asset('play_swing',(ci[0]+ci[2])/2,.12,(ci[1]+ci[3])/2,0,1,0xd8d4cc);
  for(let k=0;k<4;k++)asset('picnic_table',ci[0]+4+R()*(ci[2]-ci[0]-8),.12,ci[1]+4+R()*(ci[3]-ci[1]-8),R()*3,1,0xb37b4a);box(CX,'timber',ci[0]+5,1.1,ci[3]-3,8,2.2,3);box(CX,'heather',ci[0]+5,2.27,ci[3]-3,8.2,.14,3.2,{edge:false});
  const segs=[];const side=(xa,za,xb,zb,nx,nz,shop)=>{const L=Math.hypot(xb-xa,zb-za);let s=0;while(s<L-3){let w=Math.min(L-s,12+R()*14);if(L-s-w<9)w=L-s;segs.push([xa+(xb-xa)*(s+w/2)/L,za+(zb-za)*(s+w/2)/L,w,nx,nz,(xb-xa)/L,(zb-za)/L,shop]);s+=w}};
  side(x0,z0,x1,z0,0,-1,o.shopN);side(x0,z1,x1,z1,0,1,o.shopS);side(x0,z0+D,x0,z1-D,-1,0,o.shopW);side(x1,z0+D,x1,z1-D,1,0,o.shopE);
  segs.forEach(([cx,cz,w,nx,nz,tx,tz2,shop])=>{const px=cx-nx*D/2,pz=cz-nz*D/2,fl=(o.fl||4)+((R()*3)|0),[role,col]=PAL[(R()*PAL.length)|0],ry=-Math.atan2(tz2,tx);const h=fl*FH+(shop?1.2:.3),ww=w-.02;
   inst(CX,role,px,h/2,pz,ww,h,D,ry,col);if(shop)inst(CX,'concrete',px,.6,pz,ww-.04,1.2,D+.04,ry,0x6d655a);
   inst(CX,'concrete',px,h-.2,pz,ww-.04,.3,D+.3,ry,0xd8d4cc);
   const sgn=(nx*Math.sin(ry)+nz*Math.cos(ry))>0?1:-1;windows(px,pz,ww,D,fl,ry,shop?sgn:0,role,sgn);
   for(let k=0;k<Math.max(1,Math.floor(w/14));k++){const u=-w/2+7+k*14;if(u>w/2-2)break;const ex=px+Math.cos(ry)*u+nx*(D/2+.5),ez=pz-Math.sin(ry)*u+nz*(D/2+.5);if(!shop){inst(CX,'win',ex-nx*.45,1.3,ez-nz*.45,1.6,2.5,.16,ry,0x3a2a20);inst(CX,'concrete',ex,2.75,ez,2.4,.14,1.1,ry,0xd8d4cc)}}
   roofOn(px,pz,ww,D,h,ry,role,col,R())});
  if(o.cars)for(let x=x0+D+5;x<x1-D-5;x+=2.6)if(R()<.6)asset(['car_hatchback','car_sedan','car_estate','car_compact_ev'][(R()*4)|0],x,.08,ci[1]+1.5,Math.PI/2,1,[0xe9e6df,0x2b2f36,0x9aa2a8,0x7a2e2a,0x31476b][(R()*5)|0])}
 const SB=e=>e.w/2+.15+SW;
 const zs=EW.map(e=>e.z);
 for(let j=0;j<zs.length-1;j++){const north=zs[j+1]<=-94,xr=NS.filter(n=>north||n.z1==null);
  for(let i=0;i<xr.length-1;i++){const xa=xr[i].x+SB(xr[i]),xb=xr[i+1].x-SB(xr[i+1]),za=zs[j]+SB(EW[j]),zb=zs[j+1]-SB(EW[j+1]);
   if(zs[j]===-94&&xr[i].x===-130)continue;                      /* the school and the park */
   if(zs[j]===-94&&xr[i].x===-262){slabs(xa,za,xb,zb);continue}
   if(zs[j]===-94&&xr[i].x===116){rows(xa,za,xb,zb);continue}
   perimBlock(xa,za,xb,zb,{shopS:zs[j+1]===-94,shopN:zs[j]===186,fl:zs[j+1]===-94?4:5,cars:R()<.5})}}
 /* 1960s slabs west of Hallgatan: three storeys of yellow brick, balconies to the west, parking between */
 function slabs(x0,z0,x1,z1){box(G0,'lawn',(x0+x1)/2,.03,(z0+z1)/2,x1-x0,.06,z1-z0,{edge:false,plain:true});const D=11,L=56;
  for(let c=0;c<3;c++){const cx=x0+16+c*40;if(cx>x1-8)break;for(let r=0;r<4;r++){const cz=z0+34+r*68;if(cz+L/2>z1-4)break;
   inst(CX,'ybrick',cx,4.9,cz,D,9.8,L,0,null);inst(CX,'concrete',cx,.3,cz,D+.06,.6,L+.06,0,0x8c8f94);
   for(const sd of[-1,1])inst(CX,'roofdark',cx+sd*D/4,9.8+.5,cz,L+.5,.14,D/2/Math.cos(.17)+.4,Math.PI/2,null,sd*.17,'YXZ');for(const sz of[-1,1])gable('ybrick',null,cx,9.8,cz,Math.PI/2,sz>0?L/2-.2:-L/2,D,Math.tan(.17)*D/2,.2);
   for(let f=0;f<3;f++)for(let k=0;k<14;k++){const z=cz-L/2+2+k*(L-4)/13,y=f*3.1+1.6;inst(CX,'win',cx+D/2+.02,y,z,.14,1.5,1.5,0);inst(CX,'win',cx-D/2-.02,y-(k%2?0:.3),z,.14,k%2?1.5:2.2,k%2?1.5:1.1,0);
    if(k%3===1){inst(CX,'concrete',cx-D/2-.8,y-1.1,z+.9,1.6,.16,3.2,0,0xd8d4cc);inst(CX,'stucco',cx-D/2-1.58,y-.6,z+.9,.06,1,3.2,0,[0xc8a24a,0x5f7f99,0xc97a66][(c+r)%3])}}
   for(let k=0;k<3;k++){const z=cz-L/2+9+k*19;inst(CX,'win',cx+D/2+.05,1.2,z,.16,2.4,1.6,0,0x3a2a20);inst(CX,'concrete',cx+D/2+.6,2.6,z,1.2,.14,2.6,0,0xd8d4cc)}
   if(c<2){box(G0,'road',cx+20,.06,cz,14,.12,L-6,{edge:false,plain:true});for(let z=cz-L/2+4;z<cz+L/2-4;z+=2.6){for(const s of[-1,1])box(G0,'paint',cx+20+s*5,.121,z,4.6,.01,.12,{use:0xf3ebd9});if(R()<.65)asset(['car_hatchback','car_sedan','car_estate','car_compact_ev','car_suv'][(R()*5)|0],cx+20+(R()<.5?-5:5),.12,z+1.3,0,1,[0xe9e6df,0x2b2f36,0x9aa2a8,0x7a2e2a,0x31476b][(R()*5)|0])}}
   asset('tree_birch',cx-D/2-8,.06,cz+(R()-.5)*30,R()*6,1,0x8aa05a)}}
  adults(20,(x0+x1)/2,(z0+z1)/2,x1-x0-10,z1-z0-10,.06)}
 /* row houses east of Östra gatan, gardens to the south, two point blocks */
 function rows(x0,z0,x1,z1){box(G0,'lawn',(x0+x1)/2,.03,(z0+z1)/2,x1-x0,.06,z1-z0,{edge:false,plain:true});const C=[0xa8402e,0xc9973f,0xe9e4da,0xa8402e,0x8f9a92,0xd9c49a];
  for(let r=0;r<8;r++){const cz=z0+10+r*30;if(cz>z1-14)break;if(r===2||r===5){const tx=(x0+x1)/2+20,fl=9;inst(CX,'stucco',tx,fl*FH/2,cz+6,18,fl*FH,18,0,r===2?0xe6dccb:0xd9c49a);
    for(let f=1;f<fl;f++)for(const [dx,dz,sx,sz] of[[0,9.05,16,.12],[0,-9.05,16,.12],[9.05,0,.12,16],[-9.05,0,.12,16]])inst(CX,'win',tx+dx,f*FH+1.4,cz+6+dz,sx,1.7,sz,0);for(let f=1;f<fl;f++)inst(CX,'concrete',tx,f*FH,cz+6+9.8,12,.16,1.6,0,0xd8d4cc),inst(CX,'balu',tx,f*FH+.5,cz+6+10.55,12,1,.04,0);
    inst(CX,'pv',tx,fl*FH+.15,cz+6,14,.1,14,0);box(G0,'road',(x0+x1)/2-28,.06,cz+6,30,.12,18,{edge:false,plain:true});for(let x=-12;x<14;x+=2.6)if(R()<.7)asset('car_hatchback',(x0+x1)/2-28+x,.12,cz+(R()<.5?0:12),Math.PI/2,1,[0xe9e6df,0x2b2f36,0x9aa2a8][(R()*3)|0]);continue}
   const n=Math.floor((x1-x0-8)/6.2);for(let k=0;k<n;k++){const cx=x0+4+3.1+k*6.2,col=C[(k+r)%C.length],h=6.1;inst(CX,'stucco',cx,h/2,cz,6.1,h,9,0,col);
    for(const sd of[-1,1])inst(CX,(r%2)?'tile':'roofdark',cx,h+1.3,cz+sd*2.3,6.12,.14,5.4,0,null,sd*.56);
    for(const sd of[-1,1]){for(const fy of[1.4,4.4])inst(CX,'win',cx-1.3,fy,cz+sd*4.55,1.3,1.5,.12,0);inst(CX,'win',cx+1.4,1.15,cz+sd*4.55,1,2.2,.12,0,0x3a2a20)}
    box(G0,'lawn',cx,.09,cz+9.5,6,.06,10,{edge:false,plain:true});inst(CX,'hedge',cx+3,.6,cz+9.5,.4,1.2,10,0);if(k%2)inst(CX,'timber',cx-1.5,1,cz+13,2.2,2,1.8,0);
    if(k===0||k===n-1)gable('stucco',col,cx,h,cz,0,k?3.04:-3.16,9,2.8,.12)}
   for(let x=x0+6;x<x1-6;x+=18)if(R()<.5)asset('tree_street_young',x,.06,cz-8,R()*6,.9,0x6f8a46)}}
 GB.forEach(({role,col,g})=>emit(CX,g,role,{use:col,edge:true}));
 /* ================= floors, footprints, labels ================= */
 const vv=(x,y,z)=>new T.Vector3(x,y,z),RC=a=>PA((RI+RO)/2,a);
 L0.userData.info={t:'Ground floor · houses, hall, dining',s:'±0.0 · 3,470 m² in the ring + hall 1,250 m²'};
 L0.userData.fl={name:'Ground floor',lv:0,y:.15,area:4720,fg:L0,rooms:[{nm:'Entrance hall · the north gate',use:'civic',ar:420,local:vv(...[RC(270)[0],1.4,RC(270)[1]])},
  {nm:'Dining hall and kitchen',use:'cafe',ar:860,local:vv(RC(234)[0],1.4,RC(234)[1])},{nm:'Houses 1–5 · classrooms, ground',use:'civic',ar:2600,local:vv(RC(354)[0],1.4,RC(354)[1])},
  {nm:'The learning street',use:'civic',ar:1100,local:vv(...[PA(RI+2,140)[0],1.4,PA(RI+2,140)[1]])},{nm:'Sports hall',use:'sport',ar:1250,local:vv(-93,1.4,-6)},{nm:'The gate to the park',use:'event',ar:560,local:vv(0,1.4,42)}]};
 L1.userData.info={t:'Level 1 · houses, library on the bridge',s:'+4.2 · 3,380 m²'};
 L1.userData.fl={name:'Level 1',lv:1,y:FL1,area:3380,fg:L1,rooms:[{nm:'Library · on the bridge',use:'culture',ar:640,local:vv(0,FL1+1.4,42.5)},{nm:'Houses 1–6 · classrooms, level 1',use:'civic',ar:3100,local:vv(RC(306)[0],FL1+1.4,RC(306)[1])},
  {nm:'Staff and studios over the gate',use:'work',ar:420,local:vv(RC(270)[0],FL1+1.4,RC(270)[1])},{nm:'The gallery · stairs and slides',use:'event',ar:420,local:vv(...[PA(GAL+1,20)[0],FL1+1.4,PA(GAL+1,20)[1]])}]};
 L2.userData.info={t:'Roof · 18 north-light teeth, PV',s:'+8.6 to +11.2 · 4,700 m²'};
 L2.userData.fl={name:'Roof',lv:2,y:Y0,area:4700,fg:L2,rooms:[{nm:'Sawtooth · 18 teeth, north glass',use:'event',ar:4700,local:vv(0,Y0+2,-42)}]};
 M.floorList.push(L0,L1,L2);
 const half=(a0,a1)=>[...secPts(RI,RO,a0,a1,0,0,3)];
 M.fps.push({name:'Northlight School · the ring',x:-42.5,z:0,w:0,d:0,ry:0,floors:2,top:SOF,lvTop:1,kind:'vol',label:false,use:'civic',y0:0,poly:half(90,270),area:1710},
  {name:'Northlight School · the ring',x:42.5,z:0,w:0,d:0,ry:0,floors:2,top:SOF,lvTop:1,kind:'vol',label:false,use:'civic',y0:0,poly:half(-90,90),area:1710},
  {name:'Sports hall',x:-93,z:-6,w:26,d:48,ry:0,floors:1,top:HALL.H,lvTop:0,kind:'vol',label:false,use:'civic',y0:0,area:1250});
 ZQ('The yard · the oak',0,0,58.3,58.3);ZQ('North plaza · 900 bikes',0,-68,110,36);ZQ('Ekhagsparken',-10,128,200,110);ZQ('School garden',82,0,46,70);ZQ('Staff parking',-104,-64,40,34);
 M.R1=92;M.cy=5};
return function(p,Rr){M=K.M;R=Rr||M.R;gen(p);};
});
