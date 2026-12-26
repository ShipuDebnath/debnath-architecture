/* Debnath Studio · Cordas Bridge (cordas-bridge) · project model, from the approved draft (sketches/cordas-bridge-c1..8): B made grand, the skimming stone.
   Porto, across the Douro between the Ribeira and Vila Nova de Gaia, downstream of the iron arch of Luís I. Three vaults of white concrete skip
   across the river like a stone thrown from the Ribeira, each a little shorter and flatter than the last (110, 86, 66 m); on them, on V struts,
   a deck 40 m wide: two tram tracks on grass, a bus lane and a lane each way, cycle tracks and two promenades of calçada, a balustrade strung like
   a guitar. Where the stone touches the water the piers are ringed by ripples: floating timber landings reached by spiral stairs and lifts from two
   belvederes. The deck lands in a pavilion cut into the Ribeira and on the roof of a new wine-lodge station in Gaia, and runs on into tunnels
   under both hills. Built to be taken apart level by level: the model opens in the exploded view. x east (upstream), z south (engine), y up;
   W(x,y,zN) takes z NORTH as in the sketches (tools/concept-sketch/cordas-bridge-D/geo.js). The river's centre line at zN = 0, the water at y = 0. */
Studio.register('cordas-bridge',function(K){'use strict';
const {box,mesh,inst,asset,T,reg,tree,AGEO}=K;
let M,R,ANIM;
const V=(x,y,z)=>new T.Vector3(x,y,z),D2R=Math.PI/180,PI=Math.PI,TAU=Math.PI*2;
const W=(x,y,zN)=>V(x,y,-zN);
const QN=131,QS=-131,QY=4,DW=20,Z0=-205,Z1=182,LUIS=165,GD=1.9,ZT1=290,ZT0=-305;
const dy=z=>{const c=Math.max(Z0,Math.min(Z1,z));return 15+2.2*(1-(c/196)**2)};
const ST=[{z0:21,z1:131,c:13.6,w:60},{z0:-65,z1:21,c:13.3,w:52},{z0:-131,z1:-65,c:12.9,w:44}];
const sy=(s,t)=>.8+(s.c-.8)*Math.sin(PI*Math.min(1,Math.max(0,t)))**.72,sw=(s,t)=>s.w/2*(.36+.64*Math.sin(PI*Math.min(1,Math.max(0,t)))**.8),STT=1.3;
const PIER=[{z:21,side:-1,rx:15,rz:6.5},{z:-65,side:1,rx:13,rz:6}],RIP=[[17,19.5],[25,27.4],[33.5,35.5]],RX=1.05,RZ=.9;
const YN=dy(Z1),YS=dy(Z0),JN={z:211,y:YN},JS={z:-230,y:YS},RI=15,RO=25,RL=20.5,HW=[1.5,5,8.5,9.8];
const hN=z=>z<145?QY:z<186?QY+(z-145)*(YN-QY)/41:z<236?YN:YN+(z-236)*.3,hS=z=>z>-185?QY:z>-205?QY+(-185-z)*(YS-QY)/20:z>-255?YS:YS+(-255-z)*.5;
const PNV={x0:-24,x1:24,z0:146,z1:182},PSV={x0:-27,x1:27,z0:-205,z1:-141};
const LN=[['walk',-20,-13],['cycle',-13,-10],['road',-10,-6.5],['bus',-6.5,-3.2],['tram',-3.2,3.2],['bus',3.2,6.5],['road',6.5,10],['cycle',10,13],['walk',13,20]];
const C={stone:0xf3f0e8,stone2:0xe6e1d6,gran:0xb9b0a0,gran2:0xa69d8c,steel:0x3a3f45,steel2:0x6a6f75,white:0xf2efe8,bronze:0x9a7a4a,brass:0xb08a4a,timber:0xb8905a,deck:0x8a6a44,
 walk:0xe7e1d3,basalt:0x2e2d2b,cycle:0xb8603f,bus:0x8a3a2a,road:0x4a4a4c,grass:0x6f9a4e,kerb:0xbdb6a8,roofT:0xb8603f,lodge:0xeee6d6,
 house:[0xe9c25a,0xc4714a,0xd9d4cb,0x8a3a2a,0x5a95a0,0xe9e4da,0xb8603f,0xd29c7c,0x9a6a8a,0x6f8f6a,0xf2e2c0,0x3f6f8a],tile:[0x3f6f9d,0x5a95a0,0xd9e2ea,0x2f8a6a,0xe9c25a],
 cloth:[0x8a3a2a,0x2f5f8d,0xe9c25a,0x3f5e3c,0xc4532f,0xf2efe8,0x6d655a,0x3f7f8a],pot:[0x3f7f8a,0xc4714a,0xe9e4da,0x2b2f36,0x8a9a5c,0xb8603f,0xd9c29a,0x5a95a0,0xe9c25a]};
const LAT=41.14;
const SUN=(h,dec=23.44)=>{const r=D2R,Hh=(h-12)*15*r,L=LAT*r,Dd=dec*r;const alt=Math.asin(Math.sin(L)*Math.sin(Dd)+Math.cos(L)*Math.cos(Dd)*Math.cos(Hh));
 const az=Math.atan2(Math.sin(Hh),Math.cos(Hh)*Math.sin(L)-Math.tan(Dd)*Math.cos(L))/r+180;return{alt:alt/r,az}};
const SDIR=h=>{const s=SUN(h),a=s.az*D2R,e=s.alt*D2R;return[-Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)]};
const LH={walk:.18,cycle:.12,road:0,bus:0,tram:.06};
const yRoad=z=>z>=Z0&&z<=Z1?dy(z):z>Z1?YN:YS;
const RAMPS=[{a:[60,JN.z-HW[3],YN],b:[320,138,QY],hf:hN},{a:[-60,JS.z+HW[3],YS],b:[-330,-137.5,QY],hf:hS}];
const rampP=(Rp,t,off=0)=>{const [ax,az,ay]=Rp.a,[bx2,bz,by]=Rp.b,e=t*t*(3-2*t),x=ax+(bx2-ax)*t,z=az+(bz-az)*e,y=Math.max(Rp.hf(z),QY)+.05+2.2*Math.sin(PI*t)**.6,dx=bx2-ax,dz=(bz-az)*6*t*(1-t),L2=Math.hypot(dx,dz)||1;return[x-dz/L2*off,y,z+dx/L2*off]};
const ROUTES=[];
const STRS=[];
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
 GBS=new Map();ANIM={movers:[],birds:[],boats:[],trains:[],ripples:[],flags:[],lifts:[],lampM:null};
 const G0=M.L.ground,CX=M.L.context,LD=M.L.land;
 const mk=lv=>{const g=new T.Group();g.userData.level=lv;g.userData.y0=0;M.L.building.add(g);M.floors.push(g);return g};
 const LV=[mk(0),mk(1),mk(2),mk(3),mk(4)];
 M.sunFn=h=>{const d=SDIR(h);return d};
 const hr=x=>((Math.sin(x*12.9898)*43758.5453)%1+1)%1;
 water();quays();ribeira();gaia();luis();
 roadNet();piers();ripples();stairs();stones();struts();girder();deckTop();belvederes();rails();lampsWires();pavilionN();pavilionS();tunnels();deckKit();
 people2();flushGB();strings();movers();lite();meta();
 /* lighter to draw, the same to look at: flat ground, roads, lawns and the water cast no shadow (there is nothing below them to fall on) */
 function lite(){const FLAT=new Set(['road','lawn','path','water','sand']);M.L.ground.traverse(o=>{if(o.isMesh)o.castShadow=false});M.L.water.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh)o.castShadow=false});M.L.context.traverse(o=>{if(o.isMesh&&o.userData&&FLAT.has(o.userData.role))o.castShadow=false})}
 /* ---------------------------------------------------------------- the Douro */
 function water(){const g=new T.PlaneGeometry(4000,4000);g.rotateX(-PI/2);const m=mesh(M.L.water,g,'water',{shadow:false});m.position.set(0,0,0);
  const gB=gb(G0,'stone',C.gran2,false);for(const z of[QN,QS])bxN(gB,-900,900,-6,-.2,z+(z>0?0:-3),z+(z>0?3:0))}
 /* ---------------------------------------------------------------- the granite quays: setts, the walls, the boat steps, bollards, rings */
 function quays(){const gT=gb(G0,'stone',0xb3aa98,false),gW=gb(G0,'stone',C.gran2,true),gC=gb(G0,'stone',0xc9c2b4,false),gS=gb(G0,'steel',0x2b2f36,false);
  for(const [za,zb,face] of[[QN,145,QN],[-141,QS,QS]]){quad(gT,W(-900,QY,za),W(900,QY,za),W(900,QY,zb),W(-900,QY,zb),V(0,1,0));
   const out=face>0?V(0,0,1):V(0,0,-1);quad(gW,W(-900,-3,face),W(900,-3,face),W(900,QY,face),W(-900,QY,face),out);bxN(gC,-900,900,QY,QY+.25,face-(face>0?0:.6),face+(face>0?.6:0));
   for(let x=-880;x<880;x+=14){if(Math.abs(x)<34)continue;const zz=face+(face>0?1.1:-1.1);inst(G0,'steel',x,QY+.45,-zz,.36,.7,.36,0,0x2b2f36);inst(G0,'steel',x,QY+.85,-zz,.5,.12,.5,0,0x2b2f36)}
   /* boat steps down to the water */for(const x0 of[-260,-130,70,230,380]){for(let k=0;k<12;k++){const y=QY-.33*(k+1),z0=face>0?face-.6*(k+1):face,z1=face>0?face:face+.6*(k+1);bxN(gW,x0,x0+5,y-.3,y,Math.min(z0,z1),Math.max(z0,z1))}}}
  /* behind the Gaia quay: a riverside garden */quad(gb(G0,'lawn',0x8f9a62,false),W(-900,QY,-141),W(900,QY,-141),W(900,QY,-185),W(-900,QY,-185),V(0,1,0));for(let i=0;i<16;i++){const x=-430+i*58+hr(i)*20;if(Math.abs(x)<40)continue;tree(x,-(-160-hr(i*2)*18),.9,undefined,QY)}
  /* the quay roads: a lane each way along both banks, kerbs, the Ribeira's café terraces under parasols */const gR=gb(G0,'road',null,false);quad(gR,W(-900,QY+.02,135),W(900,QY+.02,135),W(900,QY+.02,141),W(-900,QY+.02,141),V(0,1,0));quad(gR,W(-900,QY+.02,-135),W(900,QY+.02,-135),W(900,QY+.02,-140),W(-900,QY+.02,-140),V(0,1,0));
  for(let i=0;i<46;i++){const x=-420+i*18+hr(i)*4;if(Math.abs(x)<34)continue;const z=-(QN+1.6);if(i%3!==2){asset('cafe_set',x,QY,z,R()*TAU,1,undefined,LD);asset('cafe_set',x+2.6,QY,z,R()*TAU,1,undefined,LD);
    const gP=gb(LD,'fabric',C.cloth[i%8],false);cyl(gb(LD,'steel',0x6d655a,false),V(x+1.3,QY,z),V(x+1.3,QY+2.6,z),.04,.04,5);for(let k=0;k<8;k++){const a=k/8*TAU,b=(k+1)/8*TAU;quad(gP,V(x+1.3,QY+2.9,z),V(x+1.3+2*Math.cos(a),QY+2.3,z+2*Math.sin(a)),V(x+1.3+2*Math.cos(b),QY+2.3,z+2*Math.sin(b)),V(x+1.3,QY+2.9,z),V(0,1,0))}}
   if(i%2)asset('lamp_street',x,QY,-(QN+3.3),PI/2,1,undefined,LD);if(i%4===1)tree(x+6,-(142.6),.85,'tree_plane',QY);if(i%2===0)asset('lamp_street',x,QY,-(QS-4),-PI/2,1,undefined,LD);if(i%3===0)tree(x+4,-(QS-3.5),.8,'tree_plane',QY)}}
 /* ---------------------------------------------------------------- the Ribeira: the hill in terraces, rows of tall narrow houses, the quay front with its arcades */
 /* ---------------------------------------------------------------- the two banks: green slopes with woods, a shelf for the highway at deck level */
 function bank(hf,bands,seed){const gL=gb(G0,'lawn',0x7f9a58,false),gW=gb(G0,'stone',C.gran2,false);
  for(const [za,zb,gap,yb] of bands){const ya=hf(za),yz=hf(zb),up=V(0,1,Math.sign(zb-za)*.2);for(const [x0,x1] of gap?[[-900,-gap],[gap,900]]:[[-900,900]])quad(gL,W(x0,ya,za),W(x1,ya,za),W(x1,yz,zb),W(x0,yz,zb),V(0,1,0));
   if(gap)for(const s of[-1,1])quad(gW,W(s*gap,yb,za),W(s*gap,yb,zb),W(s*gap,yz,zb),W(s*gap,ya,za),V(-s,0,0));
   const n=Math.round(Math.abs(zb-za)/12)*9;for(let q=0;q<n;q++){const x=-620+hr(q*1.3+seed+za)*1240,z=za+(zb-za)*hr(q*2.7+seed*3+za);if(gap&&Math.abs(x)<gap+5)continue;if(Math.abs(x-LUIS)<13)continue;
    const J=z>0?JN:JS;if(Math.abs(z-J.z)<12.5||Math.hypot(x,z-J.z)<RO+6)continue;if(Math.abs(hf(z)-J.y)<.01&&Math.abs(z-J.z)<14)continue;if(rampNear(x,z))continue;tree(x,-z,.85+hr(q+seed)*.4,hr(q*5.1+seed)<.55?'tree_stonepine':'tree_cypress',hf(z))}}}
 function ribeira(){bank(hN,[[145,186,24,QY],[186,236,0,0],[236,ZT1,20,YN],[ZT1,600,0,0]],1)}
 function gaia(){bank(hS,[[-185,-205,29,QY],[-205,-255,0,0],[-255,ZT0,20,YS],[ZT0,-600,0,0]],7)}
 /* ---------------------------------------------------------------- Luís I, 1886: the double-deck iron arch upstream, the metro on top, the road below */
 function luis(){const X=LUIS,gI=gb(CX,'steel',0x4b4640,true),gL=gb(CX,'steel',0x5a554e,false),gG=gb(CX,'stone',C.gran,true),gD=gb(CX,'road',null,false),n=56;
  const top=t=>3+42.5*Math.sin(PI*t),bot=t=>3+42.5*Math.sin(PI*t)-6.2*Math.sin(PI*t)**1.5,xo=t=>13-7*Math.sin(PI*t),zz=t=>QS+t*262;
  for(const s of[-1,1]){for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n,A=W(X+s*xo(t0),top(t0),zz(t0)),B=W(X+s*xo(t1),top(t1),zz(t1)),A2=W(X+s*xo(t0),bot(t0),zz(t0)),B2=W(X+s*xo(t1),bot(t1),zz(t1));
    beam(gI,A,B,V(0,1,0),1.1,.9);beam(gI,A2,B2,V(0,1,0),1.1,.9);beam(gL,A,A2,V(1,0,0),.35,.35);beam(gL,i%2?A:A2,i%2?B2:B,V(1,0,0),.3,.3)}}
  for(let i=0;i<n;i+=2){const t=i/n;beam(gL,W(X-xo(t),top(t),zz(t)),W(X+xo(t),top(t),zz(t)),V(0,1,0),.4,.4);beam(gL,W(X-xo(t),top(t),zz(t)),W(X+xo(t+2/n),top(t+2/n),zz(t+2/n)),V(0,1,0),.25,.25)}
  /* the upper deck: the metro at +46, on trestles over the arch and the hills, two granite pylons */const yU=46,zA=-317,zB=338;quad(gD,W(X-4,yU+.05,zA),W(X+4,yU+.05,zA),W(X+4,yU+.05,zB),W(X-4,yU+.05,zB),V(0,1,0));
  for(let z=zA;z<zB;z+=4){const zn=Math.min(zB,z+4);for(const s of[-1,1]){beam(gI,W(X+s*4,yU,z),W(X+s*4,yU,zn),V(0,1,0),.4,1.8);beam(gL,W(X+s*4,yU+1.1,z),W(X+s*4,yU+1.1,zn),V(0,1,0),.08,.08)}beam(gL,W(X-4,yU-.9,z),W(X+4,yU-.9,z),V(0,1,0),.3,.5)}
  for(const xr of[-.72,.72,-2.72,2.72])beam(gb(CX,'steel',0x2b2f36,false),W(X+xr*1.4,yU+.2,zA),W(X+xr*1.4,yU+.2,zB),V(0,1,0),.08,.12);
  for(let z=zA+8;z<zB;z+=16){if(Math.abs(z-JN.z)<13||Math.abs(z-JS.z)<13)continue;const yg=z>QN?hN(z):z<QS?hS(z):null;let yb2=yg;if(yg==null){const t=(z-QS)/262;yb2=top(t)+.5;if(yU-yb2<1.2)continue}for(const s of[-1,1])beam(gI,W(X+s*3.5,yb2,z),W(X+s*3.8,yU-.9,z),V(1,0,0),.6,.6);beam(gL,W(X-3.5,yb2,z),W(X+3.8,yU-1,z),V(0,0,1),.2,.2)}
  for(const z0 of[QS-10,QN+2]){const g=gG;bxN(g,X-6,X+6,QY,yU-1,z0,z0+8);bxN(g,X-6.6,X+6.6,yU-3,yU-1,z0-.6,z0+8.6);bxN(gb(CX,'win',0x1e2326,false),X-6.05,X+6.05,QY+.2,QY+7,z0+2,z0+6)}
  /* the lower deck: the road at +10, hung from the arch, its own iron railing */const yL=10;quad(gD,W(X-4,yL,QS),W(X+4,yL,QS),W(X+4,yL,QN),W(X-4,yL,QN),V(0,1,0));for(const s of[-1,1]){beam(gI,W(X+s*4,yL,QS),W(X+s*4,yL,QN),V(0,1,0),.3,1.5);for(let z=QS;z<QN;z+=4)beam(gL,W(X+s*4,yL,z),W(X+s*4,yL+1.3,z),V(1,0,0),.06,.06)}
  for(let i=1;i<n;i++){const t=i/n;if(bot(t)<yL+1.2)continue;for(const s of[-1,1])beam(gL,W(X+s*xo(t),bot(t),zz(t)),W(X+s*4,yL,zz(t)),V(1,0,0),.12,.12)}
  for(const s of[-1,1])bxN(gG,X-14,X+14,-2,QY+.5,s>0?QN-2:QS-6,s>0?QN+6:QS+2)}
 /* ---------------------------------------------------------------- level 0 · the two piers: granite, shaped like the stone that touches the water there */
 function piers(){const L=LV[0],g=gb(L,'stone',C.gran,false),prof=[[1.08,-3],[1.02,-.6],[1,.9],[.97,1.3],[.88,1.58],[.6,1.72],[.25,1.76],[0,1.77]];
  for(const P of PIER){surf(g,64,prof.length-1,(u,v)=>{const a=u*TAU,k=Math.round(v*(prof.length-1)),[r,y]=prof[k];return W(P.rx*r*Math.cos(a),y,P.z+P.rz*r*Math.sin(a))},true);
   /* bronze rings let into the granite, lamps that wash the stones from below */for(let i=0;i<16;i++){const a=i/16*TAU;inst(L,'lamp',P.rx*.93*Math.cos(a),1.62,-(P.z+P.rz*.93*Math.sin(a)),.5,.12,.5,a,null)}}
  /* the springings on the two quays: granite plinths the first and the last stone push against */const gS=gb(L,'stone',C.gran2,true);bxN(gS,-15,15,-3,QY+.2,QN-4,QN+3);bxN(gS,-13,13,-3,QY+.2,QS-3,QS+4)}
 /* ---------------------------------------------------------------- level 0 · the ripples: three rings of floating timber round each pier, gangways, ladders, benches, moorings */
 function ripples(){const L=LV[0],gT=gb(L,'timber',C.timber,false),gF=gb(L,'steel',0x2b2f36,false),gE=gb(L,'stone',0x9a9283,false),n=72;
  const E=(r,a,zc)=>W(r*RX*Math.cos(a),0,zc+r*RZ*Math.sin(a));
  for(const P of PIER){RIP.forEach(([r0,r1],k)=>{for(let i=0;i<n;i++){if(k===2&&i%18===8)continue;if(k===1&&i%36===26)continue;const a=i/n*TAU,b=(i+1)/n*TAU,y=.45;
     const p=(r,q,yy)=>{const w=E(r,q,P.z);w.y=yy;return w};quad(gT,p(r0,a,y),p(r0,b,y),p(r1,b,y),p(r1,a,y),V(0,1,0));quad(gE,p(r1,a,y),p(r1,b,y),p(r1,b,-.1),p(r1,a,-.1),V(Math.cos((a+b)/2),0,-Math.sin((a+b)/2)));quad(gE,p(r0,a,-.1),p(r0,b,-.1),p(r0,b,y),p(r0,a,y),null);
     if(i%3===0)cyl(gF,p(r1+.08,a,.3),p(r1+.08,b,.3),.11,.11,5);if(i%6===0&&k>0){const q=p(r1-.3,a,y);inst(L,'steel',q.x,y+.18,q.z,.22,.36,.22,0,0x2b2f36)}
     if(i%12===3){const q=p((r0+r1)/2,a,y);asset('bench_backless',q.x,y,q.z,-a+PI/2,1,undefined,L)}if(i%12===9&&k===2){const q=p(r1-.4,a,y);asset('lamp_bollard',q.x,y,q.z,0,1,undefined,L)}
     if(i%24===15){const q=p(r1+.15,a,0);for(let s2=0;s2<5;s2++)inst(L,'steel',q.x,-.6+s2*.3,q.z,.6,.04,.06,-a,0xb4b8bc);for(const dd of[-.3,.3])inst(L,'steel',q.x+dd*Math.sin(a),0,q.z+dd*Math.cos(a),.05,1.6,.05,0,0xb4b8bc)}}});
   /* gangways: pier → first ring → second → third, at four points of the compass */for(const a of[0,PI/2,PI,1.5*PI]){const seq=[[a===0||a===PI?P.rx*.98/RX:P.rz*.98/RZ,RIP[0][0]],[RIP[0][1],RIP[1][0]],[RIP[1][1],RIP[2][0]]];
     for(const [ra,rb] of seq){const A=E(ra,a,P.z),B=E(rb,a,P.z),t=V().subVectors(B,A).normalize(),nn=V(-t.z,0,t.x);for(const s of[-1,1]){const o=V().copy(nn).multiplyScalar(s*1.1);quad(gT,V().addVectors(A,o).setY(.5),V().addVectors(B,o).setY(.5),V().addVectors(B,o).setY(.5),V().addVectors(A,o).setY(.5),null)}
      quad(gT,V().addVectors(A,V().copy(nn).multiplyScalar(-1.1)).setY(.5),V().addVectors(B,V().copy(nn).multiplyScalar(-1.1)).setY(.5),V().addVectors(B,V().copy(nn).multiplyScalar(1.1)).setY(.5),V().addVectors(A,V().copy(nn).multiplyScalar(1.1)).setY(.5),V(0,1,0));
      for(const s of[-1,1]){const o=V().copy(nn).multiplyScalar(s*1.1);cyl(gF,V().addVectors(A,o).setY(1.5),V().addVectors(B,o).setY(1.5),.03,.03,5);for(let q=0;q<=4;q++){const P2=V().lerpVectors(A,B,q/4).add(o);cyl(gF,V(P2.x,.5,P2.z),V(P2.x,1.5,P2.z),.025,.025,4)}}}}}}
 /* ---------------------------------------------------------------- level 0 · a spiral stair and a glass lift from each belvedere down to the second ripple */
 function stairs(){const L=LV[0],gW=gb(L,'concrete',0xf2efe8,false),gS=gb(L,'steel',0xe9e4da,false),gG=gb(L,'glass',null,false),gB=gb(L,'steel',C.brass,false);
  for(const P of PIER){const sx=P.side*(RIP[1][0]+RIP[1][1])/2*RX,cz=P.z-3.2,y0=.45,y1=dy(P.z),n=Math.round((y1-y0)/.19),turns=(y1-y0)/3.4;
   cyl(gS,W(sx,y0,cz),W(sx,y1,cz),.32,.32,12);for(let i=0;i<n;i++){const t=i/n,a=t*turns*TAU,y=y0+t*(y1-y0),c=Math.cos(a),s=Math.sin(a);
    const pa=W(sx+.3*c,y,cz+.3*s),pb=W(sx+2.4*Math.cos(a+.12),y,cz+2.4*Math.sin(a+.12)),pc=W(sx+2.4*Math.cos(a-.18),y,cz+2.4*Math.sin(a-.18));quad(gW,pa,pb,pc,pa,V(0,1,0));quad(gW,W(sx+.3*c,y-.12,cz+.3*s),pc,pb,W(sx+.3*c,y-.12,cz+.3*s),V(0,-1,0));
    for(const [p1,p2] of[[pb,V(pb.x,pb.y-.12,pb.z)],[pc,V(pc.x,pc.y-.12,pc.z)]]){}if(i%3===0)cyl(gS,W(sx+2.35*Math.cos(a),y,cz+2.35*Math.sin(a)),W(sx+2.35*Math.cos(a),y+1,cz+2.35*Math.sin(a)),.02,.02,4)}
   cylP(gB,Array.from({length:Math.round(turns*36)+1},(_,i)=>{const t=i/(turns*36),a=t*turns*TAU;return W(sx+2.38*Math.cos(a),y0+1+t*(y1-y0),cz+2.38*Math.sin(a))}),.04,6);
   /* the lift: a glass tube on a bronze frame, its car going up and down */const lz=P.z+3.4;tube(gG,sx,lz,1.5,y0,y1+3.2,20);for(let k=0;k<4;k++){const a=k/4*TAU+PI/4;cyl(gB,W(sx+1.55*Math.cos(a),y0,lz+1.55*Math.sin(a)),W(sx+1.55*Math.cos(a),y1+3.2,lz+1.55*Math.sin(a)),.07,.07,6)}
   for(let y=y0+3;y<y1+3;y+=3.2)ringBeam(gB,sx,lz,1.56,y,16,.06,.08);annulus(gb(L,'roof',C.bronze,false),sx,lz,0,1.8,y1+3.35,.15,20);
   const car=new T.Group(),cg=Geo();bx(cg,-1.1,1.1,0,2.4,-1.1,1.1);const cm=emit(car,cg,'steel',{use:'c:'+0xe9e4da});const lamp=mesh(car,new T.BoxGeometry(1.6,.06,1.6),'lamp',{shadow:false});lamp.position.y=2.35;car.position.copy(W(sx,y0,lz));L.add(car);ANIM.lifts.push({g:car,y0:y0+.05,y1:y1+.05,ph:P.z*.1})}}
 /* ---------------------------------------------------------------- level 1 · the three stones: vaults of white UHPC, pebble-shaped in plan, ribbed below, lit along their edges */
 function stones(){const L=LV[1],g=gb(L,'concrete',C.stone,false),UND=Geo(),gL=gb(L,'lamp',null,false),NU=84,NV=44;
  for(const s of ST){const zt=t=>s.z0+(s.z1-s.z0)*t,top=(t,v)=>{const hw=sw(s,t),sv=v*2-1;return W(sv*hw,sy(s,t)-.5*sv*sv*Math.min(1,hw/16),zt(t))},
    th=(t,sv)=>STT*(1-.55*sv*sv)+.32*Math.max(0,Math.cos(sv*PI*8))**6*Math.sin(PI*t)**.5;
   surf(g,NU,NV,(u,v)=>top(u,v),true);surf(UND,NU,NV,(u,v)=>{const p=top(u,v);p.y-=th(u,v*2-1);return p},false);
   for(const sv of[-1,1]){surf(g,NU,4,(u,v)=>{const p=top(u,sv>0?1:0),d=th(u,sv),q=Math.sin(v*PI)*.28*Math.min(1,sw(s,u)/12);p.y-=d*v;p.x+=sv*q;return p},sv<0);
    cylP(gL,Array.from({length:41},(_,i)=>{const u=i/40,p=top(u,sv>0?1:0);p.y-=th(u,sv)*.55;p.x+=sv*.32*Math.min(1,sw(s,u)/12);return p}),.07,4)}}
  const um=emit(L,UND,'concrete',{use:'c:'+0xf7f5ef});if(um){um.receiveShadow=false;um.castShadow=false;const nA=um.geometry.attributes.normal;for(let i=0;i<nA.count;i++){const v=V(nA.getX(i)*1.6,.9,nA.getZ(i)*1.6).normalize();nA.setXYZ(i,v.x,v.y,v.z)}nA.needsUpdate=true}}
 /* ---------------------------------------------------------------- level 2 · V struts in white steel from the stones up to the deck, every 5.5 m */
 function struts(){const L=LV[2],g=gb(L,'steel',0xe9e4da,false),gN=gb(L,'steel',0xcfc9bc,false);
  for(const s of ST){const m=Math.round((s.z1-s.z0)/7.4);for(let k=1;k<m;k++){const t=k/m,z=s.z0+(s.z1-s.z0)*t,hw=sw(s,t);
    for(const x of[-13,0,13]){if(Math.abs(x)>hw-1.5)continue;const sv=x/hw,yb=sy(s,t)-.5*sv*sv*Math.min(1,hw/16),yd=dy(z)-GD;if(yd-yb<1)continue;const B=W(x,yb,z);
     for(const dz of[-3.4,3.4])cyl(g,B,W(x,dy(z+dz)-GD,z+dz),.26,.17,8);bxN(gN,x-.5,x+.5,yb-.1,yb+.35,z-.6,z+.6)}}}
  /* over the quays: the deck on pairs of granite-clad columns */for(const z of[138,143,-136]){for(const x of[-12,-4,4,12])cyl(gb(L,'stone',C.gran,false),W(x,QY,z),W(x,dy(z)-GD,z),.55,.55,10)}}
 /* ---------------------------------------------------------------- level 2 · the deck girder: a shallow steel box, cross girders below, a fascia of bronze fins */
 function girder(){const L=LV[2],gS=gb(L,'steel',0x8f8c86,false),gX=gb(L,'steel',0x77746e,false),gF=gb(L,'zinc',C.bronze,true),n=150;
  for(let i=0;i<n;i++){const z0=Z0+(Z1-Z0)*i/n,z1=Z0+(Z1-Z0)*(i+1)/n,b0=dy(z0)-GD,b1=dy(z1)-GD,t0=dy(z0)-.35,t1=dy(z1)-.35;
   quad(gS,W(-16,b0,z0),W(16,b0,z0),W(16,b1,z1),W(-16,b1,z1),V(0,-1,0));for(const s of[-1,1]){quad(gF,W(s*16,b0,z0),W(s*16,b1,z1),W(s*20.1,t1,z1),W(s*20.1,t0,z0),V(s,-1.2,0));quad(gF,W(s*20.1,t0,z0),W(s*20.1,t1,z1),W(s*20.1,dy(z1)+.05,z1),W(s*20.1,dy(z0)+.05,z0),V(s,0,0))}
   if(i%2===0)for(const s of[-1,1])beam(gF,W(s*18.4,(b0+t0)/2-.05,z0),W(s*18.4,(b0+t0)/2-.05,z1),V(s,2.2,0),.06,2.2)}
  for(let z=Z0+2;z<Z1;z+=4){const b=dy(z)-GD;beam(gX,W(-16,b-.35,z),W(16,b-.35,z),V(0,1,0),.4,.7)}for(const x of[-10,0,10])for(let i=0;i<n;i+=1){const z0=Z0+(Z1-Z0)*i/n,z1=Z0+(Z1-Z0)*(i+1)/n;beam(gX,W(x,dy(z0)-GD-.25,z0),W(x,dy(z1)-GD-.25,z1),V(0,1,0),.5,.5)}}
 /* ---------------------------------------------------------------- level 3 · the deck: calçada promenades with their waves of basalt, red cycle tracks, the bus lanes, a lane each way, the tram on grass */

 function laneStrip(par,z0,z1,n,yf){const gg={walk:gb(par,'stone',C.walk,false),cycle:gb(par,'path',C.cycle,false),road:gb(par,'road',null,false),bus:gb(par,'path',C.bus,false),tram:gb(par,'lawn',C.grass,false)},gK=gb(par,'stone',C.kerb,false),gP=gb(par,'paint',0xf2efe8,false),gR=gb(par,'steel',0x8a8f95,false),gB=gb(par,'stone',C.basalt,false);
  for(let i=0;i<n;i++){const za=z0+(z1-z0)*i/n,zb=z0+(z1-z0)*(i+1)/n,ya=yf(za),yb=yf(zb);for(const [k,x0,x1] of LN){const h=LH[k];quad(gg[k],W(x0,ya+h,za),W(x1,ya+h,za),W(x1,yb+h,zb),W(x0,yb+h,zb),V(0,1,0))}
   for(const [x,h0,h1] of[[-13,.18,.12],[13,.18,.12],[-10,.12,0],[10,.12,0]]){quad(gK,W(x,ya+Math.min(h0,h1),za),W(x,yb+Math.min(h0,h1),zb),W(x,yb+Math.max(h0,h1),zb),W(x,ya+Math.max(h0,h1),za),V(x>0?(h0>h1?-1:1):(h0>h1?1:-1),0,0))}
   for(const x of[-3.2,3.2])bxN(gK,x-.15,x+.15,ya,ya+.1,za,zb);
   for(const x of[-6.5,6.5])quad(gP,W(x-.1,ya+.01,za),W(x+.1,ya+.01,za),W(x+.1,yb+.01,zb),W(x-.1,yb+.01,zb),V(0,1,0));if(i%3===0)for(const x of[-9.8,9.8,-3.45,3.45])quad(gP,W(x-.07,ya+.01,za),W(x+.07,ya+.01,za),W(x+.07,yb+.01,zb),W(x-.07,yb+.01,zb),V(0,1,0));
   if(i%2===0){const zc=z0+(z1-z0)*Math.min(n,i+2)/n,yc2=yf(zc);for(const xr of[-2.32,-.88,.88,2.32])beam(gR,W(xr,ya+.1,za),W(xr,yc2+.1,zc),V(0,1,0),.08,.12)}
   /* the calçada waves: three lines of black basalt in the white limestone on each promenade */for(const s of[-1,1])for(let w=0;w<3;w++){const xc=s*(16.5+(w-1)*1.9),A=.75,wl=14,f=z=>xc+A*Math.sin(TAU*z/wl+w*1.2);quad(gB,W(f(za)-.28,ya+.185,za),W(f(za)+.28,ya+.185,za),W(f(zb)+.28,yb+.185,zb),W(f(zb)-.28,yb+.185,zb),V(0,1,0))}}}
 function deckTop(){laneStrip(LV[3],Z0,Z1,220,dy);
  /* the tram and bus stop over the lodge station: two raised platforms with shelters */const gK=gb(LV[3],'stone',C.kerb,false);for(const s of[-1,1]){for(let i=0;i<12;i++){const za=-188+i*3,zb=za+3;bxN(gK,s>0?3.3:-5.8,s>0?5.8:-3.3,dy(za),dy(za)+.3,za,zb)}
   for(const z of[-180,-168,-156])asset('bus_shelter',s*4.55,dy(z)+.3,-z,s>0?PI:0,1,undefined,LV[3])}}
 /* ---------------------------------------------------------------- level 3 · the belvederes: ovals swelling out over the piers, downstream for the sunset, upstream facing Luís I */
 function belvederes(){const L=LV[3],gS=gb(L,'stone',C.walk,false),gB=gb(L,'stone',C.basalt,false),gF=gb(L,'zinc',C.bronze,false),n=56;
  for(const P of PIER){const cx=P.side*27,cz=P.z,y=dy(cz)+.18,E=(rx,rz,a,yy)=>W(cx+rx*Math.cos(a),yy,cz+rz*Math.sin(a));
   for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,c=W(cx,y,cz);quad(gS,c,E(9,15,a,y),E(9,15,b,y),c,V(0,1,0));quad(gF,E(9,15,a,y),E(9,15,b,y),E(7.5,13,b,y-1.6),E(7.5,13,a,y-1.6),V(Math.cos((a+b)/2),-.6,-Math.sin((a+b)/2)));quad(gF,E(7.5,13,a,y-1.6),E(7.5,13,b,y-1.6),W(cx,y-1.6,cz),W(cx,y-1.6,cz),V(0,-1,0));
    /* a rose of basalt: three rings */for(const [r0,r1] of[[2,2.5],[4.4,4.9],[6.8,7.3]])quad(gB,E(r0*.6,r0,a,y+.01),E(r1*.6,r1,a,y+.01),E(r1*.6,r1,b,y+.01),E(r0*.6,r0,b,y+.01),V(0,1,0))}
   /* a canopy of timber slats on four bronze columns, benches round it, a telescope, olive trees in planters */const yc=y+4.4;for(const [dx,dz] of[[-3.5,-6],[3.5,-6],[-3.5,6],[3.5,6]])cyl(gb(LV[4],'steel',C.brass,false),W(cx+dx,y,cz+dz),W(cx+dx*1.15,yc,cz+dz*1.15),.12,.09,8);
   const gT=gb(LV[4],'timber',C.timber,false);for(let k=-6;k<=6;k++){const zz=cz+k*1.15,hw=6*Math.sqrt(Math.max(0,1-(k/6.6)**2));if(hw<.5)continue;bxN(gT,cx-hw,cx+hw,yc,yc+.18,zz-.22,zz+.22)}for(let k=0;k<2;k++)beam(gT,W(cx+(k?1:-1)*3,yc-.2,cz-7.8),W(cx+(k?1:-1)*3,yc-.2,cz+7.8),V(0,1,0),.25,.3);
   for(let i=0;i<10;i++){const a=i/10*TAU,p=E(6.2,10.5,a,y);asset('bench_backless',p.x,y,p.z,-a,1,undefined,L)}for(const a of[PI*(P.side<0?1:0)+.4,PI*(P.side<0?1:0)-.4]){const p=E(7.6,13.2,a,y);bx(gb(L,'timber',C.timber,false),p.x-1,p.x+1,y,y+.6,p.z-1,p.z+1);tree(p.x,p.z,.5,'tree_cherry',y+.62)}
   const tp=E(8,13.5,P.side<0?PI:0,y);cyl(gb(L,'steel',C.brass,false),V(tp.x,y,tp.z),V(tp.x,y+1.2,tp.z),.06,.06,6);cyl(gb(L,'steel',C.brass,false),V(tp.x-.25,y+1.3,tp.z),V(tp.x+.35,y+1.42,tp.z),.09,.07,8)}}
 /* ---------------------------------------------------------------- level 4 · the cordas: a balustrade of stainless strings between bronze posts, the handrail of bronze */

 function strings(){if(!STRS.length)return;const g=new T.BufferGeometry(),w=.006,h=.51;g.setAttribute('position',new T.Float32BufferAttribute([-w,-h,0,w,-h,0,w,h,0,-w,h,0,0,-h,-w,0,-h,w,0,h,w,0,h,-w],3));g.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]);g.computeVertexNormals();
  const n=STRS.length/3,im=new T.InstancedMesh(g,K.mat('steel','c:'+0xd9dcde),n),m4=new T.Matrix4();for(let i=0;i<n;i++){m4.makeTranslation(STRS[i*3],STRS[i*3+1],STRS[i*3+2]);im.setMatrixAt(i,m4)}im.userData={role:'steel',use:'c:'+0xd9dcde};im.material.side=T.DoubleSide;im.castShadow=false;im.receiveShadow=true;LV[4].add(im)}
 function rails(){const L=LV[4],gB=gb(L,'steel',C.brass,false),gS=gb(L,'steel',0xc9ccce,false);const edge=(pts,str=.2)=>{cylP(gB,pts.map(p=>V(p.x,p.y+1.15,p.z)),.05,6);cylP(gS,pts.map(p=>V(p.x,p.y+.12,p.z)),.03,4);let acc=0;
   for(let i=0;i<pts.length-1;i++){const A=pts[i],B=pts[i+1],Ln=A.distanceTo(B);let d=acc?str-acc:0;while(d<Ln){const q=V().lerpVectors(A,B,d/Ln);STRS.push(q.x,q.y+.62,q.z);d+=str}acc=d-Ln}
   for(let i=0;i<pts.length;i+=Math.max(1,Math.round(1.8/Math.max(.1,(pts[1]||pts[0]).distanceTo(pts[0])))))inst(L,'steel',pts[i].x,pts[i].y+.6,pts[i].z,.05,1.2,.14,0,C.brass)};
  for(const s of[-1,1]){const segs=[];let cur=[];for(let i=0;i<=320;i++){const z=Z0+(Z1-Z0)*i/320;const inB=PIER.some(P=>P.side===s&&Math.abs(z-P.z)<9.4);if(inB){if(cur.length>1)segs.push(cur);cur=[];continue}cur.push(W(s*20.05,dy(z)+.18,z))}if(cur.length>1)segs.push(cur);segs.forEach(p=>edge(p))}
  for(const P of PIER){const cx=P.side*27,pts=[];for(let i=0;i<=40;i++){const a=(P.side<0?PI:0)+(i/40-.5)*PI*1.566,p=W(cx+9*Math.cos(a)-.05*Math.cos(a),dy(P.z)+.18,P.z+15*Math.sin(a));pts.push(p)}edge(pts)}}
 /* ---------------------------------------------------------------- level 4 · lamps on the promenades, the tram's masts and wires */
 function lampsWires(){const L=LV[4],gP=gb(L,'steel',C.bronze,false),gL=gb(L,'lamp',null,false),gM=gb(L,'steel',0x3a3f45,false),gW=gb(L,'steel',0x2b2f36,false);
  for(let z=Z0+9;z<Z1;z+=18){for(const s of[-1,1]){const x=s*19.2,y=dy(z)+.18;cyl(gP,W(x,y,z),W(x,y+7.2,z),.11,.07,8);cylP(gP,[W(x,y+7.2,z),W(x-s*.6,y+7.8,z),W(x-s*1.6,y+7.9,z)],.06,6);bxN(gL,x-s*1.6-.35,x-s*1.6+.35,y+7.55,y+7.75,z-.22,z+.22);for(let k=0;k<3;k++)cyl(gP,W(x,y+6.2-k*.28,z-.12),W(x,y+6.2-k*.28,z+.12),.05,.05,6)}}
  const masts=[];for(let z=Z0+13;z<Z1;z+=26)masts.push(z);masts.forEach(z=>{const y=dy(z)+.06;cyl(gM,W(0,y,z),W(0,y+7.4,z),.16,.12,10);beam(gM,W(-2.7,y+6.6,z),W(2.7,y+6.6,z),V(0,1,0),.12,.16);for(const x of[-1.6,1.6])cyl(gW,W(x,y+6.55,z),W(x,y+6.1,z),.06,.06,5)});
  for(const x of[-1.6,1.6])for(let i=0;i<masts.length-1;i++){const za=masts[i],zb=masts[i+1],pts=[];for(let k=0;k<=8;k++){const z=za+(zb-za)*k/8;pts.push(W(x,dy(z)+6.16-.35*Math.sin(PI*k/8),z))}cylP(gW,pts,.025,4)}}
 /* ---------------------------------------------------------------- level 0 · the Ribeira pavilion, cut into the hill under the deck: café, bike hub, the bridge exhibition */
 function pavilionN(){const L=LV[0],P=PNV,y0=QY,yc=z=>dy(z)-GD,gG=gb(L,'glass',null,false),gF=gb(L,'steel',C.bronze,false),gS=gb(L,'stone',C.gran,true),gFl=gb(L,'stone',0xe9e2d2,false),gC=gb(L,'concrete',0xf2efe8,false);
  quad(gFl,W(P.x0,y0+.05,P.z0),W(P.x1,y0+.05,P.z0),W(P.x1,y0+.05,P.z1),W(P.x0,y0+.05,P.z1),V(0,1,0));
  quad(gG,W(P.x0+.6,y0,P.z0+.3),W(P.x1-.6,y0,P.z0+.3),W(P.x1-.6,yc(P.z0)-.3,P.z0+.3),W(P.x0+.6,yc(P.z0)-.3,P.z0+.3),V(0,0,1));for(let x=P.x0+1.6;x<P.x1-1;x+=1.6)beam(gF,W(x,y0,P.z0+.05),W(x,yc(P.z0)-.3,P.z0+.05),V(0,0,1),.1,.5);beam(gF,W(P.x0,y0+5.2,P.z0+.1),W(P.x1,y0+5.2,P.z0+.1),V(0,1,0),.4,.15);
  for(const s of[-1,1])bxN(gS,s>0?P.x1-.6:P.x0,s>0?P.x1:P.x0+.6,y0,yc(P.z0),P.z0,P.z1);bxN(gS,P.x0,P.x1,y0,y0+.5,P.z0,P.z0+.35);bxN(gC,P.x0,P.x1,y0,yc(P.z1),P.z1-.4,P.z1);
  quad(gb(L,'timber',C.timber,false),W(P.x0,yc(P.z0)-.05,P.z0),W(P.x0,yc(P.z1)-.05,P.z1),W(P.x1,yc(P.z1)-.05,P.z1),W(P.x1,yc(P.z0)-.05,P.z0),V(0,-1,0));
  /* the mezzanine over the back half, its glass edge; the stair; the columns */bxN(gC,P.x0+.6,P.x1-.6,y0+5,y0+5.4,164,P.z1-.4);quad(gG,W(P.x0+3.5,y0+5.4,164),W(P.x1-.6,y0+5.4,164),W(P.x1-.6,y0+6.5,164),W(P.x0+3.5,y0+6.5,164),V(0,0,1));cyl(gF,W(P.x0+3.5,y0+6.5,163.95),W(P.x1-.6,y0+6.5,163.95),.04,.04,6);
  for(let k=0;k<26;k++){const z=150+k*.54,y=y0+(k+1)*5.2/26;bxN(gC,P.x0+.6,P.x0+3.2,y-.2,y,z,z+.54)}for(const x of[-12,0,12])for(const z of[156,170])cyl(gC,W(x,y0,z),W(x,yc(z),z),.34,.34,14);
  for(let x=P.x0+3;x<P.x1-2;x+=4)for(let z=P.z0+3;z<P.z1;z+=5)inst(L,'lamp',x,yc(z)-.12,-z,.9,.06,.9,0,null);
  /* the café by the glass, the counter; the bike hub; a model of the bridge on a plinth; on the mezzanine the exhibition */const gT=gb(L,'timber',C.timber,false);bxN(gT,6,18,y0,y0+1.1,151,152.2);bxN(gb(L,'stone',0xe9e2d2,false),6,18,y0+1.1,y0+1.16,150.9,152.3);
  for(let i=0;i<4;i++)for(let j=0;j<2;j++)furn(L,'table',4+i*4.6,148.6+j*0,y0,0);for(let i=0;i<14;i++){asset('bicycle',P.x0+2+i*.85,y0,-(160+(i%2)*.3),PI/2,1,C.cloth[i%8],L)}asset('bike_rack',P.x0+8,y0,-160,0,1.8,undefined,L);
  bxN(gb(L,'paint',0x2b2f36,false),-3,3,y0,y0+.9,157,161);const gM=gb(L,'concrete',0xffffff,false);for(const [z0,z1,h] of[[159.6,160.4,.5],[158.7,159.6,.45],[158,158.7,.4]])bxN(gM,-1.5,1.5,y0+.9,y0+.9+h*.3,z0,z1);
  for(let i=0;i<6;i++)furn(L,'plinth',P.x0+6+i*6,175,y0+5.4,0);furn(L,'sofa',8,178,y0+5.4,PI);furn(L,'sofa',-6,178,y0+5.4,PI);
  /* two glass lifts up through the deck to the promenades */for(const s of[-1,1])liftTube(L,s*16.6,178,y0,dy(178)+.18);
  for(let i=0;i<4;i++)furn(L,'desk',-14+i*3,172,y0,0);roofStrips(L,P)}
 function liftTube(L,x,zN,y0,yTop){const gG=gb(L,'glass',null,false),gB=gb(L,'steel',C.brass,false);tube(gG,x,zN,1.4,y0,yTop+3,20);for(let k=0;k<4;k++){const a=k/4*TAU+PI/4;cyl(gB,W(x+1.45*Math.cos(a),y0,zN+1.45*Math.sin(a)),W(x+1.45*Math.cos(a),yTop+3,zN+1.45*Math.sin(a)),.07,.07,6)}annulus(gb(L,'roof',C.bronze,false),x,zN,0,1.75,yTop+3.15,.15,20);
  const car=new T.Group(),cg=Geo();bx(cg,-1,1,0,2.4,-1,1);emit(car,cg,'steel',{use:'c:'+0xe9e4da});const lm=mesh(car,new T.BoxGeometry(1.5,.06,1.5),'lamp',{shadow:false});lm.position.y=2.35;car.position.copy(W(x,y0,zN));L.add(car);ANIM.lifts.push({g:car,y0:y0+.05,y1:yTop,ph:x*.3+zN})}
 /* ---------------------------------------------------------------- level 0 · the wine-lodge station in Gaia: granite arcades to the quay, the river museum, the vats, a rabelo, the stairs up to the tram stop on its roof */
 function pavilionS(){const L=LV[0],P=PSV,y0=QY,yc=z=>dy(z)-GD,gS=gb(L,'stone',C.gran,true),gW=gb(L,'stucco',C.lodge,true),gG=gb(L,'glass',null,false),gFl=gb(L,'stone',0xd9d0bf,false),gC=gb(L,'concrete',0xe9e4da,false);
  quad(gFl,W(P.x0,y0+.05,P.z0),W(P.x1,y0+.05,P.z0),W(P.x1,y0+.05,P.z1),W(P.x0,y0+.05,P.z1),V(0,1,0));const zf=P.z1,yt=yc(zf),nb=9,bw=(P.x1-P.x0)/nb;
  for(let b=0;b<nb;b++){const a=P.x0+b*bw,c=a+bw,pw=.7,ys=y0+5,r=(bw-2*pw)/2,m=(a+c)/2;bxN(gS,a,a+pw,y0,yt,zf-.8,zf);bxN(gS,c-pw,c,y0,yt,zf-.8,zf);
   const arc=Array.from({length:13},(_,k)=>{const q=PI-k/12*PI;return[m+r*Math.cos(q),ys+r*Math.sin(q)]});for(let k=0;k<12;k++){const [x0,y1]=arc[k],[x1,y2]=arc[k+1];quad(gS,W(x0,y1,zf),W(x1,y2,zf),W(x1,yt,zf),W(x0,yt,zf),V(0,0,-1));quad(gS,W(x0,y1,zf-.8),W(x1,y2,zf-.8),W(x1,y2,zf),W(x0,y1,zf),V(0,-1,0));
    quad(gG,W(m,ys,zf-.4),W(x0,y1,zf-.4),W(x1,y2,zf-.4),W(m,ys,zf-.4),V(0,0,-1))}quad(gG,W(a+pw,y0,zf-.4),W(c-pw,y0,zf-.4),W(c-pw,ys,zf-.4),W(a+pw,ys,zf-.4),V(0,0,-1));beam(gb(L,'steel',C.bronze,false),W(m,y0,zf-.38),W(m,ys+r,zf-.38),V(0,0,1),.08,.12)}
  bxN(gS,P.x0,P.x1,yt-1.2,yt,zf-.9,zf+.1);for(const s of[-1,1]){const x=s>0?P.x1-.7:P.x0;bxN(gW,x,x+.7,y0,yc(P.z0),P.z0,zf-.8);for(let z=zf-6;z>-185;z-=7){bxN(gS,x-.05,x+.75,y0,yc(z),z-.5,z+.5);inst(L,'win',s*(P.x1+.06),y0+6.4,-(z-3.5),.1,2.2,1.6,0,0x2a3640)}}
  bxN(gC,P.x0,P.x1,y0,yc(P.z0),P.z0,P.z0+.5);quad(gb(L,'timber',0x9a6a3a,false),W(P.x0,yc(P.z0)-.05,P.z0),W(P.x0,yc(P.z1)-.05,P.z1),W(P.x1,yc(P.z1)-.05,P.z1),W(P.x1,yc(P.z0)-.05,P.z0),V(0,-1,0));
  for(let z=P.z1-4;z>P.z0;z-=6)beam(gb(L,'timber',0x7a5230,false),W(P.x0,yc(z)-.5,z),W(P.x1,yc(z)-.5,z),V(0,1,0),.35,.9);for(let x=P.x0+4;x<P.x1-2;x+=6)for(let z=P.z1-6;z>P.z0;z-=6)inst(L,'lamp',x,yc(z)-1.1,-z,.5,.3,.5,0,null);
  /* the vats of port: great tuns along both sides, small casks stacked between */const gV=gb(L,'timber',0x8a5a32,false),gH=gb(L,'steel',0x2b2f36,false);for(const s of[-1,1])for(let k=0;k<6;k++){const x=s*22.5,z=-150-k*6.6;lathe(gV,x,y0,-z,[[1.5,0],[1.62,.6],[1.68,1.6],[1.62,2.6],[1.5,3.2],[0,3.25]],16);for(const yy of[.5,1.6,2.7])lathe(gH,x,y0+yy,-z,[[1.66,0],[1.7,.06],[1.66,.12]],16);
    for(let q=0;q<3;q++){const zz=z-3.3,xx=s*(19.5+q*1.2);lathe(gV,xx,y0,-zz,[[.4,0],[.47,.3],[.5,.55],[.47,.8],[.4,1.1],[0,1.12]],10)}}
  /* a rabelo, full size, on cradles in the middle of the hall */rabelo(L,0,-172,y0+1.1,18,PI/2,false);for(const z of[-166,-178])bxN(gb(L,'timber',0x6b4a30,false),-1.5,1.5,y0,y0+1.2,z-.4,z+.4);
  for(let i=0;i<5;i++){furn(L,'plinth',-12+i*6,-150,y0,0);furn(L,'shelf',-14+i*7,-198,y0,0)}for(let i=0;i<3;i++)for(let j=0;j<2;j++)furn(L,'table',10+i*4.5,-146-j*3.4,y0,0);
  /* stairs up to the platforms on the roof, and two lifts */for(const s of[-1,1]){const x0=s*7.5;for(let k=0;k<54;k++){const z=-186-k*.3,y=y0+(k+1)*(dy(-200)+.3-y0)/54;bxN(gC,x0-1.6,x0+1.6,y-.18,y,z-.3,z)}cyl(gb(L,'steel',C.brass,false),W(x0-1.6,y0+1,-186),W(x0-1.6,dy(-200)+1.3,-202),.04,.04,6)}
  for(const s of[-1,1])liftTube(L,s*16.6,-195,y0,dy(-195)+.18);roofStrips(L,P)}
 function roofStrips(L,P){const gR=gb(L,'concrete',0xd9d4cb,false),gL=gb(L,'lawn',0x6f8f4a,false);for(const s of[-1,1]){const xa=s>0?16:P.x0,xb=s>0?P.x1:-16;for(let i=0;i<8;i++){const za=P.z0+(P.z1-P.z0)*i/8,zb=za+(P.z1-P.z0)/8;bxN(gR,xa,xb,dy(za)-GD,dy(za)-.5,za,zb);const xc=s>0?20.2:P.x0,xd=s>0?P.x1:-20.2;quad(gL,W(xc,dy(za)-.48,za),W(xd,dy(za)-.48,za),W(xd,dy(zb)-.48,zb),W(xc,dy(zb)-.48,zb),V(0,1,0))}}}
 /* a rabelo: the flat-bottomed boat of the Douro that brought the wine down to the lodges: square sail, the steersman's platform, the long oar */
 function rabelo(par,x,zN,y,len=16,ry=0,sail=true){const g=gb(par,'timber',0x6b4a30,false),gD=gb(par,'timber',0xb8905a,false),gS=gb(par,'fabric',0xf2ead8,false),c=Math.cos(ry),s=Math.sin(ry),P=(u,yy,v)=>W(x+u*c+v*s,y+yy,zN-u*s+v*c),hw=u=>len*.14*Math.sqrt(Math.max(0,1-(u/(len/2))**4)),sh=u=>.25+.9*(u/(len/2))**4;
  surf(g,24,6,(a,b)=>{const u=(a-.5)*len,v=(b-.5)*2,w=hw(u);return P(u,sh(u)+.9*(v*v-1)*(1-Math.abs(u)/(len*.6)),v*w)},true);surf(gD,24,1,(a,b)=>{const u=(a-.5)*len*.92;return P(u,sh(u)+.05,(b-.5)*2*hw(u)*.9)},true);
  for(let k=0;k<5;k++)lathe(gb(par,'timber',0x8a5a32,false),P(-len*.25+k*len*.11,0,0).x,y+.4,P(-len*.25+k*len*.11,0,0).z,[[.38,0],[.45,.3],[.47,.55],[.45,.8],[.38,1.05],[0,1.06]],8);
  if(sail){const m0=P(len*.08,.3,0),m1=P(len*.08,len*.62,0);cyl(g,m0,m1,.12,.08,6);const yA=len*.6,yB=len*.24,w=len*.36;quad(gS,P(len*.08+.1,yA,-w/2),P(len*.08+.1,yA,w/2),P(len*.08+.1,yB,w/2*1.1),P(len*.08+.1,yB,-w/2*1.1),null);cyl(g,P(len*.08+.12,yA,-w/2),P(len*.08+.12,yA,w/2),.06,.06,5)}
  const gp=gb(par,'timber',0x8a5a32,false);beam(gp,P(-len*.5,1.4,-.9),P(-len*.3,1.4,-.9),V(0,1,0),.1,.1);beam(gp,P(-len*.5,1.4,.9),P(-len*.3,1.4,.9),V(0,1,0),.1,.1);for(const u of[-len*.48,-len*.32])beam(gp,P(u,sh(-len*.4),0),P(u,1.4,0),V(1,0,0),.15,.15);
  quad(gD,P(-len*.5,1.45,-1),P(-len*.3,1.45,-1),P(-len*.3,1.45,1),P(-len*.5,1.45,1),V(0,1,0));cyl(gp,P(-len*.42,1.6,0),P(-len*.95,-.6,0),.09,.12,6)}
 /* ---------------------------------------------------------------- the road runs on into tunnels under both hills: granite portals, a lit vault */
 function tunnels(){for(const [zP,dir,yR,yTop,J] of[[ZT1,1,YN,hN(ZT1),JN],[ZT0,-1,YS,hS(ZT0),JS]]){const gS=gb(CX,'stone',C.gran2,true),gV=gb(CX,'stone',0xc9c2b4,false),gI=gb(CX,'concrete',0x3d3b38,false),gL=gb(CX,'lamp',null,false),out=V(0,0,dir>0?1:-1),hw=17,rise=4.2,ys=yR+5.6,ay=x=>ys+rise*(1-(x/hw)**2),n=20;
   for(const s of[-1,1])quad(gS,W(s*hw,yR,zP),W(s*20.5,yR,zP),W(s*20.5,yTop+1,zP),W(s*hw,yTop+1,zP),out);
   for(let k=0;k<n;k++){const xa=-hw+2*hw*k/n,xb=-hw+2*hw*(k+1)/n;quad(gS,W(xa,ay(xa),zP),W(xb,ay(xb),zP),W(xb,yTop+1,zP),W(xa,yTop+1,zP),out);beam(gV,W(xa,ay(xa)+.55,zP+dir*.25),W(xb,ay(xb)+.55,zP+dir*.25),V(0,1,0),.55,1.1);
    const d=dir*55;quad(gI,W(xa,ay(xa),zP),W(xb,ay(xb),zP),W(xb,ay(xb),zP+d),W(xa,ay(xa),zP+d),V(0,-1,0));if(k===n/2)quad(gL,W(-.4,ay(0)-.05,zP),W(.4,ay(0)-.05,zP),W(.4,ay(0)-.05,zP+d),W(-.4,ay(0)-.05,zP+d),V(0,-1,0))}
   for(const s of[-1,1])quad(gI,W(s*hw,yR,zP),W(s*hw,ys,zP),W(s*hw,ys,zP+dir*55),W(s*hw,yR,zP+dir*55),V(-s,0,0));quad(gI,W(-hw,yR,zP+dir*55),W(hw,yR,zP+dir*55),W(hw,ay(0),zP+dir*55),W(-hw,ay(0),zP+dir*55),out);
   bxN(gS,-21,21,yTop+.4,yTop+1.4,zP-(dir>0?0:1),zP+(dir>0?1:0));
   const zA=dir>0?J.z+RO:zP-55,zB=dir>0?zP+55:J.z-RO;laneStrip(CX,zA,zB,30,()=>yR)}
  /* the short arms between the deck ends and the two roundabouts */if(JN.z-RO>Z1)laneStrip(CX,Z1,JN.z-RO+.5,4,()=>YN);if(JS.z+RO<Z0)laneStrip(CX,JS.z+RO-.5,Z0,4,()=>YS)}
 /* ---------------------------------------------------------------- level 3 · on the deck: benches facing the river, planters, bins, bike racks, fountains, flags on the belvederes */
 function deckKit(){const L=LV[3];ANIM.flags=ANIM.flags||[];for(let z=Z0+20;z<Z1-10;z+=22){for(const s of[-1,1]){if(PIER.some(P=>P.side===s&&Math.abs(z-P.z)<16))continue;const y=dy(z)+.18;asset('bench_timber',s*18.6,y,-z,s>0?-PI/2:PI/2,1,undefined,L);
    if(Math.round(z)%44<22){const gP=gb(L,'timber',C.timber,false);bxN(gP,s*15-1.2,s*15+1.2,y,y+.6,z+4.8,z+7.2);bxN(gb(L,'lawn',0x5f7e48,false),s*15-1.05,s*15+1.05,y+.6,y+.64,z+5,z+7);tree(s*15,-(z+6),.45,'tree_cherry',y+.62)}else asset('bin_litter',s*18.8,y,-(z+2.2),0,1,undefined,L)}}
  for(const z of[170,-190])for(const s of[-1,1]){asset('bike_rack',s*14.4,dy(z)+.18,-(z-4),0,1.6,undefined,L);for(let i=0;i<5;i++)asset('bicycle',s*14.4,dy(z)+.18,-(z-6+i*.9),PI/2*s,1,C.cloth[i],L)}
  for(const P of PIER){const cx=P.side*27,y=dy(P.z)+.18;asset('drinking_fountain',cx+P.side*2,y,-(P.z+8),0,1,undefined,L);for(const dz of[-9,9]){const x=cx+P.side*5.8;cyl(gb(L,'steel',0xd9dcde,false),W(x,y,P.z+dz),W(x,y+11,P.z+dz),.08,.05,6);
    const f=mesh(L,new T.PlaneGeometry(2.6,1.6),'fabric',{use:dz<0?0x2f6f4f:0x2f5f9d,shadow:false});f.geometry.translate(1.3,0,0);f.position.copy(W(x,y+10.1,P.z+dz));f.material.side=T.DoubleSide;ANIM.flags.push({m:f,ph:dz+P.z})}}
  for(const [z,s] of[[Z1-6,1],[Z1-6,-1],[Z0+6,1],[Z0+6,-1]])asset('traffic_light',s*10.4,dy(z),-z,s>0?0:PI,1,undefined,L)}
 /* ---------------------------------------------------------------- the roads the bridge joins: a roundabout on each bank at deck level, an east–west highway along each hillside,
    a ramp from each highway down to the quay road, and the routes the traffic follows through them */
 function rampNear(x,z){for(const Rp of RAMPS)for(let i=0;i<=40;i++){const p=rampP(Rp,i/40);if(Math.hypot(p[0]-x,p[2]-z)<9)return true}return false}
 function roadNet(){const gR=gb(CX,'road',null,false),gP=gb(CX,'paint',0xf2efe8,false),gK=gb(CX,'stone',C.kerb,false),gM=gb(CX,'lawn',0x6f8f4a,false),gG=gb(CX,'steel',0xb4b8bc,false),gC=gb(CX,'concrete',0xd9d4cb,false);
  for(const J of[JN,JS]){const y=J.y+.02,zc=J.z;
   /* the highway: two lanes each way and a planted median, from one end of the bank to the other */for(const [x0,x1] of[[-900,-22],[22,900]]){for(const s of[-1,1]){quad(gR,W(x0,y,zc+s*HW[0]),W(x1,y,zc+s*HW[0]),W(x1,y,zc+s*HW[3]),W(x0,y,zc+s*HW[3]),V(0,1,0));
     quad(gP,W(x0,y+.01,zc+s*(HW[3]-.45)),W(x1,y+.01,zc+s*(HW[3]-.45)),W(x1,y+.01,zc+s*(HW[3]-.3)),W(x0,y+.01,zc+s*(HW[3]-.3)),V(0,1,0));for(let x=x0;x<x1;x+=12)quad(gP,W(x,y+.01,zc+s*(HW[1]-.07)),W(x+5,y+.01,zc+s*(HW[1]-.07)),W(x+5,y+.01,zc+s*(HW[1]+.07)),W(x,y+.01,zc+s*(HW[1]+.07)),V(0,1,0));
     beam(gG,W(x0,y+.7,zc+s*(HW[3]+.3)),W(x1,y+.7,zc+s*(HW[3]+.3)),V(0,1,0),.08,.32)}
    bxN(gK,x0,x1,y,y+.18,zc-HW[0],zc+HW[0]);quad(gM,W(x0,y+.19,zc-HW[0]+.2),W(x1,y+.19,zc-HW[0]+.2),W(x1,y+.19,zc+HW[0]-.2),W(x0,y+.19,zc+HW[0]-.2),V(0,1,0));
    for(let x=x0+18;x<x1-6;x+=36){if(Math.abs(x-LUIS)<8)continue;asset('lamp_street_double',x,y+.18,-zc,0,1,undefined,CX);if(Math.round(x/36)%3===0)tree(x+9,-zc,.55,'tree_cypress',y+.2)}}
   /* the roundabout: a ring of road round a planted island; the tram crosses it on grass; a fountain and a sculpture of strings */annulus(gR,0,zc,RI,RO,y+.01,.3,72);annulus(gK,0,zc,RI-.4,RI,y+.2,.2,72);annulus(gP,0,zc,RO-.45,RO-.3,y+.025,.02,72);
   for(const s of[-1,1]){const pts=[];for(let i=0;i<=24;i++){const a=PI/2-s*PI/2+(i/24-.5)*(PI-2*Math.asin(3.4/RI))*s*-1;pts.push([RI-.4,a])}
    const g2=gM;for(let i=0;i<36;i++){const a0=(s>0?-PI/2:PI/2)+i/36*PI,a1=a0+PI/36,x0=(RI-.4)*Math.cos(a0),x1=(RI-.4)*Math.cos(a1);const c0=Math.sign(s)*3.3;quad(g2,W(s>0?Math.max(c0,x0):Math.min(c0,x0),y+.2,zc+(RI-.4)*Math.sin(a0)),W(s>0?Math.max(c0,x1):Math.min(c0,x1),y+.2,zc+(RI-.4)*Math.sin(a1)),W(c0,y+.2,zc+(RI-.4)*Math.sin(a1)),W(c0,y+.2,zc+(RI-.4)*Math.sin(a0)),V(0,1,0))}}
   const gT=gb(CX,'lawn',C.grass,false),gRl=gb(CX,'steel',0x8a8f95,false);quad(gT,W(-3.2,y+.06,zc-RO),W(3.2,y+.06,zc-RO),W(3.2,y+.06,zc+RO),W(-3.2,y+.06,zc+RO),V(0,1,0));for(const xr of[-2.32,-.88,.88,2.32])beam(gRl,W(xr,y+.14,zc-RO),W(xr,y+.14,zc+RO),V(0,1,0),.08,.12);
   annulus(gb(CX,'stone',C.gran,false),9.5,zc,4,4.6,y+.7,.5,28);const wm=mesh(CX,new T.CircleGeometry(4,28),'paint',{use:0x7fa9c2,shadow:false});wm.rotation.x=-PI/2;wm.position.copy(W(9.5,y+.55,zc));
   const gB=gb(CX,'steel',C.brass,false);for(let k=0;k<9;k++){const xx=-12+k*.6;cyl(gB,W(xx,y+.2,zc-2.6),W(xx,y+.2+6+k*.9,zc-2.6+.1*k),.05,.05,6)}cylP(gB,Array.from({length:10},(_,k)=>W(-12+k*.6,y+.2+6+k*.9,zc-2.6+.1*k)),.14,8);cyl(gB,W(-12.3,y+.2,zc-2.6),W(-6.6,y+.2,zc-1.7),.2,.2,8);
   for(const a of[.5,1.1,2,2.6,3.7,4.3,5.2,5.8])tree((RI-2.4)*Math.cos(a),-(zc+(RI-2.4)*Math.sin(a)),.6,'tree_cherry',y+.2)}
  /* the ramps: from each highway down to the quay road, on piers over the slope and the riverside garden */for(const Rp of RAMPS){const gD=gb(CX,'road',null,false),gW=gb(CX,'concrete',0xd9d4cb,false),gPi=gb(CX,'concrete',0xcfc9bc,false),n=70;
   for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n;const A=k=>rampP(Rp,t0,k),B=k=>rampP(Rp,t1,k),P=q=>W(q[0],q[1],q[2]);quad(gD,P(A(-4)),P(A(4)),P(B(4)),P(B(-4)),V(0,1,0));for(const s of[-1,1]){const a=A(s*4.2),b=B(s*4.2);quad(gW,P(a),P(b),W(b[0],b[1]+.95,b[2]),W(a[0],a[1]+.95,a[2]),null)}
    const a0=A(-4.4),a1=A(4.4),b0=B(-4.4),b1=B(4.4);quad(gW,W(a0[0],a0[1]-.9,a0[2]),W(b0[0],b0[1]-.9,b0[2]),W(b1[0],b1[1]-.9,b1[2]),W(a1[0],a1[1]-.9,a1[2]),V(0,-1,0));
    if(i%5===2){const c=A(0),g0=Math.max(Rp.hf(c[2]),QY);if(c[1]-g0>2.2)cyl(gPi,W(c[0],g0,c[2]),W(c[0],c[1]-.9,c[2]),.9,.75,12)}if(i%7===3){const c=A(4.6);asset('lamp_street',c[0],c[1],-c[2],0,1,undefined,CX)}}}
  /* ---------- the routes the traffic follows ---------- */
  const line=(o,a,b,yf)=>{const L2=Math.hypot(b[0]-a[0],b[2]-a[2]),n=Math.max(1,Math.ceil(L2/3));for(let i=o.length?1:0;i<=n;i++){const t=i/n,x=a[0]+(b[0]-a[0])*t,z=a[2]+(b[2]-a[2])*t;o.push([x,yf?yf(z):a[1]+(b[1]-a[1])*t,z])}};
  const arc=(o,J,t0,t1)=>{while(t1<=t0+.05)t1+=TAU;const n=Math.ceil((t1-t0)*RL/2.5);for(let i=1;i<=n;i++){const t=t0+(t1-t0)*i/n;o.push([RL*Math.cos(t),J.y,J.z+RL*Math.sin(t)])}};
  const ac=d=>Math.acos(d/RL),as=e=>Math.asin(e/RL);
  /* entry and exit angles and the far ends of each arm */const ENT={S:d=>-ac(d),N:d=>PI-ac(d),W:e=>PI+as(e),E:e=>as(e)},EXT={N:d=>ac(d),S:d=>PI+ac(d),E:e=>TAU-as(e),W:e=>PI-as(e)};
  const lanePt=(J,arm,inb,d,e)=>arm==='S'?[inb?d:-d,J.y,J.z-RL*Math.sin(ac(d))]:arm==='N'?[inb?-d:d,J.y,J.z+RL*Math.sin(ac(d))]:arm==='W'?[-RL*Math.cos(as(e)),J.y,J.z+(inb?-e:e)]:[RL*Math.cos(as(e)),J.y,J.z+(inb?e:-e)];
  const far=(J,arm,inb,d,e)=>{const p=lanePt(J,arm,inb,d,e);if(arm==='E')return[900,J.y,p[2]];if(arm==='W')return[-900,J.y,p[2]];if(arm==='N'&&J===JN)return[p[0],J.y,ZT1+48];if(arm==='S'&&J===JS)return[p[0],J.y,ZT0-48];return null};
  const through=(o,J,a1,a2,d,e,start)=>{const pin=lanePt(J,a1,true,d,e);if(start){line(o,far(J,a1,true,d,e),pin)}else line(o,o[o.length-1],pin,yRoad);const t0=(a1==='S'||a1==='N')?ENT[a1](d):ENT[a1](e),t1=(a2==='S'||a2==='N')?EXT[a2](d):EXT[a2](e);arc(o,J,t0,t1);return lanePt(J,a2,false,d,e)};
  for(const d of[8.25,4.85]){for(const a1 of['S','W','E'])for(const a2 of['N','W','E']){if(d<6&&(a1!=='S'||a2!=='N'))continue;
    const o=[];const p1=through(o,JS,a1,'N',d,6.75,true);line(o,o[o.length-1],p1);const p2=through(o,JN,'S',a2,d,6.75,false);line(o,o[o.length-1],p2);line(o,p2,far(JN,a2,false,d,6.75));ROUTES.push({pts:o,kind:d<6?'bus':'car'})}
   for(const a1 of['N','W','E'])for(const a2 of['S','W','E']){if(d<6&&(a1!=='N'||a2!=='S'))continue;
    const o=[];const p1=through(o,JN,a1,'S',d,6.75,true);line(o,o[o.length-1],p1);const p2=through(o,JS,'N',a2,d,6.75,false);line(o,o[o.length-1],p2);line(o,p2,far(JS,a2,false,d,6.75));ROUTES.push({pts:o,kind:d<6?'bus':'car'})}}
  for(const J of[JN,JS])for(const e of[6.75,3.25])for(const [a1,a2] of[['W','E'],['E','W']]){const o=[];const p=through(o,J,a1,a2,0,e,true);line(o,o[o.length-1],p);line(o,p,far(J,a2,false,0,e));ROUTES.push({pts:o,kind:'hwy'})}
  /* down the ramps to the quays, and up again */const rp=(Rp,off,rev)=>{const o=[];for(let i=0;i<=50;i++)o.push(rampP(Rp,rev?1-i/50:i/50,off));return o};
  {const o=[];const p=through(o,JN,'W','E',0,6.75,true);const a=RAMPS[0].a;line(o,o[o.length-1],p);line(o,p,[a[0],YN,p[2]]);for(const q of rp(RAMPS[0],-2,false))o.push(q);line(o,o[o.length-1],[900,QY,136.5]);ROUTES.push({pts:o,kind:'ramp'})}
  {const o=[[900,QY,139.5]];line(o,o[0],[RAMPS[0].b[0],QY,139.5]);for(const q of rp(RAMPS[0],2,true))o.push(q);line(o,o[o.length-1],[900,YN,JN.z-3.25]);ROUTES.push({pts:o,kind:'ramp'})}
  {const o=[];const p=through(o,JS,'E','W',0,6.75,true);const a=RAMPS[1].a;line(o,o[o.length-1],p);line(o,p,[a[0],YS,p[2]]);for(const q of rp(RAMPS[1],2,false))o.push(q);line(o,o[o.length-1],[-900,QY,-136.2]);ROUTES.push({pts:o,kind:'ramp'})}
  {const o=[[-900,QY,-138.8]];line(o,o[0],[RAMPS[1].b[0],QY,-138.8]);for(const q of rp(RAMPS[1],-2,true))o.push(q);line(o,o[o.length-1],[-900,YS,JS.z+3.25]);ROUTES.push({pts:o,kind:'ramp'})}
  for(const [z,dir] of[[136.5,1],[139.5,-1],[-138.8,1],[-136.2,-1]]){const o=[];line(o,[-900*dir,QY,z],[900*dir,QY,z]);ROUTES.push({pts:o,kind:'quay'})}
  ROUTES.forEach(r=>{const c=[0];for(let i=1;i<r.pts.length;i++){const a=r.pts[i-1],b=r.pts[i];c.push(c[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]))}r.cum=c;r.L=c[c.length-1]})}
 /* ---------------------------------------------------------------- people: on the promenades and the belvederes, on the ripples and swimming, on the quays, in the two pavilions */
 function people2(){const L3=LV[3],L0=LV[0];let n=0;
  for(let i=0;i<46;i++){const s=R()<.5?-1:1,z=Z0+6+R()*(Z1-Z0-12),x=s*(13.6+R()*5.6);personN(x,z,dy(z)+.18,L3);n++}
  for(const P of PIER){const cx=P.side*27;for(let i=0;i<8;i++){const a=R()*TAU,r=2+R()*5;personN(cx+r*.6*Math.cos(a),P.z+r*Math.sin(a),dy(P.z)+.18,L3);n++}
   for(let i=0;i<10;i+=2){const a=i/10*TAU+.3;asset(R()<.5?'man_sit':'woman_sit',cx+6.2*Math.cos(a)*1.05,dy(P.z)+.18,-(P.z+10.5*Math.sin(a)*1.05),-a+PI,1,pick(PCOL),L3);n++}
   for(let i=0;i<5;i++){const a=(P.side<0?PI:0)+(R()-.5)*2.2,p=[cx+8.3*Math.cos(a),P.z+14*Math.sin(a)];asset(pick(STAND),p[0],dy(P.z)+.18,-p[1],Math.atan2(-Math.sin(a)*14,Math.cos(a)*8.3)*-1,1,pick(PCOL),L3);n++}
   for(let i=0;i<10;i++){const k=(R()*3)|0,[r0,r1]=RIP[k],a=R()*TAU,r=(r0+r1)/2;personN(r*RX*Math.cos(a),P.z+r*RZ*Math.sin(a),.45,L0,R()<.3?{sit:1}:{});n++}
   for(let i=0;i<4;i++){const a=R()*TAU,r=(RIP[1][1]+RIP[2][0])/2+(R()-.5)*3;asset(pick(STAND),r*RX*Math.cos(a),-1.25,-(P.z+r*RZ*Math.sin(a)),R()*TAU,1,0xc4714a,L0);n++}}
  for(let i=0;i<64;i++){const x=-420+R()*880;if(Math.abs(x)<26)continue;personN(x,QN+.8+R()*3,QY,LD);n++}for(let i=0;i<30;i++){const x=-420+R()*880;if(Math.abs(x)<30)continue;personN(x,QS-1-R()*3.5,QY,LD);n++}
  for(let i=0;i<46;i+=2){const x=-420+i*18+R()*3;if(Math.abs(x)<34)continue;asset(R()<.5?'man_sit':'woman_sit',x+(R()-.5)*2,QY,-(QN+1.6+(R()-.5)*1.4),R()*TAU,1,pick(PCOL),LD);n++}
  for(let i=0;i<12;i++){personN(PNV.x0+3+R()*(PNV.x1-PNV.x0-6),148+R()*14,QY+.05,L0);n++}for(let i=0;i<5;i++){personN(-18+R()*36,166+R()*14,QY+5.4,L0);n++}
  for(let i=0;i<16;i++){personN(-18+R()*36,-145-R()*55,QY+.05,L0);n++}for(let i=0;i<10;i++){const z=-130+R()*260;personN(LUIS+(R()<.5?-3.4:3.4),z,10,CX);n++}M.crowd=n;
  /* boats moored at the outer ripples and along the Gaia quay; the moving boats are built here too */for(const P of PIER)for(const a of[.6,2.2,3.9,5.3]){const r=RIP[2][1]+2.6,x=r*RX*Math.cos(a),z=P.z+r*RZ*Math.sin(a);if(R()<.6)rabelo(LV[0],x,z,0,13+R()*4,-a+PI/2,R()<.5);else asset('boat_kayak',x,0,-z,-a+PI/2,1,C.cloth[(R()*8)|0],LV[0])}
  for(let i=0;i<8;i++){const x=-380+i*95+R()*20;if(Math.abs(x)<60)continue;rabelo(LD,x,QS+7,0,15+R()*5,0,i%2===0)}
  ANIM.rab=[];for(let i=0;i<3;i++){const g=new T.Group();M.L.water.add(g);rabelo(g,0,0,0,15+i*2,0,true);ANIM.rab.push({g,z:[96,-24,-110][i],v:[2.2,-1.8,2.6][i],ph:i*300})}}
 /* ---------------------------------------------------------------- the traffic: cars, buses, taxis, trams, bicycles and walkers on the deck; the metro and the road on Luís I; boats; gulls; the lifts; the ripples; the flags */
 function movers(){const ZA=ZT0-48,ZB=ZT1+48,LEN=ZB-ZA,AG=[],IMS={},SPEC=[];const yRoad=z=>z>=Z0&&z<=Z1?dy(z):z>Z1?dy(Z1):dy(Z0);
  const CC=[0x2a2f36,0xc4532f,0xe9e4da,0x5a95a0,0x8a3a2a,0xe9c25a,0x6d655a,0x2f5f8d,0x9aa3a8,0x1e2326,0xf2efe8];
  const add=(name,x,dir,speed,count,h,col,z0=ZA,z1=ZB,par=LV[3],yf=yRoad,jit=.5)=>{if(!AGEO[name])return;for(let k=0;k<count;k++)SPEC.push({name,x,dir,speed:speed*(1+(R()-.5)*.1),s0:(k+R()*jit)/count*(z1-z0),z0,z1,h,col:typeof col==='function'?col():col,par,yf})};
  const CARS=['car_hatchback','car_sedan','car_estate','car_suv','car_compact_ev','car_hatchback','van','car_sedan','car_suv'];for(const dir of[-1,1]){add('tram',dir*1.6,dir,8,2,.06,0xf2efe8);add('cyclist',dir*11.5,dir,5.2,8,.12,()=>pick(PCOL),Z0-18,Z1+4)}
  const NR={car:2,bus:4,hwy:5,ramp:2,quay:4};ROUTES.forEach((r,ri)=>{const n=NR[r.kind]||2;for(let k=0;k<n;k++){let name=r.kind==='bus'?(k%4===3?'car_taxi':'bus_city'):(r.kind==='hwy'&&k===2?'truck_delivery':CARS[(R()*CARS.length)|0]);const sp=r.kind==='bus'?9:r.kind==='hwy'?14:r.kind==='quay'?9:12;
    SPEC.push({route:r,name,speed:sp*(1+(R()-.5)*.12),s0:(k+R()*.4)/n*r.L,col:name==='bus_city'?0xe9c25a:name==='car_taxi'?0x2b2f36:pick(CC),par:LD})}});
  for(const s of[-1,1])for(let k=0;k<16;k++){const dir=R()<.5?-1:1;add(pick(WALKERS),s*(14+R()*5),dir,1.25+R()*.3,1,.18,pick(PCOL),Z0+4,Z1-4,LV[3],z=>dy(z),1)}
  for(const dir of[-1,1])for(let k=0;k<6;k++)add(CARS[(R()*CARS.length)|0],LUIS+dir*2,dir,9,1,10,pick(CC),QS-8,QN+8,CX,()=>10,1);
  /* the boats on the river: cruisers, launches, a tug */for(const [zN,v,name,n] of[[82,-3.4,'boat_ferry',2],[112,2.8,'boat_motor',3],[-22,3.2,'boat_ferry',1],[-110,-2.4,'boat_motor',2],[-22,-4,'boat_sail',2],[60,3,'boat_tug',1]])for(let k=0;k<n;k++)SPEC.push({boat:1,name,zN,v,s0:(k/n)*1400+R()*200,col:name==='boat_ferry'?0xf2efe8:pick(CC)});
  SPEC.forEach(sp=>{if(!AGEO[sp.name])return;const key=sp.name+'|'+(sp.boat?'w':sp.par.uuid);(IMS[key]=IMS[key]||{name:sp.name,par:sp.boat?M.L.water:sp.par,list:[]}).list.push(sp)});
  const fwdX=n=>{const b=AGEO[n].boundingBox;return(b.max.x-b.min.x)>=(b.max.z-b.min.z)};const c=new T.Color();
  Object.values(IMS).forEach(e=>{const im=new T.InstancedMesh(AGEO[e.name],K.mat?K.mat('A:'+e.name):undefined,e.list.length);im.userData.role='A:'+e.name;im.castShadow=true;im.receiveShadow=true;im.frustumCulled=false;e.list.forEach((sp,i)=>{c.setHex(sp.col==null?0xffffff:sp.col).convertSRGBToLinear();im.setColorAt(i,c)});im.instanceColor.needsUpdate=true;e.par.add(im);e.im=im;e.fx=fwdX(e.name)});
  M.dbgFwd=Object.values(IMS).map(e=>{const b=AGEO[e.name].boundingBox;return e.name+':'+[b.min.x,b.max.x,b.min.z,b.max.z].map(v=>v.toFixed(1)).join(',')});
  /* the metro on the upper deck of Luís I: two trains of four cars */const mkTrain=()=>{const g=new T.Group(),gB=Geo(),gW=Geo(),gR=Geo();for(let k=0;k<4;k++){const z0=k*18.6;bx(gB,-1.35,1.35,.9,3.7,z0,z0+18);bx(gR,-1.36,1.36,3.7,3.9,z0+.4,z0+17.6);bx(gW,-1.38,1.38,2.1,3.1,z0+1.5,z0+16.5)}
   emit(g,gB,'paint',{use:0xf2efe8});emit(g,gR,'paint',{use:0x2f5f8d});emit(g,gW,'win',{use:'c:'+0x2a3640});CX.add(g);return g};for(const [x,v,ph] of[[LUIS-1.4,9,0],[LUIS+1.4,-9,260]])ANIM.trains.push({g:mkTrain(),x,v,ph});
  /* gulls over the river, in loose flocks, some crossing high */const gm=new T.MeshStandardMaterial({color:0xf2efe8,roughness:.8});for(let q=0;q<46;q++){const g=new T.Group();for(const s of[-1,1]){const w=new T.Mesh(new T.BoxGeometry(.95,.04,.26),gm);w.position.x=s*.45;g.add(w)}const b=new T.Mesh(new T.BoxGeometry(.2,.17,.55),gm);g.add(b);const t2=new T.Mesh(new T.BoxGeometry(.12,.1,.2),new T.MeshStandardMaterial({color:0x2b2f36}));t2.position.set(0,.02,.32);g.add(t2);
   LD.add(g);const fl=q%5;g.userData={cx:[-60,40,-150,120,0][fl],cz:[40,-50,10,80,-120][fl],r:30+R()*70,y:22+R()*45,w:(fl%2?1:-1)*(.08+R()*.07),ph:R()*TAU};ANIM.birds.push(g)}
  /* the ripples in the water round the piers, spreading and fading */for(const P of PIER)for(let k=0;k<3;k++){const m=new T.Mesh(new T.RingGeometry(1,1.012,96),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.25,depthWrite:false}));m.rotation.x=-PI/2;m.position.set(0,.06,-P.z);m.scale.set(RX,RZ,1);M.L.water.add(m);ANIM.ripples.push({m,ph:k/3})}
  const tmp=new T.Matrix4(),q4=new T.Quaternion(),e=new T.Euler(),vs=new T.Vector3(),vp=new T.Vector3(),one=new T.Vector3(1,1,1),zero=new T.Vector3(0,0,0);
  const upd=t=>{const ex=LV[3].position.y>.5;
   Object.values(IMS).forEach(E=>{E.list.forEach((sp,i)=>{let x,y,z,ry,show=true;if(sp.boat){const Lb=1500,s=((sp.s0+t*Math.abs(sp.v))%Lb+Lb)%Lb;x=sp.v>0?-750+s:750-s;z=-sp.zN;y=0;ry=(sp.v>0?0:PI)+(E.fx?0:-PI/2)}
     else if(sp.route){const r=sp.route,s=((sp.s0+t*sp.speed)%r.L+r.L)%r.L,c=r.cum;let lo=0,hi=c.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(c[m]<=s)lo=m;else hi=m}const A=r.pts[lo],B=r.pts[hi],f=(s-c[lo])/Math.max(1e-6,c[hi]-c[lo]);
      x=A[0]+(B[0]-A[0])*f;y=A[1]+(B[1]-A[1])*f;const zN=A[2]+(B[2]-A[2])*f;z=-zN;ry=Math.atan2(B[2]-A[2],B[0]-A[0])+(E.fx?0:-PI/2);if(ex&&zN>=Z0&&zN<=Z1)y+=LV[3].position.y}
     else{const Lr=sp.z1-sp.z0,s=((sp.s0+t*sp.speed)%Lr+Lr)%Lr,zN=sp.dir>0?sp.z0+s:sp.z1-s;x=sp.x;z=-zN;y=sp.yf(zN)+sp.h;ry=(sp.dir>0?PI/2:-PI/2)+(E.fx?0:-PI/2);if(ex&&(zN<Z0||zN>Z1)&&sp.par===LV[3])show=false}
     e.set(0,ry,0);q4.setFromEuler(e);tmp.compose(vp.set(x,y,z),q4,show?one:zero);E.im.setMatrixAt(i,tmp)});E.im.instanceMatrix.needsUpdate=true});
   ANIM.trains.forEach(o=>{const Lr=655,s=((o.ph+t*Math.abs(o.v))%Lr+Lr)%Lr,zN=o.v>0?-317+s-74:338-s;o.g.position.set(o.x,46,-zN);o.g.rotation.y=o.v>0?0:PI;o.g.visible=zN>-318&&zN<339});
   ANIM.rab.forEach(o=>{const Lb=1500,s=((o.ph+t*Math.abs(o.v))%Lb+Lb)%Lb;o.g.position.set(o.v>0?-750+s:750-s,0,-o.z);o.g.rotation.y=o.v>0?0:PI});
   ANIM.lifts.forEach(o=>{const c2=((t+o.ph*7)%40)/40,f=c2<.4?c2/.4:c2<.5?1:c2<.9?1-(c2-.5)/.4:0,sm=f*f*(3-2*f);o.g.position.y=o.y0+(o.y1-o.y0)*sm});
   ANIM.ripples.forEach(o=>{const c2=((t/9+o.ph)%1),r=37+c2*26;o.m.scale.set(r*RX,r*RZ,1);o.m.material.opacity=.26*(1-c2)*Math.min(1,c2*6)});
   ANIM.flags.forEach(f=>{f.m.rotation.y=.4*Math.sin(t*2.1+f.ph);f.m.scale.x=.85+.15*Math.sin(t*3.3+f.ph)});
   ANIM.birds.forEach((g,i)=>{const u=g.userData,a=u.ph+t*u.w;g.position.set(u.cx+u.r*Math.cos(a),u.y+3*Math.sin(t*.6+i),-(u.cz+u.r*Math.sin(a)));g.rotation.y=-a-(u.w>0?0:PI);g.children[0].rotation.z=-(.2+.45*Math.sin(t*6+i));g.children[1].rotation.z=.2+.45*Math.sin(t*6+i)})};
  /* the animation is stopped: everything is set once, as at a moment of a busy afternoon, and set again only when the exploded view lifts the deck */
  const T0=37;let lastY=null;upd(T0);M.anim=()=>{const y=LV[3].position.y;if(y===lastY)return;lastY=y;upd(T0)}}
 /* ---------------------------------------------------------------- the levels for the panel and the exploded view */
 function meta(){const hr2=(n,us,ar,x,y,zN)=>({nm:n,use:us,ar,local:W(x,y,zN)});
  const fl=[{n:'The river, the piers and the ripples, ±0',t:'The river · two granite piers shaped like the stone, three rings of floating timber round each, spiral stairs and lifts; the Ribeira pavilion and the wine-lodge station on the quays',y:.5,area:6400,rooms:[hr2('The ripples: floating landings, swimming, moorings','green',2400,-29,.5,21),hr2('The Ribeira pavilion: café, bike hub, the bridge exhibition','culture',1700,0,5,160),hr2('The wine-lodge station: the river museum, the vats, a rabelo','culture',3400,0,5,-172)]},
   {n:'The three stones',t:'The stones · three vaults of white ultra-high-performance concrete, 110, 86 and 66 m, 1.3 m thin, pebble-shaped in plan, ribbed beneath, lit along their edges',y:13,area:0,rooms:[hr2('The first skip, 110 × 60 m','civic',0,0,13,76),hr2('The second skip, 86 × 52 m','civic',0,0,13,-22),hr2('The third skip, 66 × 44 m','civic',0,0,12,-98)]},
   {n:'The struts and the girder',t:'The struts and the girder · V struts in white steel every 5.5 m, a shallow steel box 1.9 m deep, its fascia of bronze fins',y:14,area:0,rooms:[hr2('V struts and the steel deck girder','civic',0,0,14,40)]},
   {n:'The deck, +15',t:'The deck · 40 m across: the tram on grass, bus lanes, a lane each way, cycle tracks, two promenades of calçada with waves of basalt; two belvederes over the piers; the tram and bus stop over the lodge station',y:15.3,area:15600,rooms:[hr2('The tram on grass, two tracks','civic',2500,0,15.5,0),hr2('The promenades of calçada, 7 m each','green',5400,-16,15.5,60),hr2('The sunset belvedere','green',420,-27,15.5,21),hr2('The belvedere facing Luís I','green',420,27,15.5,-65),hr2('The tram and bus stop, Cais de Gaia','civic',300,0,15.5,-170)]},
   {n:'The cordas, the lamps, the wires',t:'The cordas · a balustrade of stainless strings between bronze posts, lamps on the promenades every 18 m, the tram\'s masts and wires, the slatted canopies of the belvederes',y:20,area:0,rooms:[hr2('The strung balustrade, 780 m','civic',0,-20,16.5,100),hr2('The canopies of the belvederes','civic',0,-27,20,21)]}];
  fl.forEach((f,k)=>{const L=LV[k];L.userData.info={t:f.t,s:f.rooms.map(r=>r.nm).join(' · ')};L.userData.fl={name:f.n,lv:k,y:f.y,area:Math.round(f.area/10)*10,fg:L,rooms:f.rooms};M.floorList.push(L)});
  M.fps.push({name:'Cordas Bridge',x:0,z:-(Z0+Z1)/2,w:40,d:Z1-Z0,ry:0,floors:1,top:25,lvTop:4,kind:'vol',label:false,use:'civic',y0:0,area:15600});
  M.R1=200;M.cy=12;M.hk=1;M.gapX=14;M.walkStart={x:-16.5,z:-176,yaw:PI};M.startMode=window.__noEx?null:'explode'}
};
return function(p,Rr){M=K.M;R=Rr||M.R;gen();};
});
