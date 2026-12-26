/* Debnath Studio · Hav Arena (hav-arena) · project model, from the approved draft (sketches/hav-arena-c1..8): D enhanced, the grand dyke stadium.
   Esbjerg harbour: the North Sea and the wind farms to the west, the basin and its cranes to the south, the town to the east. A storm dyke 12 m
   high along the harbour opens to hold a bowl in two tiers round the pitch with the club ring between them and a covered concourse on the dune;
   twelve masts carry a steel compression ring, and from it 96 blades from retired wind turbines hang inwards as the roof. Built to be taken apart
   level by level: the model opens in the exploded view. x east, z south (engine), y up; W(x,y,zN) takes z NORTH as in the sketches
   (tools/concept-sketch/hav-arena-D/geo.js). The pitch at the origin. */
Studio.register('hav-arena',function(K){'use strict';
const {box,mesh,inst,asset,T,reg,tree}=K;
let M,R,ANIM;
const V=(x,y,z)=>new T.Vector3(x,y,z),D2R=Math.PI/180,PI=Math.PI,TAU=Math.PI*2;
const W=(x,y,zN)=>V(x,y,-zN);
const SE=2.6,se=(rx,rz,a)=>{const c=Math.cos(a),s=Math.sin(a),e=2/SE;return[rx*Math.sign(c)*Math.abs(c)**e,rz*Math.sign(s)*Math.abs(s)**e]};
const SP=(rx,rz,a,y)=>{const [x,z]=se(rx,rz,a);return W(x,y,z)};
const LT={rx0:62,rz0:46,y0:1.2,rx1:82,rz1:66,y1:13,rows:22},CR={rx0:82,rz0:66,rx1:91,rz1:75,y0:13,y1:20},UT={rx0:86,rz0:70,y0:20,rx1:110,rz1:94,y1:44,rows:26};
const CONC={rx0:91,rz0:75,rx1:112,rz1:96,y:12},DUNE={rx1:152,rz1:136},RING={rx:116,rz:100,y:56,masts:12,mh:76},BL={n:96,rx:70,rz:54,y:49};
const DYKE={h:12,z0:-175,z1:-128,x0:-260,x1:300,west:-190},SEA=-215,BASIN=-182,PLAZA={x0:118,x1:175,z0:-60,z1:60};
const C={seatR:0xb0442e,seatB:0x2f5f8d,seatW:0xe9e4da,conc:0xc9c2b4,conc2:0xb4ada0,steel:0x3a3f45,steel2:0x6a6f75,white:0xf2efe8,blade:0xeef0ec,dune:0x8a9a5c,marram:0xa8a46a,sand:0xd8c79c,brick:0x9a5a44,crane:0xc4532f,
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
/* ---------------------------------------------------------------------------------------------- */
const gen=()=>{
 GBS=new Map();ANIM={rotors:[],birds:[],tipM:null,flags:[],screenM:null};
 const G0=M.L.ground,CX=M.L.context,LD=M.L.land;
 const mk=lv=>{const g=new T.Group();g.userData.level=lv;g.userData.y0=0;M.L.building.add(g);M.floors.push(g);return g};
 const LV=[mk(0),mk(1),mk(2),mk(3),mk(4),mk(5)];
 M.sunFn=h=>{const d=SDIR(h);return d};
 function shapeMesh(par,pts,holes,y,role,o={}){const s=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,z)));for(const h of holes||[])s.holes.push(new T.Path(h.map(([x,z])=>new T.Vector2(x,z))));const g=new T.ShapeGeometry(s,12);g.rotateX(-PI/2);const m=mesh(par,g,role,{shadow:false,edge:false,...o});m.position.y=y;return m}
 const ring=(rx,rz,n=192)=>Array.from({length:n},(_,i)=>se(rx,rz,i/n*TAU));
 sea();land();dyke();harbour();town();turbines();pitch();duneF();lowerTier();clubRing();concourse();upperTier();backFacade();masts();ringBeam();blades();frameUT();aisleRails();vomWalls(LT,LV[1],8,13);vomWalls(UT,LV[3],4,8);lights();pitchSide();duneRamps();plazaKit();people2();movers();
 flushGB();meta();
 /* ---------------------------------------------------------------- the North Sea, the harbour basin */
 function sea(){const g=new T.PlaneGeometry(3000,3000);g.rotateX(-PI/2);const m=mesh(M.L.water,g,'water',{shadow:false});m.position.set(-1500+SEA,-.8,0);
  const g2=new T.PlaneGeometry(3000,1500);g2.rotateX(-PI/2);const m2=mesh(M.L.water,g2,'water',{shadow:false});m2.position.set(SEA+1500,-.8,-BASIN+750);
  const gB=gb(G0,'sand',null,false);for(let i=0;i<60;i++){const z=-180+i*8;bxN(gB,SEA-18,SEA,-.9,-.05+Math.sin(i)*.05,z,z+8)}}
 /* ---------------------------------------------------------------- the quay and the land round the stadium */
 function land(){shapeMesh(G0,[[SEA,BASIN],[1500,BASIN],[1500,1500],[SEA,1500]],[ring(DUNE.rx1-1,DUNE.rz1-1,192)],0,'lawn');
  shapeMesh(G0,[[PLAZA.x0-40,PLAZA.z0-40],[PLAZA.x1,PLAZA.z0-40],[PLAZA.x1,PLAZA.z1+40],[PLAZA.x0-40,PLAZA.z1+40]].map(([x,z])=>[x,z]),[],.04,'stone',{use:'c:'+0xbdb6a8});
  const gK=gb(G0,'stone',0x8a8274,false);bxN(gK,SEA-.6,SEA+.6,-1.5,.15,BASIN,600);bxN(gK,SEA,600,-1.5,.15,BASIN-.6,BASIN+.6);
  box(G0,'road',185,.03,0,10,.06,3000,{plain:true});box(G0,'road',150,.03,-(PLAZA.z1+70),80,.06,8,{plain:true});
  for(let k=0;k<26;k++){const z=-120+k*10;asset('lamp_street',181,0,-z,PI/2,1,undefined,LD);if(k%2)tree(178,-z,.9,undefined,0)}
  /* the plaza: fan zone kiosks, flagpoles, benches, trees in grids */for(let i=0;i<6;i++)for(let j=0;j<5;j++){const x=PLAZA.x0+6+i*9,z=PLAZA.z0+8+j*26;if(j===2)continue;tree(x,-z,.75,undefined,.04)}
  for(let i=0;i<8;i++){const z=-50+i*14;bxN(gb(G0,'paint',0xe9e4da,false),PLAZA.x1-6,PLAZA.x1-2,.04,2.6,z,z+3);bxN(gb(G0,'paint',C.seatR,false),PLAZA.x1-6.3,PLAZA.x1-1.7,2.6,2.9,z-.3,z+3.3)}
  for(let i=0;i<12;i++){const z=-55+i*10;beam(gb(G0,'steel',C.steel2,false),W(PLAZA.x0-30,0,z),W(PLAZA.x0-30,14,z),V(1,0,0),.14,.14);const f=mesh(LD,new T.PlaneGeometry(3,1.8),'fabric',{use:i%2?C.seatR:C.seatB,shadow:false});f.position.copy(W(PLAZA.x0-28.5,12.8,z));f.material.side=T.DoubleSide;ANIM.flags.push({m:f,ph:i})}}
 /* ---------------------------------------------------------------- the storm dyke: along the basin and along the sea, a path and a park on its crest */
 function dyke(){const D=DYKE,h=D.h,gL=gb(G0,'lawn',C.dune,false),gP=gb(G0,'path',null,false),gS=gb(G0,'sand',null,false),n=60;
  for(let i=0;i<n;i++){const x0=D.x0+(D.x1-D.x0)*i/n,x1=D.x0+(D.x1-D.x0)*(i+1)/n;if(x1>-120&&x0<120&&false)continue;
   quad(gL,W(x0,0,D.z0),W(x1,0,D.z0),W(x1,h,D.z0+14),W(x0,h,D.z0+14),V(0,1,1));quad(gL,W(x0,h,D.z0+14),W(x1,h,D.z0+14),W(x1,h,D.z1-14),W(x0,h,D.z1-14),V(0,1,0));quad(gL,W(x0,h,D.z1-14),W(x1,h,D.z1-14),W(x1,0,D.z1+6),W(x0,0,D.z1+6),V(0,1,-1));
   quad(gP,W(x0,h+.05,(D.z0+D.z1)/2-1.6),W(x1,h+.05,(D.z0+D.z1)/2-1.6),W(x1,h+.05,(D.z0+D.z1)/2+1.6),W(x0,h+.05,(D.z0+D.z1)/2+1.6),V(0,1,0))}
  const w=D.west,z0=D.z0,z1=600,m=60;for(let i=0;i<m;i++){const a=z0+(z1-z0)*i/m,b=z0+(z1-z0)*(i+1)/m;quad(gS,W(w-26,0,a),W(w-26,0,b),W(w-10,h,b),W(w-10,h,a),V(-1,1,0));quad(gL,W(w-10,h,a),W(w-10,h,b),W(w+10,h,b),W(w+10,h,a),V(0,1,0));quad(gL,W(w+10,h,a),W(w+10,h,b),W(w+26,0,b),W(w+26,0,a),V(1,1,0));quad(gP,W(w-1.6,h+.05,a),W(w-1.6,h+.05,b),W(w+1.6,h+.05,b),W(w+1.6,h+.05,a),V(0,1,0))}
  for(let i=0;i<180;i++){const t=R();if(i%2){const x=D.x0+(D.x1-D.x0)*t,z=D.z0+16+R()*(D.z1-D.z0-32);asset(R()<.6?'grass_tuft':'shrub_round',x,h,-z,R()*TAU,.8+R()*.6,R()<.6?C.marram:0x5f7e48,LD)}else{const z=z0+(z1-z0)*t,x=w-8+R()*16;asset(R()<.7?'grass_tuft':'shrub_round',x,h,-z,R()*TAU,.8+R()*.6,R()<.7?C.marram:0x5f7e48,LD)}}
  for(let i=0;i<30;i++){const x=D.x0+20+i*18;if(i%3===0)asset('bench_timber',x,h,-((D.z0+D.z1)/2+3),0,1,undefined,LD);if(i%2===0)asset('lamp_park',x,h,-((D.z0+D.z1)/2-2.6),0,1,undefined,LD)}
  for(let i=0;i<24;i++){const z=-150+i*20;if(i%3===1)asset('bench_timber',w+3,h,-z,PI/2,1,undefined,LD);if(i%2===0)asset('lamp_park',w-2.6,h,-z,0,1,undefined,LD)}}
 /* ---------------------------------------------------------------- the basin: cranes, a quay, a ship */
 function harbour(){for(const x of[-150,-80,-10,60,130]){const g=gb(CX,'paint',C.crane,false);for(const [dx,dz] of[[-4,-3],[4,-3],[-4,3],[4,3]])beam(g,W(x+dx,0,-192+dz),W(x+dx*.4,46,-192+dz*.4),V(1,0,0),.5,.5);bx(g,x-3,x+3,44,50,192-4,192+4);beam(g,W(x-14,48,-192),W(x+52,48,-192),V(0,1,0),1.2,1.6);beam(g,W(x+30,48,-192),W(x+30,20,-192),V(1,0,0),.08,.08)}
  const gS=gb(CX,'paint',0x2f5f8d,false);bxN(gS,-120,40,-1,6,-205,-190);bxN(gb(CX,'paint',0xf2efe8,false),-100,-70,6,16,-203,-192);for(let i=0;i<10;i++)bxN(gb(CX,'paint',C.cloth[i%8],false),-60+i*9,-52+i*9,6,8.6,-203,-192)}
 /* ---------------------------------------------------------------- the town to the east */
 function town(){for(let i=0;i<26;i++){const x=200+((i*37)%5)*24,z=-170+((i*7)%13)*28,h=10+((i*13)%5)*4;const g=gb(CX,'brick',[C.brick,0xa65a3f,0x8a4a38][i%3],true);bxN(g,x,x+18,0,h,z,z+20);
   const gr=gb(CX,'roof',null,false);quad(gr,W(x,h,z),W(x+18,h,z),W(x+18,h+5,z+10),W(x,h+5,z+10),V(0,1,1));quad(gr,W(x,h,z+20),W(x+18,h,z+20),W(x+18,h+5,z+10),W(x,h+5,z+10),V(0,1,-1))}}
 /* ---------------------------------------------------------------- the wind farm offshore: towers, nacelles, turning rotors */
 function turbines(){for(let i=0;i<14;i++){const x=-520-(i%2)*90,z=-300+i*48,g=gb(CX,'paint',0xf2efe8,false);tube(g,x,z,2.2,-1,92,12);bx(g,x-2,x+6,90,94,-z-2,-z+2);
   const r=new T.Group();r.position.set(x+6.4,92,-z);for(let k=0;k<3;k++){const bl=mesh(r,new T.BoxGeometry(.4,48,2),'paint',{use:0xf2efe8,shadow:false});bl.position.y=24;const p=new T.Group();p.add(bl);p.rotation.x=k*TAU/3;r.add(p)}CX.add(r);ANIM.rotors.push({r,ph:i*.7})}}
 /* ---------------------------------------------------------------- level 0 · the pitch: hybrid grass in mown stripes, lines, goals, dugouts, boards, the tunnel */
 function pitch(){const L=LV[0],gA=gb(L,'lawn',0x5f8f46,false),gB=gb(L,'lawn',0x6fa152,false),gW=gb(L,'paint',0xf6f6f0,false);
  bxN(gb(L,'lawn',0x557f40,false),-66,66,0,.06,-50,50);for(let x=-52.5,j=0;x<52.4;x+=5.25,j++)bxN(j%2?gA:gB,x,x+5.25,.06,.09,-34,34);
  const ln=(x0,z0,x1,z1)=>beam(gW,W(x0,.1,z0),W(x1,.1,z1),V(0,1,0),.12,.012);ln(-52.5,-34,52.5,-34);ln(-52.5,34,52.5,34);ln(-52.5,-34,-52.5,34);ln(52.5,-34,52.5,34);ln(0,-34,0,34);
  for(let i=0;i<48;i++){const a=i/48*TAU,b=(i+1)/48*TAU;ln(9.15*Math.cos(a),9.15*Math.sin(a),9.15*Math.cos(b),9.15*Math.sin(b))}
  for(const s of[-1,1]){ln(s*52.5,-20.16,s*36,-20.16);ln(s*36,-20.16,s*36,20.16);ln(s*36,20.16,s*52.5,20.16);ln(s*52.5,-9.16,s*47,-9.16);ln(s*47,-9.16,s*47,9.16);ln(s*47,9.16,s*52.5,9.16);
   for(let i=0;i<12;i++){const a=-.92+i/12*1.84,b=-.92+(i+1)/12*1.84;ln(s*(41.5-9.15*Math.cos(a)),9.15*Math.sin(a),s*(41.5-9.15*Math.cos(b)),9.15*Math.sin(b))}
   const gG=gb(L,'paint',0xffffff,false);for(const z of[-3.66,3.66])beam(gG,W(s*52.5,0,z),W(s*52.5,2.44,z),V(1,0,0),.12,.12);beam(gG,W(s*52.5,2.44,-3.66),W(s*52.5,2.44,3.66),V(0,1,0),.12,.12);
   const gN=gb(L,'cable',null,false);for(let z=-3.6;z<=3.6;z+=.6)beam(gN,W(s*52.5,2.4,z),W(s*54.5,0,z),V(1,0,0),.02,.02);
   /* the dugouts */bxN(gb(L,'glass',null,false),s*4-6,s*4+6-0,0,2.4,-40,-37.6);bxN(gb(L,'steel',C.steel,false),s*4-6.1,s*4+6.1,2.4,2.5,-40.1,-37.4)}
  for(let x=-56;x<56;x+=6){bxN(gb(L,'lamp',null,false),x,x+5.8,0,.9,36.2,36.4);bxN(gb(L,'lamp',null,false),x,x+5.8,0,.9,-36.4,-36.2)}
  /* the tunnel mouth under the west lower tier */bxN(gb(L,'concrete',0x6a6f75,false),-63,-57,0,3.2,-3,3);bxN(gb(L,'paint',0x2b2f36,false),-63.1,-63,0,3,-2.5,2.5);
  /* 22 players and the referee */for(let i=0;i<23;i++){const x=(i<11?-1:1)*(8+R()*40),z=(R()-.5)*60;personN(i===22?0:x,i===22?3:z,.1,L,{stand:true,ry:i<11?0:PI,col:i===22?0x2b2f36:i<11?C.seatR:0xf2efe8})}}
 /* ---------------------------------------------------------------- level 0 · the dune round the bowl: marram on three sides, the terrace steps to the plaza on the east */
 function duneF(){const L=LV[0],n=192,gD=gb(L,'lawn',C.dune,false),gS=gb(L,'stone',0xc9c2b4,false),gR=gb(L,'stone',0xa8a090,false);
  for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,m=(a+b)/2,east=Math.cos(m)>.62;
   if(!east)quad(gD,SP(CONC.rx1,CONC.rz1,a,CONC.y),SP(CONC.rx1,CONC.rz1,b,CONC.y),SP(DUNE.rx1,DUNE.rz1,b,0),SP(DUNE.rx1,DUNE.rz1,a,0),V(Math.cos(m),1,-Math.sin(m)));
   else for(let k=0;k<24;k++){const t0=k/24,t1=(k+1)/24,y=CONC.y*(1-t0),P=(q,t,yy)=>{const [x0,z0]=se(CONC.rx1,CONC.rz1,q),[x1,z1]=se(DUNE.rx1,DUNE.rz1,q);return W(x0+(x1-x0)*t,yy,z0+(z1-z0)*t)};
    quad(gS,P(a,t0,y),P(b,t0,y),P(b,t1,y),P(a,t1,y),V(0,1,0));quad(gR,P(a,t1,y),P(b,t1,y),P(b,t1,y-CONC.y/24),P(a,t1,y-CONC.y/24),V(Math.cos(m),0,-Math.sin(m)))}}
  for(let i=0;i<260;i++){const a=R()*TAU;if(Math.cos(a)>.62)continue;const t=.08+R()*.85,[x0,z0]=se(CONC.rx1,CONC.rz1,a),[x1,z1]=se(DUNE.rx1,DUNE.rz1,a),x=x0+(x1-x0)*t,z=z0+(z1-z0)*t;asset(R()<.75?'grass_tuft':'shrub_round',x,CONC.y*(1-t),-z,R()*TAU,.9+R()*.7,R()<.75?C.marram:0x5f7e48,L)}
  /* the club museum and shop, glass in the dune to the north-east */const gG=gb(L,'glass',null,false);for(let i=0;i<10;i++){const a=PI*.18+i*.035,b=a+.035;const P=(q,y)=>{const [x,z]=se(132,116,q);return W(x,y,z)};quad(gG,P(a,0),P(b,0),P(b,5),P(a,5),V(Math.cos(a),0,-Math.sin(a)))}}
 /* rows of a tier: treads, risers, an instanced seat on every 55 cm, aisles every 16 m, vomitories in the lower tier */
 function rows(o,L,seatCol){const n=240,gT=gb(L,'concrete',C.conc,false),gRi=gb(L,'concrete',C.conc2,false),gA=gb(L,'concrete',0xd9d4cb,false);let seats=0;
  const P=(a,t,y)=>{const [x0,z0]=se(o.rx0,o.rz0,a),[x1,z1]=se(o.rx1,o.rz1,a);return W(x0+(x1-x0)*t,y,z0+(z1-z0)*t)};
  for(let k=0;k<o.rows;k++){const t0=k/o.rows,t1=(k+1)/o.rows,y0=o.y0+(o.y1-o.y0)*t0,y1=o.y0+(o.y1-o.y0)*t1;for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,m=(a+b)/2,in_=W(-Math.cos(m),0,-Math.sin(m));
    const vk0=o.vk0??8,vk1=o.vk1??13,vom=o.vom&&k>=vk0&&k<=vk1&&((i+5)%20<3);if(vom)continue;quad(gRi,P(a,t0,y0),P(b,t0,y0),P(b,t0,y1),P(a,t0,y1),in_);quad((i%20===0)?gA:gT,P(a,t0,y1),P(b,t0,y1),P(b,t1,y1),P(a,t1,y1),V(0,1,0))}
   /* seats */const A=P(0,t0+.3/o.rows,y1),perim=(()=>{let s=0,p=P(0,t0,y1);for(let i=1;i<=n;i++){const q=P(i/n*TAU,t0,y1);s+=p.distanceTo(q);p=q}return s})(),N=Math.floor(perim/.55);
   for(let j=0;j<N;j++){const a=j/N*TAU,ia=Math.floor(a/TAU*n);if(ia%20===0)continue;if(o.vom&&k>=(o.vk0??8)-1&&k<=(o.vk1??13)&&((ia+5)%20<3))continue;const p=P(a,t0+.5/o.rows,y1);
    const dx=-p.x,dz=-p.z,ryy=Math.atan2(dx,dz);const col=seatCol(a,k);inst(L,'paint',p.x,y1+.22,p.z,.46,.44,.44,ryy,col);seats++}}
  /* vomitories: a portal and a ramp down */if(o.vom)for(let v=0;v<12;v++){const vk0=o.vk0??8,vk1=o.vk1??13,i=v*20+15,a=(i+1.5)/n*TAU,p=P(a,(vk0+vk1)/2/o.rows,0);bx(gb(L,'concrete',0x4a4f55,false),p.x-1.6,p.x+1.6,o.y0+(o.y1-o.y0)*vk0/o.rows-.1,o.y0+(o.y1-o.y0)*vk0/o.rows,p.z-1.6,p.z+1.6);
    for(const s of[-1,1]){const pa=P(a+s*.012,vk0/o.rows,0),pb=P(a+s*.012,(vk1+1)/o.rows,0);beam(gb(L,'steel',C.steel,false),V(pa.x,o.y0+(o.y1-o.y0)*(vk0+1)/o.rows+1,pa.z),V(pb.x,o.y0+(o.y1-o.y0)*(vk1+1)/o.rows+1,pb.z),V(0,1,0),.05,.05)}}
  /* front wall and rail */for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU;quad(gRi,P(a,0,o.y0-1.2),P(b,0,o.y0-1.2),P(b,0,o.y0),P(a,0,o.y0),W(-Math.cos(a),0,-Math.sin(a)));const pa=P(a,0,o.y0+1.05),pb=P(b,0,o.y0+1.05);beam(gb(L,'glass',null,false),V(pa.x,o.y0+.5,pa.z),V(pb.x,o.y0+.5,pb.z),V(0,1,0),.03,1)}
  return seats}
 function lowerTier(){M.seatsL=rows({...LT,vom:1},LV[1],(a,k)=>{const c=Math.cos(a),s=Math.sin(a);if(Math.abs(s)>.8&&k>6&&k<16&&Math.abs(c)<.3)return C.seatW;return(Math.floor(a/TAU*48)%6===3)?C.seatB:C.seatR})}
 function upperTier(){M.seatsU=rows({...UT,vom:1,vk0:4,vk1:8},LV[3],(a,k)=>{const band=Math.floor(a/TAU*96);if(Math.cos(a)<-.7&&k>8&&k<18){const t=(Math.sin(a)*40+20)|0;return[C.seatW,C.seatB,C.seatB,C.seatW][((t/4)|0)%4]}return band%8===0?C.seatB:C.seatR});
  /* the underside of the upper tier, over the concourse */const L=LV[3],g=gb(L,'concrete',0xd3cec4,false),n=120;for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,P=(q,t)=>{const [x0,z0]=se(UT.rx0,UT.rz0,q),[x1,z1]=se(UT.rx1,UT.rz1,q);return W(x0+(x1-x0)*t,UT.y0+(UT.y1-UT.y0)*t-.8,z0+(z1-z0)*t)};quad(g,P(a,0),P(b,0),P(b,1),P(a,1),V(0,-1,0))}}
 /* ---------------------------------------------------------------- level 2 · the club ring: a band of glass between the tiers, boxes, lounges, the press */
 function clubRing(){const L=LV[2],n=120,gG=gb(L,'glass',null,false),gF=gb(L,'stone',0xd9d4cb,false),gS=gb(L,'steel',C.steel,false),gC=gb(L,'concrete',0xe3ded4,false),gL=gb(L,'lamp',null,false),gP=gb(L,'partition',0xe9e4da,false);
  for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,m=(a+b)/2,out=W(-Math.cos(m),0,-Math.sin(m));quad(gF,SP(CR.rx0,CR.rz0,a,CR.y0),SP(CR.rx0,CR.rz0,b,CR.y0),SP(CR.rx1,CR.rz1,b,CR.y0),SP(CR.rx1,CR.rz1,a,CR.y0),V(0,1,0));
   quad(gG,SP(CR.rx0+.3,CR.rz0+.3,a,CR.y0+1.1),SP(CR.rx0+.3,CR.rz0+.3,b,CR.y0+1.1),SP(CR.rx0+.3,CR.rz0+.3,b,CR.y1-.4),SP(CR.rx0+.3,CR.rz0+.3,a,CR.y1-.4),out);quad(gC,SP(CR.rx0,CR.rz0,a,CR.y0),SP(CR.rx0,CR.rz0,b,CR.y0),SP(CR.rx0,CR.rz0,b,CR.y0+1.1),SP(CR.rx0,CR.rz0,a,CR.y0+1.1),out);
   quad(gC,SP(CR.rx0,CR.rz0,a,CR.y1-.6),SP(CR.rx0,CR.rz0,b,CR.y1-.6),SP(CR.rx1,CR.rz1,b,CR.y1-.6),SP(CR.rx1,CR.rz1,a,CR.y1-.6),V(0,-1,0));quad(gC,SP(CR.rx1,CR.rz1,a,CR.y0),SP(CR.rx1,CR.rz1,b,CR.y0),SP(CR.rx1,CR.rz1,b,CR.y1),SP(CR.rx1,CR.rz1,a,CR.y1),W(Math.cos(m),0,Math.sin(m)));
   const p=SP(CR.rx0+.3,CR.rz0+.3,a,0);beam(gS,V(p.x,CR.y0+1.1,p.z),V(p.x,CR.y1-.4,p.z),V(0,1,0),.08,.12);
   /* the box balconies: a row of seats in front of the glass */if(i%2===0){const q=SP(CR.rx0-.6,CR.rz0-.6,m,0);for(const d of[-.8,0,.8]){const t=V(-Math.sin(m),0,-Math.cos(m));inst(L,'paint',q.x+t.x*d,CR.y0+.25,q.z+t.z*d,.5,.5,.5,0,0x2b2f36)}}
   if(i%4===0){const p1=SP(CR.rx0+.4,CR.rz0+.4,a,0),p2=SP(CR.rx1-.4,CR.rz1-.4,a,0);beam(gP,V(p1.x,CR.y0+1.5,p1.z),V(p2.x,CR.y0+1.5,p2.z),V(0,1,0),.08,3)}
   if(i%2===1){const q=SP((CR.rx0+CR.rx1)/2,(CR.rz0+CR.rz1)/2,m,0);inst(L,'timber',q.x,CR.y0+.75,q.z,1.6,.06,.9,-m,null);for(const d of[-.9,.9])inst(L,'paint',q.x+d*Math.cos(m)*.6,CR.y0+.45,q.z-d*Math.sin(m)*.6,.5,.9,.5,-m,0x3a3f45);bx(gL,q.x-.4,q.x+.4,CR.y1-.72,CR.y1-.62,q.z-.4,q.z+.4)}}}
 /* ---------------------------------------------------------------- level 0 · the concourse on the dune, under the upper tier: kiosks, toilets, stairs up */
 function concourse(){const L=LV[0],n=120,gF=gb(L,'stone',0xbdb6a8,false),gK=gb(L,'paint',0x2b2f36,false),gL=gb(L,'lamp',null,false);for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU;quad(gF,SP(CONC.rx0,CONC.rz0,a,CONC.y),SP(CONC.rx0,CONC.rz0,b,CONC.y),SP(CONC.rx1,CONC.rz1,b,CONC.y),SP(CONC.rx1,CONC.rz1,a,CONC.y),V(0,1,0));
   if(i%6===3){const p=SP(CONC.rx0+2,CONC.rz0+2,a,0);bx(gK,p.x-2.2,p.x+2.2,CONC.y,CONC.y+3,p.z-2.2,p.z+2.2);bx(gL,p.x-2.25,p.x+2.25,CONC.y+2.2,CONC.y+2.6,p.z-2.25,p.z+2.25)}
   if(i%10===0){const p=SP(CONC.rx0+6,CONC.rz0+6,a,0);for(let s2=0;s2<14;s2++){const t=s2/14;inst(L,'concrete',p.x,CONC.y+.25+s2*.56,p.z-s2*.0,1.8,.25,.6,-a,0xc9c2b4)}}}}
 /* ---------------------------------------------------------------- level 3 · the glass back of the upper tier, between raking steel columns */
 function backFacade(){const L=LV[3],n=96,gG=gb(L,'glass',null,false),gS=gb(L,'steel',0x2f3338,true);for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,m=(a+b)/2,o=W(Math.cos(m),0,Math.sin(m));
   quad(gG,SP(CONC.rx1-.6,CONC.rz1-.6,a,CONC.y),SP(CONC.rx1-.6,CONC.rz1-.6,b,CONC.y),SP(UT.rx1+.3,UT.rz1+.3,b,UT.y1),SP(UT.rx1+.3,UT.rz1+.3,a,UT.y1),o);
   beam(gS,SP(CONC.rx1-.3,CONC.rz1-.3,a,CONC.y),SP(UT.rx1+.6,UT.rz1+.6,a,UT.y1+.8),V(0,1,0),.5,.7);for(let k=1;k<6;k++){const t=k/6,P=q=>{const [x0,z0]=se(CONC.rx1-.6,CONC.rz1-.6,q),[x1,z1]=se(UT.rx1+.3,UT.rz1+.3,q);return W(x0+(x1-x0)*t,CONC.y+(UT.y1-CONC.y)*t,z0+(z1-z0)*t)};beam(gS,P(a),P(b),V(0,1,0),.06,.12)}}
  for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU;quad(gb(L,'concrete',0xd9d4cb,false),SP(UT.rx1-.6,UT.rz1-.6,a,UT.y1+1.2),SP(UT.rx1-.6,UT.rz1-.6,b,UT.y1+1.2),SP(UT.rx1+.8,UT.rz1+.8,b,UT.y1+1.2),SP(UT.rx1+.8,UT.rz1+.8,a,UT.y1+1.2),V(0,1,0))}}
 /* ---------------------------------------------------------------- the frame under the upper tier: 96 raking beams, columns on the concourse */
 function frameUT(){const L3=LV[3],L0=LV[0],gB=gb(L3,'concrete',0xc9c2b4,true),gC=gb(L0,'concrete',0xbdb6a8,true),n=96;
  const U=(a,t)=>{const [x0,z0]=se(UT.rx0,UT.rz0,a),[x1,z1]=se(UT.rx1,UT.rz1,a);return[x0+(x1-x0)*t,UT.y0+(UT.y1-UT.y0)*t-.8,z0+(z1-z0)*t]};
  for(let i=0;i<n;i++){const a=(i+.5)/n*TAU,[xa,ya,za]=U(a,0),[xb,yb,zb]=U(a,1);beam(gB,W(xa,ya-.6,za),W(xb,yb-.6,zb),V(0,1,0),.7,1.2);
   /* a column from the concourse to the beam, and a raking strut back to the facade */const t=.22,[xc,yc,zc]=U(a,t);beam(gC,W(xc,CONC.y,zc),W(xc,yc-1.2,zc),V(1,0,0),.9,.9);bxN(gb(L0,'concrete',0x9a9283,false),xc-.7,xc+.7,CONC.y,CONC.y+.2,zc-.7,zc+.7)}}
 /* ---------------------------------------------------------------- handrails down every aisle of both tiers */
 function aisleRails(){for(const [o,L] of[[LT,LV[1]],[UT,LV[3]]]){const g=gb(L,'steel',0x8a8f95,false),n=240;for(let i=0;i<n;i+=20){const a=(i+.5)/n*TAU;for(let k=0;k<o.rows;k++){const P=(t,y)=>{const [x0,z0]=se(o.rx0,o.rz0,a),[x1,z1]=se(o.rx1,o.rz1,a);return W(x0+(x1-x0)*t,y,z0+(z1-z0)*t)},y=o.y0+(o.y1-o.y0)*(k+1)/o.rows,y2=o.y0+(o.y1-o.y0)*(k+2)/o.rows;
    if(k<o.rows-1)beam(g,P(k/o.rows+.5/o.rows,y+.95),P((k+1)/o.rows+.5/o.rows,y2+.95),V(0,1,0),.05,.05);if(k%3===0){const p=P(k/o.rows+.5/o.rows,0);beam(g,V(p.x,y,p.z),V(p.x,y+.95,p.z),V(1,0,0),.04,.04)}}}}}
 /* ---------------------------------------------------------------- the vomitories' cheek walls */
 function vomWalls(o,L,vk0,vk1){const g=gb(L,'concrete',0x8a8f95,false),n=240;for(let v=0;v<12;v++){for(const s of[0,3]){const a=(v*20+15+s)/n*TAU;
   for(let k=vk0;k<=vk1;k++){const P=(t,y)=>{const [x0,z0]=se(o.rx0,o.rz0,a),[x1,z1]=se(o.rx1,o.rz1,a);return W(x0+(x1-x0)*t,y,z0+(z1-z0)*t)},y=o.y0+(o.y1-o.y0)*(k+1)/o.rows,yb=o.y0+(o.y1-o.y0)*vk0/o.rows-.1;quad(g,P(k/o.rows,yb),P((k+1)/o.rows,yb),P((k+1)/o.rows,y),P(k/o.rows,y),W(-Math.sin(a),0,Math.cos(a)).multiplyScalar(s?1:-1))}}}}
 /* ---------------------------------------------------------------- floodlights on the ring, two video screens at the goal ends, loudspeakers */
 function lights(){const L=LV[4],gL=gb(L,'lamp',null,false),gS=gb(L,'steel',0x2f3338,false),n=72;for(let i=0;i<n;i++){const a=(i+.5)/n*TAU,p=SP(RING.rx-2.4,RING.rz-2.4,a,RING.y-2.6),q=SP(RING.rx-4.4,RING.rz-4.4,a,RING.y-3.6);beam(gS,p,q,V(0,1,0),.12,.12);bx(gL,q.x-.7,q.x+.7,q.y-.9,q.y,q.z-.7,q.z+.7);
   if(i%6===3){const r=SP(RING.rx-2,RING.rz-2,a,RING.y-2.4);bx(gb(L,'paint',0x2b2f36,false),r.x-.5,r.x+.5,r.y-2.4,r.y,r.z-.5,r.z+.5)}}
  ANIM.screenM=new T.MeshStandardMaterial({color:0x101418,emissive:0x2f5f8d,emissiveIntensity:1.2,roughness:.4});for(const s of[-1,1]){const a=s>0?0:PI,c=SP(RING.rx-3,RING.rz-3,a,0),w=26,h=11,y=RING.y-4-h/2;
   const fr=gb(L,'steel',0x1f2328,false);bx(fr,c.x-(s>0?1.2:-.2)-.5,c.x-(s>0?1.2:-.2)+.5,y-h/2-.6,y+h/2+.6,c.z-w/2-.6,c.z+w/2+.6);const m=new T.Mesh(new T.PlaneGeometry(w,h),ANIM.screenM);m.position.set(c.x-s*1.9,y,c.z);m.rotation.y=-s*PI/2;L.add(m);
   for(const d of[-w/3,w/3])beam(fr,V(c.x-s*1.2,y+h/2+.6,c.z+d),V(c.x,RING.y-2,c.z+d),V(1,0,0),.12,.12)}}
 /* ---------------------------------------------------------------- the pitch side: corner flags, the tunnel canopy, photographers, a camera gantry, benches for the ball boys */
 function pitchSide(){const L=LV[0];for(const sx of[-52.5,52.5])for(const sz of[-34,34]){beam(gb(L,'paint',0xe9c25a,false),W(sx,0,sz),W(sx,1.5,sz),V(1,0,0),.04,.04);const f=mesh(L,new T.PlaneGeometry(.5,.35),'fabric',{use:C.seatR,shadow:false});f.position.copy(W(sx+.25,1.35,sz));f.material.side=T.DoubleSide;ANIM.flags.push({m:f,ph:sx+sz})}
  const gT=gb(L,'paint',0xe9e4da,false);for(let k=0;k<6;k++){const x=-57+k*1.6;quad(gT,W(x,3.1,-2.2),W(x+1.6,3.1-k*.08,-2.2),W(x+1.6,3.1-k*.08,2.2),W(x,3.1,2.2),V(0,1,0))}for(const z of[-2.2,2.2])beam(gb(L,'steel',C.steel,false),W(-57,3.1,z),W(-47.4,2.6,z),V(0,1,0),.06,.3);
  for(const s of[-1,1])for(let k=0;k<5;k++)personN(s*(55+R()*2),-14+k*7,.06,L,{stand:true,ry:s>0?PI:0,col:0x2b2f36});
  const gC=gb(LV[2],'steel',0x3a3f45,false);bxN(gC,-14,14,CR.y1-.3,CR.y1+.1,-CR.rz0-.5,-CR.rz0+2.5);for(let x=-12;x<=12;x+=4)inst(LV[2],'paint',x,CR.y1+.7,CR.rz0-1,.6,.6,1,0,0x2b2f36);
  for(const s of[-1,1])for(let k=0;k<6;k++)inst(L,'paint',s*(4+k*.8)+(s>0?6:-6),.3,40.6,.5,.6,.5,0,0x2b2f36)}
 /* ---------------------------------------------------------------- ramps up the dune and the turnstiles at the top; the service tunnel */
 function duneRamps(){const L=LV[0],gP=gb(L,'path',0xd8cdb0,false),gS=gb(L,'steel',C.steel2,false),gT=gb(L,'steel',0x3a3f45,false);
  const D=(a,t)=>{const [x0,z0]=se(CONC.rx1,CONC.rz1,a),[x1,z1]=se(DUNE.rx1,DUNE.rz1,a);return[x0+(x1-x0)*t,CONC.y*(1-t)+.15,z0+(z1-z0)*t]};
  for(const a0 of[PI/2,-PI/2,PI,PI*.72,-PI*.72,PI*.28,-PI*.28]){const legs=[[a0-.06,1,a0+.06,.66],[a0+.06,.66,a0-.06,.33],[a0-.06,.33,a0+.06,0]];
   for(const [aA,tA,aB,tB] of legs){const n=14;for(let j=0;j<n;j++){const u0=j/n,u1=(j+1)/n,P=(u,dw)=>{const a=aA+(aB-aA)*u,t=tA+(tB-tA)*u,[x,y,z]=D(a,t),r=Math.hypot(x,z);return W(x*(1+dw/r),y,z*(1+dw/r))};
     quad(gP,P(u0,-1.5),P(u1,-1.5),P(u1,1.5),P(u0,1.5),V(0,1,0));for(const dw of[-1.6,1.6]){const p=P(u0,dw),q=P(u1,dw);beam(gS,V(p.x,p.y+1,p.z),V(q.x,q.y+1,q.z),V(0,1,0),.05,.05);if(j%2===0)beam(gS,p,V(p.x,p.y+1,p.z),V(1,0,0),.04,.04)}
     if(j===7){const [lx,ly,lz]=D(aA+(aB-aA)*.5,tA+(tB-tA)*.5);asset('lamp_park',lx,ly-.15,-lz,0,1,undefined,L)}}}
   /* turnstiles and a gate canopy at the concourse edge */for(let k=-5;k<=5;k++){const p=SP(CONC.rx1-1.5,CONC.rz1-1.5,a0+k*.008,0);inst(L,'steel',p.x,CONC.y+.55,p.z,.4,1.1,1.2,-a0,0x3a3f45)}const c1=SP(CONC.rx1-1.5,CONC.rz1-1.5,a0-.05,CONC.y+3.2),c2=SP(CONC.rx1-1.5,CONC.rz1-1.5,a0+.05,CONC.y+3.2);beam(gT,c1,c2,V(0,1,0),4,.2)}
  /* the service and players' tunnel into the west dune */const p=SP(DUNE.rx1-6,DUNE.rz1-6,PI,0);bxN(gb(L,'concrete',0x8a8f95,true),p.x-1,p.x+1,0,6,-p.z-5,-p.z-4.4);bxN(gb(L,'concrete',0x8a8f95,true),p.x-1,p.x+1,0,6,-p.z+4.4,-p.z+5);bxN(gb(L,'concrete',0x8a8f95,true),p.x-1,p.x+1,5.4,6.4,-p.z-5,-p.z+5);bxN(gb(L,'paint',0x1f2328,false),p.x+.4,p.x+.5,0,5.4,-p.z-4.4,-p.z+4.4)}
 /* ---------------------------------------------------------------- the plaza: ticket booths, bike racks, a bus stop */
 function plazaKit(){const L=LD;for(let k=0;k<4;k++){const z=-45+k*30;bxN(gb(L,'paint',0x2f5f8d,true),PLAZA.x0-12,PLAZA.x0-8,.04,2.8,z,z+3);bxN(gb(L,'glass',null,false),PLAZA.x0-12.05,PLAZA.x0-11.95,1,2.2,z+.4,z+2.6)}
  const gB=gb(L,'steel',0x8a8f95,false);for(let k=0;k<40;k++){const z=PLAZA.z0-30+k*1;beam(gB,W(PLAZA.x1-12,0,z),W(PLAZA.x1-12,.8,z),V(1,0,0),.03,.6)}for(let k=0;k<14;k++)asset('bicycle',PLAZA.x1-12.5,.04,-(PLAZA.z0-29+k*2.6),PI/2,1,[0x2b2f36,0xc4532f,0x2f5f8d][k%3],L);
  asset('bus_shelter',176,0,0,PI/2,1,undefined,L);asset('bus_city',183,.05,-14,0,1,undefined,L)}
 /* ---------------------------------------------------------------- level 4 · twelve masts on the dune, their stays, the catwalks */
 function masts(){const L=LV[4],gS=gb(L,'steel',0x2f3338,true),gC=gb(L,'cable',null,false),gF=gb(L,'concrete',0xa8a090,false);
  for(let i=0;i<RING.masts;i++){const a=i/RING.masts*TAU+PI/RING.masts,[x,z]=se(RING.rx,RING.rz,a),[xo,zo]=se(RING.rx*1.3,RING.rz*1.3,a),y0=CONC.y-1.5;
   const n=10;for(let k=0;k<n;k++){const y=y0+(RING.mh-y0)*k/n,y2=y0+(RING.mh-y0)*(k+1)/n,w=2.6-1.4*k/n,w2=2.6-1.4*(k+1)/n;beam(gS,W(x,y,z),W(x,y2,z),V(1,0,0),(w+w2)/2,(w+w2)/2)}
   bxN(gb(G0,'concrete',0xa8a090,false),x-3,x+3,y0-.5,y0+.3,z-3,z+3);beam(gS,W(x,RING.mh,z),W(x,RING.mh+4,z),V(1,0,0),.4,.4);
   /* backstays to an anchor in the dune, forestays to the ring either side */beam(gC,W(x,RING.mh-1,z),W(xo,2,zo),V(0,1,0),.12,.12);bxN(gb(G0,'concrete',0xa8a090,false),xo-1.6,xo+1.6,0,2.4,zo-1.6,zo+1.6);
   for(const d of[-1,-.5,.5,1]){const [x2,z2]=se(RING.rx,RING.rz,a+d*PI/RING.masts*.92);beam(gC,W(x,RING.mh-2,z),W(x2,RING.y+1.8,z2),V(0,1,0),.08,.08)}
   /* a lamp at the top for the night and the aircraft */bxN(gb(L,'lamp',null,false),x-.4,x+.4,RING.mh+4,RING.mh+4.6,z-.4,z+.4)}}
 /* ---------------------------------------------------------------- level 4 · the compression ring: a steel box 3 × 4 m, a catwalk on top */
 function ringBeam(){const L=LV[4],n=192,gS=gb(L,'steel',0x4a4f55,true),gW=gb(L,'steel',0x6a6f75,false);for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU;beam(gS,SP(RING.rx,RING.rz,a,RING.y),SP(RING.rx,RING.rz,b,RING.y),V(0,1,0),3,4);
   const pa=SP(RING.rx,RING.rz,a,RING.y+2.6),pb=SP(RING.rx,RING.rz,b,RING.y+2.6);for(const s of[-1.4,1.4]){const o=V(Math.cos(a),0,-Math.sin(a)).multiplyScalar(s);beam(gW,V().copy(pa).add(o),V().copy(pb).add(o),V(0,1,0),.05,.05)}if(i%2===0)inst(L,'steel',pa.x,pa.y-.3,pa.z,.05,1.1,.05,0,C.steel2)}}
 /* ---------------------------------------------------------------- level 5 · 96 blades from retired turbines: lofted, twisted, tapering; a clamp at each root, a lamp at each tip */
 function blades(){const L=LV[5],gB=gb(L,'paint',C.blade,false),gC=gb(L,'steel',0x2f3338,false),nS=12,nR=10;ANIM.tipM=new T.MeshStandardMaterial({color:0xfff2d0,emissive:0xffe2a8,emissiveIntensity:1.6,roughness:.3});const tg=new T.BoxGeometry(.6,.3,.6);
  for(let i=0;i<BL.n;i++){const a=i/BL.n*TAU,O=SP(RING.rx-1.5,RING.rz-1.5,a,RING.y-1.2),Ip=SP(BL.rx,BL.rz,a,BL.y),ax=V().subVectors(Ip,O),Ln=ax.length();ax.normalize();const side=V().crossVectors(ax,V(0,1,0)).normalize(),up=V().crossVectors(side,ax).normalize(),tw0=(i%2?1:-1)*.55;
   const sec=[];for(let k=0;k<=nS;k++){const t=k/nS,c=3.8*(1-t)+.6*t-(t<.15?(.15-t)*8:0)*.0,th=c*(t<.12?.6:.24),tw=tw0*(1-t)+.08,P0=V().copy(O).addScaledVector(ax,Ln*t).add(V(0,-4*t*t,0)),ring=[];
    for(let j=0;j<nR;j++){const q=j/nR*TAU,u=Math.cos(q)*c/2,v=Math.sin(q)*th/2*(Math.cos(q)>0?1:.7),cu=Math.cos(tw),su=Math.sin(tw);ring.push(V().copy(P0).addScaledVector(side,u*cu-v*su).addScaledVector(up,u*su+v*cu))}sec.push(ring)}
   for(let k=0;k<nS;k++)for(let j=0;j<nR;j++){const j2=(j+1)%nR;quad(gB,sec[k][j],sec[k][j2],sec[k+1][j2],sec[k+1][j],V().copy(sec[k][j]).sub(V().copy(O).addScaledVector(ax,Ln*k/nS)))}
   beam(gC,V().copy(O).addScaledVector(ax,-1),V().copy(O).addScaledVector(ax,1.6),up,2.4,1.6);
   const tip=V().copy(O).addScaledVector(ax,Ln).add(V(0,-4,0));const lm=new T.Mesh(tg,ANIM.tipM);lm.position.set(tip.x,tip.y-.4,tip.z);L.add(lm)}}
 /* ---------------------------------------------------------------- people: a match crowd in parts of the bowl, the plaza, the concourse, the dyke */
 function people2(){const L1=LV[1],L3=LV[3];let n=0;const sit=(o,L,k,a)=>{const t=(k+.5)/o.rows,[x0,z0]=se(o.rx0,o.rz0,a),[x1,z1]=se(o.rx1,o.rz1,a),x=x0+(x1-x0)*t,z=z0+(z1-z0)*t,y=o.y0+(o.y1-o.y0)*(k+1)/o.rows;asset(R()<.5?'man_sit':'woman_sit',x,y-.02,-z,Math.atan2(-z,-x),1,pick(PCOL),L);n++};
  for(let i=0;i<80;i++){const a=R()*TAU;sit(LT,L1,(R()*LT.rows)|0,a)}for(let i=0;i<60;i++){const a=R()*TAU;sit(UT,L3,(R()*UT.rows)|0,a)}M.crowd=n;
  for(let i=0;i<90;i++){const x=PLAZA.x0-30+R()*(PLAZA.x1-PLAZA.x0+20),z=PLAZA.z0+R()*(PLAZA.z1-PLAZA.z0);personN(x,z,.04,LD)}
  for(let i=0;i<60;i++){const a=R()*TAU,[x,z]=se(CONC.rx0+3+R()*12,CONC.rz0+3+R()*12,a);personN(x,z,CONC.y,LV[0])}
  for(let i=0;i<30;i++){personN(DYKE.x0+R()*(DYKE.x1-DYKE.x0),(DYKE.z0+DYKE.z1)/2+(R()-.5)*3,DYKE.h,LD)}for(let i=0;i<20;i++)personN(DYKE.west+(R()-.5)*3,-150+R()*400,DYKE.h,LD)}
 /* ---------------------------------------------------------------- gulls; the turbines turn; the flags; the blade tips glow */
 function movers(){for(let q2=0;q2<16;q2++){const g=new T.Group();for(const s of[-1,1]){const w=mesh(g,new T.BoxGeometry(.9,.04,.22),'paint',{use:0xf2efe8,shadow:false});w.position.x=s*.42;w.rotation.z=s*.25}mesh(g,new T.BoxGeometry(.18,.16,.5),'paint',{use:0xe9e4da,shadow:false});LD.add(g);g.userData={r:60+R()*90,y:40+R()*40,w:(R()<.5?1:-1)*(.05+R()*.06),ph:R()*TAU};ANIM.birds.push(g)}
  M.anim=t=>{ANIM.rotors.forEach(o=>o.r.rotation.x=t*.9+o.ph);ANIM.flags.forEach(f=>{f.m.rotation.y=.35*Math.sin(t*2.2+f.ph);f.m.scale.x=.85+.15*Math.sin(t*3.1+f.ph)});
   if(ANIM.tipM)ANIM.tipM.emissiveIntensity=1.2+.6*Math.sin(t*.8);if(ANIM.screenM){const c=(t%30)/30;ANIM.screenM.emissive.setHex(c<.5?0x2f5f8d:c<.75?0xb0442e:0x3f7f5a)}
   ANIM.birds.forEach((g,i)=>{const u=g.userData,a=u.ph+t*u.w;g.position.set(u.r*Math.cos(a)-40,u.y+2*Math.sin(t*.7+i),u.r*Math.sin(a));g.rotation.y=-a-(u.w>0?0:PI);g.children.forEach((c,j)=>{if(j<2)c.rotation.z=(j?1:-1)*(.25+.35*Math.sin(t*5+i))})})}}
 /* ---------------------------------------------------------------- the levels for the panel and the exploded view */
 function meta(){const hr=(n,us,ar,x,y,zN)=>({nm:n,use:us,ar,local:W(x,y,zN)});const seats=(M.seatsL||0)+(M.seatsU||0);
  const fl=[{n:'The pitch and the dune, ±0',t:'The pitch and the dune · hybrid grass, the tunnel, the dugouts; the dune with its terrace steps to the plaza; the concourse at +12 under the upper tier',y:.2,area:9200+7800,rooms:[hr('The pitch, hybrid grass, 105 × 68 m','green',7140,0,1,0),hr('The concourse at +12: kiosks, toilets, stairs','culture',7800,0,13,80),hr('The club museum and shop in the dune','culture',900,95,2,60),hr('The terrace steps to the plaza','green',3200,128,6,0)]},
   {n:'The lower tier',t:`The lower tier · ${(M.seatsL||0).toLocaleString('en')} seats in 22 rows, twelve vomitories, the front rail of glass`,y:LT.y1,area:7600,rooms:[hr('The lower tier, close to the grass','culture',7600,0,7,-56)]},
   {n:'The club ring, +13',t:'The club ring · a band of glass between the tiers: 60 boxes, two lounges, the press box',y:CR.y0,area:4200,rooms:[hr('Boxes and lounges behind the glass','culture',4200,0,15,70)]},
   {n:'The upper tier',t:`The upper tier · ${(M.seatsU||0).toLocaleString('en')} seats in 26 rows, its glass back between 96 raking columns`,y:UT.y1,area:14800,rooms:[hr('The upper tier','culture',14800,0,32,-84)]},
   {n:'The ring and the masts, +56',t:'The compression ring · a steel box 3 × 4 m round the bowl on twelve masts of 76 m, with stays to the dune',y:RING.y,area:0,rooms:[hr('The compression ring and its catwalk','civic',0,0,57,-100)]},
   {n:'The roof: 96 blades',t:'The roof · 96 blades from retired wind turbines, 50 m each, clamped at the root, a lamp at each tip',y:BL.y,area:21000,rooms:[hr('96 re-used turbine blades','civic',21000,0,52,-80)]}];
  fl.forEach((f,k)=>{const L=LV[k];L.userData.info={t:f.t,s:f.rooms.map(r=>r.nm).join(' · ')};L.userData.fl={name:f.n,lv:k,y:f.y,area:Math.round(f.area/10)*10,fg:L,rooms:f.rooms};M.floorList.push(L)});
  M.fps.push({name:'Hav Arena',x:0,z:0,w:224,d:192,ry:0,floors:1,top:RING.mh+4,lvTop:5,kind:'vol',label:false,use:'culture',y0:0,area:52000});M.seats=seats;
  M.R1=150;M.cy=16;M.hk=1;M.gapX=20;M.startMode=window.__noEx?null:'explode'}
};
return function(p,Rr){M=K.M;R=Rr||M.R;gen();};
});
