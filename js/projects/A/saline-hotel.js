/* Debnath Studio · Saline Hotel (saline-hotel) · project model, from the approved draft (sketches/saline-hotel-c1..8): C, the salt crystal.
   Aveiro, the salt pans of the Ria de Aveiro. All 120 rooms in one tower of white cubes stacked as a crystal of salt grows (halite grows in cubes,
   stepped like a hopper crystal): 33 cubes of 10.8 m in eight tiers round a concrete core, 88 m high, on a small island in a ring of water in the
   working pans. On the island: the lobby, the restaurant and the bar in glass cubes, the spa in a glass cube standing in a pool of warm brine.
   The sky bar in a glass cube on top. A causeway from the A25 for the shuttle, bicycles and feet; the moliceiro jetty on the esteiro.
   Built to be taken apart tier by tier: the model opens in the exploded view.
   x east, z south (engine), y up; W(x,y,zN) takes z NORTH as in the sketches (tools/concept-sketch/saline-hotel-C/geo.js). Water at y = 0. */
Studio.register('saline-hotel',function(K){'use strict';
const {box,mesh,inst,asset,T,reg,tree,AGEO}=K;
let M,R;
const V=(x,y,z)=>new T.Vector3(x,y,z),D2R=Math.PI/180,PI=Math.PI,TAU=Math.PI*2;
const W=(x,y,zN)=>V(x,y,-zN);
const U=10.8,FH=3.6,IY=3,ROAD=-175,CAN=132,IS={x:5.4,z:5.4,rx:46,rz:38},POOL=[-24,-1,-24,-1],CP=[26,86,-112,-92],RB={x:5.4,z:-122,r:12},CY=1.6;
/* [tier, i, j, kind]: c the core (a white tower of its own, 10.8 m square: two stairs, three lifts, one of them for the firemen), g glass public cubes on the island,
   s the spa in the brine, w rooms, u suites (one to a floor, at the ends of the long arms and on top), b the sky bar. The cubes balance round the core tier by tier. */
const CU=[];for(let t=0;t<8;t++)CU.push([t,0,0,'c']);
CU.push([0,1,0,'g'],[0,-1,0,'g'],[0,0,1,'g'],[0,0,-1,'g'],[0,-1,-1,'s'],
 [1,1,0,'w'],[1,1,1,'w'],[1,-1,0,'w'],[1,-1,-1,'w'],
 [2,0,1,'w'],[2,-1,1,'w'],[2,0,-1,'w'],[2,1,-1,'w'],
 [3,1,0,'w'],[3,2,0,'u'],[3,-1,0,'w'],[3,-2,0,'u'],[3,0,1,'w'],[3,0,-1,'w'],
 [4,1,0,'w'],[4,1,-1,'w'],[4,-1,0,'w'],[4,-1,1,'w'],
 [5,0,1,'w'],[5,1,1,'w'],[5,0,-1,'w'],[5,-1,-1,'w'],
 [6,1,0,'u'],[6,-1,0,'u'],[7,0,1,'b']);
const cx=i=>i*U-U/2,cy=t=>IY+t*U,has=(t,i,j)=>CU.some(c=>c[0]===t&&c[1]===i&&c[2]===j),kindOf=(t,i,j)=>(CU.find(c=>c[0]===t&&c[1]===i&&c[2]===j)||[])[3];
const inIs=(x,z,m=0)=>((x-IS.x)/(IS.rx+m))**2+((z-IS.z)/(IS.rz+m))**2<1;
const C={white:0xf4f2ec,white2:0xedeae1,reveal:0xe2ded4,soffit:0xe9e6de,conc:0xb9b4aa,oak:0xc49a62,oak2:0xd9b98a,lime:0xefe9dc,steel:0x3a3f45,steel2:0x6a6f75,timber:0x3d3631,timber2:0x5a5048,
 deck:0xb48a5a,sand:0xe7dcc4,dyke:0xc2ad83,dyke2:0xae9770,stone:0xc9bfa8,brine:0x8cc3cc,road:0x6f6b66,pink:0xe58fa0,
 pans:[0x7fa9bb,0x8fb3a8,0xe2a9a6,0xd08e93,0xf3efe6,0x9cbfd0,0xe9bfb6],
 cloth:[0x8a3a2a,0x2f5f8d,0xe9c25a,0x3f5e3c,0xc4532f,0xf2efe8,0x6d655a,0x3f7f8a],pot:[0x3f7f8a,0xc4714a,0xe9e4da,0x2b2f36,0x8a9a5c,0xb8603f,0xd9c29a,0x5a95a0,0xe9c25a]};
const LAT=40.64;
const SUN=(h,dec=23.44)=>{const r=D2R,Hh=(h-12)*15*r,L=LAT*r,Dd=dec*r;const alt=Math.asin(Math.sin(L)*Math.sin(Dd)+Math.cos(L)*Math.cos(Dd)*Math.cos(Hh));
 const az=Math.atan2(Math.sin(Hh),Math.cos(Hh)*Math.sin(L)-Math.tan(Dd)*Math.cos(L))/r+180;return{alt:alt/r,az}};
const SDIR=h=>{const s=SUN(h),a=s.az*D2R,e=s.alt*D2R;return[-Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)]};
const hr=x=>((Math.sin(x*12.9898)*43758.5453)%1+1)%1;
let LV,G0,CX,LD;
/* ---------- merged-geometry builders ---------- */
function Geo(){return{p:[],u:[],i:[]}}
function quad(g,a,b,c,d,out){const n=g.p.length/3;for(const q of[a,b,c,d])g.p.push(q.x,q.y,q.z);g.u.push(0,0,1,0,1,1,0,1);
 const e1=V().subVectors(b,a),e2=V().subVectors(d,a),nn=V().crossVectors(e1,e2);if(out&&nn.dot(out)<0)g.i.push(n,n+3,n+2,n,n+2,n+1);else g.i.push(n,n+1,n+2,n,n+2,n+3)}
function beam(g,A,B,up,w,h){const t=V().subVectors(B,A),L=t.length();if(L<1e-3)return;t.normalize();const n=V().copy(up).addScaledVector(t,-up.dot(t));if(n.lengthSq()<1e-6)n.set(1,0,0);n.normalize();const b=V().crossVectors(t,n).normalize();
 const c=(P,sb,sn)=>V().copy(P).addScaledVector(b,sb*w/2).addScaledVector(n,sn*h/2);const a00=c(A,-1,-1),a10=c(A,1,-1),a11=c(A,1,1),a01=c(A,-1,1),b00=c(B,-1,-1),b10=c(B,1,-1),b11=c(B,1,1),b01=c(B,-1,1);
 quad(g,a10,b10,b11,a11,b);quad(g,a00,a01,b01,b00,V().copy(b).negate());quad(g,a01,a11,b11,b01,n);quad(g,a00,b00,b10,a10,V().copy(n).negate());quad(g,a00,a10,a11,a01,V().copy(t).negate());quad(g,b00,b01,b11,b10,t)}
function cube(g,c,w,h,d,ry=0){const cs=Math.cos(ry),sn=Math.sin(ry),P=(x,y,z)=>V(c.x+x*cs+z*sn,c.y+y,c.z-x*sn+z*cs),X=w/2,Yh=h/2,Z=d/2;
 const p=[P(-X,-Yh,-Z),P(X,-Yh,-Z),P(X,Yh,-Z),P(-X,Yh,-Z),P(-X,-Yh,Z),P(X,-Yh,Z),P(X,Yh,Z),P(-X,Yh,Z)],o=i=>V().subVectors(p[i],c);
 quad(g,p[4],p[5],p[6],p[7],o(6).add(o(4)));quad(g,p[1],p[0],p[3],p[2],o(2).add(o(0)));quad(g,p[5],p[1],p[2],p[6],o(1).add(o(6)));quad(g,p[0],p[4],p[7],p[3],o(0).add(o(7)));quad(g,p[3],p[7],p[6],p[2],V(0,1,0));quad(g,p[0],p[1],p[5],p[4],V(0,-1,0))}
const bx=(g,x0,x1,y0,y1,z0,z1)=>cube(g,V((x0+x1)/2,(y0+y1)/2,(z0+z1)/2),x1-x0,y1-y0,z1-z0);
function emit(parent,g,role,o={}){if(!g.i.length)return null;const G2=new T.BufferGeometry();G2.setAttribute('position',new T.Float32BufferAttribute(g.p,3));G2.setAttribute('uv',new T.Float32BufferAttribute(g.u,2));G2.setIndex(g.i);G2.computeVertexNormals();return mesh(parent,G2,role,{edge:false,...o})}
const skin=m=>{if(m){m.userData.skin=1;M.skins.push(m)}return m};
const PLAINUSE=new Set(['field','stucco','paint','container']);
let GBS;const gb=(parent,role,col=null,edge=true,sk=false)=>{const k=parent.uuid+'|'+role+'|'+col+'|'+edge+'|'+sk;let e=GBS.get(k);if(!e){e={parent,role,col,edge,sk,g:Geo()};GBS.set(k,e)}return e.g};
const flushGB=()=>GBS.forEach(e=>{const m=emit(e.parent,e.g,e.role,{use:e.col!=null?(PLAINUSE.has(e.role)?+e.col:'c:'+e.col):undefined,edge:e.edge});if(e.sk)skin(m)});
const wallQ=(g,[xa,za],[xb,zb],y0,y1,out)=>quad(g,V(xa,y0,za),V(xb,y0,zb),V(xb,y1,zb),V(xa,y1,za),out);
const bxN=(g,x0,x1,y0,y1,zN0,zN1)=>bx(g,x0,x1,y0,y1,-zN1,-zN0);
function slab2(g,pts,O,U,N,t){const tri=T.ShapeUtils.triangulateShape(pts.map(([u,v])=>new T.Vector2(u,v)),[]);const P=(u,v,s)=>V().copy(O).addScaledVector(U,u).add(V(0,v,0)).addScaledVector(N,s*t);
 for(const s of[0,1]){const n0=g.p.length/3;for(const [u,v] of pts){const q=P(u,v,s);g.p.push(q.x,q.y,q.z);g.u.push(u*.2,v*.2)}for(const [a,b,c] of tri){if(s)g.i.push(n0+a,n0+b,n0+c);else g.i.push(n0+a,n0+c,n0+b)}}
 for(let k=0;k<pts.length;k++){const [u0,v0]=pts[k],[u1,v1]=pts[(k+1)%pts.length];quad(g,P(u0,v0,0),P(u1,v1,0),P(u1,v1,1),P(u0,v0,1),null)}}
/* polar point: centre (cx,zN cz), angle a (0 = east, π/2 = north), radius r */
const PN=(cx,cz,a,r,y)=>W(cx+r*Math.cos(a),y,cz+r*Math.sin(a));
/* a lathe shell of brick with real openings: cells skipped where hole() says, reveals round every opening, glass set in at mid-depth */
function shell(o){const n=o.n,ys=o.ys,th=o.th,a0=o.a0||0,da=TAU/n;const S=[];for(let i=0;i<n;i++){S[i]=[];for(let j=0;j<ys.length-1;j++)S[i][j]=o.hole?o.hole(a0+(i+.5)*da,ys[j],ys[j+1],i,j):0}
 const solid=(i,j)=>j>=0&&j<ys.length-1&&!S[(i+n)%n][j];
 for(let i=0;i<n;i++){const a=a0+i*da,b=a+da,m=a+da/2,rad=V(Math.cos(m),0,-Math.sin(m));for(let j=0;j<ys.length-1;j++){const y0=ys[j],y1=ys[j+1],r0=o.prof(y0),r1=o.prof(y1),yc=(y0+y1)/2;
  if(S[i][j]){if(S[i][j]==='g'){const gg=o.glass(yc);const rm0=r0-th/2,rm1=r1-th/2;quad(gg,PN(o.cx,o.cz,a,rm0,y0),PN(o.cx,o.cz,b,rm0,y0),PN(o.cx,o.cz,b,rm1,y1),PN(o.cx,o.cz,a,rm1,y1),rad)}continue}
  const g=o.grp(yc),gi=o.grpIn?o.grpIn(yc):g;
  quad(g,PN(o.cx,o.cz,a,r0,y0),PN(o.cx,o.cz,b,r0,y0),PN(o.cx,o.cz,b,r1,y1),PN(o.cx,o.cz,a,r1,y1),rad);
  quad(gi,PN(o.cx,o.cz,a,r0-th,y0),PN(o.cx,o.cz,b,r0-th,y0),PN(o.cx,o.cz,b,r1-th,y1),PN(o.cx,o.cz,a,r1-th,y1),V().copy(rad).negate());
  const tg=V(-Math.sin(m),0,-Math.cos(m));
  if(!solid(i-1,j))quad(gi,PN(o.cx,o.cz,a,r0,y0),PN(o.cx,o.cz,a,r0-th,y0),PN(o.cx,o.cz,a,r1-th,y1),PN(o.cx,o.cz,a,r1,y1),V().copy(tg).negate());
  if(!solid(i+1,j))quad(gi,PN(o.cx,o.cz,b,r0,y0),PN(o.cx,o.cz,b,r0-th,y0),PN(o.cx,o.cz,b,r1-th,y1),PN(o.cx,o.cz,b,r1,y1),tg);
  if(!solid(i,j-1))quad(gi,PN(o.cx,o.cz,a,r0,y0),PN(o.cx,o.cz,b,r0,y0),PN(o.cx,o.cz,b,r0-th,y0),PN(o.cx,o.cz,a,r0-th,y0),V(0,-1,0));
  if(!solid(i,j+1))quad(g,PN(o.cx,o.cz,a,r1,y1),PN(o.cx,o.cz,b,r1,y1),PN(o.cx,o.cz,b,r1-th,y1),PN(o.cx,o.cz,a,r1-th,y1),V(0,1,0))}}}
/* a flat ring (or disc when r0 = 0) of thickness th, top at y */
function annulus(g,cx,cz,r0,r1,y,th,n=40,a0=0,a1=TAU){const da=(a1-a0)/n;for(let i=0;i<n;i++){const a=a0+i*da,b=a+da,m=(a+b)/2,rad=V(Math.cos(m),0,-Math.sin(m));
 if(r0>.01){quad(g,PN(cx,cz,a,r0,y),PN(cx,cz,b,r0,y),PN(cx,cz,b,r1,y),PN(cx,cz,a,r1,y),V(0,1,0));quad(g,PN(cx,cz,a,r0,y-th),PN(cx,cz,b,r0,y-th),PN(cx,cz,b,r1,y-th),PN(cx,cz,a,r1,y-th),V(0,-1,0));quad(g,PN(cx,cz,a,r0,y),PN(cx,cz,b,r0,y),PN(cx,cz,b,r0,y-th),PN(cx,cz,a,r0,y-th),V().copy(rad).negate())}
 else{const c=W(cx,y,cz),cb=W(cx,y-th,cz);quad(g,c,PN(cx,cz,a,r1,y),PN(cx,cz,b,r1,y),c,V(0,1,0));quad(g,cb,PN(cx,cz,a,r1,y-th),PN(cx,cz,b,r1,y-th),cb,V(0,-1,0))}
 quad(g,PN(cx,cz,a,r1,y),PN(cx,cz,b,r1,y),PN(cx,cz,b,r1,y-th),PN(cx,cz,a,r1,y-th),rad)}}
/* an open tube, faces outwards (or inwards) */
function tube(g,cx,cz,r,y0,y1,n=24,inward=false,a0=0,a1=TAU){const da=(a1-a0)/n;for(let i=0;i<n;i++){const a=a0+i*da,b=a+da,m=(a+b)/2,rad=V(Math.cos(m),0,-Math.sin(m));if(inward)rad.negate();quad(g,PN(cx,cz,a,r,y0),PN(cx,cz,b,r,y0),PN(cx,cz,b,r,y1),PN(cx,cz,a,r,y1),rad)}}
function ringBeam(g,cx,cz,r,y,n,w,h,a0=0,a1=TAU){const da=(a1-a0)/n;for(let i=0;i<n;i++){const a=a0+i*da,b=a+da;beam(g,PN(cx,cz,a,r,y),PN(cx,cz,b,r,y),V(0,1,0),w,h)}}
/* a small lathe (pot, vase), into a geometry */
function lathe(g,x,y,zE,prof,n=10){for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU;for(let j=0;j<prof.length-1;j++){const [r0,y0]=prof[j],[r1,y1]=prof[j+1],m=(a+b)/2;quad(g,V(x+r0*Math.cos(a),y+y0,zE+r0*Math.sin(a)),V(x+r0*Math.cos(b),y+y0,zE+r0*Math.sin(b)),V(x+r1*Math.cos(b),y+y1,zE+r1*Math.sin(b)),V(x+r1*Math.cos(a),y+y1,zE+r1*Math.sin(a)),V(Math.cos(m),0,Math.sin(m)))}}}
const POTS=[[[.12,0],[.2,.12],[.16,.3],[.08,.36],[.1,.42]],[[.14,0],[.18,.06],[.18,.2],[.1,.22]],[[.08,0],[.16,.18],[.12,.34],[.05,.5],[.07,.56]],[[.2,0],[.24,.05],[.24,.1]],[[.1,0],[.18,.25],[.18,.5],[.12,.62],[.13,.68]]];
/* an instanced box placed by an offset in a rotated local frame (engine coords) */
function put(par,kind,cx,cy,cz,ry,dx,dy,dz,w,h,d,col,ry2=0){const c=Math.cos(ry),s=Math.sin(ry);inst(par,kind,cx+dx*c+dz*s,cy+dy,cz-dx*s+dz*c,w,h,d,ry+ry2,col)}
/* a smooth grid surface with shared vertices: f(u,v) -> Vector3, u in 0..nu, v in 0..nv */
function surf(g,nu,nv,f,flip=false){const n0=g.p.length/3;for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const q=f(i/nu,j/nv);g.p.push(q.x,q.y,q.z);g.u.push(i/nu*nu*.08,j/nv*nv*.08)}
 const id=(i,j)=>n0+i*(nv+1)+j;for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=id(i,j),b=id(i+1,j),c=id(i+1,j+1),d=id(i,j+1);if(flip)g.i.push(a,c,b,a,d,c);else g.i.push(a,b,c,a,c,d)}}
/* a round bar between two points, n sides, radii r0 at A and r1 at B */
function cyl(g,A,B,r0,r1=r0,n=8,caps=false){const t=V().subVectors(B,A),L=t.length();if(L<1e-3)return;t.normalize();const a=Math.abs(t.y)<.9?V(0,1,0):V(1,0,0),u=V().crossVectors(t,a).normalize(),w=V().crossVectors(t,u).normalize();
 const n0=g.p.length/3;for(let k=0;k<=n;k++){const q=k/n*TAU,c=Math.cos(q),s=Math.sin(q);for(const [P,r] of[[A,r0],[B,r1]]){const p=V().copy(P).addScaledVector(u,c*r).addScaledVector(w,s*r);g.p.push(p.x,p.y,p.z);g.u.push(k/n,0)}}
 for(let k=0;k<n;k++){const a0=n0+k*2,b0=a0+1,a1=a0+2,b1=a0+3;g.i.push(a0,a1,b1,a0,b1,b0)}
 if(caps)for(const [P,r,sg] of[[A,r0,-1],[B,r1,1]]){const c0=g.p.length/3;g.p.push(P.x,P.y,P.z);g.u.push(0,0);for(let k=0;k<n;k++){const q=k/n*TAU,p=V().copy(P).addScaledVector(u,Math.cos(q)*r).addScaledVector(w,Math.sin(q)*r);g.p.push(p.x,p.y,p.z);g.u.push(0,0)}for(let k=0;k<n;k++){const a=c0+1+k,b=c0+1+(k+1)%n;if(sg>0)g.i.push(c0,a,b);else g.i.push(c0,b,a)}}}
/* a polyline of round bar */
const cylP=(g,pts,r,n=6)=>{for(let i=0;i<pts.length-1;i++)cyl(g,pts[i],pts[i+1],r,r,n)};
/* ---------- people ---------- */
const WALKERS=['man_walk','woman_walk','woman_walk_bag','man_walk_backpack','man_walk_2','woman_walk_2','man_phone','woman_phone','child_walk'],STAND=['man_stand','woman_stand','man_stand_2','woman_stand_2','child_stand'],PCOL=[0x2b2f36,0x5b6b78,0x8a3a2a,0xd9d4cb,0x3f5e3c,0x6d655a,0xc4532f,0x2f5f8d,0xe8b24a];
const pick=a=>a[(R()*a.length)|0];
const person=(x,z,y,par,o={})=>asset(o.sit?pick(['man_sit','woman_sit']):o.kid?pick(['child_walk','child_stand']):pick(o.stand?STAND:R()<.6?WALKERS:STAND),x,y,z,o.ry!=null?o.ry:R()*6.283,1,o.col!=null?o.col:pick(PCOL),par);

const personN=(x,zN,y,par,o)=>person(x,-zN,y,par,o);
/* ---------- furniture and tools, in a rotated local frame: x along the front, z towards the user ---------- */
function chair(par,x,y,z,ry,col=0x2b2f36){put(par,'timber',x,y,z,ry,0,.45,0,.42,.05,.42,null);put(par,'steel',x,y,z,ry,0,.22,0,.36,.44,.36,col);put(par,'timber',x,y,z,ry,0,.72,-.2,.42,.5,.04,null)}
function stool(par,x,y,z){inst(par,'steel',x,y+.3,z,.06,.6,.06,0,0x2b2f36);inst(par,'timber',x,y+.62,z,.34,.05,.34,0,null)}
function furn(par,t,x,zN,y,ry=0){const z=-zN,P=(k,dx,dy,dz,w,h,d,c,r2)=>put(par,k,x,y,z,ry,dx,dy,dz,w,h,d,c,r2);const rc=a=>a[(R()*a.length)|0];
 switch(t){
 case 'bench':P('timber',0,.88,0,2,.08,.8,null);for(const dx of[-.9,.9])P('steel',dx,.44,0,.06,.84,.7,0x2b2f36);P('timber',0,.25,0,1.8,.04,.7,null);P('steel',.8,.98,.36,.18,.12,.14,0x3a3f45);
  P('timber',0,1.6,-.42,2,1.2,.04,0xd8b27a);for(let k=0;k<6;k++)P('paint',-.8+k*.32,1.5+(k%2)*.3,-.38,.06,.3,.04,rc(C.cloth));for(let k=0;k<3;k++)P('paint',-.6+k*.5,.96,-.1+R()*.2,.2,.08+R()*.1,.16,rc(C.pot));chair(par,x+.3*Math.cos(ry),y,z-.3*Math.sin(ry)+.0,ry+PI);break;
 case 'wheel':P('steel',0,.22,0,.6,.44,.6,0x3a3f45);P('paint',0,.46,0,.42,.04,.42,0xd9d4cb);P('paint',0,.52,0,.18,.12,.18,0xb8603f);P('steel',0,.12,.5,.7,.24,.3,0x5a5e63);stool(par,x+.75*Math.sin(ry),y,z+.75*Math.cos(ry));break;
 case 'easel':for(const dx of[-.35,.35])P('timber',dx,.85,0,.05,1.7,.05,null,dx>0?-.12:.12);P('timber',0,.8,-.3,.05,1.6,.05,null);P('paint',0,1.15,.05,.9,.7,.03,rc(C.cloth));P('timber',.7,.4,.3,.5,.8,.4,null);for(let k=0;k<4;k++)P('paint',.6+k*.06,.84,.3,.05,.06,.05,rc(C.pot));break;
 case 'shelf':for(const dx of[-.95,.95])P('steel',dx,1,0,.04,2,.4,0x2b2f36);for(let k=0;k<4;k++){P('timber',0,.3+k*.5,0,1.9,.03,.4,null);for(let q=0;q<5;q++)if(R()<.8)P('paint',-.75+q*.37,.42+k*.5,0,.18+R()*.08,.18+R()*.12,.18,rc(C.pot))}break;
 case 'press':P('steel',0,.45,0,1.6,.9,.8,0x2b2f36);P('paint',0,.95,0,1.7,.06,.7,0xd9d4cb);P('steel',0,1.15,0,.3,.3,.9,0x5a5e63);P('steel',0,1.15,.55,.08,.9,.08,0x8a3a2a);P('steel',0,1.15,.55,.9,.08,.08,0x8a3a2a);break;
 case 'loom':for(const dx of[-.8,.8])for(const dz of[-.6,.6])P('timber',dx,.8,dz,.08,1.6,.08,null);P('timber',0,1.55,0,1.7,.08,1.3,null);P('paint',0,.95,0,1.5,.02,1.1,rc(C.cloth));P('timber',0,.45,.8,1.2,.05,.35,null);break;
 case 'table':P('timber',0,.74,0,1.6,.05,.8,null);for(const [dx,dz] of[[-.7,-.32],[.7,-.32],[-.7,.32],[.7,.32]])P('steel',dx,.37,dz,.04,.74,.04,0x2b2f36);for(const [dx,dz,r2] of[[-.4,.65,PI],[.4,.65,PI],[-.4,-.65,0],[.4,-.65,0]]){const c=Math.cos(ry),s=Math.sin(ry);chair(par,x+dx*c+dz*s,y,z-dx*s+dz*c,ry+r2)}P('paint',0,.82,0,.12,.14,.12,rc(C.pot));break;
 case 'desk':P('timber',0,.74,0,1.4,.04,.7,null);for(const dx of[-.65,.65])P('steel',dx,.37,0,.04,.74,.65,0x2b2f36);P('paint',.4,.9,-.2,.3,.3,.04,0x2b2f36);P('steel',-.5,1,-.2,.02,.5,.02,0x2b2f36);P('lamp',-.5,1.25,-.1,.14,.1,.14,null);chair(par,x+.6*Math.sin(ry),y,z+.6*Math.cos(ry),ry+PI);break;
 case 'sofa':P('fabric',0,.22,0,2,.44,.85,rc([0x5b6b78,0x8a3a2a,0x3f5e3c,0x6d655a]));P('fabric',0,.6,-.35,2,.45,.18,rc([0x5b6b78,0x8a3a2a,0x3f5e3c]));P('timber',0,.22,1,1,.4,.5,null);break;
 case 'plinth':{P('paint',0,.5,0,.6,1,.6,0xf2efe8);const g=gb(par,'paint',rc(C.pot),false);lathe(g,x,y+1,z,rc(POTS).map(([r,h])=>[r*1.6,h*1.6]),12);break}
 case 'kilnbox':P('steel',0,.5,0,1,1,1,0x8b95a0);P('steel',0,1.04,0,1.04,.08,1.04,0x5a5e63);P('steel',.3,.6,.51,.2,.3,.02,0x2b2f36);P('paint',-.2,.75,.51,.08,.08,.02,0xff7a2a);break;
 case 'lathe':P('steel',0,.45,0,1.8,.9,.5,0x3f5e3c);P('steel',-.7,1.05,0,.4,.3,.4,0x3f5e3c);P('steel',.7,1.0,0,.25,.2,.25,0x3f5e3c);P('timber',0,1.02,0,1.1,.12,.12,null);break;
 case 'chest':P('steel',0,.45,0,1.3,.9,.95,0x6d7a80);for(let k=0;k<5;k++)P('steel',0,.12+k*.17,.48,1.2,.02,.02,0x2b2f36);P('paint',0,.92,0,1.1,.02,.8,0xf2efe8);break;
 case 'sew':P('timber',0,.74,0,1.2,.04,.6,null);for(const dx of[-.55,.55])P('steel',dx,.37,0,.04,.74,.55,0x2b2f36);P('paint',0,.88,0,.45,.24,.2,0xf2efe8);P('paint',-.4,.8,0,.3,.1,.3,rc(C.cloth));chair(par,x+.6*Math.sin(ry),y,z+.6*Math.cos(ry),ry+PI);break;
 case 'jbench':P('timber',0,.9,0,1.3,.08,.7,null);for(const dx of[-.6,.6])P('timber',dx,.45,0,.06,.9,.65,null);P('paint',0,.75,.2,.5,.02,.4,0xd9d4cb);P('steel',.45,1.2,-.2,.02,.6,.02,0x2b2f36);P('lamp',.4,1.45,0,.14,.1,.14,null);stool(par,x+.55*Math.sin(ry),y,z+.55*Math.cos(ry));break;
 case 'plant':P('paint',0,.25,0,.5,.5,.5,0x6d655a);inst(par,'canopy',x,y+.9,z,.45,.6,.45,0,0x4f7e40);break;
 case 'stall':{P('timber',0,.86,0,2.6,.06,1.1,null);for(const [dx,dz] of[[-1.2,-.45],[1.2,-.45],[-1.2,.45],[1.2,.45]])P('steel',dx,.43,dz,.05,.86,.05,0x2b2f36);for(const dx of[-1.25,1.25])P('steel',dx,1.3,-.5,.05,2.6,.05,0x2b2f36);P('paint',0,2.5,-.5,2.6,.5,.04,rc(C.cloth));
  const g=gb(par,'paint',rc(C.pot),false),g2=gb(par,'paint',rc(C.pot),false);for(let k=0;k<7;k++){const dx=-1.1+k*.36,dz=(R()-.5)*.6,c=Math.cos(ry),s=Math.sin(ry);lathe(k%2?g:g2,x+dx*c+dz*s,y+.89,z-dx*s+dz*c,rc(POTS),8)}P('paint',0,.4,.56,2.6,.8,.02,rc(C.cloth));break}
 }}
/* ---------------------------------------------------------------------------------------------- */
const gen=()=>{
 GBS=new Map();G0=M.L.ground;CX=M.L.context;LD=M.L.land;
 const mk=lv=>{const g=new T.Group();g.userData.level=lv;g.userData.y0=0;M.L.building.add(g);M.floors.push(g);return g};
 LV=[0,1,2,3,4,5,6,7].map(mk);
 M.sunFn=h=>{const d=SDIR(h);return d};
 water();pans();marsh();heaps();barns();roads();carPark();causeway();
 island();pool();jetty();boardwalks();
 cubes();core();interiors();terraces();
 details();birds();people();flushGB();lite();meta();
};
function lite(){const FLAT=new Set(['road','lawn','path','water','sand','stone','kerb','paint']);M.L.ground.traverse(o=>{if(o.isMesh)o.castShadow=false});M.L.water.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh)o.castShadow=false});
 for(const L of[M.L.context,M.L.land])L.traverse(o=>{if(o.isMesh&&o.userData&&FLAT.has(o.userData.role))o.castShadow=false})}
/* ---------------------------------------------------------------- the lagoon */
function water(){const g=new T.PlaneGeometry(5000,5000);g.rotateX(-PI/2);mesh(M.L.water,g,'water',{shadow:false})}
/* ---------------------------------------------------------------- the salt pans: a grid of shallow basins in earth dykes, each at its stage of evaporation, from lagoon-blue through pink brine to white */
const PW=30,PD=22,PX0=-420,PX1=420,PZ0=ROAD+16,PZ1=CAN-10;
const panAt=(x0,z0)=>{const xm=x0+PW/2,zm=z0+PD/2;if(inIs(xm,zm,9))return false;if(xm>-125&&xm<-50&&zm>4)return false;if(Math.abs(xm-IS.x)<10&&zm<IS.z)return false;if(xm>CP[0]-6&&xm<CP[1]+6&&zm<CP[3]+6)return false;if(Math.hypot(xm-RB.x,zm-RB.z)<RB.r+12)return false;return true};
function pans(){const gD=gb(G0,'path',C.dyke,false),gW=gb(G0,'sand',C.dyke2,false),gS=new Map();const pg=c=>{if(!gS.has(c))gS.set(c,gb(G0,'paint',c,false));return gS.get(c)};
 const yD=1,yP=.35,h=1;for(let x0=PX0;x0<PX1;x0+=PW)for(let z0=PZ0;z0<PZ1;z0+=PD){if(!panAt(x0,z0))continue;const k=Math.floor(hr(x0*.37+z0*.73)*7),c=C.pans[k],a=x0+h,b=x0+PW-h,e=z0+h,f=z0+PD-h;
  quad(pg(c),W(a,yP,e),W(b,yP,e),W(b,yP,f),W(a,yP,f),V(0,1,0));quad(gW,W(a,yP,e),W(b,yP,e),W(b,yD,e),W(a,yD,e),V(0,0,-1));quad(gW,W(a,yP,f),W(b,yP,f),W(b,yD,f),W(a,yD,f),V(0,0,1));quad(gW,W(a,yP,e),W(a,yP,f),W(a,yD,f),W(a,yD,e),V(1,0,0));quad(gW,W(b,yP,e),W(b,yP,f),W(b,yD,f),W(b,yD,e),V(-1,0,0));
  for(const [p,q,r,s] of[[x0,x0+PW,z0,e],[x0,x0+PW,f,z0+PD],[x0,a,e,f],[b,x0+PW,e,f]])quad(gD,W(p,yD,r),W(q,yD,r),W(q,yD,s),W(p,yD,s),V(0,1,0));
  /* the outer banks where the next pan is missing */if(!panAt(x0,z0-PD)||z0===PZ0)quad(gW,W(x0,0,z0),W(x0+PW,0,z0),W(x0+PW,yD,z0),W(x0,yD,z0),V(0,0,1));if(!panAt(x0,z0+PD)||z0+PD>=PZ1)quad(gW,W(x0,0,z0+PD),W(x0+PW,0,z0+PD),W(x0+PW,yD,z0+PD),W(x0,yD,z0+PD),V(0,0,-1));
  if(!panAt(x0-PW,z0)||x0===PX0)quad(gW,W(x0,0,z0),W(x0,0,z0+PD),W(x0,yD,z0+PD),W(x0,yD,z0),V(-1,0,0));if(!panAt(x0+PW,z0)||x0+PW>=PX1)quad(gW,W(x0+PW,0,z0),W(x0+PW,0,z0+PD),W(x0+PW,yD,z0+PD),W(x0+PW,yD,z0),V(1,0,0));
  /* the white crystallisers: a skin of salt and its raked ridges */if(k===4){const gS2=gb(G0,'paint',0xfbf9f4,false);for(let q=1;q<6;q++)bxN(gS2,a+1,b-1,yP,yP+.06,e+q*(f-e)/6-.15,e+q*(f-e)/6+.15)}}}
/* the salt marsh beyond the pans */function marsh(){const g=gb(G0,'lawn',0xa9a880,false),y=.6;for(const [x0,x1,z0,z1] of[[-1400,PX0,ROAD+16,CAN-10],[PX1,1400,ROAD+16,CAN-10]])quad(g,W(x0,y,z0),W(x1,y,z0),W(x1,y,z1),W(x0,y,z1),V(0,1,0));for(let i=0;i<60;i++){const x=(hr(i)<.5?-1:1)*(PX1+20+hr(i+3)*500),z=ROAD+30+hr(i+7)*(CAN-ROAD-60);asset(i%3?'reeds_clump':'grass_tuft',x,y,-z,i,1.4,undefined,LD)}}
/* ---------------------------------------------------------------- the salt heaps on the dykes, with rakes and barrows; the salt workers */
function heaps(){const gS=gb(G0,'paint',0xf8f6f0,false),gT=gb(G0,'timber',0x8a6a44,false);let n=0;for(let i=0;i<70&&n<44;i++){const x0=PX0+Math.floor(hr(i*3.1)*28)*PW,z0=PZ0+Math.floor(hr(i*5.7)*13)*PD;if(!panAt(x0,z0)||Math.abs(x0)>300)continue;n++;
  const x=x0+PW*(.2+hr(i)*.6),z=z0+(hr(i+2)<.5?0:PD),r=1.6+hr(i+4)*1.6;lathe(gS,x,1,-z,[[r,0],[r*.8,r*.45],[r*.4,r],[.01,r*1.2]],10);
  if(n%3===0){personN(x+r+1,z,1,LD,{stand:1});bxN(gT,x+r+1.4,x+r+1.5,1,2.6,z-.05,z+.05);bxN(gT,x+r+.9,x+r+2,2.55,2.62,z-.05,z+.05)}}}
/* ---------------------------------------------------------------- the old timber salt barns (palheiros), black, gabled; kept as the salt museum */
function barns(){for(const [x,z,r] of[[70,-60,0],[84,-60,0],[98,-60,0],[-130,60,0],[-116,60,0]]){const gB=gb(LD,'timber',C.timber,true),gR=gb(LD,'roofdark',0x2f2b28,true),w=12,d=8,h=4.4,hr2=7;
  bxN(gB,x-w/2,x+w/2,1,1+h,z-d/2,z+d/2);for(const s of[-1,1])quad(gR,W(x-w/2-.3,1+h,z+s*(d/2+.4)),W(x+w/2+.3,1+h,z+s*(d/2+.4)),W(x+w/2+.3,1+hr2,z),W(x-w/2-.3,1+hr2,z),V(0,1,-s));
  for(const s of[-1,1]){const n0=gB.p.length/3;for(const [zz,yy] of[[z-d/2,1+h],[z+d/2,1+h],[z,1+hr2]]){const q=W(x+s*w/2,yy,zz);gB.p.push(q.x,q.y,q.z);gB.u.push(0,0)}if(s>0)gB.i.push(n0,n0+1,n0+2);else gB.i.push(n0,n0+2,n0+1)}
  for(let k=0;k<8;k++)bxN(gb(LD,'timber',C.timber2,false),x-w/2+.6+k*1.5,x-w/2+.66+k*1.5,1,1+h,z-d/2-.04,z+d/2+.04);bxN(gb(LD,'timber',0x8a6a44,false),x-1,x+1,1,3.4,z-d/2-.06,z-d/2)}}
/* ---------------------------------------------------------------- the A25 on its embankment, slip roads down to the roundabout, the causeway to the island */
function roads(){const gE=gb(G0,'lawn',0x9aa860,false),gR=gb(G0,'road',null,false),gL=gb(G0,'paint',0xf2efe8,false),gK=gb(G0,'kerb',0xbdb6a8,false),Y=2.6;
 const strip=(g,x0,x1,z0,z1,y)=>quad(g,W(x0,y,z0),W(x1,y,z0),W(x1,y,z1),W(x0,y,z1),V(0,1,0));
 strip(gE,-900,900,ROAD-15,ROAD+15,Y-.02);for(const s of[-1,1])quad(gE,W(-900,Y-.02,ROAD+s*15),W(900,Y-.02,ROAD+s*15),W(900,0,ROAD+s*22),W(-900,0,ROAD+s*22),V(0,1,s));
 strip(gR,-900,900,ROAD-11.5,ROAD-1,Y);strip(gR,-900,900,ROAD+1,ROAD+11.5,Y);bxN(gb(G0,'concrete',0xbab4a8,false),-900,900,Y,Y+.9,ROAD-.4,ROAD+.4);
 for(let x=-890;x<890;x+=8){strip(gL,x,x+4,ROAD-6.6,ROAD-6.4,Y+.01);strip(gL,x,x+4,ROAD+6.4,ROAD+6.6,Y+.01)}for(const z of[ROAD-10.2,ROAD+10.2])strip(gL,-900,900,z-.1,z+.1,Y+.01);
 for(let x=-880;x<890;x+=44)asset('lamp_street_double',x,Y+.9,-ROAD,0,1,undefined,CX);asset('sign_gantry',-60,Y,-(ROAD-6),0,1,undefined,CX);asset('sign_gantry',90,Y,-(ROAD+6),PI,1,undefined,CX);
 for(const z of[ROAD-12,ROAD+12])for(let x=-896;x<896;x+=4)if(!(z>ROAD&&x>14&&x<130))asset('guardrail_4m',x+2,Y,-z,0,1,undefined,CX);
 /* the slip roads: off the eastbound carriageway down to the roundabout, and back on */const ramp=(xa,za,ya,xb,zb,yb,w)=>{const n=18;for(let i=0;i<n;i++){const P=t=>{const e=t*t*(3-2*t);return[xa+(xb-xa)*t,za+(zb-za)*e,ya+(yb-ya)*t]},[x0,z0,y0]=P(i/n),[x1,z1,y1]=P((i+1)/n),dx=x1-x0,dz=z1-z0,L=Math.hypot(dx,dz),nx=-dz/L*w/2,nz=dx/L*w/2;
  quad(gR,W(x0+nx,y0,z0+nz),W(x1+nx,y1,z1+nz),W(x1-nx,y1,z1-nz),W(x0-nx,y0,z0-nz),V(0,1,0));for(const s of[-1,1])quad(gE,W(x0+s*nx,y0,z0+s*nz),W(x1+s*nx,y1,z1+s*nz),W(x1+s*nx*2.2,0,z1+s*nz*2.2),W(x0+s*nx*2.2,0,z0+s*nz*2.2),null)}};
 ramp(130,ROAD+12,Y,RB.x+RB.r,RB.z,CY,7);ramp(-120,ROAD+12,Y,RB.x-RB.r,RB.z,CY,7);
 /* the roundabout, planted with salt grasses */const gI=gb(G0,'lawn',0x9aa860,false);annulus(gR,RB.x,RB.z,RB.r-8,RB.r+.01,CY,CY,32);annulus(gK,RB.x,RB.z,RB.r-8.3,RB.r-8,CY+.15,CY+.15,32);annulus(gI,RB.x,RB.z,0,RB.r-8.3,CY+.18,CY+.18,24);
 for(let k=0;k<6;k++)asset('reeds_clump',RB.x+2*Math.cos(k),CY+.2,-(RB.z+2*Math.sin(k)),k,1,undefined,LD);
 /* traffic on the A25 */const CARS=['car_hatchback','car_sedan','car_estate','car_suv','car_compact_ev','van','car_taxi','truck_delivery'],CC=[0x2a2f36,0xc4532f,0xe9e4da,0x5a95a0,0x8a3a2a,0xe9c25a,0x6d655a,0x2f5f8d,0x9aa3a8,0x1e2326,0xf2efe8];
 const car=(x,z,ry,y=Y)=>{const n=CARS[(R()*CARS.length)|0];asset(n,x,y+.01,-z,ry,1,CC[(R()*CC.length)|0],CX)};for(let i=0;i<24;i++){for(const z of[ROAD-3.6,ROAD-8.6])if(R()<.6)car(-700+i*60+R()*20,z,PI);for(const z of[ROAD+3.6,ROAD+8.6])if(R()<.6)car(-680+i*60+R()*20,z,0)}
 asset('bus_city',-300,Y+.01,-(ROAD+3.6),0,1,0x2f5f8d,CX)}
function carPark(){const [x0,x1,z0,z1]=CP,gC=gb(G0,'concrete',0xa8a294,true),gR=gb(G0,'road',null,false),gL=gb(G0,'paint',0xf2efe8,false);bxN(gC,x0,x1,0,CY,z0,z1);quad(gR,W(x0,CY+.01,z0),W(x1,CY+.01,z0),W(x1,CY+.01,z1),W(x0,CY+.01,z1),V(0,1,0));
 for(let x=x0+2;x<x1-1;x+=2.6){bxN(gL,x-.05,x+.05,CY+.02,CY+.03,z0+1,z0+6);bxN(gL,x-.05,x+.05,CY+.02,CY+.03,z1-6,z1-1)}const CARS=['car_hatchback','car_sedan','car_estate','car_suv','car_compact_ev'];
 for(let x=x0+3.3;x<x1-2;x+=2.6){if(R()<.65)asset(CARS[(R()*5)|0],x,CY+.02,-(z0+3.5),PI/2,1,[0x2a2f36,0xe9e4da,0x9aa3a8,0x8a3a2a,0x2f5f8d][(R()*5)|0],CX);if(R()<.55)asset(CARS[(R()*5)|0],x,CY+.02,-(z1-3.5),-PI/2,1,[0x2a2f36,0xe9e4da,0x9aa3a8,0x5a95a0][(R()*4)|0],CX)}
 for(let x=x0+4;x<x1;x+=10)tree(x,-(z1+3),.7,'tree_stonepine',CY);/* the shuttle stop and the bicycles to borrow */asset('bus_shelter',x0+6,CY,-(z1-9.6),PI,1,undefined,CX);for(let k=0;k<10;k++){asset('bike_rack',x0+12+k*1.4,CY,-(z1-9.6),0,1,undefined,CX);asset('bicycle',x0+12+k*1.4,CY,-(z1-9.9),0,1,0xf2efe8,CX)}}
function causeway(){const gD=gb(G0,'stone',C.stone,true),gR=gb(G0,'road',0x8f8a80,false),gP=gb(G0,'path',0xd9cfb8,false),gL=gb(G0,'paint',0xf2efe8,false),z0=RB.z+RB.r-.5,z1=IS.z-IS.rz*.98+1,x=IS.x;
 bxN(gD,x-6,x+6,0,CY,z0,z1);quad(gR,W(x-5.5,CY+.01,z0),W(x+1.5,CY+.01,z0),W(x+1.5,CY+.01,z1),W(x-5.5,CY+.01,z1),V(0,1,0));quad(gP,W(x+1.5,CY+.12,z0),W(x+5.8,CY+.12,z0),W(x+5.8,CY+.12,z1),W(x+1.5,CY+.12,z1),V(0,1,0));
 bxN(gb(G0,'kerb',0xbdb6a8,false),x+1.4,x+1.6,CY,CY+.14,z0,z1);for(let z=z0;z<z1;z+=6)bxN(gL,x-2.05,x-1.95,CY+.02,CY+.03,z,z+3);for(let z=z0+3;z<z1;z+=12)asset('lamp_bollard',x+5.6,CY+.12,-z,0,1,undefined,CX);
 /* the ramp up onto the island */const ya=CY,yb=IY;quad(gR,W(x-5.5,ya,z1),W(x+5.8,ya,z1),W(x+5.8,yb,z1+12),W(x-5.5,yb,z1+12),V(0,1,0));for(const s of[-6,6])quad(gD,W(x+s,0,z1),W(x+s,0,z1+12),W(x+s,yb,z1+12),W(x+s,ya,z1),V(Math.sign(s),0,0));
 asset('bus_city',x-2,CY+.01,-(z0+40),PI,.8,0xf2efe8,CX);for(let i=0;i<5;i++)asset('cyclist',x+3,CY+.12,-(z0+12+i*16),i%2?0:PI,1,C.cloth[i%8],CX)}
/* ---------------------------------------------------------------- the island: a stone wall from the water, a top of white gravel, salt gardens of samphire and sea lavender, stone pines; paths of oak decking */
function island(){const L=LV[0],n=64,gW=gb(L,'stone',C.stone,true),gT=gb(L,'path',0xebe4d2,false),gC=gb(L,'stone',0xd8cfbb,false);
 for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,P=(t,y,s=1)=>W(IS.x+IS.rx*s*Math.cos(t),y,IS.z+IS.rz*s*Math.sin(t)),m=(a+b)/2;quad(gW,P(a,-1),P(b,-1),P(b,IY-.3),P(a,IY-.3),V(Math.cos(m),0,-Math.sin(m)));
  quad(gC,P(a,IY-.3),P(b,IY-.3),P(b,IY+.25),P(a,IY+.25),V(Math.cos(m),0,-Math.sin(m)));quad(gC,P(a,IY+.25),P(b,IY+.25),P(b,IY+.25,.985),P(a,IY+.25,.985),V(0,1,0));quad(gC,P(a,IY+.25,.985),P(b,IY+.25,.985),P(b,IY,.985),P(a,IY,.985),V(-Math.cos(m),0,Math.sin(m)))}
 surf(gT,n,6,(u,v)=>W(IS.x+IS.rx*.985*(1-v)*Math.cos(u*TAU),IY,IS.z+IS.rz*.985*(1-v)*Math.sin(u*TAU)),false);
 /* the gardens: low beds of salt plants between decking paths */const gG=gb(LD,'lawn',0x9aa860,false),gG2=gb(LD,'lawn',0xb3b07a,false),gD=gb(L,'timber',C.deck,false);
 for(let k=0;k<12;k++){const a=k/12*TAU+.13,r=.72,x=IS.x+IS.rx*r*Math.cos(a),z=IS.z+IS.rz*r*Math.sin(a);if(x<-2&&z<-2&&x>-30&&z>-30)continue;if(Math.abs(x-IS.x)<8&&z<-10)continue;
  const g=k%2?gG:gG2;surf(g,10,1,(u,v)=>W(x+5.5*(1-v*.99)*Math.cos(u*TAU),IY+.06,z+4.2*(1-v*.99)*Math.sin(u*TAU)),false);for(let q=0;q<5;q++)asset(['grass_tuft','reeds_clump','wildflowers','shrub_round'][q%4],x+3.5*Math.cos(q*1.3),IY+.06,-(z+2.6*Math.sin(q*1.3)),q,1,undefined,LD);
  if(k%3===0)tree(x,-z,.75+hr(k)*.2,'tree_stonepine',IY)}
 /* the paths: decking from the causeway to the lobby, round the tower, to the jetty, to the boardwalks */const path=(x0,z0,x1,z1,w=2.4)=>{const dx=x1-x0,dz=z1-z0,Lh=Math.hypot(dx,dz),nx=-dz/Lh*w/2,nz=dx/Lh*w/2;quad(gD,W(x0+nx,IY+.08,z0+nz),W(x1+nx,IY+.08,z1+nz),W(x1-nx,IY+.08,z1-nz),W(x0-nx,IY+.08,z0-nz),V(0,1,0))};
 path(IS.x,IS.z-IS.rz+1,IS.x,-6,6);path(-17,10,IS.x-IS.rx+1,10);path(17,6,IS.x+IS.rx-1,IS.z);path(6,17,IS.x,IS.z+IS.rz-1);for(let k=0;k<24;k++){const a=k/24*TAU,b=(k+1)/24*TAU,r=24;path(IS.x+r*1.1*Math.cos(a),IS.z+r*Math.sin(a),IS.x+r*1.1*Math.cos(b),IS.z+r*Math.sin(b),2)}
 /* lamps and benches about the island */for(let k=0;k<16;k++){const a=k/16*TAU,x=IS.x+IS.rx*.9*Math.cos(a),z=IS.z+IS.rz*.9*Math.sin(a);asset('lamp_bollard',x,IY,-z,0,1,undefined,LD);if(k%2)asset('bench_timber',IS.x+IS.rx*.86*Math.cos(a+.1),IY,-(IS.z+IS.rz*.86*Math.sin(a+.1)),-a-PI/2,1,undefined,LD)}
 /* the arrival: the shuttle drops at a canopy */const gS=gb(L,'steel',C.steel,false),gK=gb(L,'paint',C.white,true);bxN(gK,IS.x-8,IS.x+8,IY+3.2,IY+3.6,IS.z-IS.rz+6,IS.z-IS.rz+12);for(const dx of[-7,7])cyl(gS,W(IS.x+dx,IY,IS.z-IS.rz+9),W(IS.x+dx,IY+3.2,IS.z-IS.rz+9),.12,.12,8)}
/* ---------------------------------------------------------------- the brine pool round the spa: warm sea water, salty enough to float in, steps down from the island */
function pool(){const L=LV[0],[x0,x1,z0,z1]=POOL,y=IY+.04,gB=gb(L,'stone',0xe2dccb,false),gW=gb(L,'paint',C.brine,false),gS=gb(L,'stone',0xd3cbb6,false);
 quad(gW,W(x0,y,z0),W(x1,y,z0),W(x1,y,z1),W(x0,y,z1),V(0,1,0));for(const [a,b,c,d,o] of[[W(x0,y-1.2,z0),W(x1,y-1.2,z0),W(x1,IY,z0),W(x0,IY,z0),V(0,0,-1)],[W(x0,y-1.2,z1),W(x1,y-1.2,z1),W(x1,IY,z1),W(x0,IY,z1),V(0,0,1)],[W(x0,y-1.2,z0),W(x0,y-1.2,z1),W(x0,IY,z1),W(x0,IY,z0),V(1,0,0)],[W(x1,y-1.2,z0),W(x1,y-1.2,z1),W(x1,IY,z1),W(x1,IY,z0),V(-1,0,0)]])quad(gB,a,b,c,d,o.negate());
 /* the coping, and steps down at the north-west */for(const [a,b,c,d] of[[x0-.6,x1+.6,z0-.6,z0],[x0-.6,x1+.6,z1,z1+.6],[x0-.6,x0,z0,z1],[x1,x1+.6,z0,z1]])bxN(gS,a,b,IY,IY+.12,c,d);
 for(let k=0;k<4;k++)bxN(gS,x0+1,x0+5,IY-.3*(k+1)-.2,IY-.3*(k+1),z1-1.4-k*.5,z1-.9-k*.5);
 for(let k=0;k<8;k++)put(L,'timber',x0+2+k*2.6,IY+.12,-(z0-2.4),0,0,.25,0,.7,.08,1.9,C.oak);for(let k=0;k<8;k++)put(L,'fabric',x0+2+k*2.6,IY+.12,-(z0-2.4),0,0,.31,.3,.66,.05,1.1,0xf2efe8)}
/* ---------------------------------------------------------------- the jetty on the esteiro, two moliceiro boats; boardwalks out over the pans to a bird hide */
function jetty(){const gD=gb(G0,'timber',C.deck,false),gP=gb(G0,'timber',0x5a4a3a,false),xa=IS.x-IS.rx*.99,xb=-78,y=1.2;bxN(gD,xb,xa,y,y+.2,8,12);for(let x=xb;x<xa;x+=3)for(const z of[8.2,11.8])bxN(gP,x-.15,x+.15,-1.5,y,z-.15,z+.15);
 quad(gD,W(xa,y+.2,8),W(xa+3,IY,8),W(xa+3,IY,12),W(xa,y+.2,12),V(0,1,0));bxN(gD,xb-4,xb,.2,.6,2,18);for(const z of[3,17])cyl(gP,W(xb-2,-2,z),W(xb-2,2.4,z),.25,.25,8,true);
 moliceiro(xb-10,5);moliceiro(xb-10,15)}
function moliceiro(x,zN){const L=G0,gH=gb(L,'paint',0x2f5f8d,true),gP=gb(L,'paint',0xc4532f,true),gY=gb(L,'paint',0xe9c25a,false),gM=gb(L,'timber',0x8a6a44,false),gF=gb(L,'timber',0xb8905a,false),len=15,B=1.3;
 const wd=t=>Math.max(.08,Math.pow(Math.sin(PI*t),.55)),top=t=>.55+2.4*Math.pow(Math.max(0,(Math.abs(t-.5)-.28)/.22),2.2),pt=(t,s,y)=>W(x+(t-.5)*len,y,zN+s*B/2*wd(t));
 const n=16;for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n,end=t0<.2||t1>.8;for(const s of[-1,1]){quad(end?gP:gH,pt(t0,s,0),pt(t1,s,0),pt(t1,s,top(t1)),pt(t0,s,top(t0)),V(0,0,-s));quad(gY,pt(t0,s,top(t0)-.12),pt(t1,s,top(t1)-.12),pt(t1,s,top(t1)),pt(t0,s,top(t0)),V(0,0,-s))}
  if(!end)quad(gF,pt(t0,-1,.35),pt(t1,-1,.35),pt(t1,1,.35),pt(t0,1,.35),V(0,1,0))}
 cyl(gM,W(x+1,.35,zN),W(x+1,9,zN),.07,.05,6);const sail=gb(L,'fabric',0xefe6d2,true);const a=W(x+1,8.6,zN),b=W(x+5.6,2.2,zN),c=W(x+1.2,1.8,zN),n0=sail.p.length/3;for(const q of[a,b,c]){sail.p.push(q.x,q.y,q.z);sail.u.push(0,0)}sail.i.push(n0,n0+1,n0+2,n0,n0+2,n0+1)}
function boardwalks(){const gD=gb(G0,'timber',C.deck,false),gP=gb(G0,'timber',0x5a4a3a,false),gR=gb(G0,'timber',0x8a6a44,false),y=1.8;
 const bw=(x0,z0,x1,z1)=>{const dx=x1-x0,dz=z1-z0,Lh=Math.hypot(dx,dz),nx=-dz/Lh*.9,nz=dx/Lh*.9;quad(gD,W(x0+nx,y,z0+nz),W(x1+nx,y,z1+nz),W(x1-nx,y,z1-nz),W(x0-nx,y,z0-nz),V(0,1,0));for(let t=0;t<=1;t+=4/Lh)for(const s of[-1,1]){const x=x0+dx*t+s*nx,z=z0+dz*t+s*nz;bxN(gP,x-.08,x+.08,0,y,z-.08,z+.08);bxN(gR,x-.04,x+.04,y,y+1,z-.04,z+.04)}};
 bw(IS.x+IS.rx,IS.z,IS.x+IS.rx+70,IS.z+24);bw(IS.x,IS.z+IS.rz,IS.x-30,IS.z+IS.rz+60);
 /* the bird hide: a small timber hut with slots */for(const [x,z] of[[IS.x+IS.rx+74,IS.z+26],[IS.x-32,IS.z+IS.rz+64]]){const g=gb(G0,'timber',C.timber,true);bxN(gD,x-3,x+3,y,y+.1,z-3,z+3);bxN(g,x-2.5,x+2.5,y,y+1,z-2.5,z+2.5);bxN(g,x-2.5,x+2.5,y+1.6,y+2.6,z-2.5,z+2.5);for(const s of[-1,1])bxN(g,x+s*2.3-.2,x+s*2.3+.2,y+1,y+1.6,z-2.5,z+2.5);bxN(gb(G0,'roofdark',0x2f2b28,false),x-3,x+3,y+2.6,y+2.8,z-3,z+3)}}
/* ---------------------------------------------------------------- the cubes. Each is a steel box whose four walls are storey-deep trusses: four corner posts, a top and a bottom chord, and a great X of bracing
   across each face. The X is shown on the outside as a proud white band, and the windows sit in the triangles it leaves: one wide window on the
   lowest floor, two on the middle floor where the X crosses, one on the top floor. That is what lets a cube reach out from its neighbour. */
const SIDES=[[0,-1],[0,1],[-1,0],[1,0]];
const sideEnds=(x0,x1,z0,z1,nx,nz)=>nz<0?[[x0,z0],[x1,z0]]:nz>0?[[x1,z1],[x0,z1]]:nx<0?[[x0,z1],[x0,z0]]:[[x1,z0],[x1,z1]];
const XWIN=[[[.37,.63]],[[.07,.31],[.69,.93]],[[.37,.63]]];
const DOORS={'0,1,0':{e:[.3,.7]},'0,-1,0':{w:[.3,.7]},'0,0,1':{n:[.3,.7]},'0,0,-1':{s:[.3,.7]},'0,-1,-1':{w:[.4,.6]}};
function parentOf(t,i,j){if(i===0&&j===0)return null;let best=null,bd=1e9;for(const [di,dj] of SIDES){if(!has(t,i+di,j+dj))continue;const d=Math.abs(i+di)+Math.abs(j+dj);if(d<bd){bd=d;best=[di,dj]}}return best}
function rim(L,x0,x1,z0,z1,y0,y1,col=0xfbfaf7){const gE=gb(L,'paint',col,true),e=.36,o2=.14;for(const [xx,zz] of[[x0,z0],[x1,z0],[x1,z1],[x0,z1]])bxN(gE,xx-o2,xx+o2,y0,y1,zz-o2,zz+o2);
 for(const yy of[y0,y1-e])for(const [a1,a2,b1,b2] of[[x0-o2,x1+o2,z0-o2,z0+o2],[x0-o2,x1+o2,z1-o2,z1+o2],[x0-o2,x0+o2,z0-o2,z1+o2],[x1-o2,x1+o2,z0-o2,z1+o2]])bxN(gE,a1,a2,yy,yy+e,b1,b2)}
function cubes(){for(const [t,i,j,k] of CU){const L=LV[t],x0=cx(i),x1=x0+U,z0=cx(j),z1=z0+U,y0=cy(t),y1=y0+U;
 if(k==='w'||k==='u'){const tint=[[0xf4f2ec,0xedeae1],[0xf3efe9,0xebe5dc],[0xf1f2ee,0xe7e9e3],[0xf5f0ea,0xeee6dd]][Math.floor(hr(t*5+i*3+j)*4)];const gA=gb(L,'paint',tint[0],true),gB2=gb(L,'paint',tint[1],true),gR=gb(L,'paint',C.reveal,false),gG=gb(L,'glass',null,false),gX=gb(L,'paint',0xfbfaf7,true),gIn=gb(L,'paint',C.lime,false);
  SIDES.forEach(([nx,nz])=>{if(has(t,i+nx,j+nz))return;const [[ax,az],[bx2,bz]]=sideEnds(x0,x1,z0,z1,nx,nz),out=V(nx,0,-nz),inn=V(-nx,0,nz),P=(u,y,d=0)=>W(ax+(bx2-ax)*u-nx*d,y,az+(bz-az)*u-nz*d),qd=(g,p,q,r,w2)=>{quad(g,p,q,r,w2,out);quad(gIn,p,q,r,w2,inn)};
   for(let f=0;f<3;f++){const yA=y0+f*FH,y1b=yA+.9,y2b=yA+3.1,y3=yA+FH;qd(f%2?gB2:gA,P(0,yA),P(1,yA),P(1,y1b),P(0,y1b));qd(gA,P(0,y2b),P(1,y2b),P(1,y3),P(0,y3));let u=0;
    for(const [u0,u1] of XWIN[f]){qd(gB2,P(u,y1b),P(u0,y1b),P(u0,y2b),P(u,y2b));const dd=.55;quad(gG,P(u0,y1b,dd),P(u1,y1b,dd),P(u1,y2b,dd),P(u0,y2b,dd),out);
     quad(gR,P(u0,y1b),P(u1,y1b),P(u1,y1b,dd),P(u0,y1b,dd),V(0,1,0));quad(gR,P(u0,y2b),P(u1,y2b),P(u1,y2b,dd),P(u0,y2b,dd),V(0,-1,0));quad(gR,P(u0,y1b),P(u0,y1b,dd),P(u0,y2b,dd),P(u0,y2b),null);quad(gR,P(u1,y1b),P(u1,y1b,dd),P(u1,y2b,dd),P(u1,y2b),null);
     /* the window: a fine white frame, a mullion with an opening light, a sill of glazed ceramic, a linen curtain drawn to one side */const gF=gb(L,'paint',0xfdfcf8,false),d2=dd-.04;for(const [pa,pb] of[[P(u0,y1b+.03,d2),P(u1,y1b+.03,d2)],[P(u0,y2b-.03,d2),P(u1,y2b-.03,d2)],[P(u0+.004,y1b,d2),P(u0+.004,y2b,d2)],[P(u1-.004,y1b,d2),P(u1-.004,y2b,d2)]])beam(gF,pa,pb,out,.07,.06);
     const um=(u0+u1)/2;beam(gF,P(um,y1b,d2),P(um,y2b,d2),out,.07,.06);beam(gF,P(u0,y1b+1.6,d2),P(um,y1b+1.6,d2),out,.05,.05);beam(gb(L,'paint',0xe9e5dc,false),P(u0-.01,y1b-.02,-.14),P(u1+.01,y1b-.02,-.14),V(0,1,0),.32,.05);
     const cu=hr(t*13+i*7+j*3+f+u0*10)<.5?u0:u1-.18,gCu=gb(L,'fabric',[0xe8e0d0,0xd9cdb8,0xece6da][Math.floor(hr(u0*31+t)*3)],false);quad(gCu,P(cu,y1b+.05,dd+.25),P(cu+.18,y1b+.05,dd+.25),P(cu+.18,y2b-.05,dd+.25),P(cu,y2b-.05,dd+.25),out);quad(gCu,P(cu,y1b+.05,dd+.25),P(cu+.18,y1b+.05,dd+.25),P(cu+.18,y2b-.05,dd+.25),P(cu,y2b-.05,dd+.25),inn);u=u1}
    qd(gB2,P(u,y1b),P(1,y1b),P(1,y2b),P(u,y2b));
    /* the joints of the ceramic panels, 1.35 m apart, and a fine line at each floor */const gJ=gb(L,'paint',0xd8d3c8,false);for(let q=1;q<8;q++){const uq=q/8;const inW=XWIN[f].some(([u0,u1])=>uq>u0-.01&&uq<u1+.01);const segs=inW?[[yA,y1b],[y2b,y3]]:[[yA,y3]];for(const [ya,yb] of segs)quad(gJ,P(uq-.002,ya,-.012),P(uq+.002,ya,-.012),P(uq+.002,yb,-.012),P(uq-.002,yb,-.012),out)}
    quad(gJ,P(0,y3-.03,-.012),P(1,y3-.03,-.012),P(1,y3+.01,-.012),P(0,y3+.01,-.012),out)}
   /* the X of the truss, proud of the face */const wx=.34/U,dX=-.16;beam(gX,P(.02,y0+.25,-.17),P(.98,y1-.25,-.17),out,.58,.34);beam(gX,P(.98,y0+.25,-.17),P(.02,y1-.25,-.17),out,.58,.34);/* the node plate where the X crosses */beam(gb(L,'paint',0xeeebe4,false),P(.47,y0+U/2,-.36),P(.53,y0+U/2,-.36),out,1.1,.06)});
  rim(L,x0,x1,z0,z1,y0,y1);const gS=gb(L,'paint',C.soffit,false);if(t>0&&!has(t-1,i,j)){const gLt=gb(L,'lamp',null,false);for(let a2=1;a2<4;a2++)for(let b2=1;b2<4;b2++)bxN(gLt,x0+a2*U/4-.2,x0+a2*U/4+.2,y0-.03,y0-.01,z0+b2*U/4-.2,z0+b2*U/4+.2)}quad(gS,W(x0,y0,z0),W(x1,y0,z0),W(x1,y0,z1),W(x0,y0,z1),V(0,-1,0));quad(gA,W(x0,y1,z0),W(x1,y1,z0),W(x1,y1,z1),W(x0,y1,z1),V(0,1,0));quad(gb(L,'paint',0xf6f4ef,false),W(x0,y1-.02,z0),W(x1,y1-.02,z0),W(x1,y1-.02,z1),W(x0,y1-.02,z1),V(0,-1,0))}
 else if(k==='c'){/* the core seen from outside: white ceramic like the cubes, a slot of glass where the stairs are, its own X */const gA=gb(L,'paint',0xf1efe8,true),gG=gb(L,'glass',null,false),gX=gb(L,'paint',0xfbfaf7,true),top=t===7?y1+3.2:y1;
  SIDES.forEach(([nx,nz])=>{if(has(t,nx,nz))return;const [[ax,az],[bx2,bz]]=sideEnds(x0,x1,z0,z1,nx,nz),out=V(nx,0,-nz),P=(u,y,d=0)=>W(ax+(bx2-ax)*u-nx*d,y,az+(bz-az)*u-nz*d);
   const o=-.08;quad(gA,P(0,y0,o),P(.44,y0,o),P(.44,top,o),P(0,top,o),out);quad(gA,P(.56,y0,o),P(1,y0,o),P(1,top,o),P(.56,top,o),out);quad(gG,P(.44,y0,o),P(.56,y0,o),P(.56,top,o),P(.44,top,o),out);for(let f=0;f<(t===7?4:3);f++)quad(gA,P(.44,y0+f*FH+3.2,o-.01),P(.56,y0+f*FH+3.2,o-.01),P(.56,y0+f*FH+FH,o-.01),P(.44,y0+f*FH+FH,o-.01),out);const w2=.6/U,dX=-.2;quad(gX,P(0,y0,dX),P(w2,y0,dX),P(.44,y0+(top-y0)*.44,dX),P(.44-w2,y0+(top-y0)*.44,dX),out);quad(gX,P(1-w2,y0,dX),P(1,y0,dX),P(.56+w2,y0+(top-y0)*.44,dX),P(.56,y0+(top-y0)*.44,dX),out)});
  rim(L,x0,x1,z0,z1,y0,top,0xfbfaf7);if(t===7){quad(gA,W(x0,top,z0),W(x1,top,z0),W(x1,top,z1),W(x0,top,z1),V(0,1,0));const gP=gb(L,'steel',C.steel2,false);bxN(gP,x0+2,x1-2,top,top+2.2,z0+2,z1-5);/* the plant: louvred enclosure, heat pumps, ducts; the cleaning gantry on its track round the roof */const gLv=gb(L,'steel',0x8f9498,false);for(let q=0;q<10;q++)bxN(gLv,x0+2,x1-2,top+.2+q*.2,top+.26+q*.2,z1-5.02,z1-4.98);
  for(let q=0;q<3;q++){bxN(gb(L,'paint',0xd9dcde,false),x0+2.4+q*2.1,x0+4.1+q*2.1,top,top+1.2,z1-3.8,z1-2.4);cyl(gb(L,'steel',0x3a3f45,false),W(x0+3.25+q*2.1,top+1.21,z1-3.1),W(x0+3.25+q*2.1,top+1.25,z1-3.1),.6,.6,12,true)}
  const gT=gb(L,'steel',C.steel,false);for(const [a1,a2,b1,b2] of[[x0+.6,x1-.6,z0+.5,z0+.7],[x0+.6,x1-.6,z1-.7,z1-.5],[x0+.5,x0+.7,z0+.6,z1-.6],[x1-.7,x1-.5,z0+.6,z1-.6]])bxN(gT,a1,a2,top,top+.2,b1,b2);
  bxN(gT,x0+.3,x0+1.6,top+.2,top+1.6,z0+.3,z0+1.6);bxN(gT,x0+.8,x0+1.1,top+1.6,top+4.2,z0+.8,z0+1.1);beam(gT,W(x0+.95,top+4.2,z0+.95),W(x0-2.8,top+4.2,z0-2.8),V(0,1,0),.3,.4);cylP(gT,[W(x0-2.6,top+4,z0-2.6),W(x0-2.6,top-6,z0-2.6)],.02,3);bxN(gb(L,'paint',C.white,false),x0-3.4,x0-1.8,top-6.6,top-6,z0-3.4,z0-1.8);
  /* the parapet */const gPa=gb(L,'paint',0xfbfaf7,true);for(const [a1,a2,b1,b2] of[[x0,x1,z0,z0+.2],[x0,x1,z1-.2,z1],[x0,x0+.2,z0,z1],[x1-.2,x1,z0,z1]])bxN(gPa,a1,a2,top,top+1.1,b1,b2);cyl(gb(L,'steel',C.steel,false),W(0,top+2.2,-2),W(0,top+9,-2),.09,.05,6);annulus(gb(L,'lamp',null,false),0,-2,0,.25,top+9.2,.4,8)}}
 else{/* the glass cubes: the lobby, the restaurant, the bar, the arrival hall, the spa, the sky bar; white steel columns carry the cubes above */const gG=gb(L,'glass',null,false),gM=gb(L,'steel',C.steel,false),gK=gb(L,'paint',C.white,true),gC=gb(L,'paint',0xfbfaf7,true),dr=DOORS[`${t},${i},${j}`]||{},sp=k==='s',yb=sp?IY-1.55:y0;
  SIDES.forEach(([nx,nz])=>{if(has(t,i+nx,j+nz))return;const [[ax,az],[bx2,bz]]=sideEnds(x0,x1,z0,z1,nx,nz),out=V(nx,0,-nz),P=(u,y)=>W(ax+(bx2-ax)*u+nx*.0,y,az+(bz-az)*u);const key=nz<0?'s':nz>0?'n':nx<0?'w':'e',door=dr[key];
   for(let q=0;q<4;q++){const u0=q/4,u1=(q+1)/4,isD=door&&u0>=door[0]-.01&&u1<=door[1]+.01;quad(gG,P(u0,isD?y0+3:yb),P(u1,isD?y0+3:yb),P(u1,y1-.9),P(u0,y1-.9),out);if(q)beam(gM,P(u0,yb),P(u0,y1-.9),out,.1,.3);
    if(isD){const gDf=gb(L,'steel',C.steel,false);beam(gDf,P(u0,y0+3),P(u1,y0+3),V(0,1,0),.3,.12);/* two glass leaves slid open */const gL2=gb(L,'glass',null,false);const PP=(u,y)=>W(ax+(bx2-ax)*u-nx*.4,y,az+(bz-az)*u-nz*.4);quad(gL2,PP(u0,y0),PP(u0+.07,y0),PP(u0+.07,y0+2.9),PP(u0,y0+2.9),out);quad(gL2,PP(u1-.07,y0),PP(u1,y0),PP(u1,y0+2.9),PP(u1-.07,y0+2.9),out);
     /* a white canopy over the door, a mat */const gKc=gb(L,'paint',C.white,true),PO=(u,y,d)=>W(ax+(bx2-ax)*u+nx*d,y,az+(bz-az)*u+nz*d);quad(gKc,PO(u0-.05,y0+3.3,0),PO(u1+.05,y0+3.3,0),PO(u1+.05,y0+3.3,2.4),PO(u0-.05,y0+3.3,2.4),V(0,1,0));quad(gKc,PO(u0-.05,y0+3.1,2.4),PO(u1+.05,y0+3.1,2.4),PO(u1+.05,y0+3.1,0),PO(u0-.05,y0+3.1,0),V(0,-1,0));quad(gKc,PO(u0-.05,y0+3.1,2.4),PO(u1+.05,y0+3.1,2.4),PO(u1+.05,y0+3.3,2.4),PO(u0-.05,y0+3.3,2.4),V(nx,0,-nz));
     quad(gb(L,'fabric',0x3a3530,false),PO(u0+.02,y0+.03,-.2),PO(u1-.02,y0+.03,-.2),PO(u1-.02,y0+.03,1.6),PO(u0+.02,y0+.03,1.6),V(0,1,0))}}
   for(const yy of[y0+3,y0+6.6])cyl(gM,P(0,yy),P(1,yy),.05,.05,4);quad(gK,P(0,y1-.9),P(1,y1-.9),P(1,y1),P(0,y1),out)});
  for(const [xx,zz] of[[x0,z0],[x1,z0],[x1,z1],[x0,z1]])bxN(gC,xx-.3,xx+.3,yb,y1,zz-.3,zz+.3);quad(gK,W(x0,y1,z0),W(x1,y1,z0),W(x1,y1,z1),W(x0,y1,z1),V(0,1,0));quad(gb(L,'paint',0xf6f4ef,false),W(x0,y1-.9,z0),W(x1,y1-.9,z0),W(x1,y1-.9,z1),W(x0,y1-.9,z1),V(0,-1,0));
  if(t>0)quad(gb(L,'paint',C.soffit,false),W(x0,y0,z0),W(x1,y0,z0),W(x1,y0,z1),W(x0,y0,z1),V(0,-1,0))}}}
/* ---------------------------------------------------------------- inside the core: two fire stairs (north-west and south-east), three lifts in the middle, one of them the firemen's; a lobby round them
   with a door in the middle of every face that has a cube beyond it */
function floorsOf(){const F=[];for(let t=0;t<7;t++)for(let f=0;f<3;f++)F.push([t,cy(t)+f*FH]);F.push([7,cy(7)]);return F}
function core(){const H=U/2,T0=.4;for(const [t,y] of floorsOf()){const L=LV[t],gC=gb(L,'concrete',C.conc,true),gS=gb(L,'stone',0xe4ded2,false),gO=gb(L,'timber',C.oak,false),top=y+(t===7?U+3.2:FH);
  const wall=(side)=>{const [nx,nz]=side,door=has(t,nx,nz);if(nz){const zz=nz<0?[-H,-H+T0]:[H-T0,H];if(door){bxN(gC,-H,-1,y,top,...zz);bxN(gC,1,H,y,top,...zz);bxN(gC,-1,1,y+2.4,top,...zz)}else bxN(gC,-H,H,y,top,...zz)}
   else{const xx=nx<0?[-H,-H+T0]:[H-T0,H];if(door){bxN(gC,...xx,y,top,-H,-1);bxN(gC,...xx,y,top,1,H);bxN(gC,...xx,y+2.4,top,-1,1)}else bxN(gC,...xx,y,top,-H,H)}};SIDES.forEach(wall);
  /* the floor of the lobby, round the stair wells */for(const [a,b,c,d] of[[-H+T0,H-T0,-2.4,2.4],[-1.2,H-T0,2.4,H-T0],[-H+T0,1.2,-H+T0,-2.4]])bxN(gS,a,b,y-.2,y+.02,c,d);
  /* the lifts: a concrete block of three shafts, doors to the south */bxN(gC,-1.7,1.7,y,top,.1,1.1);for(const x of[-1.7,-.55,.6,1.7-.06])bxN(gC,x,x+.12,y,top,-1.1,.1);for(const x of[-1.7,-.55,.6]){bxN(gC,x,x+.25,y+2.2,top,-1.15,-1.05);bxN(gC,x+.95,x+1.15,y,top,-1.15,-1.05)}
  if(hr(y*1.7)<.2)bxN(gb(L,'paint',0xd9d4cb,false),-1.5,-.7,y,y+2.3,-.9,0);/* the lift doors: brushed steel, a call button, the floor number */const gLd=gb(L,'steel',0xa9adb1,false);for(const x of[-1.7,-.55,.6])bxN(gLd,x+.25,x+.95,y,y+2.2,-1.13,-1.09);bxN(gb(L,'lamp',null,false),-.6,-.5,y+1.1,y+1.2,-1.16,-1.14);
  if(t===7&&y>=cy(7))continue;/* the stairs: two flights of ten risers, 18 cm, oak treads, a landing between; walls of concrete round each */
  for(const s of[-1,1]){const zs=s<0?[2.4,H-T0]:[-H+T0,-2.4],xa=s<0?-1.4:1.4,xb=s<0?-4.0:4.0,xl=s<0?[-H+T0,-4.0]:[4.0,H-T0],zA=s<0?[3.75,H-T0]:[-H+T0,-3.75],zB=s<0?[2.4,3.65]:[-3.65,-2.4];
   const flight=(x0,x1,zz,ya)=>{for(let q=0;q<10;q++){const x=x0+(x1-x0)*(q+.5)/10,yy=ya+.18*(q+1);inst(L,'timber',x,yy-.04,-(zz[0]+zz[1])/2,Math.abs(x1-x0)/10+.02,.08,zz[1]-zz[0],0,C.oak);inst(L,'concrete',x,yy-.14,-(zz[0]+zz[1])/2,Math.abs(x1-x0)/10,.18,zz[1]-zz[0],0,0xc9c4ba)}};
   flight(xa,xb,zA,y);const gHr=gb(L,'steel',C.steel,false);cylP(gHr,[W(xa,y+1,zA[0]+.06),W(xb,y+1+1.8,zA[0]+.06)],.025,4);cylP(gHr,[W(xb,y+2.8,zB[1]-.06),W(xa,y+1+3.6,zB[1]-.06)],.025,4);bxN(gS,...(s<0?[xl[0],xl[1]]:[xl[0],xl[1]]),y+1.62,y+1.8,...zs);flight(xb,xa,zB,y+1.8);bxN(gb(L,'steel',C.steel,false),Math.min(xa,xb),Math.max(xa,xb),y,y+FH,(zA[0]+zB[1])/2-.04,(zA[0]+zB[1])/2+.04);
   bxN(gC,Math.min(-1.2*-s,xl[1]*1)*0+(s<0?-H+T0:1.2),s<0?-1.2:H-T0,y,top,...(s<0?[2.2,2.4]:[-2.4,-2.2]))}}
 /* on the roof of the core: the plant, the tuned mass damper that steadies the tower in the wind (under the white box), the aircraft light */}
/* ---------------------------------------------------------------- inside: the corridor round the core; in each room cube, three floors of two rooms off a corridor along the side it joins; the public cubes on the island; the spa; the sky bar */
function slabN(g,x0,x1,z0,z1,y){quad(g,W(x0,y,z0),W(x1,y,z0),W(x1,y,z1),W(x0,y,z1),V(0,1,0))}
function interiors(){for(const [t,i,j,k] of CU){const L=LV[t],x0=cx(i),x1=x0+U,z0=cx(j),z1=z0+U,y0=cy(t),xm=x0+U/2,zm=z0+U/2;const gF=gb(L,'timber',C.oak2,false),gW=gb(L,'paint',C.lime,false),gO=gb(L,'timber',C.oak,false);
  if(k==='w'||k==='u'){for(let f=0;f<3;f++){const y=y0+f*FH;
    slabN(gF,x0,x1,z0,z1,y+.02);if(f>0)quad(gb(L,'paint',0xf6f4ef,false),W(x0,y-.02,z0),W(x1,y-.02,z0),W(x1,y-.02,z1),W(x0,y-.02,z1),V(0,-1,0));
    const par=parentOf(t,i,j);if(!par)continue;const [di,dj]=par,ox=-di,oz=-dj,tx=-oz,tz=ox,ry=Math.atan2(ox,-oz);/* local: z out, away from the corridor; x along it */
    const cE=W(xm,0,zm),LP=(a,b)=>[xm+tx*a+ox*b,zm+tz*a+oz*b];const H2=U/2;
    /* the corridor wall with two doors, and the wall between the rooms */const wallSeg=(a0,a1,b0,b1)=>{const [p0x,p0z]=LP(a0,b0),[p1x,p1z]=LP(a1,b1);bxN(gW,Math.min(p0x,p1x),Math.max(p0x,p1x),y,y+FH-.05,Math.min(p0z,p1z),Math.max(p0z,p1z))};
    const bc=-H2+1.7;if(k==='u'){wallSeg(-H2,-.8,bc,bc+.12);wallSeg(.8,H2,bc,bc+.12)}else{wallSeg(-H2,-H2+.6,bc,bc+.12);wallSeg(-H2+1.6,-.06,bc,bc+.12);wallSeg(.06,H2-1.6,bc,bc+.12);wallSeg(H2-.6,H2,bc,bc+.12);wallSeg(-.06,.06,bc,H2)}
    for(const s of(k==='u'?[-1]:[-1,1])){const off=k==='u'?0:s*H2/2;const P=(dx,dy,dz,w,h,d,col,kind='timber')=>{const [px,pz]=LP(off+dx,dz);put(L,kind,px,y+.04,-pz,ry,0,dy,0,w,h,d,col)};
     /* the bed, facing the window */P(0,.32,-.4,1.8,.32,2.1,0xf7f5f0,'fabric');P(0,.08,-.4,1.9,.16,2.2,C.oak);P(0,.66,-1.5,2,1,.08,0xd9c9a8,'fabric');P(-.45,.55,-1.25,.6,.14,.4,0xffffff,'fabric');P(.45,.55,-1.25,.6,.14,.4,0xffffff,'fabric');P(0,.5,.2,1.8,.04,.8,C.cloth[(t+i+j+f)%8],'fabric');
     /* the bath in the window, the armchair, the wardrobe, the desk */P(s*-1.6,.28,H2-1.5,.9,.56,1.8,0xffffff,'paint');P(s*1.7,.22,H2-1.8,.8,.44,.8,0xb8905a,'fabric');P(s*1.7,.69,H2-2.15,.8,.5,.12,0xb8905a,'fabric');
     P(s*-1.9,1.2,bc+.5,1.1,2.4,.6,C.oak);P(s*2.25,.74,-2.2,.5,.04,1.4,C.oak);P(s*2.25,.37,-2.2,.04,.72,1.3,C.oak);
     /* bedside tables and lamps, a rug, a bench at the foot of the bed, the bathroom pod by the corridor: a glass shower, a basin, a mirror; a pendant */P(-1.2,.25,-1.25,.45,.5,.4,C.oak);P(1.2,.25,-1.25,.45,.5,.4,C.oak);P(-1.2,.62,-1.25,.16,.24,.16,0xf2e6c8,'lamp');P(1.2,.62,-1.25,.16,.24,.16,0xf2e6c8,'lamp');
     P(0,.01,1.4,2.4,.02,1.6,[0xc9b79a,0x8a9aa0,0xb07a5a,0xd9cdb8][(t+f+i)%4],'fabric');P(0,.22,1.05,1.4,.44,.4,C.oak2,'fabric');
     P(s*-1.8,1.1,bc+1.45,1.1,2.2,.04,0xdfe8ea,'glass');P(s*-1.25,1.1,bc+.95,.04,2.2,1,0xdfe8ea,'glass');P(s*-2.25,.42,bc+1.1,.12,.04,.12,0x9aa3a8,'steel');P(s*-.7,.8,bc+.35,.8,.06,.45,0xf6f3ec,'paint');P(s*-.7,.4,bc+.35,.7,.8,.4,C.oak);P(s*-.7,1.5,bc+.17,.7,.8,.03,0xcfe0e6,'glass');
     P(0,FH-.5,-.3,.35,.25,.35,0xf2e6c8,'lamp');P(s*2.25,1.05,-2.2,.08,.42,.08,0x2b2f36,'steel');P(s*2.25,.45,-1.7,.42,.04,.42,C.oak);P(s*2.25,.22,-1.7,.06,.44,.06,0x2b2f36,'steel')}}}
  else if(k==='g'){/* lobby, restaurant, bar on the island: polished limestone, oak, salt-white */const gS=gb(L,'stone',0xe8e2d4,false);slabN(gS,x0,x1,z0,z1,y0+.02);
   if(i===1&&j===0){for(const [x,z,r] of[[xm-2,zm-2,0],[xm+2,zm-2,PI],[xm-2,zm+2.5,0],[xm+2,zm+2.5,PI]])furn(L,'sofa',x,z,y0,r);furn(L,'plant',x0+1.2,z0+1.2,y0,0);furn(L,'plant',x1-1.2,z0+1.2,y0,0);
    /* a lamp of salt crystals hanging in the void */const gLp=gb(L,'lamp',null,false);for(let q=0;q<12;q++){const a=q/12*TAU;bxN(gLp,xm+1.2*Math.cos(a)-.2,xm+1.2*Math.cos(a)+.2,y0+6+(q%3)*.5,y0+6.4+(q%3)*.5,zm+1.2*Math.sin(a)-.2,zm+1.2*Math.sin(a)+.2)}}
   if(i===-1&&j===0){for(let a=0;a<3;a++)for(let b=0;b<3;b++){const x=x0+2+a*3.4,z=z0+2+b*3.4;if(Math.abs(x)<6.4&&Math.abs(z)<6.4)continue;put(L,'timber',x,y0,-z,0,0,.74,0,1,.05,1,C.oak);put(L,'steel',x,y0,-z,0,0,.37,0,.08,.74,.08,C.steel);for(const [dx,dz,r] of[[-.75,0,PI/2],[.75,0,-PI/2]])chair(L,x+dx,y0,-z+dz,r)}}
   if(i===0&&j===-1){bxN(gO,xm-4,xm+4,y0,y0+1.1,zm+2,zm+3);bxN(gb(L,'paint',0xf6f3ec,false),xm-4.1,xm+4.1,y0+1.1,y0+1.16,zm+1.9,zm+3.1);furn(L,'plant',x0+1.2,z0+1.2,y0,0);furn(L,'plant',x1-1.2,z0+1.2,y0,0);for(const [x,z,r] of[[xm-2.5,zm-2,0],[xm+2.5,zm-2,0]])furn(L,'sofa',x,z,y0,r)}
   if(i===0&&j===1){bxN(gO,x0+1.5,x1-1.5,y0,y0+1.1,z1-2.6,z1-1.8);bxN(gb(L,'paint',0x2b2f36,false),x0+1.4,x1-1.4,y0+1.1,y0+1.15,z1-2.7,z1-1.7);for(let q=0;q<7;q++)stool(L,x0+2.2+q*1.1,y0,-(z1-3.2));bxN(gb(L,'timber',0x8a6a44,false),x0+1.5,x1-1.5,y0+1.4,y0+3.2,z1-.8,z1-.5)}}
  else if(k==='s'){/* the spa: an indoor brine pool, oak decking, loungers; glass to the pool outside */const gD=gb(L,'timber',C.deck,false),gW2=gb(L,'paint',C.brine,false),gS=gb(L,'stone',0xe2dccb,false);
   slabN(gD,x0,x1,z0+6.8,z1,y0+.02);slabN(gD,x0,x0+1.2,z0,z0+6.8,y0+.02);slabN(gD,x1-1.2,x1,z0,z0+6.8,y0+.02);slabN(gD,x0,x1,z0,z0+.8,y0+.02);slabN(gW2,x0+1.2,x1-1.2,z0+.8,z0+6.8,y0-.35);
   for(const [a,b,c,d] of[[x0+1.2,x1-1.2,z0+.8,z0+.8],[x0+1.2,x1-1.2,z0+6.8,z0+6.8]])quad(gS,W(a,y0-1.4,c),W(b,y0-1.4,c),W(b,y0,c),W(a,y0,c),null);for(let q=0;q<4;q++)put(L,'timber',x0+2+q*2.2,y0,-(z0+8.6),0,0,.25,0,.7,.08,1.9,C.oak);
   quad(gb(L,'paint',0xe8e2d4,false),W(x0,IY-1.55,z0),W(x1,IY-1.55,z0),W(x1,IY-1.55,z1),W(x0,IY-1.55,z1),V(0,1,0))}
  else if(k==='b'){/* the sky bar: a long oak bar, stools, low tables, the whole Ria round it */const gS=gb(L,'stone',0x2b2f36,false);slabN(gb(L,'timber',C.oak,false),x0,x1,z0,z1,y0+.02);bxN(gO,x0+2,x1-2,y0,y0+1.1,zm-.4,zm+.4);bxN(gS,x0+1.9,x1-1.9,y0+1.1,y0+1.16,zm-.5,zm+.5);
   for(let q=0;q<6;q++){stool(L,x0+2.6+q*1.1,y0,-(zm-1));stool(L,x0+2.6+q*1.1,y0,-(zm+1))}for(const [x,z] of[[x0+1.8,z0+1.8],[x1-1.8,z0+1.8],[x1-1.8,z1-1.8],[x0+1.8,z1-1.8]]){put(L,'timber',x,y0,-z,0,0,.45,0,.9,.05,.9,C.oak);furn(L,'sofa',x,z+(z<zm?1.2:-1.2),y0,z<zm?0:PI)}}}}
/* ---------------------------------------------------------------- the roof terraces: every open roof a garden with a glass balustrade where it drops; decking, planters of samphire and lavender, loungers */
function terraces(){for(const [t,i,j,k] of CU){if(has(t+1,i,j)||k==='c')continue;const L=LV[t],x0=cx(i),x1=x0+U,z0=cx(j),z1=z0+U,y=cy(t+1),gD=gb(L,'timber',C.deck,false),gB=gb(L,'glass',null,false),gR=gb(L,'steel',C.steel,false),gP=gb(L,'concrete',0xd9d4c8,false),gL=gb(LD,'lawn',0x8fa86a,false);
  slabN(gD,x0+.3,x1-.3,z0+.3,z1-.3,y+.12);if(k==='b')continue;
  SIDES.forEach(([nx,nz])=>{if(has(t,i+nx,j+nz)&&!has(t+1,i+nx,j+nz))return;if(has(t+1,i+nx,j+nz))return;const [[ax,az],[bx2,bz]]=sideEnds(x0,x1,z0,z1,nx,nz);quad(gB,W(ax,y,az),W(bx2,y,bz),W(bx2,y+1.15,bz),W(ax,y+1.15,az),V(nx,0,-nz));cylP(gR,[W(ax,y+1.15,az),W(bx2,y+1.15,bz)],.035,4);for(let q=0;q<=6;q++){const xx=ax+(bx2-ax)*q/6,zz=az+(bz-az)*q/6;bxN(gR,xx-.03,xx+.03,y+.12,y+1.15,zz-.03,zz+.03)};bxN(gb(L,'steel',C.steel2,false),Math.min(ax,bx2)-.02,Math.max(ax,bx2)+.02,y+.12,y+.2,Math.min(az,bz)-.02,Math.max(az,bz)+.02)});
  if(t===6&&i===1&&j===1)continue;const px=x0+U*(.25+hr(t+i)*.1),pz=z0+U*(.6+hr(j+t)*.1);bxN(gP,px-1.4,px+1.4,y+.12,y+.62,pz-1.4,pz+1.4);quad(gL,W(px-1.3,y+.6,pz-1.3),W(px+1.3,y+.6,pz-1.3),W(px+1.3,y+.6,pz+1.3),W(px-1.3,y+.6,pz+1.3),V(0,1,0));
  asset(hr(t*3+i)<.5?'shrub_flowering':'grass_tuft',px,y+.6,-pz,t,1,undefined,LD);/* decking boards, two loungers with cushions, a parasol, a low table, lanterns */const gBd=gb(L,'timber',0x9c7648,false);for(let q=1;q<18;q++)bxN(gBd,x0+.3+q*(U-.6)/18-.015,x0+.3+q*(U-.6)/18+.015,y+.12,y+.135,z0+.3,z1-.3);
  for(let q=0;q<2;q++){const lx=x0+U*.62+q*1.7,lz=z0+U*.3;put(L,'timber',lx,y+.12,-lz,0,0,.22,0,.72,.1,1.95,C.oak);put(L,'fabric',lx,y+.12,-lz,0,0,.31,.2,.66,.08,1.5,[0xf2efe8,0x2f5f8d,0xc4532f][(t+q)%3]);put(L,'fabric',lx,y+.12,-lz,0,0,.5,-.75,.66,.4,.12,[0xf2efe8,0x2f5f8d,0xc4532f][(t+q)%3])}
  const pxx=x0+U*.7,pzz=z0+U*.55;cyl(gR,W(pxx,y+.12,pzz),W(pxx,y+2.5,pzz),.03,.03,6);lathe(gb(L,'fabric',[0xf2efe8,0xe9c25a,0x8fb3a8][t%3],false),pxx,y+2.1,-pzz,[[1.5,0],[.05,.5]],10);put(L,'timber',pxx,y+.12,-(pzz+1.2),0,0,.2,0,.6,.04,.6,C.oak);
  for(const [lx,lz] of[[x0+.7,z0+.7],[x1-.7,z1-.7]])bxN(gb(L,'lamp',null,false),lx-.1,lx+.1,y+.12,y+.6,lz-.1,lz+.1);if(hr(t*7+j)<.6)tree(x0+U*.75,-(z0+U*.75),.45,'tree_cypress',y+.12)}}
/* ---------------------------------------------------------------- the small things: the public rooms dressed, the island's furniture, the pool's fittings, the salt works' tools, the lagoon's markers and boats */
function details(){publicRooms();islandKit();poolKit();saltKit();lagoonKit();roadKit()}
function publicRooms(){const yb=IY;/* the arrival hall: the check-in desk of salt-white stone, a wall of oak behind with the hotel's name in salt crystals, luggage trolleys, a bench */
 {const L=LV[0],x0=cx(0),z0=cx(-1),gS=gb(L,'stone',0xf3efe6,false),gO=gb(L,'timber',C.oak,false),gB=gb(L,'steel',0xb8a26a,false);bxN(gO,x0+1.2,x0+U-1.2,yb,yb+3.6,z0+U-.9,z0+U-.6);for(let q=0;q<9;q++)bxN(gb(L,'paint',0xfbf9f4,false),x0+3+q*.6,x0+3.35+q*.6,yb+2.4,yb+2.75,z0+U-.95,z0+U-.9);
  for(let q=0;q<2;q++){const x=x0+2+q*6.2;bxN(gB,x-.02,x+.02,yb,yb+1.8,z0+2,z0+2.04);bxN(gB,x-.4,x+.4,yb+.25,yb+.3,z0+1.6,z0+2.4);bxN(gB,x-.4,x+.4,yb+1.78,yb+1.82,z0+1.6,z0+2.4);bxN(gb(L,'fabric',C.cloth[q+2],false),x-.3,x+.3,yb+.3,yb+.95,z0+1.7,z0+2.3)}
  furn(L,'plant',x0+1,z0+1,yb,0);furn(L,'plant',x0+U-1,z0+1,yb,0);bxN(gO,x0+3.5,x0+7.3,yb,yb+.45,z0+1.2,z0+1.7)}
 /* the lobby: low sofas round a rug, armchairs at the glass, a long table of oak with books, a salt-crystal chandelier */
 {const L=LV[0],x0=cx(1),z0=cx(0),xm=x0+U/2,zm=z0+U/2,gF=gb(L,'fabric',0xc9b79a,false),gO=gb(L,'timber',C.oak,false);quad(gF,W(xm-3.6,yb+.03,zm-3.6),W(xm+3.6,yb+.03,zm-3.6),W(xm+3.6,yb+.03,zm+3.6),W(xm-3.6,yb+.03,zm+3.6),V(0,1,0));bxN(gO,xm-1.2,xm+1.2,yb,yb+.4,zm-.6,zm+.6);
  for(let q=0;q<4;q++)put(L,'paint',xm-.8+q*.5,yb+.4,-(zm),q*.3,0,.06,0,.3,.12,.22,C.pot[q]);for(const [x,z,r] of[[x0+1.2,z0+1.5,0],[x0+1.2,z0+U-1.5,PI]]){put(L,'fabric',x,yb,-z,r,0,.22,0,.8,.44,.8,0x8a9aa0);put(L,'fabric',x,yb,-z,r,0,.6,-.35,.8,.5,.12,0x8a9aa0)}
  const gL=gb(L,'lamp',null,false),gS=gb(L,'steel',C.steel,false);for(let q=0;q<24;q++){const a=q/24*TAU,r=.6+hr(q)*1.2,h=.2+hr(q+5)*.6;bxN(gL,xm+r*Math.cos(a)-.12,xm+r*Math.cos(a)+.12,yb+6.2-h,yb+6.2,zm+r*Math.sin(a)-.12,zm+r*Math.sin(a)+.12);cylP(gS,[W(xm+r*Math.cos(a),yb+6.2,zm+r*Math.sin(a)),W(xm+r*Math.cos(a),yb+U-.9,zm+r*Math.sin(a))],.006,3)}}
 /* the restaurant: plates and glasses on the tables, a serving counter, an open kitchen pass at the core, a terrace outside to the west */
 {const L=LV[0],x0=cx(-1),z0=cx(0),gW=gb(L,'paint',0xffffff,false),gG=gb(L,'glass',null,false),gO=gb(L,'timber',C.oak,false),gK=gb(L,'steel',0xa9adb1,false);for(let a=0;a<3;a++)for(let b=0;b<3;b++){const x=x0+2+a*3.4,z=z0+2+b*3.4;if(Math.abs(x)<6.4&&Math.abs(z)<6.4)continue;for(const dx of[-.35,.35]){bxN(gW,x+dx-.12,x+dx+.12,yb+.765,yb+.78,z-.12,z+.12);bxN(gG,x+dx+.15,x+dx+.21,yb+.77,yb+.95,z-.03,z+.03)}bxN(gb(L,'lamp',null,false),x-.1,x+.1,yb+2.6,yb+2.8,z-.1,z+.1)}
  bxN(gK,x1Of(x0)-1.6,x1Of(x0)-.6,yb,yb+1,z0+1.5,z0+U-1.5);bxN(gb(L,'stone',0x2b2f36,false),x1Of(x0)-1.65,x1Of(x0)-.55,yb+1,yb+1.05,z0+1.5,z0+U-1.5);for(let q=0;q<5;q++)bxN(gW,x1Of(x0)-1.4,x1Of(x0)-1.1,yb+1.05,yb+1.1,z0+2+q*1.4,z0+2.3+q*1.4)}
 /* the bar: bottles on the oak shelves, pendant lamps, a piano */
 {const L=LV[0],x0=cx(0),z0=cx(1),z1=z0+U;for(let q=0;q<40;q++){const x=x0+1.7+q*.18,y=yb+1.6+(q%3)*.55;bxN(gb(L,'glass',null,false),x,x+.08,y,y+.3,z1-.72,z1-.62);bxN(gb(L,'paint',[0x3f7f8a,0x8a3a2a,0xe9c25a,0x2f5f8d,0x3f5e3c][q%5],false),x+.01,x+.07,y+.3,y+.34,z1-.71,z1-.63)}
  for(let q=0;q<5;q++){const x=x0+2+q*1.7;cylP(gb(L,'steel',C.steel,false),[W(x,yb+U-.9,z1-2.2),W(x,yb+2.6,z1-2.2)],.008,3);lathe(gb(L,'lamp',null,false),x,yb+2.3,-(z1-2.2),[[.05,0],[.3,.3],[.05,.32]],8)}piano(L,x0+2.6,z0+2.4,yb,0)}
 /* the spa: a timber sauna box, towels, plants, a shower; steam-room glass */
 {const L=LV[0],x0=cx(-1),z0=cx(-1),gT=gb(L,'timber',0xb8905a,true);bxN(gT,x0+.6,x0+3.6,yb,yb+2.4,z0+7.6,z0+10.2);bxN(gb(L,'glass',null,false),x0+3.6,x0+3.65,yb+.2,yb+2.2,z0+8.2,z0+9.6);bxN(gb(L,'timber',0x8a6a44,false),x0+.7,x0+3.5,yb+.45,yb+.5,z0+9.5,z0+10.1);
  for(let q=0;q<6;q++)bxN(gb(L,'fabric',0xffffff,false),x0+6+q*.6,x0+6.4+q*.6,yb+.8,yb+1.2,z1Of(z0)-.6,z1Of(z0)-.4);furn(L,'plant',x0+U-1,z0+U-1,yb,0);cyl(gb(L,'steel',C.steel,false),W(x0+U-1,yb,z0+7.6),W(x0+U-1,yb+2.3,z0+7.6),.04,.04,6)}
 /* the sky bar: bottles, pendants, telescopes at the glass */
 {const L=LV[7],x0=cx(0),z0=cx(1),y=cy(7);for(let q=0;q<4;q++){const x=x0+1+q*2.9,z=z0+U-.8;cyl(gb(L,'steel',0x2b2f36,false),W(x,y,z),W(x,y+1.2,z),.03,.03,5);cyl(gb(L,'steel',0xb8a26a,false),W(x,y+1.25,z-.3),W(x,y+1.35,z+.35),.07,.06,8)}
  for(let q=0;q<5;q++){const x=x0+2.4+q*1.5;cylP(gb(L,'steel',C.steel,false),[W(x,y+U-.9,z0+U/2),W(x,y+2.8,z0+U/2)],.008,3);lathe(gb(L,'lamp',null,false),x,y+2.5,-(z0+U/2),[[.05,0],[.25,.25],[.05,.28]],8)}}}
const x1Of=x0=>x0+U,z1Of=z0=>z0+U;
function islandKit(){const L=LD,gO=gb(L,'timber',C.oak,false),gS=gb(L,'steel',C.steel,false),gW=gb(L,'paint',0xffffff,false);
 /* the restaurant's terrace to the west: tables under white parasols */for(let q=0;q<8;q++){const x=-30+(q%4)*3.6,z=-3+((q/4)|0)*5;asset('cafe_set',x,IY+.08,-z,q,1,undefined,L);cyl(gS,W(x,IY,z),W(x,IY+2.6,z),.03,.03,6);lathe(gb(L,'fabric',0xf6f3ec,false),x,IY+2.2,-z,[[1.4,0],[.05,.45]],10)}
 /* the stone wall's courses and the mooring rings */const gC=gb(G0,'stone',0xb9af98,false);for(let k=0;k<3;k++){const y=.6+k*.8;for(let i=0;i<64;i++){const a=i/64*TAU,b=(i+1)/64*TAU,P=t=>W(IS.x+(IS.rx+.02)*Math.cos(t),y,IS.z+(IS.rz+.02)*Math.sin(t)),Q=t=>W(IS.x+(IS.rx+.02)*Math.cos(t),y+.04,IS.z+(IS.rz+.02)*Math.sin(t)),m=(a+b)/2;quad(gC,P(a),P(b),Q(b),Q(a),V(Math.cos(m),0,-Math.sin(m)))}}
 for(let i=0;i<16;i++){const a=i/16*TAU+.1,x=IS.x+(IS.rx+.15)*Math.cos(a),z=IS.z+(IS.rz+.15)*Math.sin(a);cyl(gS,W(x,1.6,z),W(x,1.6,z+.01),.18,.18,8)}
 /* stone steps down to the water at the jetty, a lifebuoy */for(let k=0;k<6;k++){const y=IY-.3*k;bxN(gb(G0,'stone',0xd3cbb6,false),IS.x-IS.rx-1-k*.4,IS.x-IS.rx-.6-k*.4,0,y,2,6)}
 for(const [x,z] of[[IS.x-IS.rx+2,4],[IS.x+IS.rx-2,IS.z-2],[IS.x,IS.z+IS.rz-2]]){cyl(gS,W(x,IY,z),W(x,IY+1.5,z),.04,.04,6);lathe(gb(L,'paint',0xe9553a,false),x,IY+1.1,-(z+.1),[[.32,0],[.32,.12],[.2,.12],[.2,0]],10)}
 /* bicycles to borrow, an electric shuttle waiting, a signpost of oak, bins */for(let k=0;k<10;k++){asset('bike_rack',IS.x+8+k*1.3,IY+.08,-(IS.z-IS.rz+8),0,1,undefined,L);asset('bicycle',IS.x+8+k*1.3,IY+.08,-(IS.z-IS.rz+7.7),0,1,0xf2efe8,L)}
 asset('car_compact_ev',IS.x-3,IY+.08,-(IS.z-IS.rz+9),PI/2,1,0xf2efe8,L);bxN(gO,IS.x+6,IS.x+6.3,IY,IY+2.6,IS.z-IS.rz+12,IS.z-IS.rz+12.3);for(let k=0;k<3;k++)bxN(gb(L,'paint',0xf6f3ec,false),IS.x+6.3,IS.x+7.6,IY+1.6+k*.35,IY+1.85+k*.35,IS.z-IS.rz+12.05,IS.z-IS.rz+12.25);
 for(const [x,z] of[[IS.x+12,IS.z-IS.rz+14],[-20,20],[24,-14]])asset('bin_litter',x,IY+.08,-z,0,1,undefined,L);
 /* the causeway's rail and a pair of fishermen */const gR=gb(G0,'steel',0x8f9498,false),z0=RB.z+RB.r,z1=IS.z-IS.rz;for(const xs of[IS.x-6,IS.x+6]){cylP(gR,[W(xs,CY+1.05,z0),W(xs,CY+1.05,z1)],.03,4);for(let z=z0;z<z1;z+=2.5)bxN(gR,xs-.03,xs+.03,CY,CY+1.05,z-.03,z+.03)}
 for(const z of[-80,-62]){personN(IS.x-6.6,z,CY+.12,LD,{stand:1,ry:PI});cylP(gb(G0,'steel',0x2b2f36,false),[W(IS.x-6.4,CY+1.2,z),W(IS.x-10,CY+3.2,z)],.012,3)}}
function poolKit(){const L=LV[0],[x0,x1,z0,z1]=POOL,gL=gb(L,'lamp',null,false),gS=gb(L,'steel',0xb9bdc1,false),gF=gb(L,'fabric',0xf6f3ec,false),gT=gb(L,'timber',0xb8905a,true);
 for(let x=x0+2;x<x1-1;x+=4){bxN(gL,x-.2,x+.2,IY-.6,IY-.4,z0+.01,z0+.03);bxN(gL,x-.2,x+.2,IY-.6,IY-.4,z1-.03,z1-.01)}for(const [x,z] of[[x0+.5,z0+6],[x1-.5,z0+3]]){cylP(gS,[W(x,IY+.9,z-.3),W(x,IY+.9,z+.3)],.025,4);for(const dz of[-.3,.3])cylP(gS,[W(x,IY-.8,z+dz),W(x,IY+.9,z+dz)],.025,4)}
 for(let k=0;k<4;k++){const x=x0+3+k*5.5,z=z0-2.4;cyl(gS,W(x+1.3,IY+.12,z),W(x+1.3,IY+2.6,z),.03,.03,6);lathe(gF,x+1.3,IY+2.2,-z,[[1.5,0],[.05,.45]],10)}
 bxN(gT,x1+1.2,x1+3.6,IY,IY+2.6,z0-4.6,z0-2.6);bxN(gb(L,'roofdark',0x2f2b28,false),x1+1,x1+3.8,IY+2.6,IY+2.75,z0-4.8,z0-2.4);for(let q=0;q<6;q++)bxN(gb(L,'fabric',[0xffffff,0x8fb3a8][q%2],false),x1+1.3,x1+1.6,IY+.9+q*.25,IY+1.1+q*.25,z0-4.2,z0-3)}
function saltKit(){const gT=gb(G0,'timber',0x6a5a48,false),gB=gb(G0,'steel',0x5a5e63,false),gK=gb(G0,'paint',0x2b2725,false);let n=0;
 /* sluice gates between the pans, plank bridges, stakes */for(let x0=PX0;x0<PX1;x0+=PW)for(let z0=PZ0;z0<PZ1;z0+=PD){if(!panAt(x0,z0)||!panAt(x0+PW,z0))continue;const h=hr(x0*1.3+z0*.7);if(h<.25){const x=x0+PW,z=z0+PD*.5;bxN(gT,x-1.05,x+1.05,.3,1.25,z-.6,z+.6);bxN(gB,x-.05,x+.05,1.25,1.9,z-.1,z+.1);n++}else if(h<.3){const z=z0+PD*.3;bxN(gT,x0+PW-1.4,x0+PW+1.4,1.02,1.08,z-.4,z+.4)}}
 /* barrows and rakes by the heaps; two heaps covered with black film against the rain */for(let i=0;i<14;i++){const x=-240+hr(i*7.7)*480,z=PZ0+PD*Math.floor(hr(i*3.3)*12);if(inIs(x,z,14))continue;bxN(gT,x-.4,x+.4,1.3,1.6,z-.7,z+.2);cyl(gB,W(x,1.25,z+.35),W(x+.01,1.25,z+.35),.25,.25,8);for(const s of[-1,1])cylP(gT,[W(x+s*.3,1.6,z-.7),W(x+s*.35,1.9,z-1.6)],.03,3)}
 for(let i=0;i<4;i++){const x=-180+i*120+hr(i)*20,z=PZ0+PD*(3+i*2);if(inIs(x,z,14))continue;lathe(gK,x,1,-z,[[3.2,0],[2.4,1.4],[1,2.6],[.05,3.1]],12)}M.sluices=n}
function lagoonKit(){/* the channel posts along the canal, red and green; buoys; fishing boats and a sailing boat on the lagoon */const gP=gb(G0,'timber',0x5a4a3a,false),gR=gb(G0,'paint',0xc4392f,false),gG=gb(G0,'paint',0x3f7f4a,false);
 for(let x=-360;x<=360;x+=60)for(const [z,g] of[[CAN+2,gR],[CAN+26,gG]]){cyl(gP,W(x,-2,z),W(x,2.6,z),.15,.15,8);cyl(g,W(x,2.6,z),W(x,3.2,z),.2,.2,8,true)}
 for(const [x,z,n,r] of[[-40,CAN+14,'boat_rowboat',0],[110,CAN+12,'boat_motor',PI],[220,CAN+40,'boat_sail',.4],[-200,CAN+30,'boat_motor',.2],[-120,CAN+50,'boat_sail',2]])asset(n,x,0,-z,r,1,undefined,G0);
 moliceiro(30,CAN+8);moliceiro(-160,CAN+16);for(let i=0;i<8;i++)lathe(gb(G0,'paint',i%2?0xe9553a:0xf2efe8,false),-300+i*80,0,-(CAN+60),[[.4,0],[.45,.3],[.1,.6]],8)}
function roadKit(){/* the car park: a canopy of solar panels over half the bays, chargers; the bus stop at the roundabout; signposts */const [x0,x1,z0,z1]=CP,gS=gb(CX,'steel',C.steel,false),gPv=gb(CX,'pv',null,false);
 for(let x=x0+4;x<x1-2;x+=12){for(const z of[z0+1.5,z0+5.5])cyl(gS,W(x,CY,z),W(x,CY+2.8+(z-z0)*.08,z),.1,.1,8)}quad(gPv,W(x0+2,CY+2.9,z0),W(x1-2,CY+2.9,z0),W(x1-2,CY+3.3,z0+7),W(x0+2,CY+3.3,z0+7),V(0,1,-.06));
 for(let x=x0+3.3;x<x1-2;x+=5.2){bxN(gb(CX,'paint',0xf2efe8,false),x-.2,x+.2,CY,CY+1.4,z0+.3,z0+.6);bxN(gb(CX,'lamp',null,false),x-.12,x+.12,CY+1.1,CY+1.25,z0+.6,z0+.62)}
 asset('bus_shelter',RB.x+RB.r+6,CY,-(RB.z+4),-PI/2,1,undefined,CX);for(const [x,z,r] of[[RB.x-RB.r-3,RB.z+6,0],[RB.x+RB.r+3,RB.z-8,PI],[IS.x+7,RB.z+RB.r+4,0]])asset('sign_post',x,CY,-z,r,1,undefined,CX)}
function piano(par,x,zN,y,ry){const g=gb(par,'paint',0x1e2326,false),gw=gb(par,'paint',0xf2efe8,false);bxN(g,x-.75,x+.75,y+.62,y+.98,zN-.2,zN+1.8);bxN(g,x-.75,x+.75,y+.98,y+1.0,zN,zN+1.8);beam(g,W(x-.7,y+1,zN+.1),W(x-.2,y+1.7,zN+1.6),V(1,0,0),.06,.02);
 bxN(gw,x-.7,x+.7,y+.86,y+.9,zN-.34,zN-.2);for(const [dx,dz] of[[-.65,0],[.65,0],[0,1.6]])bxN(g,x+dx-.05,x+dx+.05,y,y+.62,zN+dz-.05,zN+dz+.05);stool(par,x,y,-(zN-.9))}
/* ---------------------------------------------------------------- flamingos in the brine, a few avocets; standing as at a moment */
function birds(){let n=0;const groups=[[-160,-40],[-90,60],[60,40],[150,-90],[220,30],[-240,-110],[100,95],[-40,-100]];for(const [gx,gz] of groups)for(let k=0;k<18;k++){const x=gx+(hr(k+gx)-.5)*26,z=gz+(hr(k*3+gz)-.5)*16;if(inIs(x,z,10))continue;const y=.35,r=hr(k*7+gz)*TAU,c=k%5?C.pink:0xf0b3bd;
  put(G0,'paint',x,y,-z,r,0,.95,0,.5,.32,.26,c);put(G0,'paint',x,y,-z,r,.22,1.3,0,.06,.7,.06,c);put(G0,'paint',x,y,-z,r,.32,1.62,0,.2,.08,.08,0x2b2f36);for(const dz of[-.06,.06])put(G0,'steel',x,y,-z,r,0,.5,dz,.03,1,.03,0xc45a6a);n++}M.birds=n}
/* ---------------------------------------------------------------- people: on the island and the causeway, in the lobby and the restaurant, floating in the brine, on the terraces, at the sky bar; salt workers in the pans */
function people(){let n=0;const P=(x,zN,y,par,o)=>{personN(x,zN,y,par,o);n++};
 for(let i=0;i<46;i++){const a=R()*TAU,r=.3+R()*.62,x=IS.x+IS.rx*r*Math.cos(a),z=IS.z+IS.rz*r*Math.sin(a);if(Math.abs(x)<17&&Math.abs(z)<17)continue;if(x>POOL[0]&&x<POOL[1]&&z>POOL[2]&&z<POOL[3])continue;P(x,z,IY+.08,LD)}
 for(let i=0;i<14;i++)P(IS.x+3+R()*2.5,RB.z+16+R()*(IS.z-IS.rz-RB.z-20),CY+.12,LD);
 for(const [x0,z0] of[[cx(1),cx(0)],[cx(-1),cx(0)],[cx(0),cx(1)],[cx(0),cx(-1)]])for(let i=0;i<8;i++){const x=x0+1+R()*(U-2),z=z0+1+R()*(U-2);if(Math.abs(x)<5.8&&Math.abs(z)<5.8)continue;P(x,z,IY+.02,LV[0])}
 for(let i=0;i<10;i++){const x=cx(-1)+2+(i%3)*3.4,z=cx(0)+2+((i/3)|0)*3.4;if(Math.abs(x)<6&&Math.abs(z)<6)continue;asset(R()<.5?'man_sit':'woman_sit',x+(i%2?-.75:.75),IY+.02,-z,i%2?-PI/2:PI/2,1,pick(PCOL),LV[0]);n++}
 /* floating in the brine: lying figures, low in the water */for(let i=0;i<9;i++){const x=POOL[0]+2+R()*(POOL[1]-POOL[0]-4),z=POOL[2]+2+R()*(POOL[3]-POOL[2]-4);if(x>cx(-1)-1&&x<cx(-1)+U+1&&z>cx(-1)-1&&z<cx(-1)+U+1)continue;const g=gb(LV[0],'paint',pick([0xc4532f,0x2f5f8d,0xe9c25a,0x2b2f36]),false),r=R()*TAU,c=Math.cos(r),s=Math.sin(r);
  const A=W(x-.85*c,IY+.06,z-.85*s),B=W(x+.85*c,IY+.06,z+.85*s);cyl(g,A,B,.16,.16,6);const hd=gb(LV[0],'paint',0xd9a98a,false);lathe(hd,B.x+.15*c,IY-.06,B.z-.15*s,[[.11,0],[.13,.12],[.01,.25]],6);n++}
 for(let i=0;i<8;i++){const x=POOL[0]+1+R()*20,z=POOL[2]-2.4;asset(R()<.5?'man_sit':'woman_sit',x,IY+.12,-z,PI/2,1,pick(PCOL),LV[0]);n++}
 /* the terraces and the sky bar */for(const [t,i,j,k] of CU){if(has(t+1,i,j)||k==='b'||k==='c'||t===0)continue;if(R()<.5){P(cx(i)+2+R()*7,cx(j)+2+R()*7,cy(t+1)+.12,LV[t],{stand:1});n++}}
 for(let i=0;i<10;i++)P(cx(0)+1.5+R()*7.8,cx(1)+1.5+R()*7.8,cy(7)+.02,LV[7],{stand:1});for(let i=0;i<6;i++)P((i%2?cx(1):cx(-1))+1+R()*8,cx(0)+1+R()*8,cy(7)+.12,LV[6],{stand:1});
 /* a few guests in their rooms, at the windows */for(const [t,i,j,k] of CU){if((k!=='w'&&k!=='u')||R()>.45)continue;const f=(R()*3)|0;P(cx(i)+2+R()*6.8,cx(j)+2+R()*6.8,cy(t)+f*FH+.02,LV[t],{stand:1})}
 /* salt workers out in the pans, the museum barns' visitors */for(let i=0;i<10;i++)P(60+R()*44,-66+R()*4,1,LD);M.crowd=n}
/* ---------------------------------------------------------------- the tiers, for the panel and the exploded view */
function meta(){const rm=(n,us,ar,x,y,zN)=>({nm:n,use:us,ar,local:W(x,y,zN)});const nW=t=>CU.filter(c=>c[0]===t&&c[3]==='w').length,nU=t=>CU.filter(c=>c[0]===t&&c[3]==='u').length,keys=t=>`${nW(t)*6} rooms${nU(t)?`, ${nU(t)*3} suites`:''}`;
 const fl=[{n:'The island, +3: lobby, restaurant, bar, spa',t:'The island · in a ring of water in the working pans: the arrival hall, the lobby, the restaurant and the bar in glass cubes round the white core, the spa in a glass cube standing in a pool of warm brine; white steel columns carry the tower above; salt gardens, the moliceiro jetty',y:IY,area:1900,rooms:[rm('The arrival hall','civic',116,0,IY,cx(-1)+5),rm('The lobby','civic',116,cx(1)+5,IY,0),rm('The restaurant','civic',116,cx(-1)+5,IY,0),rm('The bar','civic',116,0,IY,cx(1)+5),rm('The spa in the brine','civic',540,-12,IY,-12)]}];
 for(let t=1;t<7;t++)fl.push({n:`Tier ${t}: ${keys(t)}, +${Math.round(cy(t))}`,t:`Tier ${t} · ${CU.filter(c=>c[0]===t&&c[3]!=='c').length} cubes balanced round the core, three floors each, ${keys(t)}; ${t===3?'the two long arms, two cubes out east and west, balancing each other':'each tier turned from the one below, so no two floors are alike'}; gardens on the open roofs below`,y:cy(t),area:Math.round(CU.filter(c=>c[0]===t).length*U*U*3),rooms:[rm(keys(t),'residential',nW(t)*6*48+nU(t)*3*100,cx(1)+5,cy(t)+1,cx(0)+5),rm('The core: two stairs, three lifts','civic',116,0,cy(t)+1,0)]});
 fl.push({n:'The sky bar, +79',t:'The sky bar · a glass cube on top, reaching out from the core over the north, 79 m over the lagoon; roof terraces either side; the whole Ria from the sea to Aveiro',y:cy(7),area:240,rooms:[rm('The sky bar','civic',116,0,cy(7),cx(1)+5),rm('The top terraces','green',230,cx(1)+5,cy(7),0)]});
 fl.forEach((f,k)=>{const L=LV[k];L.userData.info={t:f.t,s:f.rooms.map(r=>r.nm).join(' · ')};L.userData.fl={name:f.n,lv:k,y:f.y,area:Math.round(f.area/10)*10,fg:L,rooms:f.rooms};M.floorList.push(L)});
 M.fps.push({name:'The salt crystal',x:0,z:0,w:U*5,d:U*3,ry:0,floors:24,top:cy(8)+3.2,lvTop:7,kind:'vol',label:false,use:'residential',y0:IY,area:11200});
 M.R1=150;M.cy=40;M.hk=1;M.gapX=6;M.walkStart={x:IS.x+3.5,z:-(RB.z+30),yaw:0};M.startMode=window.__noEx?null:'explode'}
return function(p,Rr){M=K.M;R=Rr||M.R;gen();};
});
