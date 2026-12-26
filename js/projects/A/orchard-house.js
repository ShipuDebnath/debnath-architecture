/* Debnath Studio · Orchard House (orchard-house) · project model, from the approved draft (sketches/orchard-house-DBC, draft 1..8): D + B + C,
   the cloister, the barn and the canopy. An old apple orchard on Zealand: 42 trees in six rows, two old tractor lanes, open fields to the south.
   D's cloister of low turf-roofed rooms wraps ten of the old trees; its north range rises into B's tall barn of tarred boards with a loft; from the loft
   C's timber truss bridge flies south between the crowns, over the court, the colonnade and the long pool, to a glass prow over the fields, with a
   spiral stair down to the field. A sauna at the field edge, a kitchen garden and glasshouse to the west, bees in the meadow, the lane and the white farm.
   x east, z south (the fields), y up, metres. The sketches use z north: z here = −zN (tools/concept-sketch/orchard-house-DBC/geo.js). */
Studio.register('orchard-house',function(K){'use strict';
const {box,mesh,inst,asset,T,reg}=K;
let M,R,ANIM;
const V=(x,y,z)=>new T.Vector3(x,y,z),D2R=Math.PI/180,PI=Math.PI,TAU=Math.PI*2;
const ROWS=[-24,-18,-6,0,12,18],COLS=[-18,-12,-6,0,6,12,18],TREES=[];for(const z of ROWS)for(const x of COLS)TREES.push([x,z]);
const SITE={x0:-32,x1:32,z0:-32,z1:36},ROAD={z0:42,z1:48};
const BARN={x0:-17.5,x1:17.5,z0:1.5,z1:8.5,e:5.6,r:10.4,loft:[-5,10],fl:5};
const WW={x0:-17.5,x1:-13,z0:-11.5,z1:1.5,h:3.2},EW={x0:13,x1:17.5,z0:-11.5,z1:1.5,h:3.2},COL={x0:-17.5,x1:17.5,z0:-13,z1:-11.5,h:2.9};
const BR={x0:-4.3,x1:-1.7,z0:-26,z1:1.5,y0:5,y1:7.8,legs:[-21,-29]},PROW={x0:-6,x1:0,z0:-34,z1:-26,y0:5,y1:8.4};
const POOL={x0:-11,x1:9,z0:-16.6,z1:-14.2},SAUNA={x0:12,x1:15,z0:-30,z1:-27},GREEN={x0:-30,x1:-26,z0:22,z1:28},BEDS={x0:-31,x1:-21,z0:8,z1:19},PARK={x0:17,x1:30,z0:29,z1:36};
const STAIR={x:-7.6,z:-31,r:1.3};
const W=(x,y,zN)=>V(x,y,-zN);const TERRA=[0xb8603f,0xc4714a,0xd9c29a,0x8a7a6a];
const KEEP=[[WW.x0-.4,WW.x1+.4,WW.z0-.4,WW.z1+.2,0,4.4],[EW.x0-.4,EW.x1+.4,EW.z0-.4,EW.z1+.2,0,4.4],[BARN.x0-.5,BARN.x1+.5,BARN.z0-.5,BARN.z1+.5,0,12],[COL.x0-.4,COL.x1+.4,COL.z0-.4,COL.z1+.2,0,4],[BR.x0-.45,BR.x1+.45,BR.z0,BR.z1,BR.y0-.35,BR.y1+.6],[PROW.x0-.4,PROW.x1+.4,PROW.z0-.4,PROW.z1,PROW.y0-.35,PROW.y1+.6]];
const C={tar:0x2e2a27,tar2:0x3b3530,oak:0xc9a46a,larch:0xb88a5a,zinc:0x8b95a0,turf:0x6f8f4a,steel:0x2b2f36,white:0xf2efe8,lime:0xefe9dc,conc:0xc9c2b4,gravel:0xd9cfb6,brick:0x9a5a44,roof:0x3c3f42,
 cloth:[0x8a3a2a,0x2f5f8d,0xe9c25a,0x3f5e3c,0xc4532f,0xf2efe8,0x6d655a,0x3f7f8a],pot:[0x3f7f8a,0xc4714a,0xe9e4da,0x2b2f36,0x8a9a5c,0xb8603f,0xd9c29a,0x5a95a0,0xe9c25a],apple:[0xb8322a,0xc94a2a,0xd9a03a,0x9a2a24,0x8fa83a]};
const LAT=55.6;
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
 GBS=new Map();ANIM={birds:[],turb:[],smoke:[],tractor:null,swing:null,bees:[],hammock:null,wash:[]};
 const G0=M.L.ground,CX=M.L.context,LD=M.L.land;
 const mk=lv=>{const g=new T.Group();g.userData.level=lv;g.userData.y0=0;M.L.building.add(g);M.floors.push(g);return g};
 const LV=[mk(0),mk(1)];const F0=.3,F1=BARN.fl+.35;
 M.sunFn=h=>{const d=SDIR(h);return d};
 ground();fields();lane();farm();orchard();kitchenGarden();drive();barn();barnInside();wings();wingsInside();colonnade();court();canopy();prow();spiralStair();pool();sauna();refine();refine2();movers();
 flushGB();meta();
 function plane(zN0,zN1,x0=-1500,x1=1500,y=0,role='ground',par=G0){const g=new T.PlaneGeometry(x1-x0,zN1-zN0);g.rotateX(-PI/2);const m=mesh(par,g,role,{shadow:false});m.position.set((x0+x1)/2,y,-(zN0+zN1)/2);return m}
 /* ---------------------------------------------------------------- the ground: the orchard's grass, the meadow under the trees, the mown lanes */
 function ground(){plane(-1500,1500);reg(0,-2,SITE.x1-SITE.x0+8,SITE.z1-SITE.z0+8,1);
  bxN(gb(G0,'lawn',null,false),SITE.x0,SITE.x1,0,.03,SITE.z0,SITE.z1);
  /* a meadow under every row of trees, mown paths in the lanes between */for(const z of ROWS)bxN(gb(G0,'field',0x9a9a5a,false),-21,21,.03,.05,z-1.8,z+1.8);for(const z of[-21,-28.5,6,26,31])bxN(gb(G0,'field',0x6f8f4a,false),-21,21,.03,.045,z-.9,z+.9);
  for(let k=0;k<420;k++){const x=-21+R()*42,zr=ROWS[(R()*ROWS.length)|0]+(R()-.5)*3.4;if(Math.abs(x)<13.4&&zr>-12&&zr<2)continue;asset('grass_tuft',x,.04,-zr,R()*6,.7+R()*.6,0x8a9a5c,LD)}
  for(let k=0;k<110;k++){const x=-21+R()*42,zr=ROWS[(R()*ROWS.length)|0]+(R()-.5)*3.2;if(Math.abs(x)<13.4&&zr>-12&&zr<2)continue;asset('wildflowers',x,.04,-zr,R()*6,.6+R()*.4,pick([0xe9e4da,0xe9c25a,0x8a7bb0,0xc4532f]),LD)}}
 /* ---------------------------------------------------------------- the fields to the south: barley, a ploughed field, clover, tramlines; tree belts and a far church */
 function fields(){const crops=[[0xc9a85a,.75,1],[0x7a5a3a,.06,0],[0x8fae5a,.25,0],[0xd9c27a,.7,1],[0x6f8f4a,.35,0],[0xb8985a,.06,0]];let z=SITE.z0-.5,i=0;
  while(z>-420){const d=40+((i*37)%30),[col,h,tram]=crops[i%crops.length],gF=gb(G0,'field',col,false);bxN(gF,-420,420,0,h,z-d,z);
   if(tram)for(let q=z-6;q>z-d+2;q-=18)bxN(gb(G0,'field',0x9a8550,false),-420,420,h-.02,h+.005,q-.35,q);else if(h<.1)for(let q=z-1;q>z-d;q-=.9)bxN(gb(G0,'field',0x5e452c,false),-420,420,h,h+.05,q-.25,q);
   /* a hedgerow and a track between fields */bxN(gb(G0,'path',null,false),-420,420,0,.06,z-d-3,z-d);for(let x=-400;x<400;x+=11+R()*8)asset(pick(['tree_oak','tree_maple','tree_lime','tree_poplar']),x,0,-(z-d-1.5),R()*6,.8+R()*.5,0x4f6e3c,CX);
   z-=d+3;i++}
  /* belts of trees east and west of the orchard, beyond the hedges */for(const sx of[-1,1])for(let zN=-30;zN<120;zN+=7+R()*5)asset(pick(['tree_oak','tree_lime','tree_maple','tree_birch']),sx*(48+R()*20),0,-zN,R()*6,.9+R()*.4,0x4f6e3c,CX);
  /* the village church across the fields: white walls, a stepped gable tower, a red tile roof */{const gS=gb(CX,'stucco',0xf2efe8,true),gT=gb(CX,'tile',null,true),cx=-210,cz=180;bxN(gS,cx,cx+26,0,8,cz,cz+9);quad(gT,W(cx,8,cz),W(cx+26,8,cz),W(cx+26,13,cz+4.5),W(cx,13,cz+4.5),V(0,1,1));quad(gT,W(cx,8,cz+9),W(cx+26,8,cz+9),W(cx+26,13,cz+4.5),W(cx,13,cz+4.5),V(0,1,-1));
   bxN(gS,cx-8,cx,0,18,cz+.5,cz+8.5);for(let q=0;q<5;q++)bxN(gS,cx-8,cx,18+q*1.2,19.2+q*1.2,cz+.5+q*.8,cz+8.5-q*.8)}
  /* three wind turbines far over the fields, turning */for(const [x,zN] of[[-260,-380],[-120,-420],[60,-400]]){beam(gb(CX,'paint',0xf2efe8,false),W(x,0,zN),W(x,90,zN),V(1,0,0),3,3);inst(CX,'paint',x,91,-zN,3,3,7,0,0xf2efe8);const g=new T.Group();g.position.copy(W(x,91,zN+4));CX.add(g);for(let b=0;b<3;b++){const bl=mesh(g,new T.BoxGeometry(2,58,.6),'paint',{use:0xf2efe8,shadow:false});bl.geometry.translate(0,29,0);bl.rotation.z=b*TAU/3}ANIM.turb.push(g)}}
 /* ---------------------------------------------------------------- the lane to the north: tarmac, grass verges, the old farm's lime avenue, a mailbox */
 function lane(){box(G0,'road',0,.04,-(ROAD.z0+ROAD.z1)/2,3000,.08,ROAD.z1-ROAD.z0,{plain:true});bxN(gb(G0,'path',null,false),-1500,1500,0,.06,ROAD.z0-1,ROAD.z0);bxN(gb(G0,'path',null,false),-1500,1500,0,.06,ROAD.z1,ROAD.z1+1);
  for(let x=-300;x<300;x+=9)asset('tree_lime',x,0,-(ROAD.z1+3),R()*6,.95+R()*.2,0x4f7e40,CX);for(let x=-300;x<300;x+=55)asset('lamp_street',x,0,-(ROAD.z0-1.6),PI/2,1,0x2b2f36,LD);
  inst(LD,'paint',22.4,1.1,-(ROAD.z0-1.4),.45,.35,.5,0,0xc4532f);inst(LD,'steel',22.4,.5,-(ROAD.z0-1.4),.06,1,.06,0,0x2b2f36);asset('sign_post',29,0,-(ROAD.z0-1.4),0,1,0xf2efe8,LD)}
 /* ---------------------------------------------------------------- the white farm across the lane and its barns */
 function farm(){if(M.noCtx)return;const gS=gb(CX,'stucco',0xefe9dc,true),gT=gb(CX,'tile',null,true),gW=gb(CX,'win',null,false),gD=gb(CX,'tar',null,true),gR=gb(CX,'roofdark',null,true);
  const range=(g,gr,x0,x1,zN0,zN1,e,r)=>{bxN(g,x0,x1,0,e,zN0,zN1);const zm=(zN0+zN1)/2;for(const zN of[zN0,zN1])quad(gr,W(x0-.4,e-.2,zN+(zN===zN0?-.5:.5)),W(x1+.4,e-.2,zN+(zN===zN0?-.5:.5)),W(x1+.4,r,zm),W(x0-.4,r,zm),V(0,1,zN===zN0?1:-1));quad(g,W(x0,e,zN0),W(x0,e,zN1),W(x0,r,zm),W(x0,r,zm),V(-1,0,0));quad(g,W(x1,e,zN0),W(x1,e,zN1),W(x1,r,zm),W(x1,r,zm),V(1,0,0))};
  range(gS,gT,40,58,24,32,3.4,8);for(let x=41.5;x<57;x+=2.4){bxN(gW,x,x+1.1,1,2.4,23.95,24.02);bxN(gW,x,x+1.1,1,2.4,31.98,32.05)}bxN(gb(CX,'paint',0x3d5a6e,false),48.4,49.6,0,2.2,23.9,24);inst(CX,'brick',44,8.4,-28,.8,1.6,.8,0);inst(CX,'brick',54,8.4,-28,.8,1.6,.8,0);
  range(gD,gR,60,64,14,34,3.8,7.4);range(gS,gT,40,58,56,64,4,8.6);range(gb(CX,'paint',0x8a3a2a,true),gR,62,76,44,58,4.5,9);
  bxN(gb(CX,'path',null,false),38,78,0,.07,34,ROAD.z0);asset('tree_oak',36,0,-38,0,1.3,0x4f6e3c,CX);asset('tree_oak',66,0,-10,1,1.2,0x4f6e3c,CX);asset('van',52,.07,-37,PI/2,1,0xf2efe8,CX)}
 /* ---------------------------------------------------------------- the 42 old apple trees: a short leaning trunk, four or five scaffold limbs, a broad open crown, fruit */
 /* places the house keeps clear of the crowns: pruned back from the walls, the roofs and the canopy */
 function clear(p,r){/* p in engine coords; pushes a blob of radius r out of every box it touches */for(const [a,b,c,d,y0,y1] of KEEP){const zN=-p.z;if(p.y+r*.7<y0||p.y-r*.7>y1)continue;if(p.x+r<a||p.x-r>b||zN+r<c||zN-r>d)continue;
   const m=[[p.x+r-a,()=>p.x=a-r],[b-(p.x-r),()=>p.x=b+r],[zN+r-c,()=>p.z=-(c-r)],[d-(zN-r),()=>p.z=-(d+r)],[p.y+r*.7-y0,()=>p.y=y0-r*.7]];if(y1<6)m.pop();m.sort((u,v)=>u[0]-v[0]);m[0][1]()}return p}
 function appleTree(x,zN,s=1,o={}){const gT=gb(LD,'trunk',null,false),lean=(R()-.5)*.5,h0=(1.45+R()*.35)*s;const base=W(x,0,zN),top=W(x+lean*.4,h0,zN+(R()-.5)*.3);beam(gT,base,top,V(1,0,0),.3*s,.3*s);
  const crown=[];const nL=4+((R()*2)|0);for(let k=0;k<nL;k++){const a=k/nL*TAU+R()*.6,L=(1.2+R()*.6)*s;const end=clear(V(top.x+Math.cos(a)*L,h0+(.9+R()*.7)*s,top.z+Math.sin(a)*L),.5);beam(gT,top,end,V(0,1,0),.15*s,.15*s);
   const tw=clear(V(end.x+Math.cos(a+.6)*.6*s,end.y+.45*s,end.z+Math.sin(a+.6)*.6*s),.3);beam(gT,end,tw,V(0,1,0),.07*s,.07*s);crown.push(end)}
  const greens=[0x45633a,0x55703c,0x617d42,0x4b683a,0x6a8644];const cy=h0+1.55*s;
  for(const e of crown){const r=(.95+R()*.3)*s,p=clear(V(e.x,e.y+.35*s,e.z),r);inst(LD,'canopy',p.x,p.y,p.z,r,(.7+R()*.2)*s,r*(.9+R()*.2),R()*6,pick(greens))}
  {const p=clear(V(top.x,cy+.3*s,top.z),1.35*s);inst(LD,'canopy',p.x,p.y,p.z,1.35*s,.8*s,1.35*s,R()*6,pick(greens))}for(let k=0;k<4;k++){const a=R()*TAU,r=1.35*s,p=clear(V(top.x+Math.cos(a)*r,cy-.2*s+R()*.6,top.z+Math.sin(a)*r),.8*s);inst(LD,'canopy',p.x,p.y,p.z,.8*s,.55*s,.8*s,R()*6,pick(greens))}
  if(o.noFruit)return;const ac=pick(C.apple);for(let k=0;k<18;k++){const a=R()*TAU,r=(1.5+R()*.7)*s,y=cy-.65*s+R()*1.2*s,p=V(top.x+Math.cos(a)*r,y,top.z+Math.sin(a)*r),q=clear(p.clone(),.1);if(q.distanceTo(p)>.01)continue;inst(LD,'canopy',p.x,p.y,p.z,.07,.07,.07,0,R()<.85?ac:pick(C.apple))}
  for(let k=0;k<4;k++){const a=R()*TAU,r=R()*2.4*s;inst(LD,'canopy',top.x+Math.cos(a)*r,.07,top.z+Math.sin(a)*r,.07,.06,.07,0,ac)}}
 function orchard(){for(const [x,zN] of TREES)appleTree(x+(R()-.5)*.4,zN+(R()-.5)*.4,.92+R()*.18);
  /* the bees: four hives on stands in the meadow, east */for(let k=0;k<4;k++){const zN=-8+k*2.4,x=26.5;inst(LD,'timber',x,.25,-zN,.6,.5,.5,0,null);inst(LD,'paint',x,.75,-zN,.5,.5,.5,0,[0xe9d9a0,0xf2efe8,0x8fae9a,0xe9c25a][k]);inst(LD,'paint',x,.62,-zN,.52,.16,.52,0,0xd9c29a);inst(LD,'zinc',x,1.04,-zN,.62,.06,.62,0,null)}
  /* an orchard ladder and crates of picked apples */beam(gb(LD,'timber',0xb88a5a,false),W(7.3,0,-17),W(6.4,3.2,-17.6),V(0,0,1),.08,.6);for(let k=0;k<5;k++){const x=8+k*.6,zN=-19.2;inst(LD,'timber',x,.18+((k%2)?.36:0),-zN,.5,.32,.4,0,null);if(!(k%2))for(let q=0;q<6;q++)inst(LD,'canopy',x-.15+(q%3)*.15,.37,-(zN-.08+(q>2?.16:0)),.07,.07,.07,0,pick(C.apple))}
  /* a swing in the old tree by the lane */{const g=new T.Group();g.position.copy(W(-12,3.1,15.2));LD.add(g);const gg=Geo(),gS=Geo();for(const dx of[-.3,.3])beam(gg,V(dx,0,0),V(dx,-2.5,0),V(0,0,1),.02,.02);bx(gS,-.35,.35,-2.55,-2.5,-.14,.14);const m1=emit(g,gg,'paint',{use:0xe9e4da,edge:false}),m2=emit(g,gS,'timber',{edge:false});if(m1)m1.castShadow=false;ANIM.swing=g}}
 /* ---------------------------------------------------------------- the kitchen garden, west: raised beds, currants, rhubarb, the glasshouse, a compost bay */
 function kitchenGarden(){const gB=gb(LD,'timber',C.larch,true),gS=gb(LD,'field',0x5e452c,false);for(let x=BEDS.x0;x<BEDS.x1;x+=2.6){bxN(gB,x,x+1.4,0,.5,BEDS.z0,BEDS.z1);bxN(gS,x+.06,x+1.34,.5,.52,BEDS.z0+.06,BEDS.z1-.06);
   for(let zN=BEDS.z0+.5;zN<BEDS.z1-.3;zN+=.6)inst(LD,'canopy',x+.4+R()*.6,.66,-zN,.26,.18,.26,0,pick([0x6f8f4a,0x8fae5a,0x4f6e3c,0x9a8a3a]))}
  bxN(gb(LD,'path',null,false),BEDS.x0-1,BEDS.x1+1,0,.06,BEDS.z0-1,BEDS.z1+1);for(let zN=BEDS.z0;zN<BEDS.z1;zN+=1.6)asset('shrub_round',BEDS.x0-2.6,0,-zN,R()*6,.7,0x4f6e3c,LD);
  /* the glasshouse: a slender timber frame, glass all round, a brick plinth, tomatoes inside */{const {x0,x1,z0,z1}=GREEN,e=2.2,r=3.4,xm=(x0+x1)/2,gG=gb(LD,'glass',null,false),gF=gb(LD,'timber',C.white,false),gK=gb(LD,'brick',null,true);bxN(gK,x0,x1,0,.5,z0,z1);
   for(const zN of[z0,z1])bxN(gG,x0,x1,.5,e,zN-.02,zN+.02);for(const x of[x0,x1])bxN(gG,x-.02,x+.02,.5,e,z0,z1);for(const zN of[z0,z1]){quad(gG,W(x0,e,zN),W(xm,r,zN),W(xm,r,zN),W(x1,e,zN),V(0,0,zN===z0?1:-1))}
   quad(gG,W(x0,e,z0),W(x0,e,z1),W(xm,r,z1),W(xm,r,z0),V(-1,1,0));quad(gG,W(x1,e,z0),W(x1,e,z1),W(xm,r,z1),W(xm,r,z0),V(1,1,0));
   for(let zN=z0;zN<=z1+.01;zN+=1){for(const x of[x0,x1])bxN(gF,x-.04,x+.04,.5,e,zN-.04,zN+.04);beam(gF,W(x0,e,zN),W(xm,r,zN),V(0,0,1),.06,.06);beam(gF,W(x1,e,zN),W(xm,r,zN),V(0,0,1),.06,.06)}beam(gF,W(xm,r,z0),W(xm,r,z1),V(0,1,0),.08,.08);
   for(let zN=z0+.6;zN<z1-.4;zN+=.7)for(const x of[x0+.6,x1-.6]){inst(LD,'canopy',x,1,-zN,.25,.5,.25,0,0x4f6e3c);inst(LD,'canopy',x+.1,1.1,-zN,.05,.05,.05,0,0xc4532f)}}
  for(let k=0;k<3;k++)bxN(gb(LD,'timber',0x8a6a4a,true),-31,-29.6,0,1,30+k*1.5,31.3+k*1.5)}
 /* ---------------------------------------------------------------- the drive from the lane, two parking places, the path to the front door */
 function drive(){const gG=gb(G0,'path',null,false);bxN(gG,23,27,.03,.07,30,ROAD.z0);bxN(gG,PARK.x0,PARK.x1,.03,.07,PARK.z0,PARK.z1);
  for(let zN=6.5;zN<29.5;zN+=1.1)bxN(gb(G0,'stone',0xb4ada0,false),21.6+(R()-.5)*.2,22.8+(R()-.5)*.2,.03,.09,zN,zN+.6);for(let x=17.5;x<22;x+=1.1)bxN(gb(G0,'stone',0xb4ada0,false),x,x+.7,.03,.09,4.4+(R()-.5)*.2,5.6);
  asset('car_estate',19.6,.07,-32.8,0,1,0x3d5a6e,LD);asset('car_compact_ev',23,.07,-32.6,0,1,0x9a4a3a,LD);for(let k=0;k<3;k++)asset('bicycle',28.6,.07,-(30+k*.8),PI/2,1,pick([0x2b2f36,0x2f5f8d,0xc4532f]),LD);
  for(let zN=8;zN<29;zN+=5)asset('lamp_bollard',23.4,.05,-zN,0,1,0x2b2f36,LD);
  /* the hedge of hawthorn and blackthorn round three sides, with crab apples in it; open to the fields */const gH=gb(LD,'hedge',null,true);const run=(x0,x1,zN0,zN1)=>{const along=Math.abs(x1-x0)>Math.abs(zN1-zN0),L=along?x1-x0:zN1-zN0;for(let t=0;t<L;t+=1.6){const h=1.3+R()*.6,w=1.1+R()*.4;if(along)bxN(gH,x0+t,x0+t+1.7,0,h,zN0-w/2,zN0+w/2);else bxN(gH,x0-w/2,x0+w/2,0,h,zN0+t,zN0+t+1.7);const cx=along?x0+t+.85:x0,cz=along?zN0:zN0+t+.85;inst(LD,'canopy',cx+(R()-.5)*.3,h,-(cz+(R()-.5)*.3),.95+R()*.25,.55+R()*.3,.75+R()*.2,R()*6,pick([0x3b5934,0x45633a,0x4f6e3c,0x5a6e3a]));if(R()<.25)inst(LD,'canopy',cx,h+.2,-cz,.05,.05,.05,0,0xe9e4da)}};
  run(SITE.x0-.6,SITE.x0-.6,SITE.z0,SITE.z1+.6);run(SITE.x1+.6,SITE.x1+.6,SITE.z0,SITE.z1+.6);run(SITE.x0,22,SITE.z1+.6,SITE.z1+.6);run(28,SITE.x1,SITE.z1+.6,SITE.z1+.6);
  for(const [x,zN] of[[-32.6,-14],[-32.6,18],[32.6,-22],[32.6,10],[-10,36.6],[10,36.6]])asset('tree_cherry',x,0,-zN,R()*6,.8,0x5d7a40,LD)}
 /* ---------------------------------------------------------------- shared: a wall with openings; glass and an oak frame in every opening */
 function wallH(L,role,col,axis,c,s,t0,t1,y0,y1,holes,th=.3,o={}){const g=gb(L,role,col,true,!!o.skin),gG=gb(L,'glass',null,false,true),gF=gb(L,'timber',o.frame||C.oak,false);
  const B=(a,b,ya,yb)=>{if(b-a<.005||yb-ya<.005)return;const d0=c,d1=c+s*th;if(axis==='x')bxN(g,a,b,ya,yb,Math.min(d0,d1),Math.max(d0,d1));else bxN(g,Math.min(d0,d1),Math.max(d0,d1),ya,yb,a,b)};
  const hs=[...holes].sort((p,q)=>p[0]-q[0]);let p=t0;for(const [a,b,ya,yb,kind] of hs){B(p,a,y0,y1);B(a,b,y0,ya);B(a,b,yb,y1);p=b;if(kind==='open')continue;const m=c+s*th*.5;
   const pane=(u0,u1,v0,v1)=>{if(axis==='x')bxN(gG,u0,u1,v0,v1,m-.015,m+.015);else bxN(gG,m-.015,m+.015,v0,v1,u0,u1)},fr=(u0,u1,v0,v1)=>{if(axis==='x')bxN(gF,u0,u1,v0,v1,m-.06,m+.06);else bxN(gF,m-.06,m+.06,v0,v1,u0,u1)};
   pane(a,b,ya,yb);fr(a,b,ya-.06,ya);fr(a,b,yb,yb+.06);fr(a-.06,a,ya,yb);fr(b,b+.06,ya,yb);const st=o.mull||1.2,n=Math.max(1,Math.round((b-a)/st));for(let k=1;k<n;k++){const u=a+(b-a)*k/n;fr(u-.035,u+.035,ya,yb)}if(yb-ya>3.2&&o.transom!==false)fr(a,b,ya+2.5,ya+2.56)}
  B(p,t1,y0,y1)}
 /* ---------------------------------------------------------------- the barn: B's tall black range, tarred boards, a steep corrugated roof, glass to the court and the sunset, the hearth */
 function barn(){const {x0,x1,z0,z1,e,r}=BARN,zm=(z0+z1)/2,L0=LV[0],L1=LV[1];
  /* screw piles and the timber deck the barn stands on */bxN(gb(L0,'timber',0x6b5a48,true),x0,x1,0,F0,z0,z1);for(let x=x0+.4;x<x1;x+=2.5)for(const zN of[z0+.3,z1-.3])inst(L0,'steel',x,.05,-zN,.16,.1,.16,0,0x2b2f36);
  /* the court side: four tall bays of glass between solid ends, the opening for the canopy above */const bays=[[-15,-9],[-8,-2],[-1,5],[6,11]].map(([a,b])=>[a,b,F0,4.9]);
  wallH(L0,'tar',null,'x',z0,1,x0,x1,0,4.9,bays,.3,{skin:1});wallH(L1,'tar',null,'x',z0,1,x0,x1,4.9,e,[[BR.x0-.2,BR.x1+.2,4.9,e,'open']],.3,{skin:1});
  /* the north side: square windows, deep reveals */wallH(L0,'tar',null,'x',z1,-1,x0,x1,0,4.6,[-14,-9.8,-5.6,-1.4,2.8,7,11.2,15.4].map(x=>[x,x+1.2,1.2,2.4]),.3,{skin:1});wallH(L1,'tar',null,'x',z1,-1,x0,x1,4.6,e,[],.3,{skin:1});
  /* the gables: glass to the west in an oak frame; the front door in the east under a porch */{const gT=gb(L0,'tar',null,true,true),gG=gb(L0,'glass',null,false,true),gF=gb(L0,'timber',C.oak,false);
   slab2(gT,[[z0,0],[z0+.7,0],[z0+.7,e+.5],[zm,r-.5],[z1-.7,e+.5],[z1-.7,0],[z1,0],[z1,e],[zm,r],[z0,e]],W(x0,0,0),V(0,0,-1),V(1,0,0),.3);
   slab2(gG,[[z0+.7,F0],[z1-.7,F0],[z1-.7,e+.5],[zm,r-.5],[z0+.7,e+.5]],W(x0+.15,0,0),V(0,0,-1),V(1,0,0),.02);for(const zN of[z0+.7,z0+1.9,z0+3.1,zm,z1-1.9,z1-.7]){const t=1-Math.abs(zN-zm)/(zm-z0-.7),yt=e+.5+(r-.5-e-.5)*Math.max(0,t);bxN(gF,x0+.08,x0+.22,F0,yt,zN-.05,zN+.05)}for(const y of[2.8,5.6])bxN(gF,x0+.08,x0+.22,y,y+.07,z0+.7,z1-.7);
   slab2(gb(L0,'tar',null,true,true),[[z0,0],[4,0],[4,2.6],[6,2.6],[6,0],[z1,0],[z1,e],[zm,r],[z0,e]],W(x1-.3,0,0),V(0,0,-1),V(1,0,0),.3);
   for(const [a,b] of[[4,5],[5,6]]){bxN(gb(L0,'timber',C.oak,false),x1-.2,x1-.12,F0,2.55,a+.03,b-.03);bxN(gG,x1-.18,x1-.14,1,2.3,a+.2,b-.2)}bxN(gF,x1,x1+.08,2.55,2.62,3.9,6.1);
   /* the porch: a larch canopy on two black steel posts, a bench, boots */bxN(gb(L0,'timber',C.larch,true),x1,x1+2.6,2.75,2.95,3,7);for(const zN of[3.2,6.8])bxN(gb(L0,'steel',C.steel,false),x1+2.4,x1+2.5,0,2.75,zN-.05,zN+.05);bxN(gb(L0,'timber',C.larch,true),x1+.1,x1+2.6,0,F0-.05,3,7);inst(L0,'timber',x1+.4,.75,-6.3,.4,.06,1.2,0,null);for(let k=0;k<3;k++)inst(L0,'paint',x1+.35,.42,-(6.6-k*.25),.12,.25,.3,0,0x2b2f36)}
  /* the roof: corrugated black steel, a zinc ridge, gutters and downpipes; rooflights over the loft; the chimney */{const ov=.45,gR=gb(L1,'roofdark',null,true,true),gZ=gb(L1,'zinc',null,false,true);
   for(const sg of[-1,1]){const ze=sg<0?z0-ov:z1+ov,ye=e-.25*1,P1=W(0,ye,ze),P2=W(0,r,zm),S=V().subVectors(P2,P1),Lg=S.length(),n=V(0,-S.z*1,S.y).normalize();if(n.y<0)n.negate();const mid=V().addVectors(P1,P2).multiplyScalar(.5).addScaledVector(n,.12);
    const cx0=BR.x0-.25,cx1=BR.x1+.25,tc=sg<0?(BR.y1+.2-P1.y)/(P2.y-P1.y):0,Pc=V().lerpVectors(P1,P2,tc),mc=V().addVectors(Pc,P2).multiplyScalar(.5).addScaledVector(n,.12),Lc=Pc.distanceTo(P2);
    const seg=(xa,xb,mm,LL)=>beam(gR,V(xa,mm.y,mm.z),V(xb,mm.y,mm.z),n,LL,.24);if(sg<0){seg(x0-ov,cx0,mid,Lg);seg(cx1,x1+ov,mid,Lg);seg(cx0,cx1,mc,Lc)}else seg(x0-ov,x1+ov,mid,Lg);
    for(let x=x0-ov+.15;x<x1+ov;x+=.32){const cut=sg<0&&x>cx0&&x<cx1,A0=cut?Pc:P1,a=V(x,A0.y,A0.z).addScaledVector(n,.25),b=V(x,P2.y,P2.z).addScaledVector(n,.25);beam(gR,a,b,n,.06,.04)}
    beam(gZ,V(x0-ov,P1.y-.06,P1.z),V(x1+ov,P1.y-.06,P1.z),V(0,1,0),.16,.14)}
   beam(gZ,W(x0-ov,r+.18,zm),W(x1+ov,r+.18,zm),V(0,1,0),.5,.12);for(const [x,zN] of[[x0+.1,z0-.4],[x1-.1,z0-.4],[x0+.1,z1+.4],[x1-.1,z1+.4]])bxN(gZ,x-.06,x+.06,0,e-.3,zN-.06,zN+.06);
   {const ye=e-.25,sp=(t,x)=>W(x,ye+(r-ye)*t+.27,(z1+ov)+(zm-(z1+ov))*t),gG=gb(L1,'glass',null,false,true),gF=gb(L1,'zinc',null,false,true);for(const x of[0,4,8]){quad(gG,sp(.3,x),sp(.3,x+1.4),sp(.68,x+1.4),sp(.68,x),V(0,1,-1));beam(gF,sp(.3,x),sp(.3,x+1.4),V(0,1,0),.08,.08);beam(gF,sp(.68,x),sp(.68,x+1.4),V(0,1,0),.08,.08)}}
   const gK=gb(L1,'brick',null,true);bxN(gK,-11.6,-10.4,e,r+1.6,6.2,7.4);bxN(gb(L1,'zinc',null,false),-11.75,-10.25,r+1.6,r+1.75,6.05,7.55);inst(L1,'steel',-11,r+2,-6.8,.3,.5,.3,0,0x2b2f36)}}
 function barnInside(){const {x0,x1,z0,z1,e,r}=BARN,zm=(z0+z1)/2,L0=LV[0],L1=LV[1],i0=z0+.3,i1=z1-.3,X0=x0+.3,X1=x1-.3;
  /* oak floor, whitewashed pine lining, glulam rafters with collar ties open to the roof */bxN(gb(L0,'timber',0xc9a878,false),X0,X1,F0-.02,F0,i0,i1);const gP=gb(L0,'partition',null,false);bxN(gP,X0,X1,F0,4.6,i1-.03,i1);
  const gA=gb(L1,'timber',C.oak,true);for(let x=x0+1.25;x<x1;x+=2.5){beam(gA,W(x,e-.1,i0),W(x,r-.35,zm),V(0,1,0),.12,.32);beam(gA,W(x,e-.1,i1),W(x,r-.35,zm),V(0,1,0),.12,.32);beam(gA,W(x,8.4,zm-1.2),W(x,8.4,zm+1.2),V(0,1,0),.12,.24)}for(const y of[7.2,9.1]){const d=(r-y)/1.28-.45;for(const s of[-1,1])beam(gA,W(x0+.3,y,zm+s*d-s*.15),W(x1-.3,y,zm+s*d-s*.15),V(0,1,0),.1,.18)}
  /* the hearth: a brick breast with a fire, a slab of granite, logs */{const gK=gb(L0,'brick',null,true);bxN(gK,-12.4,-9.6,F0,2.7,6.3,i1);bxN(gK,-11.6,-10.4,2.7,e,6.4,7.4);bxN(gb(L0,'paint',0x1a1a1a,false),-11.6,-10.4,F0+.35,1.25,6.26,6.9);bxN(gb(L0,'stone',0x6d655a,false),-12.8,-9.2,F0,F0+.12,5.2,6.3);
   for(let k=0;k<3;k++)inst(L0,'paint',-11,F0+.45,-(6.55),.7,.1,.1,k*.7,0x6b4a30);inst(L0,'lamp',-11,F0+.55,-6.6,.3,.18,.12,0);for(let k=0;k<12;k++)inst(L0,'trunk',-13.2+(k%3)*.25,F0+.15+((k/3)|0)*.24,-(7.6),.22,.7,.22,PI/2,null,PI/2)}
  /* living: a long sofa facing the fire and the glass, armchairs, a rug, low table, books on the north wall, a daybed in the west glass */
  furn(L0,'sofa',-11,3.6,F0,PI);furn(L0,'sofa',-14.3,5.1,F0,-PI/2);for(const x of[-8.4,-7.2])chair(L0,x,F0,-5,PI/2,0x8a3a2a);bxN(gb(L0,'paint',0xb8603f,false),-14.8,-7.6,F0,F0+.015,2.6,6);inst(L0,'timber',-11,F0+.38,-4.6,1.4,.06,.7,0,null);
  for(let x=-16.6;x<-12.6;x+=1.95)furn(L0,'shelf',x,i1-.25,F0,0);{const gB=gb(L0,'fabric',null,false);bxN(gb(L0,'timber',C.oak,false),X0+.05,X0+.95,F0,F0+.45,2.6,7.4);bxN(gB,X0+.1,X0+.9,F0+.45,F0+.6,2.7,7.3)}
  /* dining: a four-metre oak table under three pendants */bxN(gb(L0,'timber',0xb8925a,false),-3.4,1.6,F0+.72,F0+.78,4.4,5.5);for(const x of[-3.1,1.3])for(const zN of[4.5,5.4])bxN(gb(L0,'timber',0xb8925a,false),x,x+.1,F0,F0+.72,zN-.05,zN+.05);
  for(let k=0;k<5;k++){const x=-2.9+k*1.05;chair(L0,x,F0,-3.95,0,0x2b2f36);chair(L0,x,F0,-5.95,PI,0x2b2f36)}for(const x of[-2.4,-.9,.6]){inst(L1,'steel',x,6.6,-4.95,.01,3.6,.01,0,0x2b2f36);inst(L0,'lamp',x,F0+2.1,-4.95,.45,.2,.45,0)}
  /* kitchen: a run of oak along the north wall, an island, the range, open shelves, a tall larder */{const gK=gb(L0,'timber',0x8a6a4a,false),gW=gb(L0,'stone',0xd9d4cb,false);bxN(gK,3.2,9.8,F0,F0+.88,i1-.65,i1);bxN(gW,3.2,9.8,F0+.88,F0+.92,i1-.68,i1);bxN(gK,4.5,8.5,F0,F0+.88,4.4,5.4);bxN(gW,4.4,8.6,F0+.88,F0+.92,4.3,5.5);
   bxN(gb(L0,'steel',C.steel,false),6.2,7.1,F0+.92,F0+.94,i1-.62,i1-.05);for(const y of[1.65,2.15])bxN(gb(L0,'timber',C.oak,false),3.4,6,F0+y,F0+y+.04,i1-.3,i1);bxN(gK,9,9.8,F0,F0+2.4,i1-.65,i1);bxN(gb(L0,'steel',0x8b95a0,false),4.8,5.4,F0+.92,F0+.95,4.55,4.95);
   for(let k=0;k<4;k++)stool(L0,5+k*.95,F0,-4.1);for(let k=0;k<14;k++)inst(L0,'paint',3.5+k*.17,F0+1.78,-(i1-.15),.12,.22,.12,0,pick(C.pot))}
  /* the hall: the stair up to the loft, a wall of coats, the wc and boot room */{const gS=gb(L0,'timber',C.oak,true),gW=gb(L0,'partition',null,true);for(let k=0;k<21;k++){const y=F0+(k+1)*((F1-F0)/22),zN=1.95+k*.25;bxN(gS,10.3,11.3,y-.05,y,zN,zN+.27)}
   beam(gb(L0,'steel',C.steel,false),W(11.35,F0+1,1.95),W(11.35,F1+1,7.2),V(0,1,0),.05,.05);beam(gS,W(10.25,F0,1.9),W(10.25,F1,7.2),V(1,0,0),.06,.3);bxN(gW,14,14.12,F0,3,i0,3.9);bxN(gW,14,14.12,F0,3,6.1,i1);bxN(gW,14,14.12,2.3,3,3.9,6.1);bxN(gW,14.12,X1,F0,3,5.6,5.72);
   for(let k=0;k<6;k++)inst(L0,'fabric',15.8,F0+1.2,-(2.3+k*.4),.08,1,.36,0,pick(C.cloth));inst(L0,'paint',16.6,F0+.42,-7.3,.4,.42,.7,0,0xf2efe8)}
  /* the loft: an oak floor on beams, the main bedroom and bath under the roof, a gallery and a glass balustrade over the living room */{const [a,b]=BARN.loft,gL=gb(L1,'timber',C.oak,true);bxN(gL,a,b,F1-.4,F1,i0,i1);bxN(gL,10,11.4,F1-.4,F1,7.2,i1);for(let x=a+.6;x<b;x+=1.2)bxN(gb(L1,'timber',0x8a6a4a,false),x-.08,x+.08,F1-.7,F1-.4,i0,i1);
   bxN(gb(L1,'balu',null,false),a-.03,a+.03,F1,F1+1.05,i0,i1);bxN(gb(L1,'timber',C.oak,false),a-.05,a+.05,F1+1.05,F1+1.1,i0,i1);bxN(gb(L1,'balu',null,false),10,10.06,F1,F1+1.05,i0,7.2);
   const gB=gb(L1,'fabric',null,false);bxN(gb(L1,'timber',C.oak,false),4,6.2,F1,F1+.4,5.6,7.9);bxN(gB,4.05,6.15,F1+.4,F1+.62,5.7,7.85);bxN(gb(L1,'fabric',0xe9e4da,false),4.1,6.1,F1+.62,F1+.72,7.2,7.75);bxN(gb(L1,'timber',C.oak,false),4,6.2,F1,F1+1.1,7.9,8);
   inst(L1,'paint',8.2,F1+.3,-3.2,1.7,.55,.75,0,0xf2efe8);inst(L1,'partition',2,F1+1,-5,.1,2,4.2,0);inst(L1,'timber',.6,F1+.45,-7.6,1.2,.9,.5,0,null);furn(L1,'plant',-4.4,7.6,F1,0);chair(L1,-3,F1,-6.8,PI/2,0x8a3a2a);inst(L1,'fabric',-2.8,F1+.01,-4,2.6,.01,1.8,0,0x8a7a5a)}
  personN(-11.5,3.4,F0,L0,{sit:1,ry:PI});personN(5.6,4.1,F0,L0,{stand:1});personN(-1,4,F0,L0,{sit:1,ry:0});personN(2,2.8,F0,L0,{kid:1})}
 /* ---------------------------------------------------------------- D's wings: low rooms of tarred boards under turf, all glass to the court, slots to the orchard outside */
 function bed(L,x,zN,y,ry,w=1.6,col=0x8a3a2a){const z=-zN,P=(k,dx,dy,dz,ww,h,d,c)=>put(L,k,x,y,z,ry,dx,dy,dz,ww,h,d,c);P('timber',0,.2,0,w+.1,.3,2.1,null);P('fabric',0,.42,0,w,.18,2,0xf2efe8);P('fabric',0,.53,.3,w+.04,.06,1.4,col);P('fabric',0,.58,-.8,w*.8,.12,.35,0xe9e4da);P('timber',0,.6,-1.07,w+.1,.9,.06,null);for(const s of[-1,1])P('timber',s*(w/2+.35),.3,-.85,.45,.5,.4,null);inst(L,'lamp',x+Math.cos(ry)*(w/2+.35),y+.75,z+Math.sin(ry)*(w/2+.35),.18,.18,.18,0)}
 function wing(Wn,side){const L=LV[0],{x0,x1,z0,z1,h}=Wn,inner=side<0?x1:x0,outer=side<0?x0:x1,sIn=side<0?-1:1,sOut=side<0?1:-1;
  bxN(gb(L,'timber',0x6b5a48,true),x0,x1,0,F0,z0,z1);bxN(gb(L,'timber',0xc9a878,false),x0+.3,x1-.3,F0-.02,F0,z0+.3,z1);
  wallH(L,'tar',null,'z',outer,sOut,z0,z1,0,h,[[z0+1.6,z0+3,.9,2.5],[z0+5.4,z0+6.8,.9,2.5],[z0+8.4,z0+9.8,.9,2.5]],.3,{skin:1});
  wallH(L,'tar',null,'z',inner,sIn,z0,z1,0,h,[[z0+.5,z1-.4,F0,h-.35]],.3,{skin:1,mull:1.45});wallH(L,'tar',null,'x',z0,1,x0,x1,0,h,[[x0+.5,x1-.5,F0,h-.35]],.3,{skin:1,mull:1.75});
  /* the turf roof on a larch fascia, a zinc drip, grass over the edge */const gR=gb(L,'timber',C.larch,true);bxN(gR,x0-.35,x1+.35,h,h+.28,z0-.35,z1);bxN(gb(L,'lawn',null,false,true),x0-.25,x1+.25,h+.28,h+.42,z0-.25,z1);bxN(gb(L,'zinc',null,false,true),x0-.38,x1+.38,h+.2,h+.24,z0-.38,z0-.34);
  for(let zN=z0;zN<z1;zN+=.9)for(const x of[x0-.1,x1+.1])asset('grass_tuft',x+(R()-.5)*.2,h+.42,-zN,R()*6,.6,0x7a8a4a,L);for(let k=0;k<10;k++)asset('wildflowers',x0+R()*(x1-x0),h+.42,-(z0+R()*(z1-z0)),R()*6,.45,pick([0xe9c25a,0xe9e4da]),L);
  bxN(gb(L,'timber',C.oak,false),x0+.3,x1-.3,h-.12,h,z0+.3,z1);}
 function wings(){wing(WW,-1);wing(EW,1)}
 function wingsInside(){const L=LV[0],gP=gb(L,'partition',null,true);
  /* west: the studio facing the court and the fields, the guest room by the barn */bxN(gP,WW.x0+.3,WW.x1-.3,F0,WW.h-.12,-4.06,-3.94);furn(L,'desk',-15.3,-10.2,F0,-PI/2);chair(L,-14.6,F0,10.2,-PI/2,0x2b2f36);furn(L,'easel',-15.2,-7.4,F0,PI/2);furn(L,'shelf',-16.9,-6,F0,-PI/2);furn(L,'plant',-13.8,-10.6,F0,0);bed(L,-15.6,-1.3,F0,PI/2,1.4,0x2f5f8d);
  /* east: two bedrooms and the bath between */bxN(gP,EW.x0+.3,EW.x1-.3,F0,EW.h-.12,-6.06,-5.94);bxN(gP,EW.x0+.3,EW.x1-.3,F0,EW.h-.12,-3.06,-2.94);bed(L,15.6,-8.8,F0,-PI/2,1.2,0xe9c25a);furn(L,'desk',16.5,-10.6,F0,PI/2);bed(L,15.6,-.8,F0,-PI/2,1.2,0x3f7f8a);furn(L,'chest',16.6,.7,F0,PI/2);
  inst(L,'paint',15.8,F0+.3,4.5,.75,.55,1.7,0,0xf2efe8);inst(L,'paint',15.8,F0+.56,4.5,.6,.02,1.5,0,0xbcd3d6);inst(L,'paint',16.9,F0+.85,3.4,.5,.15,.4,0,0xf2efe8);personN(15.6,-9,F0,L,{kid:1})}
 /* ---------------------------------------------------------------- the colonnade closing the court to the south: oak posts, a turf roof, a stack of firewood, benches */
 function colonnade(){const L=LV[0],{x0,x1,z0,z1,h}=COL,gT=gb(L,'timber',C.oak,true);bxN(gb(L,'timber',C.larch,true),x0,x1,0,.18,z0,z1);for(let x=x0+.15;x<=x1-.1;x+=2.5)bxN(gT,x-.1,x+.1,.18,h,z0+.15,z0+.35);bxN(gT,x0,x1,h-.3,h,z0+.1,z0+.4);bxN(gT,x0,x1,h-.3,h,z1-.3,z1);
  bxN(gb(L,'timber',C.larch,true),x0-.3,x1+.3,h,h+.24,z0-.35,z1);bxN(gb(L,'lawn',null,false,true),x0-.2,x1+.2,h+.24,h+.36,z0-.25,z1);bxN(gb(L,'zinc',null,false,true),x0-.33,x1+.33,h+.16,h+.2,z0-.38,z0-.34);for(let x=x0;x<x1;x+=.9)asset('grass_tuft',x,h+.36,-(z0-.15),R()*6,.55,0x7a8a4a,L);
  for(let k=0;k<70;k++)inst(L,'trunk',-12.6+(k%14)*.17,.3+((k/14)|0)*.17,-(z1-.25),.16,.5,.16,0,null,PI/2);for(const x of[-6,4])inst(L,'timber',x,.45,-(z0+.8),1.8,.06,.4,0,null)}
 /* ---------------------------------------------------------------- the court: ten old apple trees on a lawn in fine gravel, a long table and benches, lights strung between the trees */
 function court(){const L=LV[0];bxN(gb(G0,'path',null,false),-13,13,.02,.06,-11.5,1.5);bxN(gb(G0,'lawn',null,false),-10.5,10.5,.02,.075,-9,-1);bxN(gb(L,'timber',C.larch,true),-13,13,0,F0,.6,1.5);
  const gT=gb(L,'timber',0xb8925a,false);bxN(gT,-5,5,.72,.78,-3.45,-2.55);for(const x of[-4.7,4.6])bxN(gT,x,x+.1,0,.72,-3.4,-2.6);for(const zN of[-4.05,-1.95]){bxN(gT,-5,5,.42,.47,zN-.18,zN+.18);for(const x of[-4.6,0,4.5])bxN(gT,x,x+.08,0,.42,zN-.1,zN+.1)}
  for(let k=0;k<6;k++){inst(L,'paint',-4+k*1.6,.82,3,.24,.02,.24,0,0xf2efe8);inst(L,'canopy',-3.6+k*1.5,.84,2.9,.09,.07,.09,0,pick(C.apple))}
  for(const zN of[-3,-6.5]){const g=gb(L,'steel',C.steel,false);beam(g,W(-12.6,3.3,zN),W(12.6,3.3,zN),V(0,1,0),.012,.012);for(let x=-12;x<12.6;x+=1.2)inst(L,'lamp',x,3.2-.12*Math.cos((x/12.6)*PI/2),-zN,.07,.09,.07,0)}
  for(const [x,zN,ry] of[[-3,-4.1,PI],[0,-4.1,PI],[3,-1.9,0],[-1.5,-1.9,0]])personN(x,zN,.05,L,{sit:1,ry});personN(-8,-7,.05,L,{kid:1});personN(7,-9.6,.05,L,{stand:1})}
 /* ---------------------------------------------------------------- C's canopy: a glulam truss bridge from the loft, glass both sides, a library along the west, between the crowns at +5.0 */
 function canopy(){const L=LV[1],{x0,x1,z0,z1,y0,y1}=BR,zE=1.8,gT=gb(L,'timber',C.larch,true),gG=gb(L,'glass',null,false,true),gA=gb(L,'timber',C.oak,true);
  bxN(gT,x0,x1,y0,y0+.35,z0,zE);bxN(gb(L,'timber',0xc9a878,false),x0+.25,x1-.25,y0+.35,y0+.37,z0,zE);bxN(gT,x0-.15,x1+.15,y1-.3,y1,z0,zE);bxN(gb(L,'lawn',null,false,true),x0-.05,x1+.05,y1,y1+.1,z0,1);
  for(const x of[x0+.1,x1-.1]){beam(gA,W(x,y0+.2,z0),W(x,y0+.2,zE),V(0,1,0),.22,.4);beam(gA,W(x,y1-.15,z0),W(x,y1-.15,zE),V(0,1,0),.22,.3);for(let zN=z0;zN<z1-.1;zN+=3){beam(gA,W(x,y0+.38,zN),W(x,y1-.3,zN+1.5),V(1,0,0),.16,.16);beam(gA,W(x,y1-.3,zN+1.5),W(x,y0+.38,zN+3),V(1,0,0),.16,.16)}
   bxN(gG,x-.015,x+.015,y0+.4,y1-.3,z0,z1)}
  /* the library: oak shelves the length of the west side, seats on the east */const gS=gb(L,'timber',0x9a7a52,false);for(const y of[.45,.85,1.25,1.65,2.05])bxN(gS,x0+.15,x0+.48,y0+y,y0+y+.03,z0+1,z1-1);for(const y of[.45,.85,1.25,1.65]){let zN=z0+1;while(zN<z1-1.1){const w=.03+R()*.045,hh=.2+R()*.15;if(R()<.04){zN+=.25+R()*.3;continue}inst(L,'paint',x0+.31,y0+y+.03+hh/2,-(zN+w/2),.24+R()*.05,hh,w,0,pick([...C.cloth,...C.pot,0x2b2f36,0xd9d4cb]));zN+=w+.004}}
  for(let zN=z0+2;zN<z1-2;zN+=6)inst(L,'fabric',x1-.4,y0+.6,-zN,.45,.12,1.6,0,0x8a3a2a);for(let zN=z0+.5;zN<z1;zN+=1.5)inst(L,'lamp',(x0+x1)/2,y1-.33,-zN,.11,.02,.11,0);
  /* the dormer where the bridge enters the barn's roof */{const ye=BARN.e-.25,tc=(y1+.15-ye)/(BARN.r-ye),zc=(BARN.z0-.45)+((BARN.z0+BARN.z1)/2-(BARN.z0-.45))*tc,gD=gb(L,'tar',null,true,true);for(const x of[x0-.2,x1+.05])slab2(gD,[[BARN.z0-.3,y0-.1],[zc,y1+.15],[BARN.z0-.3,y1+.15]],W(x,0,0),V(0,0,-1),V(1,0,0),.15);bxN(gb(L,'zinc',null,false,true),x0-.35,x1+.35,y1+.12,y1+.24,BARN.z0-.45,zc+.2)}
  /* V legs only in the old tractor lanes, on steel shoes and screw piles */for(const zL of BR.legs)for(const x of[x0+.2,x1-.2]){for(const s of[-1,1])beam(gA,W(x,y0,zL+s*2),W(x,.35,zL),V(1,0,0),.28,.28);inst(LD,'steel',x,.2,-zL,.36,.3,.5,0,0x2b2f36);inst(LD,'concrete',x,.04,-zL,.7,.08,.7,0)}
  personN(-3,-10,y0+.37,L,{});personN(-2.6,-17.5,y0+.37,L,{stand:1})}
 /* ---------------------------------------------------------------- the prow: a reading room of glass over the fields, a sedum roof, armchairs and a telescope */
 function prow(){const L=LV[1],{x0,x1,z0,z1,y0,y1}=PROW,gT=gb(L,'timber',C.larch,true),gA=gb(L,'timber',C.oak,true);bxN(gT,x0,x1,y0,y0+.4,z0,z1);bxN(gb(L,'timber',0xc9a878,false),x0+.1,x1-.1,y0+.4,y0+.42,z0+.1,z1);
  bxN(gT,x0-.35,x1+.35,y1-.35,y1,z0-.35,z1+.1);bxN(gb(L,'lawn',null,false,true),x0-.25,x1+.25,y1,y1+.12,z0-.25,z1);bxN(gb(L,'zinc',null,false,true),x0-.38,x1+.38,y1-.38,y1-.3,z0-.4,z0-.34);
  wallH(L,'timber',C.oak,'x',z0,1,x0,x1,y0+.4,y1-.35,[[x0+.12,x1-.12,y0+.42,y1-.4]],.12,{skin:1,mull:1.5,transom:false});wallH(L,'timber',C.oak,'z',x1,-1,z0,z1,y0+.4,y1-.35,[[z0+.12,z1-.12,y0+.42,y1-.4]],.12,{skin:1,mull:1.5,transom:false});
  wallH(L,'timber',C.oak,'z',x0,1,z0,z1,y0+.4,y1-.35,[[z0+.12,STAIR.z-.55,y0+.42,y1-.4],[STAIR.z-.5,STAIR.z+.5,y0+.42,y0+2.6,'open'],[STAIR.z+.55,z1-.12,y0+.42,y1-.4]],.12,{skin:1,mull:1.5,transom:false});
  wallH(L,'timber',C.oak,'x',z1,-1,x0,x1,y0+.4,y1-.35,[[x0+.12,BR.x0-.05,y0+.42,y1-.4],[BR.x0,BR.x1,y0+.42,y1-.35,'open'],[BR.x1+.05,x1-.12,y0+.42,y1-.4]],.12,{transom:false,mull:1.5});
  const Y=y0+.42;chair(L,-4.4,Y,32.6,PI*.85,0x8a3a2a);chair(L,-1.6,Y,32.6,-PI*.85,0x3f5e3c);inst(L,'timber',-3,Y+.38,32.4,.7,.05,.7,0,null);{const gB=gb(L,'timber',C.oak,false);bxN(gB,x1-.9,x1-.15,Y,Y+.42,z0+.3,z0+2.4);bxN(gb(L,'fabric',0xe9e4da,false),x1-.88,x1-.17,Y+.42,Y+.55,z0+.35,z0+2.35)}
  {const g=gb(L,'steel',C.steel,false),c=W(-5,Y+1.25,-32.6);for(let k=0;k<3;k++){const a=k/3*TAU;beam(g,c,W(-5+Math.cos(a)*.4,Y,-32.6+Math.sin(a)*.4),V(0,1,0),.03,.03)}beam(gb(L,'paint',0xf2efe8,false),V(c.x-.05,c.y+.1,c.z-.3),V(c.x+.05,c.y+.35,c.z+.45),V(0,1,0),.12,.12)}
  furn(L,'shelf',-3,-26.4,Y,PI);personN(-2.6,-31.2,Y,L,{sit:1,ry:PI*.9})}
 /* ---------------------------------------------------------------- the spiral stair down from the prow to the field: oak treads round a black post */
 function spiralStair(){const L=LV[1],{x,z:zN,r}=STAIR,z=-zN,N=24,top=F1-.05,gS=gb(L,'steel',C.steel,false);inst(L,'steel',x,top/2+.5,z,.14,top+1,.14,0,0x2b2f36);
  let prev=null;for(let k=0;k<N;k++){const a=-PI*.15-k/N*PI*2.2,y=top*(k+1)/N;put(L,'timber',x,y,z,a,.62,0,0,1.15,.06,.34,null);const p=V(x+Math.cos(a)*1.22,y+.95,z-Math.sin(a)*1.22);inst(L,'steel',p.x,y+.47,p.z,.025,.95,.025,0,0x2b2f36);if(prev)beam(gS,prev,p,V(0,1,0),.05,.05);prev=p}
  bxN(gb(L,'timber',C.larch,true),x-.4,PROW.x0,top-.08,top,zN-.6,zN+.6);bxN(gb(L,'timber',C.larch,true),x-.6,x+.6,0,.12,zN-.6,zN+.6)}
 /* ---------------------------------------------------------------- the long pool in the old lane, a larch deck round it */
 function pool(){const {x0,x1,z0,z1}=POOL,L=LV[0],gD=gb(L,'timber',C.larch,true);bxN(gD,x0-1.2,x1+1.2,0,.2,z0-.9,z0);bxN(gD,x0-1.2,x1+1.2,0,.2,z1,z1+.9);bxN(gD,x0-1.2,x0,0,.2,z0,z1);bxN(gD,x1,x1+1.2,0,.2,z0,z1);
  bxN(gb(L,'stone',0x8f887d,false),x0,x1,-1.5,-1.4,z0,z1);bxN(gb(L,'pool',null,false),x0,x1,-1.4,.08,z0,z1);const gS=gb(L,'steel',0x8b95a0,false);for(const dx of[0,.5])beam(gS,W(x1-.6+dx,-1,z1-.1),W(x1-.6+dx,.9,z1+.1),V(1,0,0),.04,.04);
  for(const x of[-8,-6])furn(L,'bench',x,-17.8,0,0);personN(-2,-15.4,-.7,L,{stand:1})}
 /* ---------------------------------------------------------------- the sauna at the edge of the fields: tarred boards, a window to the barley, a deck and a cold tub */
 function sauna(){const {x0,x1,z0,z1}=SAUNA,L=LV[0],e=2.3,r=3.5,zm=(z0+z1)/2;bxN(gb(L,'timber',0x6b5a48,true),x0,x1,0,.25,z0,z1);
  wallH(L,'tar',null,'x',z0,1,x0,x1,0,e,[[x0+.5,x1-.5,1,1.6]],.15);wallH(L,'tar',null,'x',z1,-1,x0,x1,0,e,[],.15);wallH(L,'tar',null,'z',x1,-1,z0,z1,0,e,[],.15);wallH(L,'tar',null,'z',x0,1,z0,z1,0,e,[[z0+.9,z0+1.7,.25,2.05]],.15);
  for(const x of[x0,x1])slab2(gb(L,'tar',null,true),[[z0,e],[z1,e],[zm,r]],W(x-(x===x1?.15:0),0,0),V(0,0,-1),V(1,0,0),.15);const gR=gb(L,'roofdark',null,true);for(const s of[-1,1]){const ze=s<0?z0-.3:z1+.3;quad(gR,W(x0-.3,e-.12,ze),W(x1+.3,e-.12,ze),W(x1+.3,r+.05,zm),W(x0-.3,r+.05,zm),V(0,1,s<0?1:-1))}
  inst(L,'steel',x1-.6,r+.3,-(zm+.5),.14,1.4,.14,0,0x2b2f36);for(let y=.7;y<1.6;y+=.45)bxN(gb(L,'timber',C.oak,false),x0+.2,x1-.2,y,y+.05,z1-.8-(y-.7)*.6,z1-.15);
  bxN(gb(L,'timber',C.larch,true),x0-1,x1+1,0,.22,z0-1.6,z0);inst(L,'timber',x0+.4,.55,-(z0-.8),1.4,.06,.4,0,null);{const gC=gb(L,'timber',0x8a6a4a,true);annulus(gC,x1+.2,z0-.8,0,.7,.22,.03,18);tube(gC,x1+.2,z0-.8,.7,.22,1.05,18)}inst(L,'pool',x1+.2,.85,-(z0-.8),1.2,.05,1.2,0);
  for(let k=0;k<18;k++)inst(L,'trunk',x1+.25,.2+(k%6)*.17,-(z0+.2+((k/6)|0)*.5),.16,.45,.16,0,null,PI/2);personN(x0-.5,z0-.9,.22,L,{stand:1,ry:PI})}
 /* ---------------------------------------------------------------- detail for walking through: paths, lights, the north field, a hammock, a picnic table, a wheelbarrow, people in the orchard */
 function refine(){
  /* a field north of the lane, west of the farm */bxN(gb(G0,'field',0xc9a85a,false),-420,36,0,.7,ROAD.z1+6,260);bxN(gb(G0,'field',0x8fae5a,false),80,420,0,.25,ROAD.z1+2,260);
  /* stepping stones across the court to the colonnade, and from the colonnade out through the lane to the pool and the stair */for(let zN=-11.2;zN<.4;zN+=.9)bxN(gb(G0,'stone',0xb4ada0,false),-.5+(R()-.5)*.2,.5+(R()-.5)*.2,.03,.09,zN,zN+.55);for(let zN=-30.5;zN<-17.6;zN+=.95)bxN(gb(G0,'stone',0xb4ada0,false),-7.9+(R()-.5)*.2,-7.1,.03,.09,zN,zN+.55);
  for(const [x,zN] of[[-6.5,-12.6],[6.5,-12.6],[-12.2,-17.8],[10.6,-17.8],[-7.6,-28.6],[13.5,-31.9],[-28.6,20]])asset('lamp_bollard',x,.05,-zN,0,1,0x2b2f36,LD);
  /* a hammock between two trees in the north orchard, a picnic table, a bench under the trees, a wheelbarrow, a water butt by the glasshouse */
asset('picnic_table',6,0,-27.5,0,1,0xb37b4a,LD);asset('bench_timber',-9,0,-21,0,1,0xb37b4a,LD);asset('bench_timber',9,0,-28.4,PI,1,0xb37b4a,LD);
  inst(LD,'paint',-24,.45,-9,1,.35,.6,.4,0x3f5e3c);inst(LD,'trunk',-23.4,.25,-9.3,.5,.08,.5,.4,null,PI/2);inst(LD,'paint',-25.4,.5,-23,.7,1,.7,0,0x3f5e3c);
  for(const [x,zN,o] of[[4,-21,{}],[-14,-21.5,{}],[18,-27,{stand:1}],[-12,14.6,{kid:1}],[8,-19.8,{stand:1}],[-26,13,{stand:1}],[-22,-36,{}],[6,-40,{}]])personN(x,zN,0,LD,o)}
 /* ---------------------------------------------------------------- detail pass two, for the walkthrough and the drone: battens and PV on the barn, things on every table, the bath, the pool, the sauna, the garden's tools */

 function refine2(){const L0=LV[0],L1=LV[1],B=BARN,{x0,x1,z0,z1,e,r}=B,zm=(z0+z1)/2,ye=e-.25;
  const pot=(L,x,zN,y,c,plant=.35)=>{lathe(gb(L,'paint',c,false),x,y,-zN,pick(POTS),10);if(plant)inst(L,'canopy',x,y+.35+plant*.4,-zN,plant,plant*1.2,plant,R()*6,pick([0x4f7e40,0x5d7a40,0x6a8644]))};
  /* ---- the barn's skin: black battens on the boards, a larch skirt, zinc sills, wall lights, PV on the court-side slope ---- */
  {const bat=(x,y0,y1,zN,ax)=>{if(y1-y0<.05)return;if(ax==='x')inst(L0,'paint',x,(y0+y1)/2,-zN,.05,y1-y0,.05,0,0x1c1a18);else inst(L0,'paint',zN,(y0+y1)/2,-x,.05,y1-y0,.05,0,0x1c1a18)};
   const bays=[[-15,-9],[-8,-2],[-1,5],[6,11]],nw=[-14,-9.8,-5.6,-1.4,2.8,7,11.2,15.4];
   for(let x=x0+.3;x<x1;x+=.6){const inBay=bays.some(([a,b])=>x>a-.05&&x<b+.05);bat(x,inBay?4.9:F0,e-.05,z0-.03,'x');const w=nw.find(a=>x>a-.05&&x<a+1.25);if(w!=null){bat(x,0,1.15,z1+.03,'x');bat(x,2.45,e-.05,z1+.03,'x')}else bat(x,0,e-.05,z1+.03,'x')}
   for(let zN=z0+.3;zN<z1;zN+=.6){const t=1-Math.abs(zN-zm)/(zm-z0),yt=e+(r-e)*t-.1;if(zN>3.9&&zN<6.1)bat(x1+.03,2.7,yt,zN,'z');else bat(x1+.03,0,yt,zN,'z')}
   for(const W2 of[WW,EW]){const ox=W2===WW?W2.x0-.03:W2.x1+.03,sl=[[W2.z0+1.6,W2.z0+3],[W2.z0+5.4,W2.z0+6.8],[W2.z0+8.4,W2.z0+9.8]];for(let zN=W2.z0+.3;zN<W2.z1;zN+=.6){const s=sl.find(([a,b])=>zN>a-.05&&zN<b+.05);if(s){bat(ox,0,.85,zN,'z');bat(ox,2.55,W2.h,zN,'z')}else bat(ox,0,W2.h,zN,'z')}}
   for(const x of nw)bxN(gb(L0,'zinc',null,false),x-.05,x+1.25,1.12,1.18,z1,z1+.12);
   for(const [x,zN,y] of[[x1+.05,3.6,2.3],[x1+.05,6.4,2.3],[-13.6,1.2,2.6],[13.6,1.2,2.6],[x0-.05,1.9,2.4]])inst(L0,'lamp',x,y,-zN,.14,.24,.14,0);
   {const sp=(t,x)=>W(x,ye+(r-ye)*t+.32,(z0-.45)+(zm-(z0-.45))*t),gP=gb(L1,'pv',null,false,true),gF=gb(L1,'steel',0x8b95a0,false);for(const [ta,tb] of[[.12,.42],[.47,.77]])for(let x=6;x<16.2;x+=1.08){quad(gP,sp(ta,x),sp(ta,x+1),sp(tb,x+1),sp(tb,x),V(0,1,1));beam(gF,sp(ta,x),sp(ta,x+1),V(0,1,0),.03,.03);beam(gF,sp(tb,x),sp(tb,x+1),V(0,1,0),.03,.03)}}
   /* the front door: a mat, a boot scraper, pots, the bike, firewood by the porch, a rain butt at the corner */bxN(gb(L0,'fabric',0x6d5a40,false),x1+.2,x1+1.2,F0-.04,F0-.02,4.3,5.7);for(const zN of[3.4,6.6])pot(L0,x1+1.8,zN,F0-.05,pick(TERRA),.38);asset('bicycle',x1+3.2,0,-7.8,PI/2,1,0x2f5f8d,LD);
   for(let k=0;k<40;k++)inst(L0,'trunk',x1+.5+(k%8)*.17,.15+((k/8)|0)*.17,-(2.4),.16,.5,.16,0,null,PI/2);inst(L0,'paint',x1+.25,.55,-(z1+.45),.6,1.1,.6,0,0x3f5e3c);inst(L0,'paint',x0-.25,.55,-(z1+.45),.6,1.1,.6,0,0x3f5e3c)}
  /* ---- inside the barn: the long table laid, the kitchen in use, pictures, plants, a floor lamp, cushions, a door to the wc ---- */
  {const Y=F0+.78;for(let k=0;k<5;k++)for(const zN of[4.6,5.3]){const x=-2.9+k*1.05;inst(L0,'paint',x,Y+.01,-zN,.24,.015,.24,0,0xf2efe8);inst(L0,'balu',x+.2,Y+.07,-(zN+(zN<5?-.12:.12)),.07,.13,.07,0)}
   {const g=gb(L0,'paint',0xe9e4da,false);lathe(g,-.9,Y,-4.95,[[.05,0],[.2,.05],[.24,.12]],12);for(let q=0;q<7;q++)inst(L0,'canopy',-.9+(R()-.5)*.25,Y+.09,-(4.95+(R()-.5)*.25),.07,.07,.07,0,pick(C.apple))}for(const x of[-2,.4])inst(L0,'lamp',x,Y+.12,-4.95,.04,.2,.04,0);inst(L0,'timber',-1.6,Y+.02,-4.95,.5,.03,.3,0,null);
   for(const x of[5.2,6.5,7.8]){inst(L1,'steel',x,4.1,-4.9,.01,2.4,.01,0,0x2b2f36);inst(L0,'lamp',x,F0+2.2,-4.9,.3,.14,.3,0)}bxN(gb(L0,'steel',0x8b95a0,false),6.1,7.2,F0+2,F0+2.6,i1x()-.55,i1x());for(const [x,c] of[[3.7,0xc4532f],[4.1,0xf2efe8],[8.6,0x2b2f36],[5.5,0x8b95a0]])inst(L0,'paint',x,F0+1.03,-(7.85),.18,.22,.18,0,c);
   for(const [x,w,c] of[[-9,1.1,0x3f7f8a],[-7.4,.8,0xe9c25a],[-15.4,1.4,0xc4532f],[1.6,1.2,0x5b6b78]]){bxN(gb(L0,'timber',0x2b2f36,false),x-w/2-.04,x+w/2+.04,1.56,2.44+w*.2,8.15,8.19);bxN(gb(L0,'paint',c,false),x-w/2,x+w/2,1.6,2.4+w*.2,8.13,8.15)}
   for(const [x,zN] of[[-16.5,2.2],[-5.4,7.6],[2.8,2.2],[12.6,2.2]])furn(L0,'plant',x,zN,F0,0);{const g=gb(L0,'steel',C.steel,false);bxN(g,-14.62,-14.58,F0,F0+1.6,6.38,6.42);inst(L0,'lamp',-14.6,F0+1.7,-6.4,.36,.28,.36,0)}
   for(const [x,zN,c] of[[-11.6,3.75,0xe9c25a],[-10.4,3.8,0x3f7f8a],[-14.35,4.4,0xc4532f],[-14.4,5.8,0xf2efe8]])inst(L0,'fabric',x,F0+.58,-zN,.42,.36,.14,.2,c);inst(L0,'fabric',-12,F0+.66,-3.45,.9,.04,.5,0,0x8a7a5a);
   put(L0,'timber',14.06,F0+1.05,-3.9,-PI*.35,.45,0,0,.9,2.05,.04,0xe9e4da);inst(L0,'paint',16,F0+.4,-4.6,.38,.42,.55,0,0xf2efe8);inst(L0,'paint',16.9,F0+.85,-4.6,.42,.12,.3,0,0xf2efe8);
   /* the loft: a basin and mirror, towels, a wardrobe under the ridge, a rug, a skylight shaft */const Y1=F1;inst(L1,'paint',9.4,Y1+.45,-3.9,.6,.9,.45,0,0xf2efe8);inst(L1,'paint',9.4,Y1+.92,-3.9,.5,.06,.4,0,0xe9e4da);inst(L1,'balu',9.6,Y1+1.6,-3.9,.03,.8,.6,0);for(let k=0;k<3;k++)inst(L1,'fabric',7.2+k*.25,Y1+.9,-2.05,.2,.6,.04,0,pick([0xf2efe8,0x3f7f8a,0xe9c25a]));
   bxN(gb(L1,'timber',0xd9c8a8,false),8.9,9.9,Y1,Y1+2,4.6,6.8);inst(L1,'fabric',5,Y1+.01,-5.2,2.6,.01,1.6,0,0x6d5a40)}
  /* ---- the wings: rugs, wardrobes, the bath fitted out, curtains at the court glass, toys ---- */
  {for(const [x,zN,w,d,c] of[[-15.25,-8,2.4,1.6,0x8a7a5a],[-15.25,-1.4,2,1.4,0x3f7f8a],[15.25,-8.7,1.8,1.4,0xe9c25a],[15.25,-.6,1.8,1.4,0xc4532f]])inst(L0,'fabric',x,F0+.01,-zN,w,.01,d,0,c);
   for(const [x,zN0,zN1] of[[-16.9,-3.5,-.3],[16.9,-5.6,-4.2],[16.9,-2.6,-.9]])bxN(gb(L0,'timber',0xd9c8a8,false),x-.3,x+.3,F0,F0+2.2,zN0,zN1);
   inst(L0,'paint',16.6,F0+.22,3.9,.4,.44,.6,0,0xf2efe8);inst(L0,'paint',16.6,F0+.85,5.4,.5,.12,.4,0,0xf2efe8);inst(L0,'balu',16.95,F0+1.5,5.4,.03,.7,.5,0);inst(L0,'balu',14.6,F0+1,4.4,.02,2,1.2,0);
   for(const W2 of[WW,EW]){const xi=W2===WW?W2.x1-.35:W2.x0+.35;for(let zN=W2.z0+.6;zN<W2.z1;zN+=3.2)inst(L0,'fabric',xi,F0+1.4,-zN,.05,2.6,.45,0,0xe9e4da)}
   for(let k=0;k<9;k++)inst(L0,'paint',14.4+R()*1.6,F0+.08,-( -8+R()*2),.16+R()*.1,.12+R()*.1,.16,R()*3,pick(C.cloth));inst(L0,'canopy',14.2,F0+.2,7.9,.18,.18,.18,0,0xc4532f);
   inst(L0,'paint',-15.3,F0+.78,9.8,.36,.24,.02,.2,0xf2efe8);for(let k=0;k<6;k++)inst(L0,'paint',-16.9,F0+.45+k*.32,-(-6+(R()-.5)*.6),.25,.25,.3,0,pick(C.pot))}
  /* ---- the court: the long table laid for supper, lanterns, herbs in pots, a fire bowl with chairs ---- */
  {const Y=.78;for(let k=0;k<10;k++){const x=-4.4+k*.98;for(const zN of[-3.25,-2.75]){inst(L0,'paint',x,Y+.01,-zN,.24,.015,.24,0,0xf2efe8);inst(L0,'balu',x+.2,Y+.07,-(zN+(zN<-3?-.1:.1)),.07,.13,.07,0)}}
   for(const x of[-3,0,3]){inst(L0,'steel',x,Y+.12,3,.14,.22,.14,0,0x2b2f36);inst(L0,'lamp',x,Y+.13,3,.09,.12,.09,0)}{const g=gb(L0,'paint',0xc4714a,false);lathe(g,1.4,Y,3,[[.05,0],[.1,.05],[.1,.2],[.06,.26],[.07,.3]],10)}inst(L0,'timber',-1.4,Y+.02,3,.5,.03,.28,0,null);inst(L0,'paint',-1.4,Y+.08,3,.3,.1,.16,0,0xc9a06a);
   for(const [x,zN] of[[-11,1.1],[-8,1.1],[8,1.1],[11,1.1],[-12.2,-10.8],[12.2,-10.8]])pot(L0,x,zN,F0,pick(TERRA),.32);
   {const cx=9.2,cz=-9.4,g=gb(L0,'steel',0x3b3530,false);tube(g,cx,cz,.55,.3,.55,16);annulus(g,cx,cz,0,.55,.3,.04,16);for(let k=0;k<3;k++){const a=k/3*TAU;beam(g,W(cx+Math.cos(a)*.4,0,cz+Math.sin(a)*.4),W(cx+Math.cos(a)*.5,.3,cz+Math.sin(a)*.5),V(0,1,0),.04,.04)}for(let k=0;k<5;k++)inst(L0,'trunk',cx,.42,-cz,.12,.7,.12,k*1.2,null,PI/2);inst(L0,'lamp',cx,.5,-cz,.35,.12,.35,0);
    for(let k=0;k<4;k++){const a=k/4*TAU+.4;chair(L0,cx+Math.cos(a)*1.7,.05,-(cz+Math.sin(a)*1.7),PI/2-a+PI,0x8a5a2e)}}}
  /* ---- the canopy: a runner, a library ladder, reading lamps, plants; boards and lights underneath ---- */
  {const {x0:bx0,x1:bx1,z0:bz0,y0}=BR,Y=y0+.37;inst(L1,'fabric',(bx0+bx1)/2+.2,Y+.005,-(bz0+13.5),.9,.01,26,0,0x8a3a2a);beam(gb(L1,'timber',C.oak,false),W(bx0+.55,Y,-10),W(bx0+.35,Y+2.3,-10.3),V(1,0,0),.05,.42);
   for(let zN=bz0+2;zN<0;zN+=6){inst(L1,'steel',bx1-.35,Y+.6,-(zN+1),.02,1.2,.02,0,0x2b2f36);inst(L1,'lamp',bx1-.35,Y+1.25,-(zN+1),.2,.14,.2,0)}for(const zN of[-23,-8])pot(L1,bx1-.35,zN,Y,pick(TERRA),.3);
   for(let x=bx0+.15;x<bx1;x+=.32)inst(L1,'timber',x,y0-.03,-(bz0+13.75),.28,.04,27.5,0,0xa8865a);for(let zN=bz0+1.5;zN<0;zN+=3)inst(L1,'lamp',(bx0+bx1)/2,y0-.07,-zN,.12,.03,.12,0);
   const P=PROW,YP=P.y0+.42;inst(L1,'fabric',-3,YP+.005,-31.4,3,.01,2.2,0,0x6d5a40);inst(L1,'fabric',P.x1-.52,YP+.6,-(P.z0+.8),.6,.06,.8,0,0xc4532f);for(const zN of[-33.4,-27])pot(L1,-.6,zN,YP,pick(TERRA),.34);{inst(L1,'steel',-5.4,YP+.7,-27,.02,1.4,.02,0,0x2b2f36);inst(L1,'lamp',-5.4,YP+1.45,-27,.3,.2,.3,0)}
   for(const [a,b,zN] of[[P.x0,P.x1,P.z0+.15]])bxN(gb(L1,'fabric',0xe9e4da,false),a+.2,b-.2,P.y1-.6,P.y1-.42,zN,zN+.12);for(const x of[P.x0+.15,P.x1-.15])bxN(gb(L1,'fabric',0xe9e4da,false),x-.06,x+.06,P.y1-.6,P.y1-.42,P.z0+.2,P.z1-.2)}
  /* ---- sedum and turf for the drone: patches of colour on every green roof ---- */
  {const patch=(L,a,b,c,d,y,n)=>{for(let k=0;k<n;k++)inst(L,'canopy',a+R()*(b-a),y,-(c+R()*(d-c)),.1+R()*.18,.04,.1+R()*.18,R()*6,pick([0x9a5a3a,0x8a8a4a,0x6f8f4a,0x5d7a40,0xa89a5a,0x7a6a4a]))};
   patch(L0,WW.x0,WW.x1,WW.z0,WW.z1,WW.h+.42,60);patch(L0,EW.x0,EW.x1,EW.z0,EW.z1,EW.h+.42,60);patch(L0,COL.x0,COL.x1,COL.z0,COL.z1,COL.h+.36,60);patch(L1,BR.x0,BR.x1,BR.z0,1,BR.y1+.1,90);patch(L1,PROW.x0,PROW.x1,PROW.z0,PROW.z1,PROW.y1+.12,50)}
  /* ---- the pool: stone coping, two loungers, an umbrella, towels, an outdoor shower; swimmers ---- */
  {const {x0:px0,x1:px1,z0:pz0,z1:pz1}=POOL,gS=gb(L0,'stone',0xc9bfae,false);bxN(gS,px0-.35,px1+.35,.18,.24,pz0-.35,pz0);bxN(gS,px0-.35,px1+.35,.18,.24,pz1,pz1+.35);bxN(gS,px0-.35,px0,.18,.24,pz0,pz1);bxN(gS,px1,px1+.35,.18,.24,pz0,pz1);
   for(const x of[2.5,4.6]){put(L0,'timber',x,.2,-(pz0-1.9+.0),0,0,.3,0,.7,.08,1.4,null);beam(gb(L0,'timber',C.larch,false),W(x,.52,pz0-1.2),W(x,1.05,pz0-.85),V(0,1,1),.7,.06);inst(L0,'fabric',x,.42,-(pz0-1.9),.6,.04,1.1,0,pick([0xf2efe8,0x3f7f8a]))}
   inst(L0,'steel',6.4,1.3,-(pz0-1.7),.04,2.4,.04,0,0xe9e4da);inst(L0,'canopy',6.4,2.45,-(pz0-1.7),1.4,.25,1.4,0,0xf2efe8);inst(L0,'steel',px1+.9,1.1,-(pz1+.6),.06,2.2,.06,0,0x8b95a0);inst(L0,'steel',px1+.75,2.2,-(pz1+.6),.35,.05,.1,0,0x8b95a0);
   personN(-6,pz0+1,.05,L0,{sit:1,ry:0});personN(-5.2,pz0+1.1,.05,L0,{kid:1});personN(4.6,pz0-1.9,.35,L0,{sit:1,ry:PI})}
  /* ---- the sauna: a door ajar, a lantern, towels on hooks, a bucket, an outdoor shower ---- */
  {const S=SAUNA;put(L0,'timber',S.x0-.05,1.15,-(S.z0+.9),PI*.3,.38,0,0,.8,1.8,.05,0x3b3530);inst(L0,'lamp',S.x0-.08,2.05,-(S.z0+2),.12,.2,.12,0);for(let k=0;k<3;k++)inst(L0,'fabric',S.x1+.06,1.45,-(S.z0+.6+k*.35),.04,.7,.3,0,pick([0xf2efe8,0xe9c25a,0x3f7f8a]));
   {const g=gb(L0,'timber',0x8a6a4a,false);lathe(g,S.x0+.4,.22,-(S.z0-.5),[[.12,0],[.16,.04],[.17,.25]],10)}inst(L0,'steel',S.x0-.6,1.1,-(S.z0-1.2),.05,2.2,.05,0,0x8b95a0);inst(L0,'steel',S.x0-.45,2.2,-(S.z0-1.2),.3,.05,.1,0,0x8b95a0)}
  /* ---- the garden: a gate in the hedge, a washing line, a scarecrow, tools by the glasshouse, a watering can, name tags on every tree, more grass at every foot ---- */
  {const gW=gb(LD,'paint',0xf2efe8,false);for(const x of[22.1,27.9])bxN(gW,x-.1,x+.1,0,1.4,SITE.z1+.5,SITE.z1+.7);for(let k=0;k<5;k++){const y=.25+k*.25;beam(gW,W(27.8,y,SITE.z1+.6),W(26,y,SITE.z1+2.3),V(0,1,0),.04,.09)}beam(gW,W(27.8,.25,SITE.z1+.6),W(26,1.25,SITE.z1+2.3),V(0,1,0),.04,.08);
   for(const zN of[-3,4]){inst(LD,'steel',-23,.9,-zN,.05,1.8,.05,0,0x8b95a0);inst(LD,'steel',-23,1.8,-zN,.05,.05,.8,0,0x8b95a0)}{const g=new T.Group();LD.add(g);for(const dx of[-.35,.35]){const ln=mesh(g,new T.BoxGeometry(.005,.005,7),'steel',{use:'c:0x8b95a0',shadow:false});ln.position.set(dx,0,0)}for(let k=0;k<9;k++){const c=mesh(g,new T.BoxGeometry(.42+R()*.3,.5+R()*.4,.01),'fabric',{use:'c:'+pick(C.cloth),shadow:false});c.position.set(k%2?.35:-.35,-.3,-3+k*.72);c.rotation.y=PI/2;c.castShadow=false}g.position.copy(W(-23,1.8,.5));ANIM.wash.push(g)}
   {const cx=-26,cz=12;inst(LD,'timber',cx,.9,-cz,.08,1.8,.08,0,null);inst(LD,'timber',cx,1.4,-cz,1.2,.06,.06,0,null);inst(LD,'fabric',cx,1.25,-cz,.6,.55,.25,0,0x3f5e3c);inst(LD,'canopy',cx,1.75,-cz,.16,.18,.16,0,0xd9c27a);inst(LD,'paint',cx,1.95,-cz,.5,.05,.5,0,0x6d5a40)}
   beam(gb(LD,'timber',0x8a6a4a,false),W(GREEN.x1+.15,0,23),W(GREEN.x1+.25,1.5,23.2),V(1,0,0),.04,.04);beam(gb(LD,'timber',0x8a6a4a,false),W(GREEN.x1+.15,0,23.6),W(GREEN.x1+.3,1.6,23.8),V(1,0,0),.04,.04);inst(LD,'paint',GREEN.x1+.5,.18,-24.5,.3,.3,.18,0,0x3f7f3a);
   for(const [x,zN] of TREES){inst(LD,'timber',x+.35,.5,-(zN+.25),.04,1,.04,0,null);inst(LD,'paint',x+.35,.85,-(zN+.25)+.03,.1,.06,.01,0,0xf2efe8)}
   const foot=(x,zN)=>asset('grass_tuft',x+(R()-.5)*.4,0,-(zN+(R()-.5)*.4),R()*6,.55+R()*.4,0x8a9a5c,LD);for(let x=x0;x<x1;x+=1.3){foot(x,z1+.5);if(x<-13.2||x>13.2)foot(x,z0-.5)}for(const W2 of[WW,EW]){const ox=W2===WW?W2.x0-.5:W2.x1+.5;for(let zN=W2.z0;zN<W2.z1;zN+=1.2)foot(ox,zN)}for(const zL of BR.legs)for(let k=0;k<6;k++)foot(-3+(R()-.5)*2.6,zL+(R()-.5)*1.2);for(let x=SITE.x0;x<SITE.x1;x+=1.5)foot(x,SITE.z0+.6)}
  /* ---- the fields for the drone: round bales on the hay field, a field gate, a farm track ---- */
  for(let k=0;k<16;k++){const x=-150+R()*300,zN=-140-R()*30;inst(CX,'trunk',x,.75,-zN,1.5,1.2,1.5,R()*6,0xd9c27a,PI/2)}
  /* ---- bees round the hives ---- */{const bm=new T.MeshBasicMaterial({color:0x2b2416});for(let k=0;k<22;k++){const m=new T.Mesh(new T.BoxGeometry(.03,.025,.04),bm);m.castShadow=false;LD.add(m);m.userData={h:k%4,r:.3+R()*1.6,y:.6+R()*1.4,w:(R()<.5?1:-1)*(1.5+R()*2),ph:R()*TAU};ANIM.bees.push(m)}}
  /* ---- the hammock, on its own so it can sway ---- */{const g=new T.Group();g.position.copy(W(-3,1.75,12));LD.add(g);const gg=Geo();beam(gg,V(-3,0,0),V(0,-.85,0),V(0,1,0),.9,.04);beam(gg,V(0,-.85,0),V(3,0,0),V(0,1,0),.9,.04);const m=emit(g,gg,'fabric',{use:'c:0xe9c25a',edge:false});if(m)m.castShadow=false;ANIM.hammock=g;personN(-3.6,12,.55,LD,{sit:1,ry:PI/2})}}
 function i1x(){return BARN.z1-.3}
 /* ---------------------------------------------------------------- what moves: swallows over the meadow, a tractor on the far field, smoke from the chimney, the swing, the turbines */
 function movers(){const LD2=M.L.land;
  for(let q=0;q<10;q++){const g=new T.Group();for(const s of[-1,1]){const w=mesh(g,new T.BoxGeometry(.32,.02,.09),'paint',{use:0x2b2f36,shadow:false});w.position.x=s*.15;w.rotation.z=s*.25}mesh(g,new T.BoxGeometry(.07,.06,.2),'paint',{use:0x2b2f36,shadow:false});LD2.add(g);g.userData={r:8+R()*16,y:4+R()*7,w:(R()<.5?1:-1)*(.35+R()*.3),ph:R()*TAU,cx:-4+R()*8,cz:8+R()*8};ANIM.birds.push(g)}
  {const G=new T.Group();M.L.context.add(G);const gB=Geo(),gC=Geo(),gW=Geo(),gG=Geo();bx(gB,-1.9,1.4,.7,1.7,-.8,.8);bx(gB,1.4,2.6,.7,1.3,-.6,.6);bx(gC,-1.8,-.1,1.7,3.1,-.75,.75);bx(gG,-1.75,-.15,1.85,2.9,-.77,.77);
   for(const [x,r,w] of[[-1.2,.85,.5],[1.8,.55,.35]])for(const s of[-1,1])cube(gW,V(x,r,s*(.85+w/2)),r*2,r*2,w);bx(gB,-4.5,-2.2,.5,1,-1.4,1.4);
   for(const [g,role,use] of[[gB,'paint',0x3f7f3a],[gC,'paint',0x3f7f3a],[gW,'paint',0x1a1a1a],[gG,'glass',undefined]]){const m=emit(G,g,role,{use,edge:false});if(m)m.castShadow=false}G.position.set(0,.05,74);ANIM.tractor=G}
  {const sm=new T.MeshBasicMaterial({color:0xe9e6e0,transparent:true,opacity:0,depthWrite:false});for(let k=0;k<7;k++){const m=new T.Mesh(new T.IcosahedronGeometry(.45,1),sm.clone());m.castShadow=false;LV[1].add(m);ANIM.smoke.push(m)}}}
 {const S=K.S;M.anim=t=>{const real=S.view==='real',h=S.hour==null?12:S.hour;
  ANIM.turb.forEach((g,i)=>g.rotation.z=t*(.5+i*.06));
  ANIM.birds.forEach((g,i)=>{const u=g.userData,a=u.ph+t*u.w;g.position.set(u.cx+u.r*Math.cos(a),u.y+1.4*Math.sin(t*.9+i),u.cz+u.r*Math.sin(a)*.7);g.rotation.y=-a-(u.w>0?0:PI);g.children.forEach((c,j)=>{if(j<2)c.rotation.z=(j?1:-1)*(.2+.45*Math.sin(t*9+i))})});
  if(ANIM.tractor){const per=160,ph=(t%per)/per,x=ph<.5?-260+520*(ph*2):260-520*((ph-.5)*2);ANIM.tractor.position.x=x;ANIM.tractor.rotation.y=ph<.5?0:PI;ANIM.tractor.position.y=.05+.03*Math.sin(t*6)}
  if(ANIM.swing)ANIM.swing.rotation.x=.38*Math.sin(t*1.5);
  ANIM.bees.forEach((m,k)=>{const u=m.userData,a=u.ph+t*u.w,hz=-(-8+u.h*2.4);m.position.set(26.5+u.r*Math.cos(a),u.y+.25*Math.sin(t*3+k),hz+u.r*Math.sin(a))});if(ANIM.hammock)ANIM.hammock.rotation.x=.08*Math.sin(t*.9);ANIM.wash.forEach(g=>g.children.forEach((c,j)=>{if(j>1)c.rotation.z=.18*Math.sin(t*2.2+j)}));
  const cool=h<9||h>17?1:.35;ANIM.smoke.forEach((m,k)=>{const u=((t*.18+k/ANIM.smoke.length)%1);m.position.set(-11+u*2.2+.3*Math.sin(t+k),BARN.r+2.2+u*7,-6.8+u*1.2);m.scale.setScalar(.5+u*2.4);m.material.opacity=real?.32*(1-u)*cool:0})}}
 /* ---------------------------------------------------------------- floors and buildings for the panel */
 function meta(){const hr=(n,us,ar,x,y,zN)=>({nm:n,use:us,ar,local:W(x,y,zN)});const B=BARN,bA=(B.x1-B.x0)*(B.z1-B.z0),lA=(B.loft[1]-B.loft[0])*(B.z1-B.z0),wA=2*(WW.x1-WW.x0)*(WW.z1-WW.z0),brA=(BR.x1-BR.x0)*(1.8-BR.z0),pA=(PROW.x1-PROW.x0)*(PROW.z1-PROW.z0);
  const fl=[{n:'Ground floor',t:'The ground · the barn, the wings, the court and the colonnade',y:.2,area:bA+wA,rooms:[hr('The barn: living and the hearth, dining, the kitchen, the hall and stair','res',bA,0,2,5),hr('The west wing: the studio and the guest room','res',(WW.x1-WW.x0)*(WW.z1-WW.z0),-15.25,1.5,-5),hr('The east wing: two bedrooms and the bath','res',(EW.x1-EW.x0)*(EW.z1-EW.z0),15.25,1.5,-5),hr('The court: ten old apple trees, the long table','green',340,0,.5,-5),hr('The colonnade, the long pool, the sauna','green',150,0,.5,-14)]},
   {n:'The loft and the canopy',t:`The loft and the canopy, +${F1.toFixed(2)}`,y:F1,area:lA+brA+pA,rooms:[hr('The loft: the main bedroom and bath, the gallery over the living room','res',lA,2.5,F1+1,5),hr('The canopy bridge: a library between the crowns','culture',brA,-3,F1+1,-12),hr('The prow: a reading room over the fields, the spiral stair down','culture',pA,-3,F1+1,-30)]}];
  fl.forEach((f,k)=>{const L=LV[k];L.userData.info={t:f.t,s:f.rooms.map(r=>r.nm).join(' · ')};L.userData.fl={name:f.n,lv:k,y:f.y,area:Math.round(f.area/5)*5,fg:L,rooms:f.rooms};M.floorList.push(L)});
  M.fps.push({name:'The barn',x:0,z:-5,w:35,d:7,ry:0,floors:1,top:B.r+.3,lvTop:1,kind:'vol',label:false,use:'res',y0:0,area:Math.round(bA)},{name:'The west wing',x:-15.25,z:5,w:4.5,d:13,ry:0,floors:1,top:3.6,lvTop:0,kind:'vol',label:false,use:'res',y0:0,area:Math.round(wA/2)},
   {name:'The east wing',x:15.25,z:5,w:4.5,d:13,ry:0,floors:1,top:3.6,lvTop:0,kind:'vol',label:false,use:'res',y0:0,area:Math.round(wA/2)},{name:'The loft, the canopy and the prow',x:-3,z:16,w:6,d:36,ry:0,floors:1,top:PROW.y1+.2,lvTop:1,kind:'vol',label:false,use:'culture',y0:BR.y0,area:Math.round(lA+brA+pA)});M.R1=50;M.cy=4;M.hk=1}
};
return function(p,Rr){M=K.M;R=Rr||M.R;gen();};
});
