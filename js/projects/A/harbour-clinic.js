/* Debnath Studio · Harbour Clinic (harbour-clinic) · project model, from the approved draft (sketches/harbour-clinic-draft-1..8): A + C, the garden court and the lighthouse.
   On a corner of the Esbjerg harbour, beside a row of old fishing warehouses: A's one-storey court of red-stained timber round a healing garden is kept —
   26 consulting rooms, physiotherapy, a cloister, a tea pavilion by a rain pool, saw-tooth rooflights on sedum roofs. C's lighthouse comes to the harbour
   corner: a timber ring base (café, reception, waiting, pharmacy) with a roof garden, six floors of care stepping in under a woven net of timber laths,
   a planted ramp winding twice round it, and a lantern whose beam turns over the harbour at night. A glass link joins tower and court; a boardwalk runs
   along the quay to the sea steps; a lime walk leads from the bus stop; 40 cars park in a grove of birch over rain gardens under a PV canopy.
   x east, z south (the harbour), y up, metres. The sketches use z north: z here = −zN (tools/concept-sketch/harbour-clinic-AC/geo.js). */
Studio.register('harbour-clinic',function(K){'use strict';
const {box,mesh,inst,asset,T,reg}=K;
let M,R,ANIM;
const V=(x,y,z)=>new T.Vector3(x,y,z),D2R=Math.PI/180,PI=Math.PI,TAU=Math.PI*2;
const FH=4,WL=-1.2,QUAY=-30,ROAD={z0:34,z1:42},FARQ=-120;
const CT={x0:-6,x1:38,z0:-10,z1:26,dp:10,h:4.4};CT.ix0=CT.x0+CT.dp;CT.ix1=CT.x1-CT.dp;CT.iz0=CT.z0+CT.dp;CT.iz1=CT.z1-CT.dp;
const TWR={x:-28,z:-15,base:15,bh:4.4,r:9,f:6,step:.45,lan:4,core:2.6};const rT=f=>TWR.r-f*TWR.step,TOP=TWR.bh+TWR.f*FH;
const LINK={x0:-17,x1:-6,z0:-7,z1:-3.5},SPINE={x0:-12,x1:-8},PARK={x0:-44,x1:-16,z0:5,z1:31},BW={z0:-34.5,z1:-30};
const WARE=[[48,62,-26,-14,9,14,0x8a3a2a],[48,62,-12,0,8,13,0xc9b79a],[48,62,2,14,9,14,0x3d5a6e],[48,62,16,28,8,13,0x9a4a3a]];
const W=(x,y,zN)=>V(x,y,-zN);
const C={redt:0x9a4a3a,redt2:0x7f3a2c,oak:0xc9a46a,zinc:0x8b95a0,sedum:0xa9b06a,steel:0x2b2f36,white:0xf2efe8,conc:0xc9c2b4,gravel:0xd9cfb6,pave:0xcfc7b8,
 cloth:[0x8a3a2a,0x2f5f8d,0xe9c25a,0x3f5e3c,0xc4532f,0xf2efe8,0x6d655a,0x3f7f8a],pot:[0x3f7f8a,0xc4714a,0xe9e4da,0x2b2f36,0x8a9a5c,0xb8603f,0xd9c29a,0x5a95a0,0xe9c25a]};
const LAT=55.47;
const SUN=(h,dec=23.44)=>{const r=D2R,Hh=(h-12)*15*r,L=LAT*r,Dd=dec*r;const alt=Math.asin(Math.sin(L)*Math.sin(Dd)+Math.cos(L)*Math.cos(Dd)*Math.cos(Hh));
 const az=Math.atan2(Math.sin(Hh),Math.cos(Hh)*Math.sin(L)-Math.tan(Dd)*Math.cos(L))/r+180;return{alt:alt/r,az}};
const SDIR=h=>{const s=SUN(h),a=s.az*D2R,e=s.alt*D2R;return[-Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)]};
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
/* ---------- clinic furniture: a consulting room's kit, physio, reception, waiting ---------- */
function furn2(par,t,x,zN,y,ry=0){const z=-zN,P=(k,dx,dy,dz,w,h,d,c)=>put(par,k,x,y,z,ry,dx,dy,dz,w,h,d,c);
 switch(t){
 case 'couch':P('paint',0,.32,0,1.9,.08,.7,0xd9d4cb);P('steel',0,.16,0,1.7,.32,.06,0x8b95a0);P('fabric',0,.42,0,1.9,.1,.7,0x5a95a0);P('fabric',-.75,.52,0,.4,.18,.7,0x5a95a0);P('paint',0,.47,0,1.9,.01,.72,0xf2efe8);break;
 case 'sink':P('timber',0,.45,0,1.2,.9,.55,null);P('paint',0,.92,0,1.24,.04,.6,0xf2efe8);P('steel',.3,1.05,-.2,.04,.25,.04,0x8b95a0);P('paint',0,1.6,-.27,1,.9,.03,0xe9e4da);break;
 case 'consult':furn(par,'desk',x,zN,y,ry);put(par,'fabric',x,y,z,ry,-.9,.45,.9,.5,.45,.5,0x3f7f8a);put(par,'fabric',x,y,z,ry,.9,.45,.9,.5,.45,.5,0x3f7f8a);break;
 case 'treadmill':P('steel',0,.12,0,.8,.2,1.8,0x2b2f36);P('steel',0,.7,-.8,.7,1.1,.08,0x5a5e63);P('paint',0,1.2,-.8,.5,.3,.12,0x3f4a52);break;
 case 'mat':P('fabric',0,.03,0,2,.06,1,0x3f7f8a);break;
 case 'bars':for(let q=0;q<5;q++)P('timber',-.8+q*.4,1.2,0,.06,2.4,.06,null);for(let q=0;q<8;q++)P('timber',0,.2+q*.3,0,1.8,.04,.06,null);break;
 case 'bikeX':P('steel',0,.35,0,.4,.7,1.2,0x2b2f36);P('fabric',0,.8,.3,.3,.08,.4,0x2b2f36);P('steel',0,1,-.4,.5,.06,.06,0x8b95a0);break;
 case 'recep':P('timber',0,.55,0,3.2,1.1,.7,null);P('paint',0,1.12,0,3.3,.04,.8,0xf2efe8);P('paint',0,.75,-.4,3,.04,.4,0xd9d4cb);for(const dx of[-.8,.8]){P('paint',dx,.95,-.3,.5,.35,.04,0x2b2f36)}break;
 case 'wait':P('fabric',0,.22,0,2.4,.44,.8,0x5b6b78);P('fabric',0,.6,-.35,2.4,.45,.16,0x5b6b78);P('timber',0,.25,1.1,.8,.4,.8,null);break;
 }}
/* ---------------------------------------------------------------------------------------------- */
const gen=()=>{
 GBS=new Map();ANIM={gulls:[],turb:[],boats:[]};
 const G0=M.L.ground,CX=M.L.context,LD=M.L.land,WA=M.L.water;
 const mk=lv=>{const g=new T.Group();g.userData.level=lv;g.userData.y0=0;M.L.building.add(g);M.floors.push(g);return g};
 const LV=[];for(let k=0;k<=7;k++)LV.push(mk(k));const band=k=>LV[Math.max(0,Math.min(7,Math.floor(k+1e-6)))];const byY=y=>y<TWR.bh-.01?LV[0]:band(1+(y-TWR.bh)/FH);
 M.sunFn=h=>{const d=SDIR(h);return d};
 ground();street();context();warehouses();court();courtInside();garden();link();tower();towerInside();spiral();lantern();parking();landscape();movers();refineW();
 flushGB();meta();
 function plane(zN0,zN1,x0=-1500,x1=1500,y=0,role='ground',par=G0){const g=new T.PlaneGeometry(x1-x0,zN1-zN0);g.rotateX(-PI/2);const m=mesh(par,g,role,{shadow:false});m.position.set((x0+x1)/2,y,-(zN0+zN1)/2);return m}
 /* ---------------------------------------------------------------- the ground: the quay, the harbour, the far bank, the boardwalk and the sea steps */
 function ground(){plane(QUAY,1500);plane(-1500,FARQ);plane(FARQ,QUAY,-1500,1500,WL,'water',WA);reg(0,-(QUAY+FARQ)/2,3000,QUAY-FARQ,1);
  const gS=gb(G0,'stone',0x8f887d,true);for(const [a,b] of[[-1500,-42],[-14,1500]])bxN(gS,a,b,WL-2.5,.1,QUAY-.8,QUAY);bxN(gb(G0,'stone',0x8f887d,true),-42,-14,WL-2.5,-1.6,QUAY-.8,QUAY);bxN(gS,-1500,1500,WL-2.5,.1,FARQ,FARQ+.8);
  /* the boardwalk on piles over the water */const gB=gb(G0,'timber',0xb37b4a,true);bxN(gB,-160,160,-.12,.08,BW.z0,BW.z1);for(let x=-158;x<160;x+=2.4)for(const zN of[BW.z0+.3,BW.z1-.4])inst(G0,'timber',x,WL-.8,-zN,.28,2.2,.28,0,0x5a4030);bxN(gb(G0,'timber',0x8a5a2e,false),-160,160,.08,.22,BW.z0,BW.z0+.25);
  /* the sea steps: four steps of granite down into the harbour in front of the tower */for(let q=0;q<5;q++){const y1=-.12-q*.32,z1=BW.z0-q*.8;bxN(gb(G0,'stone',q%2?0xb4ada0:0xa8a196,true),-42+q*.5,-14-q*.5,WL-2.5,y1,z1-.8,z1)}
  for(let x=-150;x<150;x+=12){if(x>-44&&x<-12)continue;inst(G0,'steel',x,.45,-(BW.z0+.4),.3,.6,.3,0,0x2b2f36)}
  /* the ground of the site: pavers round the tower, gravel elsewhere */const gP=gb(G0,'paint',C.pave,false);bxN(gP,-46,46,0,.05,QUAY,31.5);for(let x=-44;x<46;x+=1.2)bxN(gb(G0,'paint',0xbdb5a6,false),x,x+.05,.05,.055,QUAY,-28);
  bxN(gb(G0,'stone',0x8f887d,false),-1500,1500,0,.05,FARQ-14,FARQ)}
 /* ---------------------------------------------------------------- the street: pavements, the bus stop, street trees, lamps */
 function street(){const gP=gb(G0,'paint',0xd9d2c4,false);bxN(gP,-160,160,0,.15,31.5,ROAD.z0);bxN(gP,-160,160,0,.15,ROAD.z1,46);bxN(gb(G0,'kerb',null,false),-160,160,0,.17,ROAD.z0-.25,ROAD.z0);bxN(gb(G0,'kerb',null,false),-160,160,0,.17,ROAD.z1,ROAD.z1+.25);
  box(G0,'road',0,.04,-(ROAD.z0+ROAD.z1)/2,3000,.08,ROAD.z1-ROAD.z0,{plain:true});
  {bxN(gb(G0,'paint',0x9d978c,false),-8,8,.15,.3,32.4,ROAD.z0);asset('bus_shelter',-2,.3,-32.9,0,1,0x5a5e63,LD);asset('sign_post',5,.3,-33.4,0,1,0x2f5f8d,LD);for(let q=0;q<4;q++)personN(-4+q*1.3,32.9,.3,LD,{stand:1,ry:0})}
  for(let x=-150;x<160;x+=12){if(!(x>-14&&x<10)&&!(x>-34&&x<-22))asset('tree_lime',x,.15,-32.8,R()*6,1,0x4f7e40,LD);asset('tree_lime',x+6,.15,-44.6,R()*6,1,0x4f7e40,LD);asset('lamp_street',x+3,.15,-34,PI/2,1,0x2b2f36,LD)}
  for(let k=0;k<14;k++)person(-140+R()*280,-(43+R()*2.5),.15,LD);const cars=['car_sedan','car_hatchback','car_estate','car_compact_ev','car_suv','van'];for(let x=-140;x<150;x+=17){asset(pick(cars),x,.08,-37.6,PI/2,1,pick([0x2b2f36,0xf2efe8,0x8a3a2a,0x3d5a6e,0x8b95a0]),LD);if(R()<.6)asset(pick(cars),x+8,.08,-40.4,-PI/2,1,pick([0x2b2f36,0xf2efe8,0x5a5e63,0x2f5f8d]),LD)}}
 /* ---------------------------------------------------------------- the town: brick houses with steep roofs north of the street, the offshore-wind port across the water */
 function context(){if(M.noCtx)return;const gC=gb(CX,'context',null,true),gW=gb(CX,'win',null,false);
  const house=(x0,x1,zN0,zN1,h)=>{bxN(gC,x0,x1,0,h,zN0,zN1);const zm=(zN0+zN1)/2;quad(gC,W(x0,h,zN0),W(x1,h,zN0),W(x1,h+4,zm),W(x0,h+4,zm),V(0,1,1));quad(gC,W(x0,h,zN1),W(x1,h,zN1),W(x1,h+4,zm),W(x0,h+4,zm),V(0,1,-1));for(let y=1.5;y<h-1;y+=3)for(let x=x0+1.2;x<x1-1;x+=2.6)bxN(gW,x,x+1.2,y,y+1.6,zN0-.05,zN0+.02)};
  for(let x=-150;x<150;x+=13)house(x,x+11.5,48,58,7+((x/13|0)%3+3)%3*1.5);for(let x=-144;x<150;x+=16)house(x,x+14,66,76,9);
  /* the wind port across the harbour: sheds, a quay crane, blades on the quay */for(let x=-260;x<260;x+=40){bxN(gC,x,x+34,0,14,FARQ-40,FARQ-12);for(let q=0;q<6;q++)quad(gC,W(x+q*5.7,14,FARQ-12),W(x+q*5.7+5.7,14,FARQ-12),W(x+q*5.7+5.7,16.5,FARQ-26),W(x+q*5.7,16.5,FARQ-26),V(0,1,1))}
  for(let q=0;q<5;q++)beam(gb(CX,'paint',0xf2efe8,false),W(-80+q*30,2,FARQ-6),W(-80+q*30+48,2,FARQ-8),V(0,1,0),2.4,.5);
  /* three wind turbines out on the far shore, turning */for(const [x,zN] of[[-180,-260],[-40,-300],[120,-270]]){beam(gb(CX,'paint',0xf2efe8,false),W(x,0,zN),W(x,92,zN),V(1,0,0),3.2,3.2);inst(CX,'paint',x,93,-zN,3,3,7,0,0xf2efe8);const g=new T.Group();g.position.copy(W(x,93,zN-4));CX.add(g);for(let b=0;b<3;b++){const bl=mesh(g,new T.BoxGeometry(2,60,.6),'paint',{use:0xf2efe8,shadow:false});bl.geometry.translate(0,30,0);bl.rotation.z=b*TAU/3}ANIM.turb.push(g)}
  asset('boat_ferry',-60,WL,-(FARQ+14),PI/2,1,0xf2efe8,LD);asset('boat_tug',40,WL,-(FARQ+10),PI/2,1,0x8a3a2a,LD)}
 /* ---------------------------------------------------------------- the fishing warehouses, kept: gabled sheds of tarred and painted boards */
 function warehouses(){for(const [x0,x1,zN0,zN1,e,r,col] of WARE){const g=gb(LD,'paint',col,true),gr=gb(LD,'roof',null,true),xm=(x0+x1)/2;bxN(g,x0,x1,0,e,zN0,zN1);for(const zN of[zN0,zN1])quad(g,W(x0,e,zN),W(x1,e,zN),W(xm,r,zN),W(xm,r,zN),V(0,0,zN===zN0?1:-1));
   quad(gr,W(x0-.4,e-.3,zN0-.4),W(x0-.4,e-.3,zN1+.4),W(xm,r+.1,zN1+.4),W(xm,r+.1,zN0-.4),V(-1,1,0));quad(gr,W(x1+.4,e-.3,zN0-.4),W(x1+.4,e-.3,zN1+.4),W(xm,r+.1,zN1+.4),W(xm,r+.1,zN0-.4),V(1,1,0));
   for(let x=x0+.3;x<x1;x+=.35)inst(LD,'paint',x,e/2,-(zN0-.03),.05,e-.2,.04,0,col^0x0a0a0a);bxN(gb(LD,'timber',0x2b2f36,false),xm-2,xm+2,0,4,zN0-.06,zN0);for(let z=zN0+1.5;z<zN1-1;z+=3)bxN(gb(LD,'win',null,false),x0-.05,x0,3,4.4,z,z+1)}}
 /* ---------------------------------------------------------------- the garden court: four wings of red-stained timber, glulam posts every 3.2 m, tall windows, sedum roofs with saw-tooth rooflights */
 function run(L,axis,c,t0,t1,s,o={}){/* a facade along x (fixed zN = c) or along z (fixed x = c); s = outward sign */const n=Math.max(1,Math.round((t1-t0)/3.2)),w=(t1-t0)/n,h=CT.h;
  const B=(g,ta,tb,y0,y1,d0,d1)=>{const a=c+s*d0,b=c+s*d1;if(axis==='x')bxN(g,ta,tb,y0,y1,Math.min(a,b),Math.max(a,b));else bxN(g,Math.min(a,b),Math.max(a,b),y0,y1,ta,tb)};
  const gT=gb(L,'timber',C.oak,true),gR=gb(L,'paint',C.redt,true),gG=gb(L,'glass',null,false,true),gZ=gb(L,'zinc',null,true);
  for(let i=0;i<=n;i++){const t=t0+i*w;B(gT,t-.12,t+.12,.15,h,-.05,.25)}
  for(let i=0;i<n;i++){const ta=t0+i*w+.12,tb=ta+w-.24,tm=(ta+tb)/2,door=(o.open||[]).some(([a,b])=>tm>a&&tm<b);
   if(door){B(gG,ta,tb,.15,3.3,.05,.09);B(gR,ta,tb,3.3,4,0,.18);const f=(axis==='x')?(t=>inst(L,'frame',t,1.7,-(c+s*.1),.06,3.1,.08,0)):(t=>inst(L,'frame',c+s*.1,1.7,-t,.08,3.1,.06,0));f(tm);continue}
   B(gR,ta,tb,.15,.7,0,.18);B(gR,ta,tb,3.3,4,0,.18);B(gG,ta,tb,.7,3.3,.05,.09);B(gb(L,'timber',C.oak,false),ta,tb,.68,.74,-.02,.3);
   /* battens on the boarded panels */for(let t=ta+.12;t<tb;t+=.24){if(axis==='x'){inst(L,'paint',t,.42,-(c+s*.2),.05,.5,.04,0,C.redt2);inst(L,'paint',t,3.65,-(c+s*.2),.05,.66,.04,0,C.redt2)}else{inst(L,'paint',c+s*.2,.42,-t,.04,.5,.05,0,C.redt2);inst(L,'paint',c+s*.2,3.65,-t,.04,.66,.05,0,C.redt2)}}
   /* a mullion and a vent sash in every window */if(axis==='x'){inst(L,'frame',tm,2,-(c+s*.1),.06,2.6,.08,0);inst(L,'frame',tm,2.75,-(c+s*.1),tb-ta,.05,.08,0)}else{inst(L,'frame',c+s*.1,2,-tm,.08,2.6,.06,0);inst(L,'frame',c+s*.1,2.75,-tm,.08,.05,tb-ta,0)}}
  B(gZ,t0-.15,t1+.15,4,h+.05,-.08,.3)}
 function court(){const L=band(0),{x0,x1,z0,z1,ix0,ix1,iz0,iz1,h}=CT;
  const WG=[[x0,x1,iz1,z1],[x0,x1,z0,iz0],[x0,ix0,iz0,iz1],[ix1,x1,iz0,iz1]];
  for(const [a,b,c,d] of WG){bxN(gb(L,'concrete',0xb4ada0,false),a,b,0,.15,c,d);bxN(gb(L,'slab',null,true),a,b,h-.35,h,c,d);bxN(gb(L,'paint',C.sedum,false),a+.3,b-.3,h,h+.1,c+.3,d-.3)}
  /* outer facades: the porch door on the street, the link door in the west */run(L,'x',z1,x0,x1,1,{open:[[13,21]]});run(L,'x',z0,x0,x1,-1);run(L,'z',x0,z0,z1,-1,{open:[[-7.2,-3.3]]});run(L,'z',x1,z0,z1,1);
  /* inner facades onto the cloister: doors to the garden on every side */run(L,'x',iz1,ix0,ix1,-1,{open:[[15,17.5]]});run(L,'x',iz0,ix0,ix1,1,{open:[[15,17.5]]});run(L,'z',ix0,iz0,iz1,1,{open:[[6.4,9.6]]});run(L,'z',ix1,iz0,iz1,-1,{open:[[6.4,9.6]]});
  /* the saw-tooth rooflights: timber slopes, glass to the north, a row along every wing */{const gS=gb(L,'paint',C.redt2,true),gG=gb(L,'glass',null,false,true);
   for(const [zA,zB] of[[z0+1.4,iz0-1.4],[iz1+1.4,z1-1.4]])for(let x=x0+1.2;x<x1-2;x+=3.2){quad(gS,W(x,h+.1,zA),W(x+2.4,h+.1,zA),W(x+2.4,h+1.5,zB),W(x,h+1.5,zB),V(0,1,1));quad(gG,W(x,h+.1,zB),W(x+2.4,h+.1,zB),W(x+2.4,h+1.5,zB),W(x,h+1.5,zB),V(0,0,-1));for(const xx of[x,x+2.4])quad(gS,W(xx,h+.1,zA),W(xx,h+.1,zB),W(xx,h+1.5,zB),W(xx,h+.1,zA),V(xx===x?-1:1,0,0))}
   for(const [xA,xB] of[[x0+1.4,ix0-1.4],[ix1+1.4,x1-1.4]])for(let zN=iz0+.6;zN<iz1-2;zN+=3.2){quad(gS,W(xA,h+.1,zN),W(xB,h+.1,zN),W(xB,h+1.5,zN+2.4),W(xA,h+1.5,zN+2.4),V(0,1,1));quad(gG,W(xA,h+.1,zN+2.4),W(xB,h+.1,zN+2.4),W(xB,h+1.5,zN+2.4),W(xA,h+1.5,zN+2.4),V(0,0,-1));for(const xx of[xA,xB])quad(gS,W(xx,h+.1,zN),W(xx,h+.1,zN+2.4),W(xx,h+1.5,zN+2.4),W(xx,h+.1,zN),V(xx===xA?-1:1,0,0))}}
  /* the porch: a woven canopy of oak laths on four posts */{const g=gb(L,'timber',C.oak,true);bxN(g,12.6,21.4,3.55,3.75,z1,z1+3.4);for(const x of[13,21])bxN(g,x-.12,x+.12,.15,3.55,z1+3,z1+3.24);for(let q=0;q<10;q++){beam(gb(L,'timber',0x8a5a2e,false),W(12.8+q*.9,3.8,z1+.1),W(13.7+q*.9,3.8,z1+3.3),V(0,1,0),.08,.06);beam(gb(L,'timber',0x8a5a2e,false),W(13.7+q*.9,3.86,z1+.1),W(12.8+q*.9,3.86,z1+3.3),V(0,1,0),.08,.06)}bxN(gb(L,'stone',0xb4ada0,false),12.6,21.4,0,.17,z1,z1+3.4)}}
 /* ---------------------------------------------------------------- inside the court: consulting rooms on the outside, a wide corridor with seats on the garden side */
 function courtInside(){const L=band(0),{x0,x1,z0,z1,ix0,ix1,iz0,iz1,h}=CT,gP=gb(L,'partition',null,false),gGl=gb(L,'glass',null,false,false),y=.15;
  /* north wing: GP rooms on the street side, the entrance hall in the middle */doorWall(L,'x',20,x0+.3,13,1,x0);doorWall(L,'x',20,21,x1-.3,1,x0);for(let x=x0+3.2;x<x1-.5;x+=3.2)if(x<12.8||x>21.2)bxN(gP,x-.06,x+.06,y,h-.4,20,z1-.3);
  for(let x=x0;x<x1-1;x+=3.2){if(x>12&&x<21)continue;const cx=x+1.6;furn2(L,'consult',cx,24.2,y,PI);furn2(L,'couch',cx,21.2,y,PI/2);furn2(L,'sink',x+.5,22.6,y,PI/2);inst(L,'lamp',cx,h-.6,-23,.5,.1,.5,0);if(R()<.6)personN(cx,23,y,L,{stand:1})}
  furn2(L,'recep',17,22.8,y,PI);for(let q=0;q<3;q++)furn2(L,'wait',14.5+q*2.6,18,y,0);bxN(gb(L,'timber',null,false),13.2,20.8,y,y+.02,20,z1);for(let q=0;q<6;q++)personN(14+R()*6,18+R()*6,y,L,{});
  /* south wing: treatment rooms and minor surgery on the meadow side */doorWall(L,'x',-4,x0+.3,x1-.3,-1,x0);for(let x=x0+3.2;x<x1-.5;x+=3.2)bxN(gP,x-.06,x+.06,y,h-.4,z0+.3,-4);
  for(let x=x0;x<x1-1;x+=3.2){const cx=x+1.6;if(x>20&&x<27){furn2(L,'couch',cx,-7,y,0);inst(L,'lamp',cx,3.3,7,.8,.2,.8,0)}else{furn2(L,'consult',cx,-8.4,y,0);furn2(L,'couch',cx,-5.2,y,PI/2)}furn2(L,'sink',x+.5,-6.4,y,PI/2);inst(L,'lamp',cx,h-.6,7,.5,.1,.5,0)}
  /* west wing: staff room, records, offices */doorWall(L,'z',0,iz0,iz1,-1,iz0);for(let zN=iz0+3.2;zN<iz1;zN+=3.2)bxN(gP,x0+.3,0,y,h-.4,zN-.06,zN+.06);for(let zN=iz0;zN<iz1-1;zN+=3.2){furn(L,zN<4?'table':'desk',-3,zN+1.6,y,PI/2);furn(L,'shelf',x0+.5,zN+1.6,y,PI/2)}
  /* east wing: the physiotherapy hall, open, wall bars, mats, machines */for(let q=0;q<4;q++)furn2(L,'treadmill',36,iz0+1.5+q*3.4,y,0);for(let q=0;q<3;q++)furn2(L,'bikeX',33,iz0+2+q*4.5,y,0);for(let q=0;q<4;q++)furn2(L,'mat',30.6,iz0+2+q*3.6,y,PI/2);furn2(L,'bars',x1-.4,iz0+8,y,PI/2);for(let q=0;q<5;q++)personN(30+R()*6,iz0+2+R()*12,y,L,{stand:1});
  /* corridor seats along the garden glass, pendants */for(let x=x0+2;x<x1-2;x+=6.4){inst(L,'timber',x,.6,-(iz1+1),1.8,.45,.5,0,null);inst(L,'timber',x,.6,-(iz0-1),1.8,.45,.5,0,null)}for(let x=x0+1.6;x<x1;x+=3.2){inst(L,'lamp',x,h-.7,-(iz1+2),.35,.12,.35,0);inst(L,'lamp',x,h-.7,-(iz0-2),.35,.12,.35,0)}
  for(let k=0;k<10;k++)personN(x0+2+R()*(x1-x0-4),R()<.5?iz1+2:iz0-2,y,L,{})}
 /* ---------------------------------------------------------------- the healing garden: a deep cloister, a rain pool with stepping stones, six cherries, herb beds, the tea pavilion */
 function garden(){const L=band(0),{ix0,ix1,iz0,iz1}=CT,cx=(ix0+ix1)/2-1,cz=(iz0+iz1)/2;
  bxN(gb(L,'lawn',null,false),ix0,ix1,.05,.12,iz0,iz1);
  /* the cloister: oak columns every two metres, a deep timber eave with a zinc edge, gravel underfoot, honeysuckle */{const gT=gb(L,'timber',C.oak,true),gZ=gb(L,'zinc',null,false),gG=gb(L,'paint',C.gravel,false),d=2.4;
   bxN(gG,ix0,ix1,.12,.16,iz0,iz0+d);bxN(gG,ix0,ix1,.12,.16,iz1-d,iz1);bxN(gG,ix0,ix0+d,.12,.16,iz0+d,iz1-d);bxN(gG,ix1-d,ix1,.12,.16,iz0+d,iz1-d);
   bxN(gT,ix0,ix1,3.25,3.5,iz0,iz0+d+.2);bxN(gT,ix0,ix1,3.25,3.5,iz1-d-.2,iz1);bxN(gT,ix0,ix0+d+.2,3.25,3.5,iz0+d,iz1-d);bxN(gT,ix1-d-.2,ix1,3.25,3.5,iz0+d,iz1-d);
   for(const [a,b,c,e] of[[ix0,ix1,iz0+d+.1,iz0+d+.25],[ix0,ix1,iz1-d-.25,iz1-d-.1]])bxN(gZ,a,b,3.2,3.55,c,e);for(const [a,b] of[[ix0+d+.1,ix0+d+.25],[ix1-d-.25,ix1-d-.1]])bxN(gZ,a,b,3.2,3.55,iz0+d,iz1-d);
   for(let x=ix0+d;x<=ix1-d+.01;x+=2)for(const zN of[iz0+d,iz1-d]){bxN(gT,x-.1,x+.1,.16,3.25,zN-.1,zN+.1);if(((x*3)|0)%3===0)inst(L,'canopy',x,1.6,-zN,.35,1.4,.35,0,0x5f8a45)}for(let zN=iz0+d+2;zN<iz1-d;zN+=2)for(const x of[ix0+d,ix1-d]){bxN(gT,x-.1,x+.1,.16,3.25,zN-.1,zN+.1);if(((zN*3)|0)%3===0)inst(L,'canopy',x,1.6,-zN,.35,1.4,.35,0,0x5f8a45)}
   for(let x=ix0+.5;x<ix1;x+=.6){inst(L,'timber',x,3.2,-(iz0+d/2),.06,.1,d,0,0x8a5a2e);inst(L,'timber',x,3.2,-(iz1-d/2),.06,.1,d,0,0x8a5a2e)}}
  /* the rain pool: still water in a stone rim, stepping stones across */{const rp=3.6;const wg=new T.CircleGeometry(rp,40);wg.rotateX(-PI/2);const wm=mesh(L,wg,'paint',{use:0x5f8f9a,shadow:false});wm.position.copy(W(cx,.1,cz));annulus(gb(L,'stone',0xb4ada0,true),cx,cz,rp,rp+.45,.3,.3,40);
   for(let q=0;q<7;q++){const t=q/6,x=cx-rp-.2+t*(2*rp+.4),zN=cz-.6+Math.sin(t*PI)*1.2;annulus(gb(L,'stone',0xc9bfae,false),x,zN,0,.38,.18,.1,10)}for(let q=0;q<5;q++){const a=q*1.3;inst(L,'canopy',cx+(rp-.4)*Math.cos(a),.35,-(cz+(rp-.4)*Math.sin(a)),.4,.5,.4,0,0x6f8a3f)}}
  /* gravel paths from the four doors to the pool */const gG=gb(L,'paint',C.gravel,false);bxN(gG,15,17.5,.12,.15,iz0+2.4,cz-3.6);bxN(gG,15,17.5,.12,.15,cz+3.6,iz1-2.4);bxN(gG,ix0+2.4,cx-3.6,.12,.15,6.4,9.6);bxN(gG,cx+3.6,ix1-2.4,.12,.15,6.4,9.6);
  /* six cherries, herb beds of lavender and thyme, benches */for(const [x,zN] of[[7.5,3.4],[9,12.6],[20.5,3.2],[24.5,12.8],[25,4.6],[6.6,10]])asset('tree_cherry',x,.12,-zN,R()*6,.75,0xe8b2c4,L);
  for(const [x,zN,w,d] of[[19.6,11.2,3,1],[8,5.4,1,3],[22.5,5.4,1,3.2]]){bxN(gb(L,'timber',0x8a5a2e,true),x-w/2,x+w/2,.12,.55,zN-d/2,zN+d/2);for(let q=0;q<Math.round(w*d*3);q++)inst(L,'canopy',x-w/2+.2+R()*(w-.4),.75,-(zN-d/2+.2+R()*(d-.4)),.22,.25,.22,0,R()<.5?0x8a7bb0:0x7a9a5a)}
  for(const [x,zN,ry] of[[11,6.4,0],[21,9.8,PI],[13.8,13.4,PI/2]])asset('bench_timber',x,.12,-zN,ry,1,0xb37b4a,L);for(let q=0;q<6;q++)personN(6+R()*20,3+R()*10,.12,L,{sit:q%2})
  /* the tea pavilion: eight oak posts on a round deck, a cone of shingles, a ring bench */{const px=10.2,pz=12,pr=1.9,gT=gb(L,'timber',C.oak,true);annulus(gb(L,'timber',0x8a5a2e,true),px,pz,0,pr+.4,.35,.23,16);for(let q=0;q<8;q++){const a=q/8*TAU,p=PN(px,pz,a,pr,.35);bxN(gT,p.x-.09,p.x+.09,.35,2.75,-p.z-.09,-p.z+.09)}ringBeam(gT,px,pz,pr,2.8,8,.16,.2);
   lathe(gb(L,'paint',C.redt2,true),px,2.85,-pz,[[pr+.7,0],[pr*.7,.6],[.35,1.4],[.08,1.7],[.08,2.1]],16);annulus(gb(L,'timber',C.oak,false),px,pz,pr-.7,pr-.2,.8,.06,16);personN(px+.6,pz,.35,L,{sit:1})}}
 /* ---------------------------------------------------------------- the glass link: oak frames, glass walls and roof, from the tower's base into the court */
 function link(){const L=band(0),{x0,x1,z0,z1}=LINK,gT=gb(L,'timber',C.oak,true),gG=gb(L,'glass',null,false,false);bxN(gb(L,'stone',0xb4ada0,false),x0-1,x1,0,.15,z0,z1);
  for(let x=x0-.6;x<=x1;x+=1.2){for(const zN of[z0,z1])bxN(gT,x-.07,x+.07,.15,3.7,zN-.07,zN+.07);bxN(gT,x-.07,x+.07,3.6,3.8,z0,z1)}for(const zN of[z0,z1])bxN(gG,x0-.6,x1,.15,3.6,zN-.02,zN+.02);bxN(gG,x0-.6,x1,3.8,3.84,z0,z1);bxN(gb(L,'zinc',null,false),x0-.7,x1+.1,3.84,3.95,z0-.15,z1+.15);personN(-9,-5.2,.15,L,{})}
 /* ---------------------------------------------------------------- the lighthouse: a timber ring base with a roof garden; six floors stepping in, glass behind a woven net of oak laths */
 function tower(){const T2=TWR,cx=T2.x,cz=T2.z,R0=T2.base,H0=T2.bh,L0=band(0),L1=band(1);
  /* the base ring: glass between deep oak fins, a timber fascia, the roof slab and its garden */annulus(gb(L0,'concrete',0xb4ada0,false),cx,cz,0,R0,.15,.15,60);tube(gb(L0,'glass',null,false,true),cx,cz,R0-.3,.15,H0-.5,60);
  for(let q=0;q<72;q++){const a=q/72*TAU;beam(gb(L0,'timber',C.oak,true),PN(cx,cz,a,R0-.05,.15),PN(cx,cz,a,R0-.05,H0-.5),V(Math.cos(a),0,-Math.sin(a)),.14,.55)}
  annulus(gb(L1,'concrete',null,true),cx,cz,T2.core,R0+.3,H0,.5,60);tube(gb(L1,'timber',0x8a5a2e,true),cx,cz,R0+.31,H0-.5,H0+.15,60);tube(gb(L1,'balu',null,false),cx,cz,R0+.1,H0,H0+1.1,60);ringBeam(gb(L1,'steel',C.steel,false),cx,cz,R0+.1,H0+1.1,60,.06,.06);
  annulus(gb(L1,'lawn',null,false),cx,cz,rT(0)+2.4,R0-1.4,H0+.12,.12,48);annulus(gb(L1,'paint',C.gravel,false),cx,cz,rT(0)+.4,rT(0)+2.4,H0+.06,.06,48);annulus(gb(L1,'paint',C.gravel,false),cx,cz,R0-1.4,R0-.1,H0+.06,.06,48);
  /* beds and seats on the roof garden */for(let q=0;q<12;q++){const a=q/12*TAU+.2,p=PN(cx,cz,a,R0-3.2,H0);if(q%3===0){asset('tree_street_young',p.x,H0+.12,p.z,R()*6,.8,0x5f8a45,L1);continue}for(let s=0;s<5;s++){const pp=PN(cx,cz,a+(s-2)*.05,R0-3.2+(s%2)*.6,H0);inst(L1,'canopy',pp.x,H0+.5,pp.z,.35,.4,.35,0,[0x8a7bb0,0xc4532f,0x7a9a5a,0xe9c25a][(q+s)%4])}const b=PN(cx,cz,a+.12,R0-5,H0);inst(L1,'timber',b.x,H0+.55,b.z,1.6,.08,.45,a+PI/2,null)}
  for(let q=0;q<8;q++){const a=R()*TAU,p=PN(cx,cz,a,R0-4.5,H0);personN(p.x,-p.z,H0+.12,L1,{sit:R()<.4})}
  /* the floors: slabs, glass, mullions, rings, the core */for(let f=0;f<T2.f;f++){const y=H0+f*FH,r=rT(f),L=band(1+f);if(f>0)annulus(gb(L,'concrete',null,true),cx,cz,T2.core,r+.2,y,.35,48);tube(gb(L,'paint',C.white,false),cx,cz,r+.21,y-.35,y,48);
   tube(gb(L,'glass',null,false,true),cx,cz,r,y+(f?0:.12),y+FH-.35,48);const nm=Math.round(TAU*r/1.4);for(let q=0;q<nm;q++){const p=PN(cx,cz,q/nm*TAU,r+.03,y+FH/2-.15);inst(L,'frame',p.x,p.y,p.z,.06,FH-.4,.08,q/nm*TAU)}
   /* the net: two families of oak laths crossing, rings top and bottom */const rn=r+.32,nd=28,da=TAU/nd;for(let q=0;q<nd;q++)for(const s of[1,-1]){const a=q*da,b=a+s*da,m=(a+b)/2;beam(gb(L,'timber',C.oak,false,true),PN(cx,cz,a,rn,y+.05),PN(cx,cz,b,rn,y+FH-.4),V(Math.cos(m),0,-Math.sin(m)),.11,.16)}ringBeam(gb(L,'timber',0x8a5a2e,false,true),cx,cz,rn,y+.05,nd*2,.14,.14);ringBeam(gb(L,'timber',0x8a5a2e,false,true),cx,cz,rn,y+FH-.4,nd*2,.14,.14);
   for(let q=0;q<8;q++){const a=q/8*TAU;beam(gb(L,'steel',C.steel,false,true),PN(cx,cz,a,r+.2,y+.05),PN(cx,cz,a,rn,y+.05),V(0,1,0),.06,.06)}
   tube(gb(L,'concrete',0xb4ada0,true),cx,cz,T2.core,y,y+FH,24)}
  tube(gb(L0,'concrete',0xb4ada0,true),cx,cz,T2.core,.15,H0,24);annulus(gb(band(7),'concrete',null,true),cx,cz,0,rT(T2.f-1)+.2,TOP,.4,48);tube(gb(band(7),'paint',C.white,false),cx,cz,rT(T2.f-1)+.21,TOP-.4,TOP,48)}
 /* ---------------------------------------------------------------- inside the lighthouse: the café, reception, waiting and the pharmacy in the base; six rooms a floor above */
 function towerInside(){const T2=TWR,cx=T2.x,cz=T2.z,L0=band(0),y=.15;
  /* the café on the harbour side */for(let q=0;q<9;q++){const a=-PI/2+(q-4)*.24,p=PN(cx,cz,a,10.6,y);furn(L0,'table',p.x,-p.z,y,a)}{const g=gb(L0,'timber',null,true);for(let q=0;q<10;q++){const a=-PI/2+(q-5)*.13;const p=PN(cx,cz,a,5.2,y);bxN(g,p.x-.45,p.x+.45,y,1.05,-p.z-.45,-p.z+.45)}}
  /* reception towards the lime walk, waiting sofas, the pharmacy wall */{const a=.55,p=PN(cx,cz,a,7,y);furn2(L0,'recep',p.x,-p.z,y,Math.atan2(-Math.cos(a),Math.sin(a)))}for(let q=0;q<6;q++){const a=PI*.75+q*.22,p=PN(cx,cz,a,9.5,y);furn2(L0,'wait',p.x,-p.z,y,Math.atan2(-Math.cos(a),Math.sin(a)))}
  for(let q=0;q<8;q++){const a=PI*1.1+q*.1,p=PN(cx,cz,a,R0in(),y);furn(L0,'shelf',p.x,-p.z,y,Math.atan2(-Math.cos(a),Math.sin(a)))}function R0in(){return T2.base-1}
  for(let q=0;q<26;q++){const a=R()*TAU,r=4+R()*9,p=PN(cx,cz,a,r,y);personN(p.x,-p.z,y,L0,{stand:R()<.5})}for(let q=0;q<10;q++){const p=PN(cx,cz,q/10*TAU,7.5,3.6);inst(L0,'lamp',p.x,p.y,p.z,.6,.12,.6,0)}
  /* the floors: six consulting rooms round a ring corridor, a waiting nook by the lift */for(let f=0;f<T2.f;f++){const yy=T2.bh+f*FH+.02,r=rT(f),L=band(1+f),ri=T2.core+1.6;for(let q=0;q<6;q++){const a=q/6*TAU+f*.3;beam(gb(L,'partition',null,false),PN(cx,cz,a,ri,yy+1.8),PN(cx,cz,a,r-.12,yy+1.8),V(0,1,0),.12,3.6)}tube(gb(L,'partition',null,false),cx,cz,ri,yy,yy+3.6,24);
   for(let q=0;q<6;q++){const am=q/6*TAU+f*.3+PI/6,rm=(ri+r)/2+.3,face=Math.atan2(-Math.cos(am),Math.sin(am)),p=PN(cx,cz,am,rm,yy);if(f===T2.f-1&&q<2){furn(L,'table',p.x,-p.z,yy,face);continue}furn2(L,'consult',p.x,-p.z,yy,face+PI);const p2=PN(cx,cz,am+.3,rm-.6,yy);furn2(L,'couch',p2.x,-p2.z,yy,face+PI/2);const lp=PN(cx,cz,am,rm,yy+FH-.8);inst(L,'lamp',lp.x,lp.y,lp.z,.45,.1,.45,0);if(R()<.6)personN(p.x,-p.z,yy,L,{stand:1})}}}
 /* ---------------------------------------------------------------- the spiral garden: a planted ramp winding twice round the tower, from the roof garden to the sixth floor */
 function spiral(){const T2=TWR,cx=T2.x,cz=T2.z,NS=192,TT=4*PI,y0=T2.bh+.12,y1=TOP-FH+.1,rin=y=>T2.r+.85-(y-T2.bh)/FH*T2.step,w=1.9;
  for(let i=0;i<NS;i++){const t0=i/NS,t1=(i+1)/NS,a0=-PI/2+t0*TT,a1=-PI/2+t1*TT,ya=y0+t0*(y1-y0),yb=y0+t1*(y1-y0),ra=rin(ya),rb=rin(yb),L=byY(ya+.1);
   const g=gb(L,'concrete',null,true),P=(a,r,y)=>PN(cx,cz,a,r,y);quad(g,P(a0,ra,ya),P(a1,rb,yb),P(a1,rb+w,yb),P(a0,ra+w,ya),V(0,1,0));quad(g,P(a0,ra,ya-.3),P(a1,rb,yb-.3),P(a1,rb+w,yb-.3),P(a0,ra+w,ya-.3),V(0,-1,0));quad(g,P(a0,ra+w,ya),P(a1,rb+w,yb),P(a1,rb+w,yb-.3),P(a0,ra+w,ya-.3),V(Math.cos(a0),0,-Math.sin(a0)));
   quad(gb(L,'timber',0x8a5a2e,false),P(a0,ra+.65,ya+.01),P(a1,rb+.65,yb+.01),P(a1,rb+w-.05,yb+.01),P(a0,ra+w-.05,ya+.01),V(0,1,0));
   /* the planter on the inner edge, the rail on the outer */const gp=gb(L,'paint',0x9d978c,false);quad(gp,P(a0,ra+.6,ya),P(a1,rb+.6,yb),P(a1,rb+.6,yb+.55),P(a0,ra+.6,ya+.55),V(Math.cos(a0),0,-Math.sin(a0)));quad(gb(L,'lawn',null,false),P(a0,ra,ya+.5),P(a1,rb,yb+.5),P(a1,rb+.6,yb+.5),P(a0,ra+.6,ya+.5),V(0,1,0));
   if(i%2===0){const p=P(a0,ra+.3,ya+.75);inst(L,'canopy',p.x,p.y,p.z,.32,.45,.32,0,[0x5f8a45,0x8a7bb0,0x7a9a5a,0xc4532f,0x6f8a3f][i%5])}if(i%3===0){const p=P(a0,ra+w-.06,ya+.55);inst(L,'steel',p.x,p.y,p.z,.04,1.1,.04,0,C.steel)}
   beam(gb(L,'steel',C.steel,false),P(a0,ra+w-.06,ya+1.1),P(a1,rb+w-.06,yb+1.1),V(0,1,0),.05,.05);quad(gb(L,'balu',null,false),P(a0,ra+w-.06,ya+.05),P(a1,rb+w-.06,yb+.05),P(a1,rb+w-.06,yb+1.05),P(a0,ra+w-.06,ya+1.05),V(Math.cos(a0),0,-Math.sin(a0)));
   if(i%12===0){const p=P(a0,ra+.3,ya+.5);asset('tree_street_young',p.x,p.y,p.z,R()*6,.55,0x5f8a45,L)}if(i%8===4){const p=P(a0,ra+1.3,ya);beam(gb(L,'steel',C.steel,false),P(a0,ra-.6,ya-.3),P(a0,ra+w,ya-.3),V(0,1,0),.12,.25);if(R()<.7)person(p.x,p.z,ya+.02,L,{ry:-a0})}}}
 /* ---------------------------------------------------------------- the lantern: a gallery, a glass drum with bronze mullions, the zinc cap, and the light that turns */
 function lantern(){const T2=TWR,cx=T2.x,cz=T2.z,y=TOP,L=band(7),rl=T2.lan;annulus(gb(L,'timber',0x8a5a2e,false),cx,cz,rl,rl+2.2,y+.06,.06,40);tube(gb(L,'balu',null,false),cx,cz,rl+2.1,y,y+1.1,40);ringBeam(gb(L,'steel',C.steel,false),cx,cz,rl+2.1,y+1.1,40,.06,.06);
  tube(gb(L,'glass',null,false,false),cx,cz,rl,y,y+4,32);for(let q=0;q<16;q++){const a=q/16*TAU,p=PN(cx,cz,a,rl+.03,y+2);inst(L,'steel',p.x,p.y,p.z,.08,4,.08,a,0x6b5a3a)}ringBeam(gb(L,'steel',0x6b5a3a,false),cx,cz,rl+.03,y+.1,32,.12,.2);ringBeam(gb(L,'steel',0x6b5a3a,false),cx,cz,rl+.03,y+4,32,.12,.25);
  lathe(gb(L,'zinc',null,true),cx,y+4,-cz,[[rl+.7,0],[rl+.5,.3],[rl*.6,1.6],[.5,2.8],[.2,3.2],[.2,4.6]],28);lathe(gb(L,'steel',0x6b5a3a,false),cx,y+8.4,-cz,[[.35,0],[.35,.35],[0,.7]],10);
  /* the lamp, its lens, and the beam that sweeps the harbour */const g=new T.Group();g.position.copy(W(cx,y+2.1,cz));L.add(g);mesh(g,new T.CylinderGeometry(.6,.6,1.2,16),'lamp',{shadow:false});
  const bm=new T.MeshBasicMaterial({color:0xfff1c0,transparent:true,opacity:.0,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending});for(const s of[0,PI]){const cg=new T.ConeGeometry(7,110,20,1,true);cg.translate(0,-55,0);cg.rotateZ(PI/2);const c=new T.Mesh(cg,bm);c.rotation.y=s;c.castShadow=false;g.add(c)}ANIM.beam={g,bm}}
 /* ---------------------------------------------------------------- the car park in a grove: 40 bays of permeable pavers, rain gardens between the rows, birch and rowan, a PV canopy over the accessible bays */
 function parking(){const P=PARK,L=G0,gA=gb(L,'paint',0x9d978c,false);bxN(gA,P.x0,P.x1,.05,.09,P.z0,P.z1);bxN(gA,-31,-25,.05,.09,P.z1,ROAD.z0);
  const rows=[[6.5,11.5,PI/2],[14,19,-PI/2],[19,24,PI/2],[26.4,31,-PI/2]],cars=['car_sedan','car_hatchback','car_estate','car_compact_ev','car_suv','car_taxi'];
  for(const [z0,z1,ry] of rows){for(let x=P.x0+1;x<=P.x1-1.2;x+=2.6)bxN(gb(L,'paint',0xf2efe8,false),x-.06,x+.06,.09,.1,z0,z1);for(let x=P.x0+2.3;x<P.x1-1;x+=2.6)if(R()<.72)asset(pick(cars),x,.09,-(z0+z1)/2,ry,1,pick([0x2b2f36,0xf2efe8,0x8a3a2a,0x3d5a6e,0x8b95a0,0x5a5e63]),LD)}
  /* rain gardens: sunken beds of iris and rush, birch and rowan, kerbs with gaps */for(const zc of[12.7,25.2]){bxN(gb(L,'paint',0x6d7f6a,false),P.x0+1,P.x1-1,.02,.06,zc-1.2,zc+1.2);bxN(gb(L,'kerb',null,false),P.x0+1,P.x1-1,.09,.22,zc-1.3,zc-1.2);bxN(gb(L,'kerb',null,false),P.x0+1,P.x1-1,.09,.22,zc+1.2,zc+1.3);
   for(let x=P.x0+2;x<P.x1-1.4;x+=1.3)asset(R()<.5?'reeds_clump':'grass_tuft',x+R()*.4,.06,-(zc+(R()-.5)*1.4),R()*6,.9,0x6f8a3f,LD);for(let x=P.x0+3;x<P.x1-1;x+=6.2)asset(R()<.6?'tree_birch':'tree_maple',x,.06,-zc,R()*6,.85,0x7f9a4a,LD)}
  /* the accessible bays along the walk, under a canopy of PV on oak posts, chargers at every second bay */{const gB=gb(L,'paint',0x4f7fa8,false);for(let zN=-2;zN<30;zN+=3.6){bxN(gB,-15.8,-12.4,.09,.1,zN+.1,zN+3.5);inst(L,'paint',-14.1,.1,-(zN+1.8),1.1,.01,1.1,0,0xf2efe8);if(R()<.7)asset(pick(cars),-14.1,.09,-(zN+1.8),PI/2,1,pick([0x2b2f36,0xf2efe8,0x8b95a0]),LD);if(((zN+2)/3.6|0)%2===0)inst(L,'paint',-15.95,.8,-(zN+1.8),.2,1.4,.35,0,0x3f7f8a)}
   const gT=gb(L,'timber',C.oak,true);for(let zN=-2;zN<=30;zN+=6.4){bxN(gT,-16.05,-15.85,.09,2.9,zN-.1,zN+.1);beam(gT,W(-15.95,2.9,zN),W(-12,3.2,zN),V(0,1,0),.18,.3)}beam(gT,W(-15.95,2.95,-2),W(-15.95,2.95,30),V(0,1,0),.2,.3);for(let zN=-1.8;zN<30;zN+=1.06)inst(L,'pv',-13.9,3.18,-zN,4,.05,1,0,null,-.08)}
  /* bikes under a timber roof by the walk, the drive in from the street */{const g=gb(L,'timber',C.oak,true);bxN(g,-6,4,2.5,2.7,28.4,31.2);for(const x of[-5.8,-1,3.8])bxN(g,x-.08,x+.08,.15,2.5,28.6,28.76);bxN(gb(L,'zinc',null,false),-6.1,4.1,2.7,2.78,28.3,31.3);for(let x=-5.4;x<3.6;x+=.7)asset('bicycle',x,.15,-29.8,0,1,pick([0x2b2f36,0x8a3a2a,0x2f5f8d,0x3f5e3c,0xe9e4da]),LD)}
  for(let k=0;k<12;k++)personN(P.x0+2+R()*(P.x1-P.x0-4),R()<.5?16.5:22,.09,LD,{})}
 /* ---------------------------------------------------------------- the landscape: the lime walk, the meadow and its loop, therapy beds, the dune edge, the hedge, benches, lamps */
 function landscape(){const L=G0,S=SPINE;
  /* the lime walk: pale pavers, twelve limes a side in grates, benches and lamps */bxN(gb(L,'stone',0xd9d0bf,false),S.x0,S.x1,.05,.12,0,31.5);for(let zN=2.5;zN<31;zN+=4.5){for(const x of[S.x0-1.6,S.x1+1.6]){asset('tree_lime',x,.12,-zN,R()*6,.9,0x4f7e40,LD);asset('tree_grate',x,.12,-zN,0,1,0x2b2f36,LD)}if(((zN/4.5)|0)%2)asset('bench_timber',S.x0+.4,.12,-(zN+2.2),PI/2,1,0xb37b4a,LD);else asset('lamp_park',S.x1-.3,.12,-(zN+2.2),0,1,0x2b2f36,LD)}
  for(let k=0;k<16;k++)personN(S.x0+.6+R()*2.8,1+R()*29,.12,LD,{});
  /* the forecourt of the tower: granite setts, a drinking fountain */annulus(gb(L,'stone',0xb4ada0,false),TWR.x,TWR.z,TWR.base+.3,TWR.base+3.2,.1,.05,60);asset('drinking_fountain',-12,.12,1,0,1,0x5a5e63,LD);
  /* the meadow: clover and yarrow, mown paths, a walking loop, wild flowers */const C0=CT;bxN(gb(L,'lawn',null,false),C0.x0,46,.05,.12,QUAY+4.5,C0.z0-1);for(let q=0;q<160;q++){const x=C0.x0+R()*(46-C0.x0),zN=QUAY+4.6+R()*(C0.z0-1-QUAY-4.6);if(Math.hypot(x-18,zN+18)<7.6&&Math.hypot(x-18,zN+18)>6.4)continue;asset(R()<.55?'wildflowers':'grass_tuft',x,.12,-zN,R()*6,1,0x8a9a5c,LD)}
  {const g=gb(L,'paint',C.gravel,false);for(let q=0;q<48;q++){const a=q/48*TAU,b=(q+1)/48*TAU;beam(g,W(18+7*Math.cos(a),.14,-18+7*Math.sin(a)),W(18+7*Math.cos(b),.14,-18+7*Math.sin(b)),V(0,1,0),1.4,.03)}bxN(g,16.6,18,.12,.15,-11,-12.5)}
  for(const [x,zN] of[[6,-13],[11.5,-11.5],[17,-13],[22.5,-11.5],[28,-13],[33.5,-11.5],[39,-13]])asset(R()<.5?'tree_cherry':'tree_birch',x,.12,-zN,R()*6,.8,0xe8b2c4,LD);
  /* raised therapy beds at wheelchair height, timber seats between */for(let k=0;k<5;k++){const x=2+k*4.5;bxN(gb(L,'timber',0x8a5a2e,true),x,x+3,.12,.82,-26.5,-24.5);for(let q=0;q<7;q++)inst(L,'canopy',x+.3+R()*2.4,1.05,-(-26.3+R()*1.6),.25,.3,.25,0,[0x8a7bb0,0x7a9a5a,0xe9c25a,0xc4532f][q%4]);personN(x+1.5,-23.6,.12,LD,{stand:1,ry:PI})}
  /* the dune edge on the quay: sand, marram, sea kale, sea buckthorn */bxN(gb(L,'paint',0xd9cf9a,false),C0.x0,46,.05,.1,QUAY,QUAY+4.5);for(let x=C0.x0+.5;x<46;x+=.9)asset(R()<.6?'grass_tuft':'reeds_clump',x+R()*.4,.1,-(QUAY+.6+R()*3.4),R()*6,1.1,0xa89a5a,LD);for(let x=C0.x0+2;x<46;x+=5)asset('shrub_round',x,.1,-(QUAY+3.6),R()*6,.9,0x8a9a5c,LD);
  for(let zN=QUAY+1;zN<30;zN+=1.6)asset('hedge_unit',44.4,.06,-zN,PI/2,1,0x6f8f4a,LD);
  /* round the base: planting at the north door, lamps and benches on the boardwalk */for(const [x,zN] of[[-44,4],[-40,2.6],[-18,1.2],[-44,-26],[-15,-28]])asset('tree_birch',x,.06,-zN,R()*6,.9,0x7f9a4a,LD);for(let x=-150;x<150;x+=9){asset('lamp_bollard',x,.08,-(BW.z1-.3),0,1,0x2b2f36,LD);if(((x/9)|0)%2)asset('bench_timber',x+4.5,.08,-(BW.z0+1),PI,1,0xb37b4a,LD)}
  for(let k=0;k<22;k++)personN(-120+R()*240,BW.z0+.6+R()*3.4,.08,LD,{});for(let q=0;q<10;q++)personN(-40+q*2.6,BW.z0-.4-(q%3)*.8,-.12-(q%3)*.32,LD,{sit:1,ry:0})}
 /* ---------------------------------------------------------------- detail pass for walking through: doors into every room, finishes, signage, the street, the car park, the harbour edge */
 function doorWall(L,axis,c,t0,t1,s,grid){const h=CT.h-.4,y=.15,gP=gb(L,'partition',null,false),gF=gb(L,'timber',C.oak,false),doors=[];for(let t=grid;t<t1;t+=3.2){const a=t+2,b=t+3;if(a>t0+.2&&b<t1-.2)doors.push([a,b])}
  const seg=(a,b,y0,y1)=>{if(b-a<.01)return;if(axis==='x')bxN(gP,a,b,y0,y1,c-.06,c+.06);else bxN(gP,c-.06,c+.06,y0,y1,a,b)};let p=t0;for(const [a,b] of doors){seg(p,a,y,h);seg(a,b,2.25,h);p=b}seg(p,t1,y,h);
  for(const [a,b] of doors){const th=1.05;if(axis==='x'){const hx=a,dir=[Math.cos(th),-s*Math.sin(th)];inst(L,'timber',hx+.45*dir[0],1.2,-c+.45*dir[1],.9,2.08,.045,s*th,0xd9b07a);inst(L,'steel',hx+.85*dir[0],1.05,-c+.85*dir[1],.12,.03,.1,s*th,0x8b95a0);
    for(const x of[a,b])bxN(gF,x-.03,x+.03,y,2.25,c-.09,c+.09);bxN(gF,a,b,2.22,2.28,c-.09,c+.09);inst(L,'paint',b+.25,1.55,-(c+(-s)*.08),.22,.16,.02,0,0x2f5f8d)}
   else{const dir=[s*Math.sin(th),-Math.cos(th)];inst(L,'timber',c+.45*dir[0],1.2,-a+.45*dir[1],.9,2.08,.045,Math.atan2(Math.cos(th),s*Math.sin(th)),0xd9b07a);for(const z of[a,b])bxN(gF,c-.09,c+.09,y,2.25,z-.03,z+.03);bxN(gF,c-.09,c+.09,2.22,2.28,a,b);inst(L,'paint',c+(-s)*.08,1.55,-(b+.25),.02,.16,.22,0,0x2f5f8d)}}}
 function letters(par,str,O,u,h,col,nrm){const F={A:".###.|#...#|#...#|#####|#...#|#...#|#...#",B:"####.|#...#|#...#|####.|#...#|#...#|####.",C:".###.|#...#|#....|#....|#....|#...#|.###.",D:"####.|#...#|#...#|#...#|#...#|#...#|####.",E:"#####|#....|#....|####.|#....|#....|#####",H:"#...#|#...#|#...#|#####|#...#|#...#|#...#",I:".###.|..#..|..#..|..#..|..#..|..#..|.###.",K:"#...#|#..#.|#.#..|##...|#.#..|#..#.|#...#",L:"#....|#....|#....|#....|#....|#....|#####",N:"#...#|##..#|#.#.#|#..##|#...#|#...#|#...#",O:".###.|#...#|#...#|#...#|#...#|#...#|.###.",P:"####.|#...#|#...#|####.|#....|#....|#....",R:"####.|#...#|#...#|####.|#.#..|#..#.|#...#",S:".####|#....|#....|.###.|....#|....#|####.",T:"#####|..#..|..#..|..#..|..#..|..#..|..#..",U:"#...#|#...#|#...#|#...#|#...#|#...#|.###.",V:"#...#|#...#|#...#|#...#|.#.#.|.#.#.|..#..",F:"#####|#....|#....|####.|#....|#....|#....",G:".###.|#...#|#....|#.###|#...#|#...#|.###.",Y:"#...#|#...#|.#.#.|..#..|..#..|..#..|..#..",M:"#...#|##.##|#.#.#|#.#.#|#...#|#...#|#...#","Æ":".####|#.#..|#.#..|#####|#.#..|#.#..|#.###",
  "0":".###.|#...#|#..##|#.#.#|##..#|#...#|.###.","1":"..#..|.##..|..#..|..#..|..#..|..#..|.###.","2":".###.|#...#|....#|...#.|..#..|.#...|#####","3":"####.|....#|....#|.###.|....#|....#|####.","4":"...#.|..##.|.#.#.|#..#.|#####|...#.|...#.","5":"#####|#....|####.|....#|....#|#...#|.###.","6":".###.|#....|#....|####.|#...#|#...#|.###.","7":"#####|....#|...#.|..#..|.#...|.#...|.#...","8":".###.|#...#|#...#|.###.|#...#|#...#|.###.","9":".###.|#...#|#...#|.####|....#|...#.|.##.."};
  const p=h/7,g=gb(par,'paint',col,false);let cx=0;for(const ch of str){const gl=F[ch];if(gl){gl.split('|').forEach((row,r)=>{let s=-1;for(let c=0;c<=5;c++){const on=row[c]==='#';if(on&&s<0)s=c;if(!on&&s>=0){const a=V().copy(O).addScaledVector(u,(cx+s)*p),b=V().copy(O).addScaledVector(u,(cx+c)*p);const y=(6-r)*p;a.y+=y+p/2;b.y+=y+p/2;a.addScaledVector(nrm,.03);b.addScaledVector(nrm,.03);beam(g,a,b,nrm,p*.96,.05);s=-1}}})}cx+=6}}
 function refineW(){const L=band(0),{x0,x1,z0,z1,ix0,ix1,iz0,iz1,h}=CT,y=.15;
  /* ---- inside the court: blinds, screens, cabinets, sanitiser, clocks, bins in every room; slatted ceilings and handrails in the corridors ---- */
  const room=(cx,cz,ry)=>{const P=(k,dx,dy,dz,w,hh,d,c)=>put(L,k,cx,y,-cz,ry,dx,dy,dz,w,hh,d,c);P('paint',0,.98,1.2,.5,.32,.04,0x1d2024);P('paint',0,.82,1.2,.18,.02,.14,0x2b2f36);P('paint',-.45,.79,1.05,.42,.02,.14,0x2b2f36);
   P('timber',1.2,2.1,2.2,1.1,.7,.35,null);P('paint',-1.3,1.25,2.6,.08,.18,.08,0xf2efe8);P('paint',0,2.65,2.75,.28,.28,.03,0xf2efe8);P('paint',1.35,.2,1.9,.3,.4,.3,0x5a5e63);P('fabric',0,3.05,3,2.8,.6,.03,0xe9e4da)};
  for(let x=x0;x<x1-1;x+=3.2){if(!(x>12&&x<21))room(x+1.6,23.4,PI);room(x+1.6,-7.2,0)}for(let zN=iz0;zN<iz1-1;zN+=3.2){const P=(k,dx,dy,dz,w,hh,d,c)=>put(L,k,-3,y,-(zN+1.6),PI/2,dx,dy,dz,w,hh,d,c);P('paint',0,.98,.2,.5,.32,.04,0x1d2024);P('fabric',0,3.05,2.95,2.8,.6,.03,0xe9e4da)}
  for(const [za,zb] of[[iz1,20],[-4,iz0]])for(let x=x0+.4;x<x1-.3;x+=.16)bxN(gb(L,'timber',C.oak,false),x,x+.06,h-.72,h-.6,za+.05,zb-.05);
  for(const zN of[iz1+.12,19.88,-3.88,iz0-.12])bxN(gb(L,'steel',0xc9c2b4,false),x0+.4,x1-.4,.92,.97,zN-.03,zN+.03);for(const zN of[iz1+.02,19.98,-3.98,iz0-.02])bxN(gb(L,'timber',0x8a5a2e,false),x0+.3,x1-.3,y,y+.1,zN-.02,zN+.02);
  /* wayfinding: hanging signs in the corridors */for(const [x,zN] of[[0,18],[30,18],[0,-2],[30,-2],[2,8]]){inst(L,'paint',x,3.1,-zN,1.2,.32,.04,0,0x2f5f8d);inst(L,'steel',x,3.6,-zN,.02,.7,.02,0,0x2b2f36)}
  /* the entrance: sliding glass doors, a mat, the name on the porch fascia */{const gS=gb(L,'steel',0x5a5e63,false);for(const [a,b] of[[14.8,16.2],[17.8,19.2]]){bxN(gb(L,'glass',null,false,false),a,b,y,2.4,z1+.12,z1+.16);bxN(gS,a,b,2.38,2.45,z1+.1,z1+.18);bxN(gS,a,a+.05,y,2.4,z1+.1,z1+.18);bxN(gS,b-.05,b,y,2.4,z1+.1,z1+.18)}bxN(gS,13.4,20.6,2.45,2.75,z1+.08,z1+.2);bxN(gb(L,'fabric',0x3a3f45,false),14.5,19.5,y,y+.02,z1+.3,z1+2);bxN(gb(L,'fabric',0x3a3f45,false),14.5,19.5,y,y+.02,z1-2,z1-.2);
   letters(L,'HAVNEKLINIKKEN',W(21.1,3.88,z1+3.42),V(-1,0,0),.36,0xf2efe8,V(0,0,-1))}
  /* gutters, downpipes, roof vents */for(const [x,zN] of[[x0,z0],[x1,z0],[x0,z1],[x1,z1],[x0,6],[x1,6]]){inst(L,'zinc',x+(x<0?-.18:.18),h/2,-(zN+(zN<0?-.18:zN>20?.18:0)),.12,h,.12,0,null)}for(let x=x0+4;x<x1;x+=11)for(const zN of[-5,21]){inst(L,'zinc',x,h+.45,-zN,.5,.7,.5,0,null);inst(L,'zinc',x,h+.82,-zN,.7,.06,.7,0,null)}
  /* ---- the garden: lily pads on the pool, steel lawn edges, more flowers ---- */{const cx=(ix0+ix1)/2-1,cz=(iz0+iz1)/2;for(let q=0;q<14;q++){const a=R()*TAU,r=.8+R()*2.4;annulus(gb(L,'paint',0x5f8a45,false),cx+r*Math.cos(a),cz+r*Math.sin(a),0,.25+R()*.15,.115,.01,8)}for(let q=0;q<3;q++){const a=q*2.1;inst(L,'paint',cx+1.6*Math.cos(a),.14,-(cz+1.6*Math.sin(a)),.12,.08,.12,0,0xf2efe8)}
   for(let q=0;q<70;q++){const x=ix0+2.8+R()*(ix1-ix0-5.6),zN=iz0+2.8+R()*(iz1-iz0-5.6);if(Math.hypot(x-cx,zN-cz)<4.3)continue;asset(R()<.5?'wildflowers':'shrub_flowering',x,.12,-zN,R()*6,.6,0x8a7bb0,L)}}
  /* ---- the tower: lift doors and floor numbers at every landing, benches and lights on the spiral, the café counter fitted out ---- */{const cx=TWR.x,cz=TWR.z;for(let f=-1;f<TWR.f;f++){const yy=f<0?.15:TWR.bh+f*FH+.02,Lf=f<0?L:band(1+f),a=PI*.35,p=PN(cx,cz,a,TWR.core+.03,yy+1.1);inst(Lf,'steel',p.x,p.y,p.z,.06,2.2,1.4,a,0x8b95a0);const q=PN(cx,cz,a,TWR.core+.05,yy+2.7);inst(Lf,'paint',q.x,q.y,q.z,.03,.5,.5,a,0x2f5f8d);
    const p2=PN(cx,cz,a+.5,TWR.core+.04,yy+2.6),u=V(-Math.sin(a+.5),0,-Math.cos(a+.5)).negate(),nr=V(Math.cos(a+.5),0,-Math.sin(a+.5));letters(Lf,String(f+1),V().copy(p2),u,.42,0xf2efe8,nr)}
   const NS=192,TT=4*PI,y0=TWR.bh+.12,y1=TOP-FH+.1,rin=yy=>TWR.r+.85-(yy-TWR.bh)/FH*TWR.step;for(let i=6;i<NS;i+=12){const t=i/NS,a=-PI/2+t*TT,yy=y0+t*(y1-y0),p=PN(cx,cz,a,rin(yy)+1.25,yy);inst(byY(yy+.1),'timber',p.x,yy+.45,p.z,1.4,.08,.42,a+PI/2,null);const lq=PN(cx,cz,a+.06,rin(yy)+1.85,yy);inst(byY(yy+.1),'lamp',lq.x,yy+.35,lq.z,.12,.3,.12,0)}
   {const pa=PN(cx,cz,-PI/2,5.4,1.1);inst(L,'steel',pa.x+1,1.35,pa.z,.5,.5,.45,0,0x2b2f36);inst(L,'glass',pa.x-1,1.3,pa.z,1.2,.4,.5,0);for(let q=0;q<3;q++)inst(L,'paint',pa.x-1.3+q*.3,1.18,pa.z,.18,.08,.18,0,[0xc4714a,0xe9c25a,0x8a3a2a][q]);inst(L,'paint',pa.x,2.6,pa.z+.9,2.4,.8,.04,0,0x2b2f36);for(let q=0;q<6;q++){const pp=PN(cx,cz,-PI/2+(q-2.5)*.16,4.2,0);stool(L,pp.x,.15,pp.z)}}
}
  /* the name on the tower's base fascia, facing the lime walk */{const a=PI*.32,p=PN(TWR.x,TWR.z,a,TWR.base+.4,3.95),u=V(-Math.sin(a),0,-Math.cos(a)).negate();letters(band(1),'HAVNEKLINIK',V().copy(p).addScaledVector(u,-3.1),u,.4,0xf2efe8,V(Math.cos(a),0,-Math.sin(a)))}
  /* ---- the street: a zebra crossing at the lime walk, tactile paving, bollards, a sign column, bins, a hydrant ---- */{const gW=gb(G0,'paint',0xf2efe8,false);for(let q=0;q<7;q++)bxN(gW,SPINE.x0+.2,SPINE.x1-.2,.085,.095,ROAD.z0+.4+q*1.05,ROAD.z0+.9+q*1.05);for(const zN of[31.6,ROAD.z1+.3])bxN(gb(G0,'paint',0xe9c25a,false),SPINE.x0,SPINE.x1,.15,.17,zN,zN+.6);
   for(let x=SPINE.x0-2;x<=SPINE.x1+2;x+=1.4)inst(G0,'steel',x,.6,-31.3,.16,.9,.16,0,0x2b2f36);
   {const x=SPINE.x1+1,zN=30.2;inst(G0,'paint',x,1.4,-zN,.5,2.8,1.1,0,0x2f5f8d);letters(G0,'HARBOUR',W(x-.26,2.2,zN+.45),V(0,0,1),.15,0xf2efe8,V(-1,0,0));letters(G0,'CLINIC',W(x-.26,1.9,zN+.45),V(0,0,1),.15,0xf2efe8,V(-1,0,0))}
   asset('bin_litter',SPINE.x0-.6,.12,-29,0,1,0x2b2f36,LD);asset('bin_litter',-20,.08,-(BW.z1-.6),0,1,0x2b2f36,LD);asset('fire_hydrant',6,.15,-32.2,0,1,0xc4532f,LD);asset('bike_rack',-1,.15,-27.6,0,1,0x5a5e63,LD);asset('planter_box',20,.15,-31.6,0,1,0x6d655a,LD);asset('planter_box',10,.15,-31.6,0,1,0x6d655a,LD)}
  /* drainage channels along the buildings, paving joints on the forecourt */{const gD=gb(G0,'steel',0x5a5e63,false);bxN(gD,x0,x1,.06,.07,z1+3.4,z1+3.7);bxN(gD,x0-.6,x0-.3,.06,.07,z0,z1);for(let x=-46;x<46;x+=1.2)bxN(gb(G0,'paint',0xb9b1a2,false),x,x+.03,.052,.056,26,31.5);for(let zN=26;zN<31.5;zN+=1.2)bxN(gb(G0,'paint',0xb9b1a2,false),-46,46,.052,.056,zN,zN+.03)}
  /* ---- the car park: wheel stops, arrows, the pay point, double lamps ---- */{const P=PARK;for(const [z0r,z1r,end] of[[6.5,11.5,6.9],[14,19,18.6],[19,24,19.4],[26.4,31,30.6]])for(let x=P.x0+2.3;x<P.x1-1;x+=2.6)inst(G0,'concrete',x,.15,-end,1.6,.12,.18,0,0xb4ada0);
   for(const [x,zN,r] of[[-30,13.4,0],[-22,13.4,0],[-30,25.2-1.8,PI],[-22,24.3,PI]]){inst(G0,'paint',x,.1,-zN,.25,.01,1.4,r,0xf2efe8);inst(G0,'paint',x,.1,-(zN+.8*(r?-1:1)),.7,.01,.25,PI/4+r,0xf2efe8)}inst(G0,'steel',-27,1,-31.2,.5,1.6,.35,0,0x3a3f45);for(const [x,zN] of[[-40,18.9],[-24,18.9],[-32,31.6]])asset('lamp_street_double',x,.09,-zN,0,1,0x2b2f36,LD)}
  /* ---- the harbour edge: plank joints, life rings, ladders, mooring posts, nets drying, lobster pots, a boat at the steps ---- */{const gJ=gb(G0,'paint',0x5a4030,false);for(let x=-160;x<160;x+=.16)bxN(gJ,x,x+.015,.081,.083,BW.z0,BW.z1);
   for(let x=-150;x<150;x+=24){if(x>-46&&x<-10)continue;inst(G0,'paint',x,1.1,-(BW.z0+.2),.1,1.4,.1,0,0x2b2f36);const g=gb(G0,'paint',0xe8692c,false);annulus(g,x,BW.z0+.2+.001,0,.36,1.6,.02,12);for(let r=0;r<6;r++)inst(G0,'steel',x+3,WL+r*.25,-(BW.z0-.05),.5,.04,.04,0,0x5a5e63);for(const s of[-.25,.25])inst(G0,'steel',x+3+s,WL+.6,-(BW.z0-.05),.04,1.9,.04,0,0x5a5e63)}
   for(let x=-140;x<150;x+=7){if(x>-46&&x<-10)continue;inst(G0,'steel',x,.25,-(BW.z0+.25),.22,.34,.22,0,0x2b2f36);inst(G0,'steel',x,.44,-(BW.z0+.25),.5,.06,.14,0,0x2b2f36)}
   for(const x0n of[8,26]){const gF=gb(G0,'timber',0x5a4030,false);for(const dx of[0,6])bxN(gF,x0n+dx-.06,x0n+dx+.06,.08,2.2,BW.z1-.6,BW.z1-.48);bxN(gF,x0n,x0n+6,2.1,2.2,BW.z1-.6,BW.z1-.48);quad(gb(G0,'fabric',0x2f4a3a,false),W(x0n,2.05,BW.z1-.54),W(x0n+6,2.05,BW.z1-.54),W(x0n+6,.5,BW.z1-.54),W(x0n,.5,BW.z1-.54),V(0,0,1));for(let q=0;q<6;q++)inst(G0,'paint',x0n+7+(q%3)*.7,.3+((q/3)|0)*.5,-(BW.z1-1),.6,.45,.9,0,q%2?0x8a6a3a:0x6d5a3a)}
   {const B=Geo(),Bw=Geo(),Bg=Geo();bx(B,-5,4.5,-.6,.9,-1.8,1.8);cube(B,V(5.2,.2,0),1.8,1.2,2.4,0);bx(Bw,-3,-.4,.9,3,-1.3,1.3);bx(Bg,-2.9,-.5,2,2.7,-1.32,1.32);beam(Bw,V(-4,.9,0),V(-4,7.5,0),V(1,0,0),.14,.14);const G1=new T.Group();G1.position.copy(W(-30,WL,BW.z0-6.5));G1.rotation.y=.08;G0.add(G1);for(const [g,role,use] of[[B,'paint',0x8a3a2a],[Bw,'paint',0xf2efe8],[Bg,'glass',undefined]])emit(G1,g,role,{use,edge:false});for(const s of[-1,1])beam(gb(G0,'cable',null,false),W(-30+s*4,.9+WL,BW.z0-6.5),W(-30+s*7,.2,BW.z0-.2),V(0,1,0),.03,.03)}}
  /* ---- planting density: grass at the foot of every wall, flowers at the lime walk, ivy on the link ---- */for(let x=x0;x<x1;x+=1.1){asset('grass_tuft',x+R()*.5,.06,-(z0-.5-R()*.4),R()*6,.8,0x8a9a5c,LD)}for(let zN=0;zN<31;zN+=1.2){asset('wildflowers',SPINE.x0-1.6+(R()-.5)*.6,.12,-(zN+R()),R()*6,.7,0x8a7bb0,LD);asset('wildflowers',SPINE.x1+1.6+(R()-.5)*.6,.12,-(zN+R()),R()*6,.7,0xe9c25a,LD)}
 }
 /* ---------------------------------------------------------------- what moves: gulls round the lantern, the bus to the stop, a fishing boat, the turbines, the beam */
 function movers(){const LD2=M.L.land;
  for(let q=0;q<9;q++){const g=new T.Group();for(const s of[-1,1]){const w=mesh(g,new T.BoxGeometry(.9,.04,.22),'paint',{use:0xf2efe8,shadow:false});w.position.x=s*.42;w.rotation.z=s*.25}const b=mesh(g,new T.BoxGeometry(.18,.16,.5),'paint',{use:0xe9e4da,shadow:false});LD2.add(g);g.userData={r:12+R()*16,y:24+R()*16,w:(R()<.5?1:-1)*(.12+R()*.1),ph:R()*TAU};ANIM.gulls.push(g)}
  if(!M.noCtx){const G=new T.Group();M.L.context.add(G);const gW=Geo(),gB=Geo(),gG=Geo(),gK=Geo();bx(gW,-6,6,.35,3.1,-1.27,1.27);bx(gB,-6.02,6.02,.35,1,-1.29,1.29);bx(gG,-5.6,5.4,1.35,2.6,-1.3,1.3);bx(gK,-4.6,-3.4,.1,.75,-1.2,1.2);bx(gK,3,4.2,.1,.75,-1.2,1.2);bx(gW,-3,3,3.1,3.4,-.9,.9);
   for(const [g,role,use] of[[gW,'paint',0xf2efe8],[gB,'paint',0x2f5f8d],[gG,'glass',undefined],[gK,'steel','c:0x2b2f36']]){const m=emit(G,g,role,{use,edge:false});if(m)m.castShadow=false}G.position.set(-300,.08,-35.3);ANIM.bus=G;
   const B=new T.Group();M.L.context.add(B);const h1=Geo(),h2=Geo(),h3=Geo();bx(h1,-5,4,-.6,1,-1.6,1.6);cube(h1,V(4.6,.3,0),1.6,1.3,2.2,0);bx(h2,-2.5,0,1,3.2,-1.1,1.1);bx(h3,-2.4,-.1,2.2,2.9,-1.12,1.12);beam(h2,V(-4,1,0),V(-4,7,0),V(1,0,0),.12,.12);beam(h2,V(-4,6,0),V(3,1.2,0),V(0,0,1),.03,.03);
   for(const [g,role,use] of[[h1,'paint',0x3d5a6e],[h2,'paint',0xf2efe8],[h3,'glass',undefined]]){const m=emit(B,g,role,{use,edge:false});if(m)m.castShadow=false}B.position.set(0,WL,80);ANIM.boats.push(B)}}
 {const S=K.S;M.anim=t=>{const real=S.view==='real',h=S.hour==null?12:S.hour;const nf=h<6.5||h>18.6?1:h<7.6?(7.6-h)/1.1:h>17.5?(h-17.5)/1.1:0;
  if(ANIM.beam){ANIM.beam.g.rotation.y=t*.45;ANIM.beam.bm.opacity=real?.17*nf:0}
  ANIM.turb.forEach((g,i)=>g.rotation.z=t*(.55+i*.07));
  ANIM.gulls.forEach((g,i)=>{const u=g.userData,a=u.ph+t*u.w;g.position.set(TWR.x+u.r*Math.cos(a),u.y+1.2*Math.sin(t*.7+i),TWR.z*-1+u.r*Math.sin(a));g.rotation.y=-a-(u.w>0?0:PI);g.children.forEach((c,j)=>{if(j<2)c.rotation.z=(j?1:-1)*(.25+.35*Math.sin(t*5+i))})});
  if(ANIM.bus){const per=90,ph=(t%per)/per;let x;const xs=-2;if(ph<.38)x=-320+(xs+320)*(1-Math.pow(1-ph/.38,2));else if(ph<.5)x=xs;else{const u=(ph-.5)/.5;x=xs+330*u*u}ANIM.bus.position.x=x;ANIM.bus.visible=Math.abs(x)<310}
  ANIM.boats.forEach((B,i)=>{const a=t*.02+i,x=110*Math.cos(a),zN=-74+12*Math.sin(a),vx=-110*Math.sin(a),vz=12*Math.cos(a);B.position.set(x,WL+.05+.08*Math.sin(t*1.3),-zN);B.rotation.y=Math.atan2(vz,vx);B.rotation.x=.03*Math.sin(t*1.1)})}}
 /* ---------------------------------------------------------------- floors and buildings for the panel */
 function meta(){const hr=(n,us,ar,x,y,zN)=>({nm:n,use:us,ar,local:W(x,y,zN)});const fn=['Ground floor','First floor','Second floor','Third floor','Fourth floor','Fifth floor','Sixth floor','The lantern'];
  for(let k=0;k<=7;k++){const L=LV[k],rooms=[];let area=0,y=k?TWR.bh+(k-1)*FH:0;
   if(k===0){rooms.push(hr('The garden court: 26 consulting rooms, treatment, physiotherapy, staff','health',3100,16,2,8),hr('The base of the lighthouse: café, reception, waiting, pharmacy','retail',690,TWR.x,2,TWR.z),hr('The healing garden, the cloister, the tea pavilion','green',380,15,1,8),hr('The glass link','transport',40,-11,1,-5.2),hr('The car park in a grove: 40 bays, 9 accessible, PV canopy','transport',1500,-30,1,18),hr('The meadow, the walking loop, the therapy beds','green',1300,20,1,-18));area=3100+690+40}
   else if(k<7){const f=k-1,r=rT(f);rooms.push(hr(`6 rooms round the ring, the net of oak laths, the spiral garden`,'health',(PI*(r*r-TWR.core**2)*.85)|0,TWR.x,y+2,TWR.z));if(k===1)rooms.push(hr('The roof garden on the base','green',(PI*(TWR.base**2-rT(0)**2))|0,TWR.x+12,y,TWR.z));area=PI*(r*r-TWR.core**2)}
   else{rooms.push(hr('The lantern, its gallery and the light','civic',60,TWR.x,TOP+2,TWR.z));area=60}
   L.userData.info={t:k===0?'The ground · the court, the base of the tower, the gardens':k<7?`${fn[k]}, +${y.toFixed(1)}`:`The lantern, +${TOP.toFixed(1)}`,s:rooms.map(r=>r.nm).join(' · ')};L.userData.fl={name:fn[k],lv:k,y:k?y:.2,area:Math.round(area/10)*10,fg:L,rooms};M.floorList.push(L)}
  M.fps.push({name:'The garden court',x:16,z:-8,w:44,d:36,ry:0,floors:1,top:CT.h+1.5,lvTop:0,kind:'vol',label:false,use:'health',y0:0,area:3100},{name:'The lighthouse',x:TWR.x,z:-TWR.z,w:2*TWR.base,d:2*TWR.base,ry:0,floors:7,top:TOP+8.6,lvTop:7,kind:'vol',label:false,use:'health',y0:0,area:2100},
   {name:'The glass link',x:-11.5,z:5.25,w:11,d:3.5,ry:0,floors:1,top:3.9,lvTop:0,kind:'vol',label:false,use:'transport',y0:0,area:40});M.R1=62;M.cy=8;M.hk=1.1}
};
return function(p,Rr){M=K.M;R=Rr||M.R;gen();};
});
