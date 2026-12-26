/* Debnath Studio · Signal Station (signal-station) · project model, from the approved draft (sketches/signal-station-c1..8): D enhanced, the folded bridge.
   The northern terminus of the Aarhus light rail, on a narrow strip between a listed brick warehouse (west) and the listed old post office (east).
   A red folded roof of glulam plates covers both island platforms and rises fold by fold towards a timber bridge hall that crosses all three tracks
   at +11; glass lifts and oak stairs drop to each platform. At the south head the station steps climb from the plaza beside a glass ticket hall and
   the signal lantern stands, its light and semaphore arm following the trams; at the north head garden steps land on the roof of the bicycle hall.
   x east, z south (the street), y up, metres. The sketches use z north: z here = −zN (tools/concept-sketch/signal-station-D/geo.js). */
Studio.register('signal-station',function(K){'use strict';
const {box,mesh,inst,asset,T,reg}=K;
let M,R,ANIM;
const V=(x,y,z)=>new T.Vector3(x,y,z),D2R=Math.PI/180,PI=Math.PI,TAU=Math.PI*2;
const W=(x,y,zN)=>V(x,y,-zN);
const ROAD={z0:-27,z1:-19},TRACKS=[0,9,18],PLAT=[[2,7],[11,16]],PH=.35;
const WARE={x0:-74,x1:-51,z0:-12,z1:18,e:12.6,r:18},POST={x0:51,x1:74,z0:-12,z1:18,e:11.4,r:16.5,tower:[59,65,-14,-8,25]};
const FOLD={x0:-45,x1:46,gap:[22,34],z0:-2.5,z1:20.5,lo:6.2,step:6.1,t:.32};const hiF=x=>7.4+3.2*Math.max(0,1-Math.abs(x-28)/60);
const BR={x0:24,x1:32,z0:-13,z1:28,y0:11,y1:15.2,open:-4};
const HALL={x0:-26,x1:0,z0:-13,z1:-4,h:5.2},STEPS={x0:2,x1:24,z0:-13,z1:-4,n:24},LANT={x0:33,x1:37,z0:-13,z1:-9,h:27};
const CORES=[[24,32,3,6.2],[24,32,12,15.2]],BIKE={x0:16,x1:46,z0:26,z1:42,h:4.2},GST={x0:24,x1:32,z0:28,z1:41},BUS={x0:-50,x1:12,z0:26,z1:40};
const C={red:0xa83c2a,red2:0x8e2f22,oak:0xc9a46a,larch:0xb88a5a,zinc:0x8b95a0,steel:0x2b2f36,white:0xf2efe8,conc:0xc9c2b4,sett:0x9a958c,brick:0x9a5a44,brick2:0x8a4a38,gold:0xe9c25a,
 cloth:[0x8a3a2a,0x2f5f8d,0xe9c25a,0x3f5e3c,0xc4532f,0xf2efe8,0x6d655a,0x3f7f8a],pot:[0x3f7f8a,0xc4714a,0xe9e4da,0x2b2f36,0x8a9a5c,0xb8603f,0xd9c29a,0x5a95a0,0xe9c25a],stuc:[0xe9dcc6,0xd9c8a8,0xc9b79a,0xe3d6c0,0xb8a58a,0xd9cfbf,0xa8b4b8,0xe9e4da]};
const LAT=56.15;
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
 GBS=new Map();ANIM={trams:[],lifts:[],buses:[],arm:null,lamp:null,birds:[]};
 const G0=M.L.ground,CX=M.L.context,LD=M.L.land;
 const mk=lv=>{const g=new T.Group();g.userData.level=lv;g.userData.y0=0;M.L.building.add(g);M.floors.push(g);return g};
 const LV=[mk(0),mk(1),mk(2)];
 M.sunFn=h=>{const d=SDIR(h);return d};
 ground();tracks();street();warehouse();postOffice();city();folds();platforms();catenary();bridge();cores();southHead();steps();lantern();ticketHall();plaza();north();refine();movers();
 flushGB();meta();
 function plane(zN0,zN1,x0=-1500,x1=1500,y=0,role='ground',par=G0){const g=new T.PlaneGeometry(x1-x0,zN1-zN0);g.rotateX(-PI/2);const m=mesh(par,g,role,{shadow:false});m.position.set((x0+x1)/2,y,-(zN0+zN1)/2);return m}
 /* ---------------------------------------------------------------- the ground: the plaza of granite setts, the street, the track bed */
 function ground(){plane(-1500,1500);reg(0,-8,110,76,1);
  const gS=gb(G0,'stone',C.sett,false);bxN(gS,-160,160,0,.06,ROAD.z1,-2.6);for(let x=-48;x<48;x+=6)bxN(gb(G0,'paint',0x7d786f,false),x,x+.25,.06,.065,-14,-2.6);for(let zN=-13;zN<-3;zN+=3)bxN(gb(G0,'paint',0x7d786f,false),-48,48,.06,.065,zN,zN+.2);
  bxN(gb(G0,'stone',0x6f6a62,false),-160,48.5,0,.12,-2.6,21);bxN(gb(G0,'lawn',null,false),-160,160,0,.05,21,26)}
 /* ---------------------------------------------------------------- three tracks: ballast, concrete sleepers, rails, buffer stops */
 function tracks(){const gB=gb(G0,'stone',0x8f887d,false),gR=gb(G0,'steel',0x6a6d71,false);for(const z of TRACKS){bxN(gB,-300,48.5,.12,.32,z-1.6,z+1.6);for(const d of[-.72,.72]){bxN(gR,-300,48.2,.42,.56,z+d-.035,z+d+.035);bxN(gR,-300,48.2,.38,.42,z+d-.07,z+d+.07)}
   for(let x=-150;x<48;x+=.65)inst(G0,'concrete',x,.36,-z,.24,.08,2.5,0);
   /* the buffer stop at the end of the line */const gS=gb(G0,'paint',0xb0442e,false);bxN(gS,47.4,48.4,.4,1.25,z-1.1,z+1.1);for(const d of[-.72,.72])beam(gS,W(48.3,.5,z+d),W(46.6,1.1,z+d),V(0,1,0),.2,.2);bxN(gb(G0,'paint',0xf2efe8,false),47.35,47.4,.75,1.05,z-.9,z+.9);inst(G0,'lamp',47.3,1.4,-z,.18,.18,.08,0)}}
 /* ---------------------------------------------------------------- the street to the south: lanes, a cycle track, kerbs, crossings, street trees */
 function street(){box(G0,'road',0,.04,-(ROAD.z0+ROAD.z1)/2,3000,.08,ROAD.z1-ROAD.z0,{plain:true});const gK=gb(G0,'kerb',null,false);for(const z of[ROAD.z0,ROAD.z1])bxN(gK,-1500,1500,0,.14,z-.15,z+.15);
  for(const [a,b] of[[ROAD.z0+.2,ROAD.z0+1.8],[ROAD.z1-1.8,ROAD.z1-.2]])bxN(gb(G0,'paint',0x9a4a3a,false),-1500,1500,.08,.085,a,b);for(let x=-300;x<300;x+=8)bxN(gb(G0,'paint',0xf2efe8,false),x,x+4,.08,.085,-23.08,-22.92);
  for(const cx of[-10,38])for(let k=0;k<9;k++)bxN(gb(G0,'paint',0xf2efe8,false),cx-3,cx+3,.085,.09,ROAD.z0+.6+k*.85,ROAD.z0+1.05+k*.85);
  bxN(gb(G0,'paint',0xd9d2c4,false),-1500,1500,0,.14,-33,ROAD.z0);for(let x=-140;x<150;x+=11){if(Math.abs(x)<52)continue;asset('tree_lime',x,.06,17.8,R()*6,.9,0x4f7e40,LD)}for(let x=-140;x<150;x+=11)asset('tree_lime',x+5,.14,30.5,R()*6,.9,0x4f7e40,LD);
  for(let x=-140;x<150;x+=40)asset('lamp_street_double',x,.14,31.6,0,1,0x2b2f36,LD);for(const [x,ry] of[[-16,0],[44,PI]])asset('traffic_light',x,.14,ry?-(ROAD.z1-.6):-(ROAD.z0+.6),ry,1,0x2b2f36,LD);
  const cars=['car_sedan','car_hatchback','car_estate','car_compact_ev','car_suv','van','car_taxi'];for(let x=-140;x<150;x+=13){if(R()<.55)asset(pick(cars),x,.08,26.2,0,1,pick([0x2b2f36,0xf2efe8,0x8a3a2a,0x3d5a6e,0x8b95a0]),LD);if(R()<.45)asset(pick(cars),x+6,.08,19.8,PI,1,pick([0x2b2f36,0xf2efe8,0x5a5e63,0x2f5f8d]),LD)}}
 /* ---------------------------------------------------------------- the listed warehouse, kept: brick, three floors and a loft, a hoist beam in the gable */
 function range(g,gr,gW,x0,x1,zN0,zN1,e,r,o={}){bxN(g,x0,x1,0,e,zN0,zN1);const zm=(zN0+zN1)/2;quad(gr,W(x0-.4,e-.3,zN0-.5),W(x1+.4,e-.3,zN0-.5),W(x1+.4,r,zm),W(x0-.4,r,zm),V(0,1,1));quad(gr,W(x0-.4,e-.3,zN1+.5),W(x1+.4,e-.3,zN1+.5),W(x1+.4,r,zm),W(x0-.4,r,zm),V(0,1,-1));
  for(const x of[x0,x1])slab2(g,[[zN0,e],[zN1,e],[zm,r]],W(x-(x===x1?.3:0),0,0),V(0,0,-1),V(1,0,0),.3);
  const fh=o.fh||4.2,st=o.st||3.2;for(let y=1.2;y<e-1.2;y+=fh){for(let x=x0+1.6;x<x1-1.2;x+=st){bxN(gW,x,x+1.3,y,y+2.3,zN0-.06,zN0+.02);bxN(gW,x,x+1.3,y,y+2.3,zN1-.02,zN1+.06)}for(let zN=zN0+1.6;zN<zN1-1.2;zN+=st){bxN(gW,x0-.06,x0+.02,y,y+2.3,zN,zN+1.3);bxN(gW,x1-.02,x1+.06,y,y+2.3,zN,zN+1.3)}}
  for(let y=e+.6;y<r-2;y+=2.6)for(const x of[x0,x1])bxN(gW,x-.06,x+.06,y,y+1.6,zm-.6,zm+.6)}
 function warehouse(){const W2=WARE,g=gb(CX,'brick',null,true),gr=gb(CX,'roofdark',null,true),gW=gb(CX,'win',null,false);range(g,gr,gW,W2.x0,W2.x1,W2.z0,W2.z1,W2.e,W2.r);
  const gT=gb(CX,'stone',0xb4ada0,false);for(const y of[4.2,8.4])bxN(gT,W2.x0-.08,W2.x1+.08,y-.15,y,W2.z0-.08,W2.z1+.08);beam(gb(CX,'timber',0x3b3530,false),W(W2.x1-1,W2.r-1.6,(W2.z0+W2.z1)/2),W(W2.x1+1.6,W2.r-1.6,(W2.z0+W2.z1)/2),V(0,1,0),.3,.3);
  for(const y of[1.2,5.4,9.6])bxN(gb(CX,'timber',0x5a3a2a,false),W2.x1-.02,W2.x1+.1,y,y+2.6,2.4,4.4);for(const x of[-70,-56])bxN(g,x,x+1.2,W2.r-3,W2.r+1.2,2,3.2);asset('kiosk',-58,.06,14,0,1,0x3f5e3c,LD)}
 /* ---------------------------------------------------------------- the old post office, listed: brick with stone bands, arched windows, the clock tower */
 function postOffice(){const P=POST,g=gb(CX,'brick',null,true),gr=gb(CX,'roofdark',null,true),gW=gb(CX,'win',null,false);range(g,gr,gW,P.x0,P.x1,P.z0,P.z1,P.e,P.r,{fh:3.8,st:2.8});
  const gT=gb(CX,'stone',0xd9d2c4,false);for(const y of[3.8,7.6,P.e])bxN(gT,P.x0-.1,P.x1+.1,y-.25,y,P.z0-.1,P.z1+.1);
  const [t0,t1,t2,t3,th]=P.tower;bxN(g,t0,t1,0,th,t2,t3);bxN(gT,t0-.15,t1+.15,th-.4,th,t2-.15,t3+.15);const gC=gb(CX,'paint',0x5f8a7a,true),tm=(t0+t1)/2,zm=(t2+t3)/2;for(const [a,b,c,d,n] of[[t0,t1,t2,t2,V(0,1,1)],[t0,t1,t3,t3,V(0,1,-1)]])quad(gC,W(a,th,c),W(b,th,d),W(tm,th+5,zm),W(tm,th+5,zm),n);quad(gC,W(t0,th,t2),W(t0,th,t3),W(tm,th+5,zm),W(tm,th+5,zm),V(-1,1,0));quad(gC,W(t1,th,t2),W(t1,th,t3),W(tm,th+5,zm),W(tm,th+5,zm),V(1,1,0));
  for(const [cx,cz,ux,uz] of[[tm,t2-.05,1,0],[t0-.05,zm,0,1]]){const c=V(cx,th-4,-cz);annulus(gb(CX,'paint',0xf2efe8,false),cx,cz,0,1.5,th-4,.05,24);}
  for(const [a,l,w] of[[0,.9,.1],[PI/2*1.3,1.3,.08]]){beam(gb(CX,'paint',0x2b2f36,false),V(tm,th-4,-(t2-.12)),V(tm+Math.sin(a)*l,th-4+Math.cos(a)*l,-(t2-.12)),V(0,0,-1),w,.04)}
  for(let x=P.x0+2;x<P.x1-1;x+=2.8)bxN(gb(CX,'paint',0x3f5e3c,false),x,x+1.6,0,3,P.z0-.08,P.z0);bxN(gb(CX,'paint',0xe9c25a,false),55,70,3.2,3.9,P.z0-.15,P.z0-.08)}
 /* ---------------------------------------------------------------- the city: the shopping street to the south, the new quarter to the north */
 function city(){if(M.noCtx)return;const gW=gb(CX,'win',null,false);
  for(let x=-150,i=0;x<150;i++){const w=10+((i*7)%8),h=6.6+((i*5)%3)*1.6,c=C.stuc[i%C.stuc.length];const g=gb(CX,'stucco',c,true);bxN(g,x,x+w-.3,0,h,-48,-33.5);bxN(gb(CX,'glass',null,false),x+.4,x+w-.7,.3,3.6,-33.52,-33.45);bxN(gb(CX,'fabric',pick(C.cloth),false),x+.2,x+w-.5,3.6,3.8,-33.4,-32.4);
   for(let y=4.6;y<h-1;y+=3.2)for(let xx=x+1;xx<x+w-1.5;xx+=2.4)bxN(gW,xx,xx+1.2,y,y+1.7,-33.55,-33.45);bxN(gb(CX,'roofdark',null,true),x-.1,x+w-.2,h,h+.4,-48.2,-33.3);x+=w}
  for(let x=-120,i=0;x<130;x+=34,i++){const h=16+(i%3)*3,g=gb(CX,'stucco',[0xd9d2c4,0xc9b79a,0xb8a58a,0xe3d6c0][i%4],true);bxN(g,x,x+26,0,h,48,62);for(let y=3.4;y<h-1;y+=3.1){for(let xx=x+1.2;xx<x+25;xx+=3){bxN(gW,xx,xx+1.6,y,y+1.8,47.94,48.02);bxN(gb(CX,'paint',0xe9e4da,false),xx-.3,xx+1.9,y-.3,y-.18,46.8,48)}}bxN(gb(CX,'roofdark',null,true),x-.2,x+26.2,h,h+.4,47.8,62.2)}
  for(let k=0;k<30;k++)person(-120+R()*240,-(-31.5-R()*1.6),.14,LD);for(let k=0;k<12;k++)person(-100+R()*200,-(45+R()*2),.14,LD)}
 /* ---------------------------------------------------------------- the folded roof: red glulam plates, a glass lantern in every ridge, zinc in every valley, steel trees on the platforms */
 function plate(gTop,gBot,xa,ya,xb,yb,zN0,zN1,t){const dx=xb-xa,dy=yb-ya,l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l;const P=(x,y,o,zN)=>W(x+nx*o,y+ny*o,zN);
  const a0=P(xa,ya,0,zN0),b0=P(xb,yb,0,zN0),a1=P(xa,ya,0,zN1),b1=P(xb,yb,0,zN1),A0=P(xa,ya,t,zN0),B0=P(xb,yb,t,zN0),A1=P(xa,ya,t,zN1),B1=P(xb,yb,t,zN1);
  quad(gTop,A0,B0,B1,A1,V(nx,ny,0));quad(gBot,a0,b0,b1,a1,V(-nx,-ny,0));quad(gTop,a0,b0,B0,A0,V(0,0,1));quad(gTop,a1,b1,B1,A1,V(0,0,-1))}
 function folds(){const F=FOLD,L=LV[2],gTop=gb(L,'paint',C.red,true,true),gBot=gb(L,'timber',C.oak,true),gG=gb(L,'glass',null,false,true),gZ=gb(L,'zinc',null,false),gS=gb(L,'steel',C.steel,true),gL=gb(L,'timber',0x9a7a52,false);
  const run=(xa,xb)=>{const n=Math.max(1,Math.round((xb-xa)/F.step)),st=(xb-xa)/n;for(let i=0;i<n;i++){const a=xa+i*st,b=a+st,m=(a+b)/2,h=hiF(m),g=.45,hg=h-(h-F.lo)*g/(st/2);
   plate(gTop,gBot,a,F.lo,m-g,hg,F.z0,F.z1,F.t);plate(gTop,gBot,m+g,hg,b,F.lo,F.z0,F.z1,F.t);
   /* the ridge lantern */const r0=W(m-g,hg+F.t,F.z0),r1=W(m+g,hg+F.t,F.z0),rt=W(m,hg+F.t+.55,F.z0),r0b=W(m-g,hg+F.t,F.z1),r1b=W(m+g,hg+F.t,F.z1),rtb=W(m,hg+F.t+.55,F.z1);quad(gG,r0,rt,rtb,r0b,V(-1,1,0));quad(gG,rt,r1,r1b,rtb,V(1,1,0));quad(gG,r0,r1,rt,rt,V(0,0,1));quad(gG,r0b,r1b,rtb,rtb,V(0,0,-1));
   for(let zN=F.z0;zN<=F.z1+.01;zN+=1.5)beam(gZ,W(m-g,hg+F.t,zN),W(m,hg+F.t+.55,zN),V(0,0,1),.04,.04),beam(gZ,W(m+g,hg+F.t,zN),W(m,hg+F.t+.55,zN),V(0,0,1),.04,.04);
   /* glulam ribs under each plate, light strips along them */for(let zN=F.z0+1;zN<F.z1;zN+=2.3){beam(gL,W(a+.1,F.lo-.18,zN),W(m-g,hg-.18,zN),V(0,1,0),.14,.32);beam(gL,W(m+g,hg-.18,zN),W(b-.1,F.lo-.18,zN),V(0,1,0),.14,.32)}
   for(const zc of[4.5,13.5])for(const [p,q,y0,y1] of[[a+.6,m-g-.3,F.lo,hg],[m+g+.3,b-.6,hg,F.lo]])beam(gb(L,'lamp',null,false),W(p,y0+(y1-y0)*.06-.4,zc-1.4),W(q,y1-(y1-y0)*.06-.4,zc-1.4),V(0,1,0),.08,.04)}
   /* valleys: a zinc gutter, a rainwater chain at each end */for(let i=0;i<=n;i++){const x=xa+i*st;bxN(gZ,x-.22,x+.22,F.lo-.05,F.lo+.12,F.z0-.2,F.z1+.2);if(i%2===0)for(const zN of[F.z0-.15,F.z1+.15])for(let y=.6;y<F.lo-.2;y+=.32)inst(G0,'steel',x,y,-zN,.08,.18,.08,0,0x8b95a0)}};
  run(F.x0,F.gap[0]);run(F.gap[1],F.x1);
  /* steel trees on the platform centrelines: a trunk and four branches to each valley */const trees=(xa,xb)=>{const n=Math.max(1,Math.round((xb-xa)/F.step)),st=(xb-xa)/n;for(let i=0;i<=n;i++){const x=xa+i*st;for(const zc of[4.5,13.5]){const base=W(x,PH,zc),fork=W(x,F.lo-2.6,zc);beam(gS,base,fork,V(1,0,0),.36,.36);inst(L,'steel',x,PH+.15,-zc,.7,.3,.7,0,0x2b2f36);
    for(const [dx,dz] of[[-1.4,-2.6],[1.4,-2.6],[-1.4,2.6],[1.4,2.6]]){const tip=W(x+dx*(i===0&&dx<0||i===n&&dx>0?0:1),F.lo-.02,zc+dz);beam(gS,fork,tip,V(0,1,0),.18,.18)}}}};trees(F.x0,F.gap[0]);trees(F.gap[1],F.x1)}
 /* ---------------------------------------------------------------- the platforms: granite edges, the yellow line, tactile paving, benches, glass screens, info signs, validators, bins */
 function platforms(){const L=LV[0];for(const [a,b] of PLAT){const c=(a+b)/2;bxN(gb(L,'concrete',0xc9c2b4,true),-47,47,0,PH-.04,a,b);bxN(gb(L,'stone',0xb4ada0,false),-47,47,PH-.04,PH,a+.5,b-.5);for(const z of[a,b-.5])bxN(gb(L,'stone',0xd9d2c4,false),-47,47,PH-.04,PH+.005,z,z+.5);
   for(const z of[a+.62,b-.66])bxN(gb(L,'paint',0xe9c25a,false),-47,47,PH,PH+.008,z,z+.04);for(const z of[a+.7,b-1.3])bxN(gb(L,'paint',0x9a958c,false),-46.6,46.6,PH,PH+.012,z,z+.6);
   bxN(gb(L,'paint',0xd9d2c4,false),-48.6,-47,0,PH,a,b);for(let k=0;k<6;k++)bxN(gb(L,'concrete',0xc9c2b4,false),-48.6-k*.0,-47,0,PH*(1-k/6),a+.1,b-.1);
   for(let x=-40;x<44;x+=12.2){if(x>20&&x<34)continue;bxN(gb(L,'timber',C.oak,false),x,x+2.4,PH+.42,PH+.47,c-.25,c+.25);for(const dx of[.2,2.1])bxN(gb(L,'steel',C.steel,false),x+dx,x+dx+.1,PH,PH+.42,c-.2,c+.2);bxN(gb(L,'timber',C.oak,false),x,x+2.4,PH+.47,PH+.9,c+.2,c+.25);
    bxN(gb(L,'glass',null,false),x+3,x+6,PH+.1,PH+2.3,c-.02,c+.02);bxN(gb(L,'steel',C.steel,false),x+2.95,x+3.05,PH,PH+2.4,c-.04,c+.04);bxN(gb(L,'steel',C.steel,false),x+5.95,x+6.05,PH,PH+2.4,c-.04,c+.04);asset('bin_litter',x+7,PH,-c,0,1,0x2b2f36,L)}
   for(const x of[-30,-6,40]){bxN(gb(L,'steel',C.steel,false),x-.05,x+.05,PH,5.5,c-.05,c+.05);bxN(gb(L,'paint',0x1a1d22,false),x-1.1,x+1.1,4.6,5.2,c-.08,c+.08);for(const s of[-1,1])bxN(gb(L,'lamp',null,false),x-.95,x+.95,4.75,4.85,c+s*.09,c+s*.09+.005*s)}
   for(const x of[-38,-14,12,42]){bxN(gb(L,'steel',0x3f5e3c,false),x-.06,x+.06,PH,PH+1.3,a+1.6,a+1.72);inst(L,'paint',x,PH+1.2,-(a+1.66),.18,.22,.14,0,0xe9c25a)}
   bxN(gb(L,'paint',0x2f5f8d,false),-44.5,-42.5,PH+1.6,PH+2.6,c-.04,c+.04);for(let k=0;k<18;k++)person(-44+R()*88,-(a+1.2+R()*(b-a-2.4)),PH,L,R()<.5?{stand:1}:{})}}
 /* ---------------------------------------------------------------- the overhead line: contact wire and messenger over every track, hangers from the folds, masts out on the line */
 function catenary(){const gW=gb(G0,'steel',0x3f4245,false);for(const z of TRACKS){beam(gW,W(-300,5.45,z),W(47.4,5.45,z),V(0,1,0),.025,.025);beam(gW,W(-300,6.2,z),W(-47,6.2,z),V(0,1,0),.02,.02);for(let x=-299;x<-47;x+=6)beam(gW,W(x,5.45,z),W(x,6.2,z),V(1,0,0),.012,.012);
   for(let x=-44;x<46;x+=6.1)beam(gW,W(x,5.45,z),W(x,FOLD.lo-.35,z),V(1,0,0),.02,.02)}
  for(let x=-290;x<-48;x+=48){const gM=gb(G0,'steel',0x5a5e63,true);bxN(gM,x-.15,x+.15,0,8,-3,-2.7);bxN(gM,x-.15,x+.15,0,8,20.7,21);beam(gM,W(x,7.6,-2.85),W(x,7.6,20.85),V(0,1,0),.18,.22)}
  for(const z of TRACKS){const gs=gb(G0,'steel',C.steel,false);bxN(gs,-49.6,-49.4,0,3.6,z+1.9,z+2.1);inst(G0,'paint',-49.5,3.6,-(z+2),.5,.9,.22,0,0x1a1d22);inst(G0,'lamp',-49.5,3.8,-(z+1.88),.14,.14,.04,0);inst(G0,'lamp',-49.5,3.4,-(z+1.88),.14,.14,.04,0)}}
 /* ---------------------------------------------------------------- the bridge hall at +11: a glulam truss street over the three tracks, glass both sides, glass in the floor over each track */
 function bridge(){const B=BR,L=LV[1],gD=gb(L,'timber',C.larch,true),gA=gb(L,'timber',C.oak,true),gG=gb(L,'glass',null,false,true),gF=gb(L,'timber',0xc9a878,false),y0=B.y0;
  /* the deck, cut for a strip of glass over every track */let p=B.z0;const cuts=TRACKS.map(z=>[z-.9,z+.9]);for(const [a,b] of cuts){bxN(gD,B.x0,B.x1,y0-.65,y0-.05,p,a);bxN(gF,B.x0+.2,B.x1-.2,y0-.05,y0,p,a);bxN(gb(L,'glass',null,false),B.x0+.9,B.x1-.9,y0-.1,y0-.04,a,b);bxN(gD,B.x0,B.x0+.9,y0-.65,y0,a,b);bxN(gD,B.x1-.9,B.x1,y0-.65,y0,a,b);p=b}bxN(gD,B.x0,B.x1,y0-.65,y0-.05,p,B.z1);bxN(gF,B.x0+.2,B.x1-.2,y0-.05,y0,p,B.z1);
  for(let zN=B.z0+.5;zN<B.z1;zN+=1.5)bxN(gb(L,'timber',0x8a6a4a,false),B.x0+.3,B.x1-.3,y0-1.05,y0-.65,zN-.1,zN+.1);
  /* the roof: glulam, sedum, a zinc edge, three rooflights */bxN(gD,B.x0-.4,B.x1+.4,B.y1-.4,B.y1,B.z0-.4,B.z1+.4);bxN(gb(L,'lawn',null,false,true),B.x0-.3,B.x1+.3,B.y1,B.y1+.12,B.z0-.3,B.z1+.3);bxN(gb(L,'zinc',null,false,true),B.x0-.45,B.x1+.45,B.y1-.3,B.y1+.05,B.z0-.45,B.z0-.4);
  for(const zN of[0,9,18])bxN(gb(L,'glass',null,false,true),B.x0+2.5,B.x1-2.5,B.y1+.12,B.y1+.5,zN-1.5,zN+1.5);
  /* two Warren trusses, oak, the bottom chord carrying the deck */for(const [x,s] of[[B.x0+.15,-1],[B.x1-.15,1]]){beam(gA,W(x,y0-.3,B.z0),W(x,y0-.3,B.z1),V(0,1,0),.3,.55);beam(gA,W(x,B.y1-.65,B.z0),W(x,B.y1-.65,B.z1),V(0,1,0),.3,.45);
   for(let zN=B.z0;zN<B.z1-.1;zN+=3){beam(gA,W(x,y0,zN),W(x,B.y1-.85,zN+1.5),V(1,0,0),.24,.24);beam(gA,W(x,B.y1-.85,zN+1.5),W(x,y0,zN+3),V(1,0,0),.24,.24)}
   const zg=zN=>zN>B.open||s>0;for(let zN=B.z0;zN<B.z1;zN+=3){if(!zg(zN+1.5))continue;bxN(gG,x+s*.2-.015,x+s*.2+.015,y0,B.y1-.4,zN,zN+3)}}
  for(const zN of[B.z0,B.z1])bxN(gG,B.x0+.3,B.x1-.3,y0,B.y1-.4,zN-.015,zN+.015);
  /* inside: a café counter at the south head, oak benches along the glass, a long lamp, info screens, people */bxN(gb(L,'timber',C.oak,false),B.x1-2.2,B.x1-.6,y0,y0+1.05,-12.2,-7.2);bxN(gb(L,'stone',0xd9d4cb,false),B.x1-2.3,B.x1-.5,y0+1.05,y0+1.1,-12.3,-7.1);for(let k=0;k<4;k++)stool(L,B.x1-2.9,y0,7.8+k*1.1);
  for(let zN=-2;zN<26;zN+=5.5){bxN(gb(L,'timber',C.oak,false),B.x1-1.1,B.x1-.4,y0+.42,y0+.48,zN,zN+2.6);bxN(gb(L,'timber',C.oak,false),B.x0+.4,B.x0+1.1,y0+.42,y0+.48,zN+2.7,zN+5.2)}
  for(const x of[B.x0+2.2,B.x1-2.2])bxN(gb(L,'lamp',null,false),x-.06,x+.06,B.y1-.5,B.y1-.44,B.z0+1,B.z1-1);for(const zN of[-6,22]){bxN(gb(L,'paint',0x1a1d22,false),27,29,B.y1-1.6,B.y1-1,zN-.05,zN+.05);bxN(gb(L,'lamp',null,false),27.15,28.85,B.y1-1.45,B.y1-1.15,zN-.07,zN-.06)}
  for(let k=0;k<26;k++)person(B.x0+1.2+R()*(B.x1-B.x0-2.4),-(B.z0+2+R()*(B.z1-B.z0-4)),y0,L,R()<.3?{stand:1}:{});for(let k=0;k<4;k++)person(B.x1-.8,-(k*5.5+.2),y0+.48,L,{sit:1,ry:-PI/2})}
 /* ---------------------------------------------------------------- lift and stair cores down to each platform: oak stairs in glass, a glass lift */
 function cores(){const L0=LV[0],L1=LV[1];for(const [x0,x1,z0,z1] of CORES){const gG=gb(L0,'glass',null,false,true),gF=gb(L0,'timber',C.oak,true),y1=BR.y0-.65;
   for(const zN of[z0,z1])bxN(gG,x0+.2,x1-.2,PH,y1,zN-.015,zN+.015);for(const x of[x0+.2,x1-.2])bxN(gG,x-.015,x+.015,PH,y1,z0,z1);for(let x=x0+.2;x<=x1-.1;x+=1.95){for(const zN of[z0,z1])bxN(gF,x-.06,x+.06,PH,y1,zN-.06,zN+.06)}for(let y=3;y<y1;y+=2.8)for(const zN of[z0,z1])bxN(gF,x0+.2,x1-.2,y,y+.1,zN-.06,zN+.06);
   /* four flights, two lanes, landings at each end */const fl=4,rise=(BR.y0-PH)/fl,nS=15;for(let f=0;f<fl;f++){const lane=f%2,za=lane?(z0+z1)/2+.05:z0+.25,zb=lane?z1-.25:(z0+z1)/2-.05,dir=lane?-1:1,xs=dir>0?x0+.9:x0+5.2;for(let s=0;s<nS;s++){const y=PH+f*rise+(s+1)*rise/nS,x=xs+dir*s*.28;bxN(gF,Math.min(x,x+dir*.3),Math.max(x,x+dir*.3),y-.06,y,za,zb)}
    bxN(gF,dir>0?x0+5.1:x0+.3,dir>0?x0+5.9:x0+.95,PH+(f+1)*rise-.1,PH+(f+1)*rise,z0+.25,z1-.25);beam(gb(L0,'steel',C.steel,false),W(xs,PH+f*rise+1,(za+zb)/2),W(xs+dir*4.2,PH+(f+1)*rise+1,(za+zb)/2),V(0,1,0),.04,.04)}
   /* the lift shaft and its car */bxN(gb(L0,'steel',C.steel,false),x1-2.3,x1-2.2,PH,y1+.6,z0+.4,z1-.4);const g=new T.Group();L0.add(g);const gc=Geo(),gg=Geo();bx(gc,x1-2.1,x1-.4,0,.12,-(z1-.5),-(z0+.5));bx(gc,x1-2.1,x1-.4,2.3,2.4,-(z1-.5),-(z0+.5));bx(gg,x1-2.1,x1-.4,.12,2.3,-(z1-.5),-(z0+.5));const m1=emit(g,gc,'steel',{use:'c:0x8b95a0',edge:false}),m2=emit(g,gg,'glass',{edge:false});g.userData={y0:PH,y1:BR.y0,ph:R()*TAU};ANIM.lifts.push(g);
   inst(L1,'lamp',(x0+x1)/2,y1+.02,-((z0+z1)/2),.4,.03,.4,0)}}
 /* ---------------------------------------------------------------- the south head: the bridge lands over the plaza on oak columns, a glass lift beside the lantern */
 function southHead(){const L0=LV[0],B=BR,gA=gb(L0,'timber',C.oak,true);for(const x of[B.x0+.4,B.x1-.4])for(const zN of[-12.4,-6])bxN(gA,x-.25,x+.25,0,B.y0-.65,zN-.25,zN+.25);bxN(gb(L0,'stone',0x6f6a62,false),B.x0,B.x1,0,.08,-13,-4);
  const lx0=B.x1+.3,lx1=B.x1+2.6,lz0=-8.6,lz1=-6.2,gG=gb(L0,'glass',null,false,true);for(const zN of[lz0,lz1])bxN(gG,lx0,lx1,0,B.y1-.4,zN-.015,zN+.015);bxN(gG,lx1-.015,lx1+.015,0,B.y1-.4,lz0,lz1);for(const [x,zN] of[[lx0,lz0],[lx1,lz0],[lx0,lz1],[lx1,lz1]])bxN(gb(L0,'steel',C.steel,false),x-.06,x+.06,0,B.y1-.4,zN-.06,zN+.06);
  const g=new T.Group();L0.add(g);const gc=Geo(),gg=Geo();bx(gc,lx0+.15,lx1-.15,0,.12,-(lz1-.15),-(lz0+.15));bx(gc,lx0+.15,lx1-.15,2.3,2.4,-(lz1-.15),-(lz0+.15));bx(gg,lx0+.15,lx1-.15,.12,2.3,-(lz1-.15),-(lz0+.15));emit(g,gc,'steel',{use:'c:0x8b95a0',edge:false});emit(g,gg,'glass',{edge:false});g.userData={y0:0,y1:B.y0,ph:1.3};ANIM.lifts.push(g)}
 /* ---------------------------------------------------------------- the station steps: 24 seats of oak up to the bridge, a stair lane through them, shops beneath */
 function steps(){const S=STEPS,L0=LV[0],st=(S.x1-S.x0)/S.n,rise=(BR.y0)/S.n,gO=gb(L0,'timber',C.oak,true),gR=gb(L0,'timber',0x8a6a4a,true),gC=gb(L0,'concrete',0xc9c2b4,true),lane=[-9.2,-7.8];
  for(let i=0;i<S.n;i++){const x=S.x0+i*st,y=(i+1)*rise;bxN(gC,x,x+st,y-rise,y-.06,S.z0,S.z1);for(const [a,b] of[[S.z0,lane[0]],[lane[1],S.z1]])bxN(gO,x,x+st,y-.06,y,a,b);bxN(gR,x,x+.06,y-rise,y,S.z0,S.z1);
   for(let h=0;h<2;h++){const yy=y-rise+(h+1)*rise/2;bxN(gb(L0,'stone',0xd9d2c4,false),x+h*st/2,x+st,yy-.04,yy,lane[0],lane[1])}}
  bxN(gb(L0,'steel',C.steel,false),S.x0,S.x1,.9,.95,lane[0]-.05,lane[0]+.05);beam(gb(L0,'steel',C.steel,false),W(S.x0,1,lane[1]),W(S.x1,BR.y0+1,lane[1]),V(0,1,0),.05,.05);beam(gb(L0,'steel',C.steel,false),W(S.x0,1,lane[0]),W(S.x1,BR.y0+1,lane[0]),V(0,1,0),.05,.05);
  /* the shops beneath the steps: glass to the plaza, signs */const gG=gb(L0,'glass',null,false);for(let x=S.x0+.6;x<S.x1-5;x+=5.4){bxN(gG,x,x+4.8,.1,3.2,S.z0-.03,S.z0);bxN(gb(L0,'timber',C.oak,false),x-.1,x,0,3.6,S.z0-.08,S.z0);bxN(gb(L0,'paint',pick([0x2b2f36,0x3f5e3c,0x8a3a2a,0x2f5f8d]),false),x+.3,x+4.5,3.35,3.7,S.z0-.1,S.z0-.05)}
  for(let k=0;k<55;k++){const i=(R()*S.n)|0,x=S.x0+i*st+st*.5,zN=R()<.5?S.z0+.5+R()*3.4:lane[1]+.4+R()*3.6;person(x,-zN,(i+1)*rise,L0,{sit:1,ry:PI/2+(R()-.5)*.5})}for(let k=0;k<6;k++){const i=(R()*S.n)|0;person(S.x0+i*st+.3,-(-8.5),(i+1)*rise,L0,{ry:-PI/2})}}
 /* ---------------------------------------------------------------- the signal lantern: a tower of larch slats, a glass lantern whose light follows the trams, a semaphore arm */
 function lantern(){const T2=LANT,L0=LV[0],L2=LV[2],gS=gb(L0,'timber',C.larch,true),gC=gb(L0,'concrete',0x6f6a62,true),top=T2.h-4;bxN(gC,T2.x0+.3,T2.x1-.3,0,top,T2.z0+.3,T2.z1-.3);
  for(let x=T2.x0;x<=T2.x1+.01;x+=.25){bxN(gS,x-.05,x+.05,.2,top,T2.z0-.08,T2.z0);bxN(gS,x-.05,x+.05,.2,top,T2.z1,T2.z1+.08)}for(let zN=T2.z0;zN<=T2.z1+.01;zN+=.25){bxN(gS,T2.x0-.08,T2.x0,.2,top,zN-.05,zN+.05);bxN(gS,T2.x1,T2.x1+.08,.2,top,zN-.05,zN+.05)}
  for(let k=0;k<26;k++)inst(L0,'canopy',T2.x0-.15+R()*(T2.x1-T2.x0+.3),.5+R()*7*(1-k/40),-(T2.z0-.2),.35,.5,.12,R()*6,pick([0x3f5e3c,0x4f6e3c]));
  /* the lantern room */const gF=gb(L2,'steel',C.steel,false);bxN(gb(L2,'timber',C.larch,true),T2.x0-.5,T2.x1+.5,top,top+.35,T2.z0-.5,T2.z1+.5);for(const [x,zN] of[[T2.x0-.4,T2.z0-.4],[T2.x1+.4,T2.z0-.4],[T2.x0-.4,T2.z1+.4],[T2.x1+.4,T2.z1+.4]])bxN(gF,x-.06,x+.06,top+.35,T2.h,zN-.06,zN+.06);
  const lampM=new T.MeshStandardMaterial({color:0xfff2d0,emissive:0xff4a2a,emissiveIntensity:1.2,transparent:true,opacity:.82,roughness:.2});const lm=new T.Mesh(new T.BoxGeometry(T2.x1-T2.x0+.6,T2.h-top-.6,T2.z1-T2.z0+.6),lampM);lm.position.set((T2.x0+T2.x1)/2,(top+T2.h)/2+.1,-(T2.z0+T2.z1)/2);lm.castShadow=false;L2.add(lm);ANIM.lamp=lampM;
  bxN(gb(L2,'zinc',null,false),T2.x0-.8,T2.x1+.8,T2.h,T2.h+.3,T2.z0-.8,T2.z1+.8);beam(gb(L2,'zinc',null,false),W((T2.x0+T2.x1)/2,T2.h+.3,(T2.z0+T2.z1)/2),W((T2.x0+T2.x1)/2,T2.h+2.6,(T2.z0+T2.z1)/2),V(1,0,0),.12,.12);
  /* the semaphore arm, red with a white band, on a pivot at the lantern's south-east corner */const g=new T.Group();g.position.set(T2.x1+.9,T2.h-1.4,-(T2.z0-.65));L2.add(g);const ga=Geo(),gw=Geo(),gp=Geo();bx(ga,0,5.2,-.3,.3,-.06,.06);bx(gw,3.6,4.2,-.31,.31,-.07,.07);bx(gp,-.5,.25,-.25,.25,-.12,.12);
  emit(g,ga,'paint',{use:0xb0442e,edge:false});emit(g,gw,'paint',{use:0xf2efe8,edge:false});emit(g,gp,'steel',{use:'c:0x2b2f36',edge:false});ANIM.arm=g;
  letters(L0,'SIGNAL',W(T2.x0+.2,top-3.6,T2.z0-.12),V(1,0,0),.45,0xf2efe8,V(0,0,1))}
 /* ---------------------------------------------------------------- the ticket hall and café: glass and oak fins, a sedum roof, ticket machines, a counter, tables, the departure board */
 function ticketHall(){const H=HALL,L0=LV[0],gG=gb(L0,'glass',null,false,true),gO=gb(L0,'timber',C.oak,true);bxN(gb(L0,'stone',0x6f6a62,false),H.x0,H.x1,0,.1,H.z0,H.z1);
  for(const zN of[H.z0,H.z1])bxN(gG,H.x0,H.x1,.1,H.h,zN-.015,zN+.015);for(const x of[H.x0,H.x1])bxN(gG,x-.015,x+.015,.1,H.h,H.z0,H.z1);for(let x=H.x0;x<=H.x1+.01;x+=1.6){bxN(gO,x-.06,x+.06,.1,H.h,H.z0-.55,H.z0+.04);bxN(gO,x-.05,x+.05,.1,H.h,H.z1-.04,H.z1+.04)}
  {const gT=gb(L0,'paint',C.red,true,true),gB=gb(L0,'timber',C.oak,true),lo=H.h+.1,n=4,xa=H.x0-1,st=(H.x1+1-xa)/n;for(let i=0;i<n;i++){const a=xa+i*st,m=a+st/2,b=a+st,hh=H.h+1.7;plate(gT,gB,a,lo,m,hh,H.z0-1.4,H.z1+.4,.26);plate(gT,gB,m,hh,b,lo,H.z0-1.4,H.z1+.4,.26);bxN(gb(L0,'zinc',null,false),a-.2,a+.2,lo-.05,lo+.1,H.z0-1.5,H.z1+.5)}bxN(gb(L0,'zinc',null,false),xa+n*st-.2,xa+n*st+.2,lo-.05,lo+.1,H.z0-1.5,H.z1+.5)}
  for(let x=-23;x<-17;x+=1.2){bxN(gb(L0,'paint',0x2f5f8d,false),x,x+.8,.1,1.8,H.z1-.6,H.z1-.2);bxN(gb(L0,'lamp',null,false),x+.15,x+.65,1.2,1.6,H.z1-.62,H.z1-.61)}bxN(gb(L0,'timber',C.oak,false),-14.5,-9.5,.1,1.1,-7.5,-6.5);bxN(gb(L0,'stone',0xd9d4cb,false),-14.6,-9.4,1.1,1.15,-7.6,-6.4);
  for(const [x,zN] of[[-6,-10.5],[-3,-7.2],[-7,-6.4],[-22,-10.8]])asset('cafe_set',x,.1,-zN,R()*6,.9,0x2b2f36,L0);bxN(gb(L0,'paint',0x1a1d22,false),-20,-12,3.4,4.6,H.z1-.15,H.z1-.08);for(let k=0;k<5;k++)bxN(gb(L0,'lamp',null,false),-19.6,-12.4,3.6+k*.2,3.68+k*.2,H.z1-.17,H.z1-.16);
  for(let k=0;k<16;k++)person(H.x0+1+R()*(H.x1-H.x0-2),-(H.z0+1+R()*(H.z1-H.z0-2)),.1,L0,R()<.4?{stand:1}:{});letters(L0,'LETBANE',W(-21,H.h-1.1,H.z0-.6),V(1,0,0),.6,0xf2efe8,V(0,0,1))}
 /* ---------------------------------------------------------------- the plaza: limes with benches round them, a water mirror, bike racks, a kiosk, lamps, bollards on the kerb */
 function plaza(){const L=LD;for(const [x,zN] of[[-42,-15.5],[-36,-15.5],[-30,-15.5],[-44,-3.8],[-38,-3.6],[6,-16.5],[14,-16.5],[40,-15],[44,-9],[40,-4]]){asset('tree_lime',x,.06,-zN,R()*6,.95,0x4f7e40,L);for(let k=0;k<4;k++){const a=k*PI/2;inst(L,'timber',x+Math.cos(a)*1.4,.45,-(zN+Math.sin(a)*1.4),Math.abs(Math.cos(a))>.5?.4:1.8,.06,Math.abs(Math.cos(a))>.5?1.8:.4,0,null)}}
  {const gS=gb(G0,'stone',0x2b2f36,false);bxN(gS,-47,-30,.06,.1,-12,-6.5);bxN(gb(G0,'water',null,false),-46.6,-30.4,.1,.12,-11.6,-6.9)}for(let x=-28;x<-4;x+=2.6)asset('bike_rack',x,.06,15.6,0,1,0x2b2f36,L);for(let x=-27.4;x<-4;x+=1.3)if(R()<.7)asset('bicycle',x,.06,16.1+R()*.2,PI/2+(R()-.5)*.2,1,pick([0x2b2f36,0x2f5f8d,0xc4532f,0x3f5e3c,0xe9e4da]),L);
  for(let x=-48;x<48;x+=3)asset('bollard',x,.06,18.6,0,1,0x2b2f36,L);for(const x of[-40,-14,10,30])asset('lamp_park',x,.06,15.2,0,1,0x2b2f36,L);asset('kiosk',44,.06,12,PI,1,0x3f5e3c,L);asset('drinking_fountain',-28,.06,15,0,1,0x8b95a0,L);asset('sign_post',-2,.06,16,0,1,0x2f5f8d,L);
  for(let k=0;k<60;k++)person(-46+R()*92,-(-18+R()*12),.06,L,R()<.3?{stand:1}:{})}
 /* ---------------------------------------------------------------- the north side: a rain garden along the fence, the bus terminal under a timber canopy, the bicycle hall, garden steps from the bridge onto its roof */
 function north(){const L0=LV[0],L1=LV[1];
  /* the fence and the rain garden */const gF=gb(G0,'steel',0x3f4245,false);for(let x=-48;x<48;x+=2.5){bxN(gF,x-.03,x+.03,0,1.3,21.05,21.12)}bxN(gF,-48,48,1.2,1.26,21.05,21.12);bxN(gF,-48,48,.2,.24,21.05,21.12);
  for(let k=0;k<70;k++){const x=-47+R()*93,zN=21.6+R()*4;if(x>15&&x<47&&zN>25.6)continue;asset(R()<.5?'reeds_clump':'grass_tuft',x,.05,-zN,R()*6,.8+R()*.5,0x8a9a5c,LD)}for(const x of[-40,-26,-12,2,40])asset('tree_birch',x,.05,-23.6,R()*6,.85,0x7f9a4a,LD);
  /* the bus terminal: six bays, a long timber canopy on steel trees, buses waiting */const B=BUS;bxN(gb(G0,'paint',0x5a5e63,false),B.x0,B.x1,.05,.09,B.z0,B.z1);bxN(gb(G0,'kerb',null,false),B.x0,B.x1,.05,.2,34,34.3);bxN(gb(G0,'paint',0xd9d2c4,false),B.x0,B.x1,.05,.2,34.3,37.4);for(let x=B.x0+2;x<B.x1;x+=10.3)bxN(gb(G0,'paint',0xf2efe8,false),x,x+.1,.09,.1,28,34);
  bxN(gb(L0,'timber',C.larch,true),B.x0,B.x1,3.4,3.7,33.6,38.6);bxN(gb(L0,'lawn',null,false),B.x0+.1,B.x1-.1,3.7,3.78,33.7,38.5);for(let x=B.x0+3;x<B.x1;x+=8){bxN(gb(L0,'steel',C.steel,true),x-.12,x+.12,.2,3.4,35.9,36.1);for(const s of[-1,1])beam(gb(L0,'steel',C.steel,true),W(x,2.4,36),W(x+s*1.6,3.4,36+s*1.4),V(0,1,0),.1,.1)}
  for(let x=B.x0+1;x<B.x1-3;x+=4.5)bxN(gb(L0,'timber',C.oak,false),x,x+2,.62,.68,36.8,37.2);for(const x of[-44,-26,-8])asset('bus_city',x+6,.09,-31,0,1,pick([0x2f5f8d,0xf2efe8,0x3d5a6e]),LD);asset('car_taxi',-2,.09,-29,0,1,0xf2efe8,LD);asset('car_taxi',4,.09,-29,0,1,0xf2efe8,LD);for(let k=0;k<14;k++)person(B.x0+2+R()*(B.x1-B.x0-4),-(35+R()*2.2),.2,LD,{stand:1});
  /* the bicycle hall: a timber frame, glass to the south, two-tier racks and 1,200 bikes, a roof garden */const K=BIKE,gT=gb(L0,'timber',C.larch,true),gG=gb(L0,'glass',null,false,true);bxN(gb(L0,'concrete',0xc9c2b4,false),K.x0,K.x1,0,.12,K.z0,K.z1);
  for(let x=K.x0;x<=K.x1+.01;x+=3){for(const zN of[K.z0,K.z1])bxN(gT,x-.15,x+.15,.12,K.h,zN-.15,zN+.15);bxN(gT,x-.12,x+.12,K.h-.7,K.h,K.z0,K.z1)}bxN(gG,K.x0,K.x1,.12,K.h-.4,K.z0-.015,K.z0+.015);for(let x=K.x0;x<K.x1;x+=.2)bxN(gT,x,x+.07,.12,K.h-.4,K.z1-.02,K.z1+.05);for(const x of[K.x0,K.x1])bxN(gT,x-.1,x+.1,.12,K.h,K.z0,K.z1);
  bxN(gb(L0,'concrete',0xc9c2b4,true),K.x0-.2,K.x1+.2,K.h,K.h+.35,K.z0-.2,K.z1+.2);bxN(gb(L0,'lawn',null,false,true),K.x0,K.x1,K.h+.35,K.h+.5,K.z0,K.z1);bxN(gb(L0,'balu',null,false),K.x0-.2,K.x1+.2,K.h+.5,K.h+1.6,K.z0-.22,K.z0-.18);
  for(let zN=K.z0+2;zN<K.z1-1;zN+=2.6){bxN(gb(L0,'steel',0x5a5e63,false),K.x0+1,K.x1-1,1.35,1.4,zN-.6,zN+.6);for(let x=K.x0+1.2;x<K.x1-1;x+=.5){if(R()<.8)asset('bicycle',x,.12,-zN,PI/2,1,pick([0x2b2f36,0x2f5f8d,0xc4532f,0x3f5e3c,0xe9e4da]),L0);if(R()<.35)asset('bicycle',x+.25,1.42,-zN,PI/2,1,pick([0x2b2f36,0xc4532f]),L0)}}
  for(const [x,zN] of[[20,30],[28,32],[40,30],[44,38],[18,38]])asset('tree_birch',x,K.h+.5,-zN,R()*6,.6,0x7f9a4a,L0);for(let k=0;k<30;k++)asset('grass_tuft',K.x0+R()*(K.x1-K.x0),K.h+.5,-(K.z0+R()*(K.z1-K.z0)),R()*6,.7,0x8a9a5c,L0);for(const x of[36,42])asset('bench_timber',x,K.h+.5,-35,0,1,0xb37b4a,L0);
  /* garden steps from the bridge down onto the roof garden: oak treads between planted terraces; a lift at the side */const S=GST,n=40,rise=(BR.y0-(K.h+.5))/n,run=(S.z1-S.z0)/n,gO=gb(L1,'timber',C.oak,true),gC=gb(L1,'concrete',0xc9c2b4,true);
  for(let i=0;i<n;i++){const zN=S.z0+i*run,y=BR.y0-(i+1)*rise;bxN(gC,S.x0,S.x1,K.h+.5,y,zN,zN+run);bxN(gO,S.x0+2.2,S.x1-.8,y,y+.05,zN,zN+run);if(i%5===2){bxN(gb(L1,'lawn',null,false),S.x0+.2,S.x0+2,y,y+.4,zN,zN+run*5);inst(L1,'canopy',S.x0+1.1,y+.7,-(zN+run*2.5),.8,.6,1.4,R()*6,pick([0x4f6e3c,0x6f8f4a]))}}
  bxN(gb(L1,'steel',C.steel,false),S.x1-.85,S.x1-.8,K.h+.5,BR.y0+1,S.z0,S.z1);for(let k=0;k<10;k++){const i=(R()*n)|0;person(S.x0+2.6+R()*4,-(S.z0+i*run),BR.y0-(i+1)*rise,L1,R()<.5?{sit:1,ry:0}:{})}
  const lg=gb(L1,'glass',null,false,true);bxN(lg,BR.x1+.4,BR.x1+2.6,0,BR.y1,BR.z1-2.6,BR.z1-.4);const g=new T.Group();L0.add(g);const gc=Geo();bx(gc,BR.x1+.6,BR.x1+2.4,0,2.4,-(BR.z1-.6),-(BR.z1-2.4));emit(g,gc,'steel',{use:'c:0x8b95a0',edge:false});g.userData={y0:0,y1:BR.y0,ph:2.6};ANIM.lifts.push(g)}
 function letters(par,str,O,u,h,col,nrm){const F={A:".###.|#...#|#...#|#####|#...#|#...#|#...#",B:"####.|#...#|#...#|####.|#...#|#...#|####.",C:".###.|#...#|#....|#....|#....|#...#|.###.",D:"####.|#...#|#...#|#...#|#...#|#...#|####.",E:"#####|#....|#....|####.|#....|#....|#####",H:"#...#|#...#|#...#|#####|#...#|#...#|#...#",I:".###.|..#..|..#..|..#..|..#..|..#..|.###.",K:"#...#|#..#.|#.#..|##...|#.#..|#..#.|#...#",L:"#....|#....|#....|#....|#....|#....|#####",N:"#...#|##..#|#.#.#|#..##|#...#|#...#|#...#",O:".###.|#...#|#...#|#...#|#...#|#...#|.###.",P:"####.|#...#|#...#|####.|#....|#....|#....",R:"####.|#...#|#...#|####.|#.#..|#..#.|#...#",S:".####|#....|#....|.###.|....#|....#|####.",T:"#####|..#..|..#..|..#..|..#..|..#..|..#..",U:"#...#|#...#|#...#|#...#|#...#|#...#|.###.",V:"#...#|#...#|#...#|#...#|.#.#.|.#.#.|..#..",F:"#####|#....|#....|####.|#....|#....|#....",G:".###.|#...#|#....|#.###|#...#|#...#|.###.",Y:"#...#|#...#|.#.#.|..#..|..#..|..#..|..#..",M:"#...#|##.##|#.#.#|#.#.#|#...#|#...#|#...#","Æ":".####|#.#..|#.#..|#####|#.#..|#.#..|#.###",
  "0":".###.|#...#|#..##|#.#.#|##..#|#...#|.###.","1":"..#..|.##..|..#..|..#..|..#..|..#..|.###.","2":".###.|#...#|....#|...#.|..#..|.#...|#####","3":"####.|....#|....#|.###.|....#|....#|####.","4":"...#.|..##.|.#.#.|#..#.|#####|...#.|...#.","5":"#####|#....|####.|....#|....#|#...#|.###.","6":".###.|#....|#....|####.|#...#|#...#|.###.","7":"#####|....#|...#.|..#..|.#...|.#...|.#...","8":".###.|#...#|#...#|.###.|#...#|#...#|.###.","9":".###.|#...#|#...#|.####|....#|...#.|.##.."};
  const p=h/7,g=gb(par,'paint',col,false);let cx=0;for(const ch of str){const gl=F[ch];if(gl){gl.split('|').forEach((row,r)=>{let s=-1;for(let c=0;c<=5;c++){const on=row[c]==='#';if(on&&s<0)s=c;if(!on&&s>=0){const a=V().copy(O).addScaledVector(u,(cx+s)*p),b=V().copy(O).addScaledVector(u,(cx+c)*p);const y=(6-r)*p;a.y+=y+p/2;b.y+=y+p/2;a.addScaledVector(nrm,.03);b.addScaledVector(nrm,.03);beam(g,a,b,nrm,p*.96,.05);s=-1}}})}cx+=6}}
 /* ---------------------------------------------------------------- detail for walking through: the crossing at the west end, signs, platform numbers, the clock, bins, the station name */
 function refine(){const L0=LV[0];
  /* the at-grade crossing at the west end of the platforms */for(const z of TRACKS){bxN(gb(G0,'concrete',0xb4ada0,false),-50.4,-48.6,.12,.58,z-1.6,z+1.6)}bxN(gb(G0,'concrete',0xb4ada0,false),-50.4,-48.6,0,.58,-2.6,-1.6);for(let zN=-2.4;zN<20;zN+=.6)bxN(gb(G0,'paint',0xe9c25a,false),-50.42,-48.58,.58,.585,zN,zN+.3);
  for(const zN of[-2.2,20.4]){bxN(gb(G0,'steel',C.steel,false),-50.6,-50.5,0,1.1,zN-.05,zN+.05);inst(G0,'paint',-50.55,1.3,-zN,.08,.5,.5,0,0xb0442e)}
  /* platform numbers and the station name on the cores */for(const [x0,x1,z0,z1] of CORES){letters(L0,'SIGNAL',W(x0+.6,7.2,z0-.08),V(1,0,0),.6,0xf2efe8,V(0,0,1));bxN(gb(L0,'paint',0xb0442e,false),x0+.4,x0+5,6.9,7.95,z0-.06,z0-.03)}
  for(const [a,b] of PLAT)for(const x of[-44,-10,20]){bxN(gb(L0,'paint',0xb0442e,false),x,x+.7,4.2,4.9,(a+b)/2-.04,(a+b)/2+.04);bxN(gb(L0,'steel',C.steel,false),x+.3,x+.4,PH,4.2,(a+b)/2-.04,(a+b)/2+.04)}
  /* a clock on each platform, hung from the folds */for(const [a,b] of PLAT){const c=(a+b)/2;bxN(gb(L0,'steel',C.steel,false),15.95,16.05,4,5.6,c-.02,c+.02);annulus(gb(L0,'paint',0xf2efe8,false),16,c,0,.45,3.6,.08,20)}
  /* bins, info pillars and seats on the plaza; a cycle stand by the lift */for(const [x,zN] of[[-18,-15],[0,-15],[22,-15],[-35,-4]])asset('bin_litter',x,.06,-zN,0,1,0x2b2f36,LD);for(const x of[-6,26])bxN(gb(L0,'paint',0x1a1d22,false),x,x+.6,0,2.2,-16.2,-15.9);
  for(let k=0;k<12;k++)person(-49.5,-(-1+k*1.8),.58,LD,{});asset('cyclist',-30,.08,23.8,0,1,0xc4532f,LD);asset('cyclist',10,.08,20.6,PI,1,0x2f5f8d,LD)}
 /* ---------------------------------------------------------------- what moves: trams in and out, the lifts, buses in the street, the lantern and its arm, gulls */
 function tram(len=30.2){const g=new T.Group(),gB=Geo(),gS=Geo(),gR=Geo(),gG=Geo(),gD=Geo(),gK=Geo(),sec=len/3;for(let k=0;k<3;k++){const a=-len/2+k*sec+.15,b=a+sec-.3;bx(gB,a,b,.75,3.5,-1.32,1.32);bx(gS,a,b,.35,.75,-1.3,1.3);bx(gR,a,b,.95,1.08,-1.335,1.335);bx(gG,a+.4,b-.4,1.45,2.8,-1.34,1.34);
  for(let d=a+2.2;d<b-1;d+=4.2)bx(gD,d,d+1.3,.75,2.9,-1.345,1.345);bx(gK,a+2,a+sec-2.3,3.5,3.85,-.9,.9);bx(gK,a+.6,a+1.9,.05,.35,-1,1);bx(gK,b-1.9,b-.6,.05,.35,-1,1)}
  for(const s of[-1,1]){bx(gG,s*len/2-(s>0?.8:-.8)-.4,s*len/2-(s>0?.8:-.8)+.4,1.4,3.1,-1.2,1.2);bx(gB,s*len/2-(s>0?.15:-.15)-.15,s*len/2-(s>0?.15:-.15)+.15,.75,3.3,-1.2,1.2)}
  const pc=-len/2+sec*1.5;beam(gK,V(pc-.8,3.85,0),V(pc,5.2,0),V(0,0,1),.06,.06);beam(gK,V(pc+.8,3.85,0),V(pc,5.2,0),V(0,0,1),.06,.06);bx(gK,pc-.9,pc+.9,5.2,5.27,-.6,.6);
  for(const [geo,role,use] of[[gB,'paint',0xf2efe8],[gS,'paint',0x2b2f36],[gR,'paint',0xb0442e],[gG,'glass',undefined],[gD,'paint',0x5a5e63],[gK,'steel','c:0x2b2f36']]){const m=emit(g,geo,role,{use,edge:false});if(m)m.castShadow=false}return g}
 function movers(){const LD2=M.L.land;for(const [z,ph] of[[0,0],[9,75]]){const g=tram();g.position.set(-300,0,-z);LD2.add(g);ANIM.trams.push({g,ph})}{const g=tram(26);g.position.set(-24,0,-18);LD2.add(g)}
  for(const [zN,dir,ph] of[[-21,-1,0],[-25,1,40],[-25,1,95]]){const G=new T.Group();M.L.context.add(G);const gW=Geo(),gB=Geo(),gG=Geo();bx(gW,-6,6,.35,3.1,-1.27,1.27);bx(gB,-6.02,6.02,.35,1,-1.29,1.29);bx(gG,-5.6,5.4,1.35,2.6,-1.3,1.3);bx(gW,-3,3,3.1,3.4,-.9,.9);
   for(const [geo,role,use] of[[gW,'paint',0xf2efe8],[gB,'paint',0x2f5f8d],[gG,'glass',undefined]]){const m=emit(G,geo,role,{use,edge:false});if(m)m.castShadow=false}G.position.set(0,.08,-zN);G.rotation.y=dir<0?PI:0;ANIM.buses.push({G,dir,ph})}
  for(let q=0;q<8;q++){const g=new T.Group();for(const s of[-1,1]){const w=mesh(g,new T.BoxGeometry(.9,.04,.22),'paint',{use:0xf2efe8,shadow:false});w.position.x=s*.42;w.rotation.z=s*.25}mesh(g,new T.BoxGeometry(.18,.16,.5),'paint',{use:0xe9e4da,shadow:false});LD2.add(g);g.userData={r:14+R()*20,y:22+R()*14,w:(R()<.5?1:-1)*(.1+R()*.1),ph:R()*TAU};ANIM.birds.push(g)}}
 {const S=K.S;M.anim=t=>{const per=150,stopX=8;let dep=0,due=0;
  ANIM.trams.forEach(({g,ph})=>{const u=((t+ph)%per);let x;if(u<24){const f=u/24;x=-300+(stopX+300)*(1-Math.pow(1-f,2.2))}else if(u<84){x=stopX;if(u>76)due=1}else if(u<108){const f=(u-84)/24;x=stopX-(stopX+300)*Math.pow(f,2);dep=Math.max(dep,1-f)}else x=-320;g.position.x=x;g.visible=x>-310});
  if(ANIM.arm)ANIM.arm.rotation.z=dep>0?-.75*Math.min(1,dep*3):0;if(ANIM.lamp)ANIM.lamp.emissive.setHex(dep>0?0x3aff6a:due?0xff3a2a:0xffc070);
  ANIM.lifts.forEach(g=>{const u=g.userData;g.position.y=(u.y1-u.y0)*(.5-.5*Math.cos(t*.22+u.ph))});
  ANIM.buses.forEach(({G,dir,ph})=>{const L2=600,u=((t*9+ph*9)%L2)-L2/2;G.position.x=dir*u});
  ANIM.birds.forEach((g,i)=>{const u=g.userData,a=u.ph+t*u.w;g.position.set(u.r*Math.cos(a),u.y+1.2*Math.sin(t*.7+i),-10+u.r*Math.sin(a));g.rotation.y=-a-(u.w>0?0:PI);g.children.forEach((c,j)=>{if(j<2)c.rotation.z=(j?1:-1)*(.25+.35*Math.sin(t*5+i))})})}}
 /* ---------------------------------------------------------------- floors and buildings for the panel */
 function meta(){const hr=(n,us,ar,x,y,zN)=>({nm:n,use:us,ar,local:W(x,y,zN)});
  const fl=[{n:'Ground',t:'The ground · the plaza, the ticket hall, the platforms, buses and bikes',y:.2,area:2200+230+190+480,rooms:[hr('Two island platforms under the folded roof, three tracks','transport',2200,-10,1,9),hr('The ticket hall and café','retail',230,-13,1.5,-8.5),hr('Shops under the station steps','retail',190,13,1.5,-12),hr('The bicycle hall, 1,200 places, a roof garden','transport',480,31,1.5,34),hr('The bus terminal, six bays','transport',860,-19,1,33),hr('The station plaza: limes, the water mirror','green',2400,-30,.5,-12)]},
   {n:'The bridge, +11',t:'The bridge hall at +11 · a street in the air over the tracks',y:BR.y0,area:330,rooms:[hr('The bridge hall: café counter, benches, glass in the floor over each track','transport',330,28,12,7),hr('The station steps: 24 oak seats from the plaza','green',200,13,6,-8.5),hr('Garden steps down to the roof of the bicycle hall','green',100,28,8,34)]},
   {n:'The roof',t:'The folded roof · red glulam plates, a glass lantern in every ridge; the signal lantern',y:8,area:0,rooms:[hr('The folded roof: 26 plates of red glulam over both platforms','transport',2100,-10,9,9),hr('The signal lantern: its light and arm follow the trams','civic',16,35,25,-11)]}];
  fl.forEach((f,k)=>{const L=LV[k];L.userData.info={t:f.t,s:f.rooms.map(r=>r.nm).join(' · ')};L.userData.fl={name:f.n,lv:k,y:f.y,area:Math.round(f.area/10)*10,fg:L,rooms:f.rooms};M.floorList.push(L)});
  M.fps.push({name:'The folded roof and the platforms',x:0,z:-9,w:91,d:23,ry:0,floors:1,top:hiF(28)+.9,lvTop:2,kind:'vol',label:false,use:'transport',y0:0,area:2200},{name:'The bridge hall',x:28,z:-7.5,w:8,d:41,ry:0,floors:1,top:BR.y1+.2,lvTop:1,kind:'vol',label:false,use:'transport',y0:BR.y0-.65,area:330},
   {name:'The ticket hall',x:-13,z:8.5,w:26,d:9,ry:0,floors:1,top:HALL.h+.5,lvTop:0,kind:'vol',label:false,use:'retail',y0:0,area:230},{name:'The bicycle hall',x:31,z:-34,w:30,d:16,ry:0,floors:1,top:BIKE.h+.5,lvTop:0,kind:'vol',label:false,use:'transport',y0:0,area:480},{name:'The signal lantern',x:35,z:11,w:4,d:4,ry:0,floors:1,top:LANT.h+2.6,lvTop:2,kind:'vol',label:false,use:'civic',y0:0,area:16});M.R1=70;M.cy=6;M.hk=1}
};
return function(p,Rr){M=K.M;R=Rr||M.R;gen();};
});
