/* Debnath Studio · Quarry Theatre (quarry-theatre) · project model, from the approved draft (sketches/quarry-theatre-c1..8): E1 enhanced, the brick bowl,
   after the Selim Al Deen Muktamancha at Jahangirnagar University, Savar. A disused limestone quarry in Skåne, 24 m deep in four benches of six
   metres, a pond on its floor. On the floor a bowl of fourteen brick tiers in a fan of 200° round a round orchestra and a stage open on three
   sides under an iron frame; a brick scene wall with three round windows on the pond. The bowl stands on brick vaults (the undercroft: bars,
   cloakroom, toilets) round a ring corridor and is crowned by an arcade: the ring walk at the top tier and the crown walk on its roof, joined by
   three bridges to the old north bench. Two step-free routes down: the brick drum by the gatehouse (a stair and two lifts) and the bench walk,
   ramps on brick arches down the old benches. x east, z south (engine), y up, metres; W(x,y,zN) takes z NORTH as in the sketches
   (tools/concept-sketch/quarry-theatre-E1/geo.js). Rim ±0, floor −24. */
Studio.register('quarry-theatre',function(K){'use strict';
const {box,mesh,inst,asset,T,reg,tree}=K;
let M,R,ANIM;
const V=(x,y,z)=>new T.Vector3(x,y,z),D2R=Math.PI/180,PI=Math.PI,TAU=Math.PI*2;
const W=(x,y,zN)=>V(x,y,-zN);
const Y=-24;
/* the quarry rings (as the sketches): ring k is the top edge of face k, its foot at −6(k+1) */
const QW=a=>1+.05*Math.sin(a*3+1)+.03*Math.sin(a*7);
const QR=k=>{const f=1-.1*k;return[58*f*(1-k*5.5/58*.2),44*f]};
const q=(k,a)=>{const [rx,rz]=QR(k),w=QW(a);return[rx*w*Math.cos(a),rz*w*Math.sin(a)]};
const qin=(k,a,d)=>{const [x,z]=q(k,a),r=Math.hypot(x,z);return[x*(1-d/r),z*(1-d/r)]};
const inRing=(k,x,zN)=>{const [rx,rz]=QR(k),t=Math.atan2(zN/rz,x/rx),w=QW(t);return Math.hypot(x/(rx*w),zN/(rz*w))<1};
const hq=(x,zN)=>{for(let k=3;k>=0;k--)if(inRing(k,x,zN))return -6*(k+1);return 0};
const POND={cx:20,cz:-16,rx:15,rz:9};
const CV={cx:0,cz:-4,r0:10.5,n:14,dr:.9,dy:.55,a0:-PI*.055,a1:PI*1.055};CV.rm=CV.r0+CV.n*CV.dr;CV.top=Y+CV.n*CV.dy;
const AR={ri:23.1,ro:26.9,h:5,bays:20};AR.roof=CV.top+AR.h;
const AISLES=6,VOM=[PI*.3,PI*.7];
const ST={x0:-7,x1:7,z0:-10,z1:-2,h:.9},FR={x0:-8,x1:8,z0:-11,z1:1,h:12};
const WALL={x0:-16,x1:16,z0:-14,z1:-12.8,h:7.5,win:[[-10,2.5],[0,3],[10,2.5]],door:[-13.5,13.5]};
const BACK={x0:-30,x1:-18,z0:-24,z1:-12,h:4.2},CAFE={x0:25,x1:36,z0:-3,z1:6,h:3.8};
const DRUM={x:-33,z:8,r:4.6,top:1},GATE={x0:-80,x1:-64,z0:4,z1:18,h:5},PARK={x0:-112,x1:-84,z0:-6,z1:34},LANE={x0:-124,x1:-117};
const RAMPA={k:0,a0:PI*1.11,a1:PI*1.67,y0:0,y1:-6,w:2.6},RAMPB={k:1,a0:PI*1.67,a1:PI*1.11,y0:-6,y1:-12,w:2.6},NWALK={k:1,a0:PI*1.11,a1:PI*.3,y:-12};
const BRIDGES=[PI*.36,PI*.5,PI*.64];
const C={brick:0xa94e34,brick2:0x8a3c28,brick3:0xc27a58,brickP:0xd29c7c,oak:0xc9a46a,rock:0xcfc6b2,rock2:0xbdb4a2,rock3:0xd9d1bf,lime:0xd8cfbb,steel:0x3a3f45,white:0xf2efe8,conc:0xc9c2b4,sedum:0x8a9a5c,moss:0x7d8f55,gold:0xe9c25a,
 cloth:[0x8a3a2a,0x2f5f8d,0xe9c25a,0x3f5e3c,0xc4532f,0xf2efe8,0x6d655a,0x3f7f8a],pot:[0x3f7f8a,0xc4714a,0xe9e4da,0x2b2f36,0x8a9a5c,0xb8603f,0xd9c29a,0x5a95a0,0xe9c25a]};
const LAT=55.7;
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
 GBS=new Map();ANIM={lifts:[],sails:[],birds:[],lampM:null,perf:[],walkers:[]};
 const G0=M.L.ground,CX=M.L.context,LD=M.L.land;
 const mk=lv=>{const g=new T.Group();g.userData.level=lv;g.userData.y0=0;M.L.building.add(g);M.floors.push(g);return g};
 const LV=[mk(0),mk(1),mk(2),mk(3)];
 M.sunFn=h=>{const d=SDIR(h);return d};M.hf=(x,z)=>hq(x,-z);
 ground();quarry();rim();lane();cavea();orchestra();undercroft();arcade();bridges();stage();frame();sceneWall();backstage();cafe();pond();floorPaths();drum();drumBridge();gatehouse();ramps();northWalk();people2();movers();
 flushGB();meta();
 function shapeMesh(par,pts,holes,y,role,o={}){const s=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,z)));for(const h of holes||[])s.holes.push(new T.Path(h.map(([x,z])=>new T.Vector2(x,z))));const g=new T.ShapeGeometry(s,o.curve||12);g.rotateX(-PI/2);const m=mesh(par,g,role,{shadow:false,edge:false,...o});m.position.y=y;return m}
 function ringPts(k,n=180,d=0){return Array.from({length:n},(_,i)=>d?qin(k,i/n*TAU,d):q(k,i/n*TAU))}
 /* ---------------------------------------------------------------- the ground round the rim: meadow, with the quarry cut out */
 function ground(){shapeMesh(G0,[[-1500,-1500],[1500,-1500],[1500,1500],[-1500,1500]],[ringPts(0,180,-.02)],0,'lawn');reg(0,0,124,96,2)}
 /* ---------------------------------------------------------------- the quarry: four faces of limestone, three benches, the floor */
 function quarry(){const n=180,gF=[gb(G0,'rock',C.rock,false),gb(G0,'rock',C.rock2,false),gb(G0,'rock',C.rock3,false)];
  const jit=(k,i,j)=>.28*Math.sin(i*12.9898+j*78.233+k*3.1)*Math.sin(i*.7+j*1.3);
  for(let k=0;k<4;k++){const rows=6,yT=-6*k;for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,P=(t,j)=>{const [x,z]=q(k,t),r=Math.hypot(x,z),d=jit(k,Math.round(t/TAU*n),j)+(j%2?.12:0);return W(x*(1-d/r),yT-j,z*(1-d/r))};
    for(let j=0;j<rows;j++){const g=gF[(i*7+j*3+k)%3];quad(g,P(a,j),P(b,j),P(b,j+1),P(a,j+1),W(-Math.cos(a+PI/n),0,-Math.sin(a+PI/n)))}}
   /* the bench below: thin soil, grass, rubble */if(k<3){const gL=gb(G0,'lawn',C.moss,false),gS=gb(G0,'path',C.lime,false),yB=-6*(k+1);for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,[xa,za]=q(k,a),[xb,zb]=q(k,b),[xc,zc]=q(k+1,a),[xd,zd]=q(k+1,b),[xe,ze]=qin(k,a,1.2),[xf,zf]=qin(k,b,1.2);
     quad(gS,W(xa,yB+.02,za),W(xb,yB+.02,zb),W(xf,yB+.02,zf),W(xe,yB+.02,ze),V(0,1,0));quad(gL,W(xe,yB+.03,ze),W(xf,yB+.03,zf),W(xd,yB+.03,zd),W(xc,yB+.03,zc),V(0,1,0))}}}
  /* the floor: crushed limestone */shapeMesh(G0,ringPts(3,180,-.05),[],Y+.01,'path',{use:'c:'+C.lime});
  /* scree, drill marks, self-sown birch and scrub on the benches */
  for(let k=0;k<4;k++){const yB=-6*(k+1);for(let i=0;i<220;i++){const a=i/220*TAU+R()*.02,[x,z]=qin(k,a,.4+R()*1.6);if(k===3&&Math.hypot(x,z-CV.cz)<AR.ro+9)continue;const s=.25+R()*.6;inst(G0,'concrete',x,yB+s*.3,-z,s*(1+R()),s*.6,s*(1+R()),R()*TAU,[0x9a9283,0xa8a090,0x8a8274][i%3])}
   if(k<3)for(let i=0;i<70;i++){const a=R()*TAU,[x,z]=qin(k,a,1.6+R()*2.4);if(R()<.18)tree(x,-z,.35+R()*.25,'birch',yB);else (()=>{const sh=R()<.5;asset(sh?'shrub_round':'grass_tuft',x,yB,-z,R()*TAU,.7+R()*.7,sh?0x5f7e48:0x8a9a5c,LD)})()}
   if(k<4)for(let i=0;i<60;i++){const a=R()*TAU,[x,z]=q(k,a),r=Math.hypot(x,z);const yy=-6*k-1-R()*4;inst(G0,'concrete',x*(1-.05/r),yy,-z*(1-.05/r),.05,1.2+R(),.05,0,0x9a9283)}}}
 /* ---------------------------------------------------------------- the rim: the walk, its rail and lamps, the beech woods */
 function rim(){const n=180,gP=gb(G0,'path',null,false),gR=gb(G0,'steel',C.steel,false);
  for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,P=(t,d)=>{const [x,z]=qin(0,t,-d);return W(x,.04,z)};quad(gP,P(a,1.2),P(b,1.2),P(b,4.6),P(a,4.6),V(0,1,0));
   const [x,z]=qin(0,a,-.45),[x2,z2]=qin(0,b,-.45);beam(gR,W(x,1.05,z),W(x2,1.05,z2),V(0,1,0),.06,.06);beam(gR,W(x,.55,z),W(x2,.55,z2),V(0,1,0),.03,.03);if(i%2===0)inst(G0,'steel',x,.55,-z,.06,1.1,.06,0,C.steel);
   if(i%12===0){const [lx,lz]=qin(0,a,-5.2);asset('lamp_park',lx,0,-lz,R()*TAU,1,undefined,LD)}if(i%15===7){const [bx2,bz]=qin(0,a,-5.4);asset('bench_timber',bx2,0,-bz,-a+PI/2,1,undefined,LD)}}
  for(let i=0;i<300;i++){const a=R()*TAU,rr=1.16+R()*1.2,x=58*rr*Math.cos(a),z=44*rr*Math.sin(a);if(x<-60&&z>-12&&z<42)continue;if(x<-114&&x>-128)continue;if(Math.hypot(x,z)<70&&R()<.3)continue;if(z<-30&&rr<1.55)continue;tree(x,-z,.9+R()*.5,R()<.12?'birch':undefined,0)}
  for(let i=0;i<40;i++){const x=-60-R()*25,z=-14-R()*40;tree(x,-z,1+R()*.3,undefined,0)}}
 /* ---------------------------------------------------------------- the lane, the car park among limes */
 function lane(){box(G0,'road',(LANE.x0+LANE.x1)/2,.03,0,LANE.x1-LANE.x0,.06,3000,{plain:true});box(G0,'road',(LANE.x1+PARK.x0)/2,.03,-12,PARK.x0-LANE.x1,.06,6,{plain:true});
  box(G0,'site',(PARK.x0+PARK.x1)/2,.04,-(PARK.z0+PARK.z1)/2,PARK.x1-PARK.x0,.07,PARK.z1-PARK.z0,{plain:true});const gM=gb(G0,'paint',0xf2efe8,false);
  for(const xr of[PARK.x0+1,PARK.x0+14.5])for(let zN=PARK.z0+1;zN<PARK.z1-1;zN+=2.6){bxN(gM,xr,xr+5,.08,.09,zN,zN+.1);if(R()<.72)asset(['car_sedan','car_hatchback','car_estate','car_suv','car_compact_ev'][(R()*5)|0],xr+2.5,.05,-(zN+1.3),PI/2+(R()<.5?0:PI),1,[0x2b2f36,0xd9d4cb,0x8a3a2a,0x3d5a6e,0xe9e4da][(R()*5)|0],LD)}
  for(let zN=PARK.z0+3;zN<PARK.z1;zN+=9){tree(PARK.x0+12.2,-zN,.8,undefined,0);asset('lamp_street',PARK.x0+12.2,0,-(zN+4.5),0,1,undefined,LD)}
  box(G0,'path',(PARK.x1+GATE.x0)/2,.05,-11,GATE.x0-PARK.x1,.06,5,{plain:true})}
 /* ---------------------------------------------------------------- the bowl: fourteen tiers of brick, oak seats, six aisles of half steps, two vomitoria */
 function inVom(a,r){for(const v of VOM)if(Math.abs(a-v)*r<1.6)return true;return false}
 function cavea(){const L=LV[0],N=128,gR=gb(L,'brick',C.brick,false),gT=[gb(L,'brick',C.brick3,false),gb(L,'brick',0xb86a4a,false)],gO=gb(L,'timber',C.oak,false),gA=gb(L,'brick',C.brickP,false),gS=gb(L,'steel',C.steel,false),gU=gb(L,'concrete',0xbdb6a8,false);
  const da=(CV.a1-CV.a0)/N,aisle=[];for(let j=1;j<=AISLES;j++)aisle.push(CV.a0+(CV.a1-CV.a0)*j/(AISLES+1));
  const inAisle=(a,r)=>aisle.some(q2=>Math.abs(a-q2)*r<.7);
  for(let k=0;k<CV.n;k++){const r=CV.r0+k*CV.dr,y=Y+(k+1)*CV.dy;for(let i=0;i<N;i++){const a=CV.a0+i*da,b=a+da,m=a+da/2;
    const rad=W(Math.cos(m),0,Math.sin(m)).negate();quad(gT[k%2],PN(CV.cx,CV.cz,a,r,y),PN(CV.cx,CV.cz,b,r,y),PN(CV.cx,CV.cz,b,r+CV.dr,y),PN(CV.cx,CV.cz,a,r+CV.dr,y),V(0,1,0));
    quad(gR,PN(CV.cx,CV.cz,a,r,y-CV.dy),PN(CV.cx,CV.cz,b,r,y-CV.dy),PN(CV.cx,CV.cz,b,r,y),PN(CV.cx,CV.cz,a,r,y),rad);
    /* the underside, seen from the undercroft */quad(gU,PN(CV.cx,CV.cz,a,r,y-CV.dy-.35),PN(CV.cx,CV.cz,b,r,y-CV.dy-.35),PN(CV.cx,CV.cz,b,r+CV.dr,y-.35),PN(CV.cx,CV.cz,a,r+CV.dr,y-.35),V(0,-1,0));
    /* the oak seat on its brackets, front of the tread */if(!inAisle(m,r)){beam(gO,PN(CV.cx,CV.cz,a+.002,r+.24,y+.07),PN(CV.cx,CV.cz,b-.002,r+.24,y+.07),V(0,1,0),.42,.05);if(i%3===0)bxN(gS,...(()=>{const p=PN(CV.cx,CV.cz,m,r+.24,0);return[p.x-.03,p.x+.03,y,y+.05,-p.z-.15,-p.z+.15]})())}}}
  /* the aisles: two half steps a tier, a rail down the middle */
  for(const a of aisle){for(let k=0;k<CV.n;k++){const r=CV.r0+k*CV.dr,y=Y+k*CV.dy;for(const h of[0,1]){const r0=r+h*CV.dr/2,y1=y+(h+1)*CV.dy/2,t=.62/r0;
     const P=(aa,rr,yy)=>PN(CV.cx,CV.cz,aa,rr,yy);quad(gA,P(a-t,r0,y1),P(a+t,r0,y1),P(a+t,r0+CV.dr/2,y1),P(a-t,r0+CV.dr/2,y1),V(0,1,0));quad(gA,P(a-t,r0,y1-CV.dy/2),P(a+t,r0,y1-CV.dy/2),P(a+t,r0,y1),P(a-t,r0,y1),W(-Math.cos(a),0,-Math.sin(a)))}
    if(k%2===0)beam(gS,PN(CV.cx,CV.cz,a,r+.4,y+CV.dy),PN(CV.cx,CV.cz,a,r+.4,y+CV.dy+.95),V(1,0,0),.05,.05)}
   beam(gS,PN(CV.cx,CV.cz,a,CV.r0+.4,Y+CV.dy+.95),PN(CV.cx,CV.cz,a,CV.rm-.5,CV.top+.95),V(0,1,0),.05,.05)}
  /* the fan's end walls, stepped, out to the arcade */for(const a of[CV.a0,CV.a1]){const pts=[[0,Y]];for(let k=0;k<CV.n;k++){const r=CV.r0+k*CV.dr-CV.r0,y=Y+(k+1)*CV.dy;pts.push([r,y],[r+CV.dr,y])}pts.push([AR.ro-CV.r0,CV.top],[AR.ro-CV.r0,Y]);
   const O=PN(CV.cx,CV.cz,a,CV.r0,0),U=W(Math.cos(a),0,Math.sin(a)),Nn=W(-Math.sin(a),0,Math.cos(a)).multiplyScalar(a===CV.a0?-1:1);slab2(gb(L,'brick',C.brick2,true),pts,V().copy(O).setY(0),U,Nn,.6)}}
 /* ---------------------------------------------------------------- the orchestra: rings of brick, a steel drain, places for wheelchairs */
 function orchestra(){const L=LV[0];annulus(gb(L,'brick',0xcf9a7a,false),CV.cx,CV.cz,0,2.4,Y+.06,.06,24);for(let r=2.4,j=0;r<CV.r0-.6;r+=2.4,j++)annulus(gb(L,'brick',j%2?0xcf9a7a:0xc28666,false),CV.cx,CV.cz,r,Math.min(r+2.4,CV.r0-.6),Y+.06,.06,64);
  annulus(gb(L,'steel',0x2b2f36,false),CV.cx,CV.cz,CV.r0-.6,CV.r0-.3,Y+.05,.05,96);annulus(gb(L,'brick',C.brick2,false),CV.cx,CV.cz,CV.r0-.3,CV.r0,Y+.12,.12,96,CV.a0,CV.a1);
  for(let i=0;i<20;i++){const a=CV.a0+.2+(CV.a1-CV.a0-.4)*i/19;if(Math.abs(Math.sin(a))<.1)continue;const p=PN(CV.cx,CV.cz,a,CV.r0-1.2,Y);inst(L,'paint',p.x,Y+.07,p.z,.75,.01,1.1,-a,0x7f9cc0)}}
 /* ---------------------------------------------------------------- the undercroft: radial brick walls and vaults round the ring corridor; bars, cloakroom, toilets; windows on the light court */
 function undercroft(){const L=LV[0],gW=gb(L,'brick',C.brick,false),gW2=gb(L,'brick',0xb5674a,false),gV=gb(L,'brick',0xc48a6c,false),gF=gb(L,'stone',null,false),gL=gb(L,'lamp',null,false),nb=20,da=(CV.a1-CV.a0)/nb;
  annulus(gF,CV.cx,CV.cz,15.4,AR.ro,Y+.08,.08,96,CV.a0,CV.a1);
  const soff=r=>Y+((r-CV.r0)/CV.dr)*CV.dy-.4;/* the underside of the tiers */
  for(let i=0;i<=nb;i++){const a=CV.a0+i*da,O=PN(CV.cx,CV.cz,a,0,0),U=W(Math.cos(a),0,Math.sin(a)),Nn=W(-Math.sin(a),0,Math.cos(a));if(i===0||i===nb)continue;
   /* a radial wall with an arched door onto the corridor (r 20.4–22) */const pts=[[15.4,Y],[20.4,Y],[20.4,Y+2.4]];for(let j=0;j<=6;j++){const t=j/6;pts.push([20.4+1.6*t,Y+2.4+.8*Math.sin(PI*t)])}pts.push([22,Y],[AR.ro-.2,Y],[AR.ro-.2,CV.top-.2],[CV.rm,CV.top-.4],[15.4,soff(15.4)]);
   const O2=V().copy(O).addScaledVector(Nn,-.22);slab2(gW,pts,O2,U,Nn,.44)}
  /* the corridor vaults (r 20.4–23.1) and the ceilings under the ring walk */
  for(let i=0;i<nb;i++){const a=CV.a0+i*da,b=a+da;for(let j=0;j<8;j++){const t0=j/8,t1=(j+1)/8,yA=Y+3.6+.9*Math.sin(PI*t0),yB2=Y+3.6+.9*Math.sin(PI*t1);const P=(aa,t,yy)=>PN(CV.cx,CV.cz,aa,20.4+2.7*t,yy);quad(gV,P(a,t0,yA),P(b,t0,yA),P(b,t1,yB2),P(a,t1,yB2),V(0,-1,0))}
   quad(gV,PN(CV.cx,CV.cz,a,CV.rm,CV.top-.45),PN(CV.cx,CV.cz,b,CV.rm,CV.top-.45),PN(CV.cx,CV.cz,b,AR.ro,CV.top-.45),PN(CV.cx,CV.cz,a,AR.ro,CV.top-.45),V(0,-1,0));
   /* the corridor's inner wall at r 20.4 and the lamps */quad(gW2,PN(CV.cx,CV.cz,a,20.4,Y),PN(CV.cx,CV.cz,b,20.4,Y),PN(CV.cx,CV.cz,b,20.4,Y+3.6),PN(CV.cx,CV.cz,a,20.4,Y+3.6),W(Math.cos(a),0,Math.sin(a)));
   const m=a+da/2,lp=PN(CV.cx,CV.cz,m,21.75,Y+4.3);bx(gL,lp.x-.25,lp.x+.25,lp.y-.06,lp.y,lp.z-.25,lp.z+.25);
   /* rooms: bars, cloakroom, toilets, by bay */const use=['store','bar','toilets','cloak','toilets','bar','foyer','bar','toilets','foyer','foyer','toilets','bar','cloak','toilets','bar','foyer','toilets','bar','store'][i];
   const pr=(rr,dd)=>{const p=PN(CV.cx,CV.cz,m+dd/rr,rr,0);return[p.x,-p.z]},ry=-m+PI/2;
   if(use==='bar'){const [x,z]=pr(18.4,0);furn(L,'stall',x,z,Y,ry);for(let q2=-2;q2<=2;q2++){const [bxx,bz]=pr(17.2,q2*.7);inst(L,'paint',bxx,Y+1.2,-bz,.08,.3,.08,0,C.cloth[(i+q2+7)%8])}const [sx2,sz]=pr(23.2,0);stoolsRow(L,sx2,sz,ry)}
   else if(use==='toilets'){for(let q2=-2;q2<=2;q2++){const [x,z]=pr(17.6,q2*1.1);put(L,'partition',x,Y,-z,ry,0,1.1,0,.05,2.2,1.6,0xe9e4da)}const [x,z]=pr(19.4,0);put(L,'stone',x,Y,-z,ry,0,.85,0,3,.08,.6,0xd9d4cb)}
   else if(use==='cloak'){for(let q2=-3;q2<=3;q2++){const [x,z]=pr(17.8,q2*.5);inst(L,'paint',x,Y+1.3,-z,.06,.9,.5,-m,C.cloth[(q2+8)%8])}const [x,z]=pr(19.6,0);put(L,'timber',x,Y,-z,ry,0,.5,0,3.2,1,.6,null)}
   else if(use==='foyer'){const [x,z]=pr(24.8,0);asset('bench_timber',x,Y+.08,-z,ry,1,undefined,L)}
   /* the outer wall: brick bands, piers, glass on the light court; a door every fourth bay */
   const gG=gb(L,'glass',null,false),o2=W(Math.cos(m),0,Math.sin(m));const P=(t,yy,rr=AR.ro)=>PN(CV.cx,CV.cz,a+da*t,rr,yy);
   quad(gW,P(0,Y),P(1,Y),P(1,Y+1),P(0,Y+1),o2);quad(gW,P(0,Y+4.4),P(1,Y+4.4),P(1,CV.top),P(0,CV.top),o2);quad(gW,P(0,Y+4.4,AR.ro-.5),P(1,Y+4.4,AR.ro-.5),P(1,CV.top,AR.ro-.5),P(0,CV.top,AR.ro-.5),V().copy(o2).negate());
   for(const [t0,t1] of[[0,.16],[.84,1]]){quad(gW,P(t0,Y+1),P(t1,Y+1),P(t1,Y+4.4),P(t0,Y+4.4),o2);quad(gW,P(t0,Y+1,AR.ro-.5),P(t1,Y+1,AR.ro-.5),P(t1,Y+4.4,AR.ro-.5),P(t0,Y+4.4,AR.ro-.5),V().copy(o2).negate())}
   if(i%4===2){quad(gb(L,'timber',0x6b4a30,false),P(.36,Y,AR.ro-.25),P(.64,Y,AR.ro-.25),P(.64,Y+3,AR.ro-.25),P(.36,Y+3,AR.ro-.25),o2);quad(gG,P(.16,Y+3.1,AR.ro-.25),P(.84,Y+3.1,AR.ro-.25),P(.84,Y+4.4,AR.ro-.25),P(.16,Y+4.4,AR.ro-.25),o2);quad(gG,P(.16,Y+1,AR.ro-.25),P(.36,Y+1,AR.ro-.25),P(.36,Y+3.1,AR.ro-.25),P(.16,Y+3.1,AR.ro-.25),o2);quad(gG,P(.64,Y+1,AR.ro-.25),P(.84,Y+1,AR.ro-.25),P(.84,Y+3.1,AR.ro-.25),P(.64,Y+3.1,AR.ro-.25),o2)}
   else{quad(gG,P(.16,Y+1,AR.ro-.25),P(.84,Y+1,AR.ro-.25),P(.84,Y+4.4,AR.ro-.25),P(.16,Y+4.4,AR.ro-.25),o2);beam(gb(L,'steel',C.steel,false),P(.5,Y+1,AR.ro-.25),P(.5,Y+4.4,AR.ro-.25),V(1,0,0),.06,.08)}
   bx(gb(L,'stone',null,false),...(()=>{const p=P(.5,Y+1);return[p.x-.01,p.x+.01,Y+.92,Y+1,p.z-.01,p.z+.01]})())}
  /* the inner end of the rooms at r 15.4 */for(let i=0;i<nb;i++){const a=CV.a0+i*da,b=a+da;quad(gW2,PN(CV.cx,CV.cz,a,15.4,Y),PN(CV.cx,CV.cz,b,15.4,Y),PN(CV.cx,CV.cz,b,15.4,soff(15.4)),PN(CV.cx,CV.cz,a,15.4,soff(15.4)),W(Math.cos(a+da/2),0,Math.sin(a+da/2)))}}
 function stoolsRow(L,x,z,ry){for(let q2=-1;q2<=1;q2++){const c=Math.cos(ry),s=Math.sin(ry);stool(L,x+q2*.8*c,Y+.08,-(z)+q2*.8*s*-1)}}
 /* ---------------------------------------------------------------- the arcade: the ring walk under brick arches, the crown walk on its roof */
 function archPoly(w,h,ws,hs,ar){/* a bay of width w, height h, with an arched opening of width ws springing at hs, rise ar, centred */const x1=(w-ws)/2,x2=x1+ws,p=[[0,0],[x1,0],[x1,hs]];for(let j=1;j<8;j++){const t=j/8;p.push([x1+ws*t,hs+ar*Math.sin(PI*t)])}p.push([x2,hs],[x2,0],[w,0],[w,h],[0,h]);return p}
 function chordSlab(g,r,a,b,y0,pts,t,inward){const A=PN(CV.cx,CV.cz,a,r,0),B=PN(CV.cx,CV.cz,b,r,0),U=V().subVectors(B,A),w=U.length();U.normalize();const m=(a+b)/2,Nn=W(Math.cos(m),0,Math.sin(m)).multiplyScalar(inward?-1:1);
  slab2(g,pts.map(([u,v])=>[u*w/(pts.w||w),v+y0]),V().copy(A).addScaledVector(Nn,-t/2),U,Nn,t);return w}
 function arcade(){const L=LV[1],L2=LV[2],nb=AR.bays,da=(CV.a1-CV.a0)/nb,t=CV.top,h=AR.h,gB=gb(L,'brick',C.brick,true),gB2=gb(L,'brick',C.brick2,false),gS=gb(L,'stone',null,false),gR=gb(L2,'stone',0xd9d0bf,false),gSd=gb(L2,'lawn',C.sedum,false),gSt=gb(L,'steel',C.steel,false),gL=gb(L,'lamp',null,false),gC=gb(L,'concrete',0xd3cec4,false);
  /* the ring walk floor */annulus(gS,CV.cx,CV.cz,CV.rm,AR.ro,t+.06,.06,nb*4,CV.a0,CV.a1);
  for(let i=0;i<nb;i++){const a=CV.a0+i*da,b=a+da,m=a+da/2;
   /* inner arcade facing the stage: piers .9, an arch 4.2 wide springing at 2.9 */{const A=PN(CV.cx,CV.cz,a,AR.ri,0),B=PN(CV.cx,CV.cz,b,AR.ri,0),w=A.distanceTo(B);chordSlab(gB,AR.ri+.25,a,b,t,archPoly(w,h-.5,w-1.1,2.9,Math.min(1.3,(w-1.1)/2)),.5,true);
    /* the arch's brick ring, a keystone, a lantern on each pier */const Pc=(tt,yy,rr)=>PN(CV.cx,CV.cz,a+da*tt,rr,yy);for(let j=0;j<8;j++){const t0=.5+(j/8-.5)*(w-1.1)/w,t1=.5+((j+1)/8-.5)*(w-1.1)/w,y0=t+2.9+Math.min(1.3,(w-1.1)/2)*Math.sin(PI*j/8),y1=t+2.9+Math.min(1.3,(w-1.1)/2)*Math.sin(PI*(j+1)/8);beam(gB2,Pc(t0,y0+.12,AR.ri-.02),Pc(t1,y1+.12,AR.ri-.02),V(0,1,0),.24,.12)}
    const lp=PN(CV.cx,CV.cz,a,AR.ri-.35,t+3.4);bx(gL,lp.x-.12,lp.x+.12,lp.y-.3,lp.y+.1,lp.z-.12,lp.z+.12);inst(L,'steel',lp.x,lp.y+.18,lp.z,.3,.06,.3,0,C.steel)}
   /* outer arcade over the light court: arches with a rail */{const A=PN(CV.cx,CV.cz,a,AR.ro,0),B=PN(CV.cx,CV.cz,b,AR.ro,0),w=A.distanceTo(B);chordSlab(gB,AR.ro-.25,a,b,t,archPoly(w,h-.5,w-1.6,2.8,Math.min(1.2,(w-1.6)/2)),.5,false);
    beam(gSt,PN(CV.cx,CV.cz,a+da*.12,AR.ro-.25,t+1.05),PN(CV.cx,CV.cz,b-da*.12,AR.ro-.25,t+1.05),V(0,1,0),.06,.06);for(let q2=.15;q2<.9;q2+=.1){const p=PN(CV.cx,CV.cz,a+da*q2,AR.ro-.25,t+.5);inst(L,'steel',p.x,p.y,p.z,.03,1.05,.03,0,C.steel)}}
   /* the arcade ceiling and the pendant lamps */quad(gC,PN(CV.cx,CV.cz,a,AR.ri,t+h-.5),PN(CV.cx,CV.cz,b,AR.ri,t+h-.5),PN(CV.cx,CV.cz,b,AR.ro,t+h-.5),PN(CV.cx,CV.cz,a,AR.ro,t+h-.5),V(0,-1,0));
   {const p=PN(CV.cx,CV.cz,m,25,t+h-1.4);bx(gL,p.x-.2,p.x+.2,p.y-.12,p.y,p.z-.2,p.z+.2);beam(gSt,V(p.x,p.y,p.z),V(p.x,t+h-.5,p.z),V(1,0,0),.015,.015)}
   /* the slab edge and the crown walk on the roof: paving, a strip of sedum, a brick parapet to the bowl, a rail to the court */
   for(const rr of[AR.ri-.1,AR.ro+.1]){const o2=W(Math.cos(m),0,Math.sin(m)).multiplyScalar(rr<25?-1:1);quad(gB2,PN(CV.cx,CV.cz,a,rr,t+h-.5),PN(CV.cx,CV.cz,b,rr,t+h-.5),PN(CV.cx,CV.cz,b,rr,t+h),PN(CV.cx,CV.cz,a,rr,t+h),o2)}
   quad(gR,PN(CV.cx,CV.cz,a,AR.ri+.9,t+h),PN(CV.cx,CV.cz,b,AR.ri+.9,t+h),PN(CV.cx,CV.cz,b,AR.ro+.1,t+h),PN(CV.cx,CV.cz,a,AR.ro+.1,t+h),V(0,1,0));quad(gSd,PN(CV.cx,CV.cz,a,AR.ri-.1,t+h+.05),PN(CV.cx,CV.cz,b,AR.ri-.1,t+h+.05),PN(CV.cx,CV.cz,b,AR.ri+.9,t+h+.05),PN(CV.cx,CV.cz,a,AR.ri+.9,t+h+.05),V(0,1,0));
   {const A=PN(CV.cx,CV.cz,a,AR.ri-.1,0),B=PN(CV.cx,CV.cz,b,AR.ri-.1,0);const w=A.distanceTo(B);chordSlab(gb(L2,'brick',C.brick,false),AR.ri-.1,a,b,t+h,[[0,0],[w,0],[w,1.05],[0,1.05]],.36,true);beam(gb(L2,'stone',0xd9d0bf,false),PN(CV.cx,CV.cz,a,AR.ri-.1,t+h+1.1),PN(CV.cx,CV.cz,b,AR.ri-.1,t+h+1.1),V(0,1,0),.46,.1)}
   const brg=BRIDGES.some(q2=>Math.abs(q2-m)<da*.6);if(!brg){beam(gb(L2,'steel',C.steel,false),PN(CV.cx,CV.cz,a,AR.ro+.05,t+h+1.1),PN(CV.cx,CV.cz,b,AR.ro+.05,t+h+1.1),V(0,1,0),.06,.06);for(let q2=0;q2<1;q2+=.125){const p=PN(CV.cx,CV.cz,a+da*q2,AR.ro+.05,t+h+.55);inst(L2,'steel',p.x,p.y,p.z,.04,1.1,.04,0,C.steel)}}
   if(i%3===1){const p=PN(CV.cx,CV.cz,m,AR.ro-.6,t+h);asset('bench_timber',p.x,p.y,p.z,-m-PI/2,1,undefined,L2)}
   /* stairs from the crown walk to the ring walk in four bays, a lift at the north */
   if([2,7,12,17].includes(i)){const nS=28,A=PN(CV.cx,CV.cz,a+da*.1,AR.ro-1.3,0),B=PN(CV.cx,CV.cz,b-da*.1,AR.ro-1.3,0),U=V().subVectors(B,A);const Ln=U.length();U.normalize();
    for(let s2=0;s2<nS;s2++){const p=V().copy(A).addScaledVector(U,Ln*(s2+.5)/nS);inst(L,'concrete',p.x,t+(s2+.5)*h/nS,p.z,Ln/nS+.02,h/nS,1.4,-m+PI/2,0xc9c2b4)}
    beam(gSt,V().copy(A).setY(t+1),V().copy(B).setY(t+h+1),V(0,1,0),.05,.05)}
   if(i===10){const p=PN(CV.cx,CV.cz,m,25.2,0);const gG=gb(L,'glass',null,false);bx(gG,p.x-1.1,p.x+1.1,t,t+h+3,p.z-1.1,p.z+1.1);bx(gSt,p.x-1.15,p.x+1.15,t+h+3,t+h+3.2,p.z-1.15,p.z+1.15);
    const car=new T.Group();const cm=mesh(car,new T.BoxGeometry(1.6,2.3,1.6),'steel',{use:0xd9d4cb,shadow:false});cm.position.y=1.15;car.position.set(p.x,t,p.z);LV[1].add(car);car.userData={y0:t,y1:t+h+.05,ph:1.3,b:t};ANIM.lifts.push(car)}}}
 /* ---------------------------------------------------------------- three bridges from the north bench (−12) onto the crown walk (−11.3) */
 function bridges(){const L=LV[2],gT=gb(L,'timber',C.oak,false),gS=gb(L,'steel',C.steel,true),gL=gb(L,'lamp',null,false);
  for(const a of BRIDGES){const [x1,z1]=qin(2,a,-.3),A=PN(CV.cx,CV.cz,a,AR.ro+.1,AR.roof),B=W(x1,-12,z1),U=V().subVectors(B,A).setY(0),Ln=U.length();U.normalize();const Nn=V(-U.z,0,U.x),n=12;
   for(let j=0;j<n;j++){const t0=j/n,t1=(j+1)/n,P=(tt,s,dy=0)=>V().copy(A).lerp(B,tt).addScaledVector(Nn,s).add(V(0,dy,0));quad(gT,P(t0,-1.4),P(t1,-1.4),P(t1,1.4),P(t0,1.4),V(0,1,0));
    for(const s of[-1.45,1.45]){beam(gS,P(t0,s,-.5),P(t1,s,-.5),V(0,1,0),.18,.5);beam(gS,P(t0,s,1.1),P(t1,s,1.1),V(0,1,0),.06,.06);const pp=P(t0,s,.55);inst(L,'steel',pp.x,pp.y,pp.z,.05,1.1,.05,0,C.steel);
     for(let k=1;k<4;k++){const pk=P(t0,s,.27*k);beam(gS,pk,P(t1,s,.27*k),V(0,1,0),.012,.012)}}
    if(j===6)for(const s of[-1.45,1.45]){const pp=P(t0,s,1.15);bx(gL,pp.x-.08,pp.x+.08,pp.y,pp.y+.12,pp.z-.08,pp.z+.08)}}
   /* a landing on the bench, and a pier in the light court */const pm=V().copy(A).lerp(B,.45);bx(gb(L,'brick',C.brick2,false),pm.x-.5,pm.x+.5,Y,pm.y-.55,pm.z-.5,pm.z+.5)}}
 /* ---------------------------------------------------------------- the stage: a brick plinth, an oak floor, steps at the sides, a trap, footlights */
 function stage(){const L=LV[0],gB=gb(L,'brick',C.brick,true),gO=gb(L,'timber',0xb88a5a,false),gO2=gb(L,'timber',0xa8794a,false),gL=gb(L,'lamp',null,false);
  bxN(gB,ST.x0,ST.x1,Y,Y+ST.h-.08,ST.z0,ST.z1);for(let x=ST.x0,j=0;x<ST.x1-.01;x+=.25,j++)bxN(j%2?gO:gO2,x+.005,x+.245,Y+ST.h-.08,Y+ST.h,ST.z0-.05,ST.z1+.05);
  bxN(gb(L,'steel',0x2b2f36,false),-1.5,1.5,Y+ST.h,Y+ST.h+.005,-7,-5);for(const s of[-1,1])for(let k=0;k<2;k++){const x=s>0?ST.x1+k*.35:ST.x0-(k+1)*.35;bxN(gB,x,x+.35,Y,Y+ST.h-(k+1)*.3,ST.z0+2,ST.z1-2)}
  for(let x=ST.x0+.6;x<ST.x1;x+=1.4)bxN(gL,x,x+.5,Y+ST.h,Y+ST.h+.06,ST.z1+.02,ST.z1+.1);
  /* a set on the stage: a bench, two chairs, a lamp stand, a painted cloth hung from the frame */furn(L,'bench',-2,-7.6,Y+ST.h,0);chair(L,2,Y+ST.h,6.5,PI);chair(L,3,Y+ST.h,7.2,PI*.8);
}
 /* ---------------------------------------------------------------- the iron frame: four braced masts, a trussed grid, a catwalk, lamps that change with the play, three cloth sails */
 function frame(){const L=LV[0],gS=gb(L,'steel',0x2f3338,true),gS2=gb(L,'steel',0x4a4f55,false),y1=Y+FR.h;
  for(const [x,z] of[[FR.x0,FR.z0],[FR.x1,FR.z0],[FR.x0,FR.z1],[FR.x1,FR.z1]]){for(const [dx,dz] of[[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]])beam(gS,W(x+dx,Y,z+dz),W(x+dx,y1,z+dz),V(1,0,0),.1,.1);bxN(gb(L,'concrete',0xbdb6a8,false),x-.7,x+.7,Y,Y+.3,z-.7,z+.7);
   for(let y=Y+.75,j=0;y<y1-.5;y+=1.5,j++){const s=j%2?1:-1;for(const [p,q2] of[[[-.4,-.4],[.4,-.4]],[[.4,-.4],[.4,.4]],[[.4,.4],[-.4,.4]],[[-.4,.4],[-.4,-.4]]])beam(gS2,W(x+p[0],y,z+p[1]),W(x+q2[0],y+1.5,z+q2[1]),V(0,1,0),.04,.04)}
   for(let y=Y+3;y<y1;y+=3)for(const [p,q2] of[[[-.4,-.4],[.4,-.4]],[[.4,-.4],[.4,.4]],[[.4,.4],[-.4,.4]],[[-.4,.4],[-.4,-.4]]])beam(gS2,W(x+p[0],y,z+p[1]),W(x+q2[0],y,z+q2[1]),V(0,1,0),.05,.05)}
  /* the grid: a trussed rectangle, three cross trusses */const tr=(A,B)=>{for(const dy of[0,-.9])beam(gS,V().copy(A).add(V(0,dy,0)),V().copy(B).add(V(0,dy,0)),V(0,1,0),.09,.09);const Ln=A.distanceTo(B),n=Math.round(Ln/1.2);for(let j=0;j<n;j++){const P0=V().copy(A).lerp(B,j/n),P1=V().copy(A).lerp(B,(j+1)/n);beam(gS2,P0,V().copy(P1).add(V(0,-.9,0)),V(0,1,0),.035,.035)}};
  tr(W(FR.x0,y1,FR.z0),W(FR.x1,y1,FR.z0));tr(W(FR.x0,y1,FR.z1),W(FR.x1,y1,FR.z1));tr(W(FR.x0,y1,FR.z0),W(FR.x0,y1,FR.z1));tr(W(FR.x1,y1,FR.z0),W(FR.x1,y1,FR.z1));for(const x of[-4,0,4])tr(W(x,y1,FR.z0),W(x,y1,FR.z1));
  /* the catwalk round the grid and a ladder up mast one */bxN(gb(L,'steel',0x5a5e63,false),FR.x0+.5,FR.x1-.5,y1-1.0,y1-.96,FR.z0+.2,FR.z0+1);for(let y=Y+.4;y<y1-1;y+=.3)bxN(gS2,FR.x0+.42,FR.x0+.46,y,y+.03,FR.z0-.3,FR.z0+.3);
  /* the lamps: a material of their own so that the play can change them */
  ANIM.lampM=new T.MeshStandardMaterial({color:0xfff2d0,emissive:0xffc070,emissiveIntensity:1.4,roughness:.3});const lg=new T.BoxGeometry(.3,.4,.3);
  for(const x of[-6,-4,-2,0,2,4,6])for(const z of[-10,-7,-4,-1,.6]){const m=new T.Mesh(lg,ANIM.lampM);const p=W(x,y1-1.25,z);m.position.copy(p);m.rotation.x=z<-5?.5:-.5;L.add(m);inst(L,'steel',p.x,p.y+.3,p.z,.04,.3,.04,0,0x2b2f36)}
  /* three sails, drawn across on rain or sun */for(const [x0,x1] of[[FR.x0+.5,FR.x0+5],[FR.x0+5.5,FR.x1-5.5],[FR.x1-5,FR.x1-.5]]){const g=new T.BufferGeometry(),A=W(x0,y1-.4,FR.z0+.5),B=W(x1,y1-.4,FR.z0+.5),Cc=W((x0+x1)/2,y1-3,(FR.z0+FR.z1)/2+1.5),D=W((x0+x1)/2,y1-.4,FR.z1-.5);
   g.setAttribute('position',new T.Float32BufferAttribute([A.x,A.y,A.z,B.x,B.y,B.z,Cc.x,Cc.y,Cc.z,A.x,A.y,A.z,Cc.x,Cc.y,Cc.z,D.x,D.y,D.z,B.x,B.y,B.z,D.x,D.y,D.z,Cc.x,Cc.y,Cc.z],3));g.computeVertexNormals();const m=mesh(L,g,'fabric',{shadow:true});m.material.side=T.DoubleSide;ANIM.sails.push({m,ph:x0,amp:.02})}}
 /* ---------------------------------------------------------------- the scene wall: brick, three round windows framed in steel, two doors; buttresses behind */
 function sceneWall(){const L=LV[0],gB=gb(L,'brick',C.brick,true),gF=gb(L,'steel',0x2b2f36,false),cy=Y+3.9,dw=1,dh=3;
  for(let x=WALL.x0;x<WALL.x1-.001;x+=.25){const xc=x+.125;let cut=[];for(const [wx,r] of WALL.win){const dx=Math.abs(xc-wx);if(dx<r){const hh=Math.sqrt(r*r-dx*dx);cut.push([cy-hh,cy+hh])}}for(const dx of WALL.door)if(Math.abs(xc-dx)<dw)cut.push([Y,Y+dh]);
   cut.sort((a,b)=>a[0]-b[0]);let y=Y;for(const [c0,c1] of cut){if(c0>y)bxN(gB,x,x+.25,y,c0,WALL.z0,WALL.z1);y=Math.max(y,c1)}if(y<Y+WALL.h)bxN(gB,x,x+.25,y,Y+WALL.h,WALL.z0,WALL.z1)}
  bxN(gb(L,'stone',0xd9d0bf,false),WALL.x0-.1,WALL.x1+.1,Y+WALL.h,Y+WALL.h+.15,WALL.z0-.1,WALL.z1+.1);
  for(const [wx,r] of WALL.win){const n=40;for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU;beam(gF,W(wx+r*Math.cos(a),cy+r*Math.sin(a),WALL.z1+.02),W(wx+r*Math.cos(b),cy+r*Math.sin(b),WALL.z1+.02),V(0,0,1),.14,.1);beam(gF,W(wx+r*Math.cos(a),cy+r*Math.sin(a),WALL.z0-.02),W(wx+r*Math.cos(b),cy+r*Math.sin(b),WALL.z0-.02),V(0,0,1),.14,.1);
    quad(gb(L,'brick',C.brick2,false),W(wx+r*Math.cos(a),cy+r*Math.sin(a),WALL.z0),W(wx+r*Math.cos(b),cy+r*Math.sin(b),WALL.z0),W(wx+r*Math.cos(b),cy+r*Math.sin(b),WALL.z1),W(wx+r*Math.cos(a),cy+r*Math.sin(a),WALL.z1),V(-Math.cos(a),-Math.sin(a),0))}
   for(const t of[0,PI/2])beam(gF,W(wx+r*Math.cos(t),cy+r*Math.sin(t),(WALL.z0+WALL.z1)/2),W(wx-r*Math.cos(t),cy-r*Math.sin(t),(WALL.z0+WALL.z1)/2),V(0,0,1),.05,.05)}
  for(const dx of WALL.door)bxN(gb(L,'timber',0x6b4a30,false),dx-dw,dx+dw,Y,Y+dh,WALL.z0+.5,WALL.z0+.56);
  for(let x=WALL.x0+2;x<WALL.x1;x+=4){if(WALL.win.some(([wx,r])=>Math.abs(x-wx)<r+.4))continue;bxN(gB,x-.3,x+.3,Y,Y+WALL.h-.6,WALL.z0-.8,WALL.z0)}}
 /* ---------------------------------------------------------------- backstage: dressing rooms under a sedum roof, a covered way to the stage door */
 function backstage(){const L=LV[0],B=BACK,gB=gb(L,'brick',C.brick,true),gG=gb(L,'glass',null,false),gL=gb(L,'lamp',null,false);
  bxN(gB,B.x0,B.x1,Y,Y+.6,B.z0,B.z1);bxN(gB,B.x0,B.x1,Y+3.4,Y+B.h,B.z0,B.z1);for(const [x0,x1] of[[B.x0,B.x0+.4],[B.x1-.4,B.x1]])bxN(gB,x0,x1,Y+.6,Y+3.4,B.z0,B.z1);bxN(gB,B.x0,B.x1,Y+.6,Y+3.4,B.z0,B.z0+.4);
  for(let x=B.x0+.4,j=0;x<B.x1-.5;x+=2.25,j++){bxN(gB,x,x+.35,Y+.6,Y+3.4,B.z1-.4,B.z1);bxN(gG,x+.35,x+2.25,Y+.6,Y+3.4,B.z1-.25,B.z1-.2)}
  bxN(gb(L,'lawn',C.sedum,false),B.x0+.2,B.x1-.2,Y+B.h,Y+B.h+.12,B.z0+.2,B.z1-.2);bxN(gb(L,'stone',null,false),B.x0,B.x1,Y+.05,Y+.1,B.z0,B.z1);
  for(let k=0;k<6;k++){const x=B.x0+1.2+k*1.8;furn(L,'desk',x,B.z1-1.4,Y+.1,0);bxN(gL,x-.6,x+.6,Y+1.9,Y+2,B.z1-.9,B.z1-.8);chair(L,x,Y+.1,-(B.z1-2.3),0)}
  for(let k=0;k<8;k++)inst(L,'paint',B.x0+2+k*.9,Y+1.4,-(B.z0+2),.12,1.4,.6,0,C.cloth[k%8]);bxN(gb(L,'partition',0xe9e4da,false),B.x0+.4,B.x1-.4,Y+.1,Y+3.4,B.z0+5.6,B.z0+5.7);
  bxN(gb(L,'steel',C.steel,false),B.x1,WALL.x0+.2,Y+3.2,Y+3.35,-14.6,-12.8);for(const x of[B.x1+.4,WALL.x0-.2])bxN(gb(L,'steel',C.steel,false),x-.06,x+.06,Y,Y+3.2,-13.9,-13.8)}
 /* ---------------------------------------------------------------- the café on the pond: a brick pavilion, a glazed south front, a deck on piles */
 function cafe(){const L=LV[0],F=CAFE,gB=gb(L,'brick',C.brick,true),gG=gb(L,'glass',null,false),gT=gb(L,'timber',C.oak,false);
  bxN(gB,F.x0,F.x1,Y,Y+F.h,F.z1-.4,F.z1);bxN(gB,F.x0,F.x0+.4,Y,Y+F.h,F.z0,F.z1);bxN(gB,F.x1-.4,F.x1,Y,Y+F.h,F.z0,F.z1);bxN(gB,F.x0,F.x1,Y+3,Y+F.h,F.z0,F.z0+.4);
  for(let x=F.x0+.4;x<F.x1-.5;x+=1.7){bxN(gb(L,'steel',C.steel,false),x,x+.08,Y,Y+3,F.z0,F.z0+.3);bxN(gG,x+.08,x+1.7,Y+.1,Y+3,F.z0+.12,F.z0+.16)}
  bxN(gb(L,'lawn',C.sedum,false),F.x0,F.x1,Y+F.h,Y+F.h+.12,F.z0,F.z1);bxN(gb(L,'stone',null,false),F.x0,F.x1,Y+.02,Y+.08,F.z0,F.z1);
  furn(L,'stall',(F.x0+F.x1)/2,F.z1-1.4,Y+.08,PI);for(let k=0;k<3;k++)asset('cafe_set',F.x0+2+k*3,Y+.08,-(F.z0+2.5),R()*TAU,1,undefined,L);
  for(let x=F.x0-1,j=0;x<F.x1;x+=.2,j++)bxN(gT,x,x+.18,Y+.18,Y+.26,F.z0-6,F.z0);for(let x=F.x0;x<=F.x1;x+=2)for(let zN=F.z0-6;zN<F.z0;zN+=2)bxN(gb(L,'timber',0x6b4a30,false),x-.08,x+.08,Y-.5,Y+.18,zN-.08,zN+.08);
  for(let k=0;k<4;k++)asset('cafe_set',F.x0+1+k*2.6,Y+.26,-(F.z0-3.2),R()*TAU,1,undefined,L);beam(gb(L,'steel',C.steel,false),W(F.x0-1,Y+1.25,F.z0-6),W(F.x1,Y+1.25,F.z0-6),V(0,1,0),.05,.05)}
 /* ---------------------------------------------------------------- the pond: water, reeds, a boardwalk along the south */
 function pond(){const P=POND,pts=Array.from({length:64},(_,i)=>{const a=i/64*TAU;return[P.cx+P.rx*Math.cos(a)*(1+.04*Math.sin(a*5)),P.cz+P.rz*Math.sin(a)*(1+.04*Math.sin(a*5))]});
  shapeMesh(M.L.water,pts.map(([x,z])=>[x,-z]).map(([x,z])=>[x,-z]),[],Y+.12,'water');shapeMesh(G0,pts.map(([x,z])=>[x*1.0,z]),[],Y+.03,'rock',{use:'c:'+0x8a8474});
  for(let i=0;i<160;i++){const a=R()*TAU,f=.92+R()*.12;if(a>PI*.15&&a<PI*.6)continue;inst(LD,'reed',P.cx+P.rx*f*Math.cos(a),Y+.1,-(P.cz+P.rz*f*Math.sin(a)),.5+R()*.4,1.2+R()*.9,.5+R()*.4,R()*TAU)}
  const gT=gb(LV[0],'timber',0x9a7a55,false);for(let i=0;i<30;i++){const a=PI*1.15+i/30*PI*.6,b=a+PI*.6/30,[xa,za]=[P.cx+(P.rx+1.4)*Math.cos(a),P.cz+(P.rz+1.4)*Math.sin(a)],[xb,zb]=[P.cx+(P.rx+1.4)*Math.cos(b),P.cz+(P.rz+1.4)*Math.sin(b)];beam(gT,W(xa,Y+.3,za),W(xb,Y+.3,zb),V(0,1,0),1.6,.1)}}
 /* ---------------------------------------------------------------- paths on the floor */
 function floorPaths(){const gP=gb(G0,'path',0xe3dac6,false),pth=(pts,w)=>{for(let i=0;i<pts.length-1;i++){const [xa,za]=pts[i],[xb,zb]=pts[i+1];beam(gP,W(xa,Y+.06,za),W(xb,Y+.06,zb),V(0,1,0),w,.06)}};
  pth([[DRUM.x+DRUM.r,DRUM.z],[-25,4],[-24,-6],[-17,-10.5],[-10,-11]],4);pth([[24,-8],[26,-3]],3);pth([[-18,-12.5],[-16.2,-13]],2.4);pth([[-24,-12],[-24,4]],2);
  /* the light court: gravel, ferns, a bench or two */for(let i=0;i<40;i++){const a=CV.a0+.1+R()*(CV.a1-CV.a0-.2),p=PN(CV.cx,CV.cz,a,AR.ro+1.5+R()*2.5,Y);if(hq(p.x,-p.z)>Y+.1)continue;(()=>{const sh=R()<.6;asset(sh?'shrub_round':'grass_tuft',p.x,Y,p.z,R()*TAU,.6+R()*.6,sh?0x4f6e43:0x8a9a5c,LD)})()}}
 /* ---------------------------------------------------------------- the brick drum: a stair of 140 steps round two glass lifts, 27 m from the floor to its roof */
 function drum(){const L=LV[0],D=DRUM,top=3.2,nR=20,ys=Array.from({length:nR+1},(_,j)=>Y+(top-Y)*j/nR),toPark=Math.atan2(-4,8),toRim=Math.atan2(D.z,D.x),gB=gb(L,'brick',C.brick,false),gBi=gb(L,'brick',0xb5674a,false),gG=gb(L,'glass',null,false);
  const near=(a,b2,w)=>{let d=Math.abs(((a-b2)%TAU+TAU+PI)%TAU-PI);return d<w};
  shell({n:28,ys,th:.5,a0:0,cx:D.x,cz:D.z,prof:()=>D.r,grp:()=>gB,grpIn:()=>gBi,glass:()=>gG,hole:(a,y0,y1,i,j)=>{if(j<2&&near(a,toPark,.26))return 1;if(y0>-.2&&y1<2.9&&near(a,toRim,.26))return 1;if(j>=1&&j<nR-1&&(i*3+j*5)%9===0)return 'g';return 0}});
  annulus(gb(L,'lawn',C.sedum,false),D.x,D.z,0,D.r,top+.2,.2,28);tube(gb(L,'brick',C.brick2,false),D.x,D.z,D.r,top,top+1,28);
  bxN(gG,D.x-2,D.x+2,top,top+2.4,D.z-1.1,D.z+1.1);bxN(gb(L,'steel',C.steel,false),D.x-2.05,D.x+2.05,top+2.4,top+2.55,D.z-1.15,D.z+1.15);
  /* the lift shafts, glass in steel, and the stair round them */for(const s of[-1,1]){const x=D.x+s*.95;bxN(gG,x-.85,x+.85,Y,top,D.z-.85,D.z+.85);for(const [dx,dz] of[[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]])bxN(gb(L,'steel',C.steel,false),x+dx-.04,x+dx+.04,Y,top,D.z+dz-.04,D.z+dz+.04);
   const car=new T.Group();const cm=mesh(car,new T.BoxGeometry(1.4,2.3,1.4),'steel',{use:0xd9d4cb,shadow:false});cm.position.y=1.15;car.position.set(x,Y,-D.z);L.add(car);car.userData={y0:Y,y1:0,ph:s>0?0:PI,b:Y};ANIM.lifts.push(car)}
  const nS=140,dA=TAU/14.5;for(let s2=0;s2<nS;s2++){const a=toPark+.5+s2*dA,y=Y+(s2+1)*(0-Y)/nS,p=PN(D.x,D.z,a,3.1,0);inst(L,'concrete',p.x,y-.09,p.z,2,.18,1.1,-a,0xc9c2b4);
   if(s2%2===0){const p2=PN(D.x,D.z,a,4.0,0),p3=PN(D.x,D.z,a+2*dA,4.0,0);beam(gb(L,'steel',C.steel,false),V(p2.x,y+1,p2.z),V(p3.x,y+1+2*(0-Y)/nS,p3.z),V(0,1,0),.04,.04)}}
  annulus(gb(L,'stone',null,false),D.x,D.z,2.05,D.r-.5,.02,.2,28,toRim-1.2,toRim+1.2);annulus(gb(L,'stone',null,false),D.x,D.z,0,D.r-.4,Y+.1,.1,28);annulus(gb(L,'concrete',0xd3cec4,false),D.x,D.z,0,D.r-.5,top-.05,.2,28);
  const gL=gb(L,'lamp',null,false);for(let j=2;j<nR;j+=3){const p=PN(D.x,D.z,j*.9,4,ys[j]+1.4);bx(gL,p.x-.08,p.x+.08,p.y,p.y+.3,p.z-.08,p.z+.08)}}
 /* ---------------------------------------------------------------- the bridge from the drum to the rim: a steel truss under an oak deck, 20 m */
 function drumBridge(){const L=LV[3],D=DRUM,a=Math.atan2(D.z,D.x),A=PN(D.x,D.z,a,D.r,0),[xr,zr]=qin(0,a,-3),B=W(xr,0,zr),U=V().subVectors(B,A),Ln=U.length();U.normalize();const Nn=V(-U.z,0,U.x),n=14,gS=gb(L,'steel',C.steel,true),gT=gb(L,'timber',C.oak,false),gL=gb(L,'lamp',null,false);
  const P=(t,s,y)=>V().copy(A).addScaledVector(U,Ln*t).addScaledVector(Nn,s).setY(y);
  for(let j=0;j<n;j++){const t0=j/n,t1=(j+1)/n;quad(gT,P(t0,-1.6,0),P(t1,-1.6,0),P(t1,1.6,0),P(t0,1.6,0),V(0,1,0));
   for(const s of[-1.65,1.65]){beam(gS,P(t0,s,-.1),P(t1,s,-.1),V(0,1,0),.14,.2);beam(gS,P(t0,s,-1.7),P(t1,s,-1.7),V(0,1,0),.14,.2);beam(gS,P(t0,s,-.1),P(t1,s,-1.7),V(0,1,0),.08,.08);beam(gS,P(t0,s,-1.7),P(t0,s,-.1),V(0,1,0),.08,.08);
    beam(gS,P(t0,s,1.1),P(t1,s,1.1),V(0,1,0),.06,.06);const pp=P(t0,s,.55);inst(L,'steel',pp.x,pp.y,pp.z,.05,1.1,.05,0,C.steel);beam(gS,P(t0,s,.55),P(t1,s,.55),V(0,1,0),.015,.015)}
   beam(gS,P(t0,-1.65,-1.7),P(t0,1.65,-1.7),V(0,1,0),.08,.08);if(j%4===2)for(const s of[-1.6,1.6]){const pp=P(t0,s,1.15);bx(gL,pp.x-.07,pp.x+.07,pp.y,pp.y+.14,pp.z-.07,pp.z+.07)}}}
 /* ---------------------------------------------------------------- the gatehouse at the rim: tickets, a bar, coats, toilets; glazed to the forecourt under a deep canopy */
 function gatehouse(){const L=LV[3],g=GATE,gB=gb(L,'brick',C.brick,true),gG=gb(L,'glass',null,false),gS=gb(L,'steel',C.steel,false),gL=gb(L,'lamp',null,false);
  bxN(gB,g.x0,g.x1,0,g.h,g.z0,g.z0+.4);bxN(gB,g.x0,g.x1,0,g.h,g.z1-.4,g.z1);bxN(gB,g.x0,g.x0+.4,0,g.h,g.z0,g.z1);bxN(gB,g.x1-.4,g.x1,3.6,g.h,g.z0,g.z1);
  for(let zN=g.z0+.4;zN<g.z1-.5;zN+=1.9){bxN(gS,g.x1-.35,g.x1-.25,0,3.6,zN,zN+.08);bxN(gG,g.x1-.3,g.x1-.26,.1,3.6,zN+.08,zN+1.9)}
  bxN(gb(L,'lawn',C.sedum,false),g.x0,g.x1,g.h,g.h+.15,g.z0,g.z1);bxN(gb(L,'stone',null,false),g.x0,g.x1,.02,.08,g.z0,g.z1);
  bxN(gS,g.x1,g.x1+6,g.h-.25,g.h-.05,g.z0-3,g.z1);for(const zN of[g.z0-3,g.z1-.1])bxN(gS,g.x1+5.8,g.x1+6,0,g.h-.25,zN,zN+.12);for(let zN=g.z0-2.5;zN<g.z1;zN+=2.5)bxN(gL,g.x1+2.5,g.x1+3.1,g.h-.32,g.h-.25,zN,zN+.6);
  furn(L,'stall',g.x0+4,g.z0+3,.08,PI/2);furn(L,'stall',g.x0+4,g.z1-3.5,.08,PI/2);for(let k=0;k<5;k++)stool(L,g.x0+6,.08,-(g.z1-5.5+k*.8));for(let k=0;k<6;k++)inst(L,'paint',g.x0+10+k*.5,1.3,-(g.z0+1.2),.06,.9,.5,0,C.cloth[k]);
  bxN(gb(L,'partition',0xe9e4da,false),g.x0+.4,g.x0+3,0,2.8,g.z0+6.6,g.z0+6.7);bxN(gb(L,'paint',0x2b2f36,false),g.x1+.05,g.x1+.15,3.8,4.7,g.z0+3,g.z1-3)}
 /* ---------------------------------------------------------------- the bench walk: two ramps on brick arches down the old benches, 1:14 with rests */
 function ramps(){const L=LV[2];for(const Rp of[RAMPA,RAMPB]){const n=84,yb=-6*(Rp.k+1),gD=gb(L,'path',0xd8cdb0,false),gE=gb(L,'stone',0xc9c2b4,false),gA=gb(L,'brick',C.brick,true),gS=gb(L,'steel',C.steel,false),gL=gb(L,'lamp',null,false);
   const yAt=t=>Rp.y0+(Rp.y1-Rp.y0)*t;for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n,a=Rp.a0+(Rp.a1-Rp.a0)*t0,b=Rp.a0+(Rp.a1-Rp.a0)*t1,ya=yAt(t0),yb2=yAt(t1);
    const [oa,za]=qin(Rp.k,a,.15),[ob,zb]=qin(Rp.k,b,.15),[ia,iza]=qin(Rp.k,a,Rp.w),[ib,izb]=qin(Rp.k,b,Rp.w);quad(gD,W(oa,ya,za),W(ob,yb2,zb),W(ib,yb2,izb),W(ia,ya,iza),V(0,1,0));quad(gE,W(ia,ya-.35,iza),W(ib,yb2-.35,izb),W(ib,yb2,izb),W(ia,ya,iza),null);
    quad(gb(L,'concrete',0xbdb6a8,false),W(oa,ya-.35,za),W(ob,yb2-.35,zb),W(ib,yb2-.35,izb),W(ia,ya-.35,iza),V(0,-1,0));
    /* the arcade wall under the inner edge, every second segment one bay */if(i%2===0){const [ic,izc]=qin(Rp.k,Rp.a0+(Rp.a1-Rp.a0)*(i+2)/n,Rp.w),yc=yAt((i+2)/n),hh=Math.min(ya,yc)-.35-yb;if(hh>.4){const A=W(ia,0,iza),B=W(ic,0,izc),U=V().subVectors(B,A),w=U.length();U.normalize();const Nn=V(-U.z,0,U.x);
      const pts=hh>3.2?archPoly(w,hh,w*.62,hh-1.4-w*.31,Math.min(w*.31,1.1)):[[0,0],[w,0],[w,hh],[0,hh]];slab2(gA,pts.map(([u,v])=>[u,v+yb]),V().copy(A).addScaledVector(Nn,-.25),U,Nn,.5)}}
    /* a rail at the inner edge, a lamp every eight */const [ra,rza]=qin(Rp.k,a,Rp.w-.1),[rb,rzb]=qin(Rp.k,b,Rp.w-.1);beam(gS,W(ra,ya+1.05,rza),W(rb,yb2+1.05,rzb),V(0,1,0),.06,.06);beam(gS,W(ra,ya+.5,rza),W(rb,yb2+.5,rzb),V(0,1,0),.02,.02);inst(L,'steel',ra,ya+.52,-rza,.05,1.05,.05,0,C.steel);
    if(i%8===4){bx(gL,ra-.08,ra+.08,ya+1.06,ya+1.18,-rza-.08,-rza+.08);const [ba,bza]=qin(Rp.k,a,.6);asset('bench_backless',ba,ya,-bza,-a,1,undefined,L)}}}}
 /* ---------------------------------------------------------------- the north bench walk at −12, round to the three bridges */
 function northWalk(){const L=LV[2],W0=NWALK,n=90,gD=gb(L,'path',0xd8cdb0,false),gS=gb(L,'steel',C.steel,false);for(let i=0;i<n;i++){const a=W0.a0+(W0.a1-W0.a0)*i/n,b=W0.a0+(W0.a1-W0.a0)*(i+1)/n,[x0,z0]=qin(1,a,.3),[x1,z1]=qin(1,b,.3),[x2,z2]=qin(1,b,2.8),[x3,z3]=qin(1,a,2.8);quad(gD,W(x0,W0.y+.07,z0),W(x1,W0.y+.07,z1),W(x2,W0.y+.07,z2),W(x3,W0.y+.07,z3),V(0,1,0));
   const [ra,rza]=qin(2,a,-.35),[rb,rzb]=qin(2,b,-.35);if(!BRIDGES.some(q2=>Math.abs(q2-(a+b)/2)<.07)){beam(gS,W(ra,W0.y+1.05,rza),W(rb,W0.y+1.05,rzb),V(0,1,0),.06,.06);beam(gS,W(ra,W0.y+.5,rza),W(rb,W0.y+.5,rzb),V(0,1,0),.02,.02);inst(L,'steel',ra,W0.y+.52,-rza,.05,1.05,.05,0,C.steel)}
   if(i%9===4){const [lx,lz]=qin(1,a,.5);asset('lamp_park',lx,W0.y,-lz,0,1,undefined,L)}if(i%11===7){const [bx2,bz]=qin(1,a,.7);asset('bench_timber',bx2,W0.y,-bz,-a+PI/2,1,undefined,L)}}}
 /* ---------------------------------------------------------------- people: an audience in the bowl, actors on the stage, walkers on the routes */
 function people2(){const L=LV[0],aisle=[];for(let j=1;j<=AISLES;j++)aisle.push(CV.a0+(CV.a1-CV.a0)*j/(AISLES+1));let n=0;
  for(let k=0;k<CV.n;k++){const r=CV.r0+k*CV.dr+.3,y=Y+(k+1)*CV.dy;for(let a=CV.a0+.04;a<CV.a1-.04;a+=.62/r){if(aisle.some(q2=>Math.abs(a-q2)*r<.8))continue;if(R()>.34)continue;
    const p=PN(CV.cx,CV.cz,a,r,y-.48),dx=CV.cx-p.x,dz=-CV.cz-p.z;asset(R()<.5?'man_sit':'woman_sit',p.x,p.y,p.z,Math.atan2(-dz,dx),1,pick(PCOL),L);n++}}
  for(const [x,zN] of[[-1.5,-6],[1.2,-5.2],[3.4,-7.4],[-3.8,-4.6],[.2,-8.6]])personN(x,zN,Y+ST.h,L,{stand:true,ry:PI/2+R()*.6-.3,col:pick([0x8a3a2a,0xe9c25a,0xf2efe8,0x2f5f8d])});
  const walk=(pts,y,par)=>pts.forEach(([x,zN])=>personN(x,zN,y,par));
  walk(Array.from({length:22},(_,i)=>qin(0,i/22*TAU+.1,-3)),0,LD);
  for(let i=0;i<6;i++){const t=(i+.5)/6,a=RAMPA.a0+(RAMPA.a1-RAMPA.a0)*t,[x,z]=qin(0,a,1.3);personN(x,z,RAMPA.y0+(RAMPA.y1-RAMPA.y0)*t,LV[2])}
  for(let i=0;i<6;i++){const t=(i+.5)/6,a=RAMPB.a0+(RAMPB.a1-RAMPB.a0)*t,[x,z]=qin(1,a,1.3);personN(x,z,RAMPB.y0+(RAMPB.y1-RAMPB.y0)*t,LV[2])}
  for(let i=0;i<10;i++){const a=NWALK.a0+(NWALK.a1-NWALK.a0)*R(),[x,z]=qin(1,a,1.5);personN(x,z,-12,LV[2])}
  for(let i=0;i<14;i++){const a=CV.a0+R()*(CV.a1-CV.a0),p=PN(CV.cx,CV.cz,a,AR.ri+1.5+R()*2,0);person(p.x,p.z,CV.top+.06,LV[1])}
  for(let i=0;i<10;i++){const a=CV.a0+R()*(CV.a1-CV.a0),p=PN(CV.cx,CV.cz,a,AR.ri+1.6+R()*2,0);person(p.x,p.z,AR.roof,LV[2])}
  for(const [x,zN] of[[-22,2],[-24,-4],[-19,-9],[28,-8],[30,-1],[33,1],[27,-5],[-28,-14],[14,-26],[22,-25],[-60,8],[-62,14],[-58,2],[-70,-8],[-90,10],[-95,20]])personN(x,zN,hq(x,zN),LD);
  for(let i=0;i<8;i++){const p=PN(CV.cx,CV.cz,CV.a0+R()*(CV.a1-CV.a0),18+R()*3,0);person(p.x,p.z,Y+.08,L)}M.audience=n}
 /* ---------------------------------------------------------------- swallows round the cliffs */
 function movers(){for(let q2=0;q2<14;q2++){const g=new T.Group();for(const s of[-1,1]){const w=mesh(g,new T.BoxGeometry(.34,.02,.08),'paint',{use:0x2b2f36,shadow:false});w.position.x=s*.16;w.rotation.z=s*.25}mesh(g,new T.BoxGeometry(.07,.06,.2),'paint',{use:0x2b2f36,shadow:false});LD.add(g);g.userData={r:18+R()*28,y:-14+R()*16,w:(R()<.5?1:-1)*(.18+R()*.2),ph:R()*TAU};ANIM.birds.push(g)}
  /* the play's light: warm, a blue night scene, amber; the sails breathe; the lifts go up and down */
  M.anim=t=>{const cyc=(t%48)/48,col=cyc<.45?0xffc070:cyc<.7?0x7aa0ff:cyc<.85?0xff7a3a:0xfff2d0;if(ANIM.lampM)ANIM.lampM.emissive.setHex(col);
   ANIM.lifts.forEach(g=>{const u=g.userData;g.position.y=u.y0+(u.y1-u.y0)*(.5-.5*Math.cos(t*.2+u.ph))});
   ANIM.sails.forEach((s,i)=>{if(s.cloth)s.m.rotation.x=s.amp*Math.sin(t*.8+i);else s.m.position.y=s.amp*8*Math.sin(t*.6+s.ph)});
   ANIM.birds.forEach((g,i)=>{const u=g.userData,a=u.ph+t*u.w;g.position.set(u.r*1.2*Math.cos(a),u.y+1.5*Math.sin(t*.9+i),-(u.r*.9*Math.sin(a)));g.rotation.y=-a-(u.w>0?0:PI);g.children.forEach((c,j)=>{if(j<2)c.rotation.z=(j?1:-1)*(.25+.45*Math.sin(t*9+i))})})}}
 /* ---------------------------------------------------------------- floors and buildings for the panel */
 function meta(){const hr=(n,us,ar,x,y,zN)=>({nm:n,use:us,ar,local:W(x,y,zN)});
  const fl=[{n:'The floor, −24',t:'The quarry floor · the orchestra, the stage under the iron frame, the scene wall; the undercroft, backstage, the café on the pond, the foot of the drum',y:Y+.2,area:1650,rooms:[hr('The stage, 14 × 8 m, open on three sides','culture',112,0,Y+1,-6),hr('The orchestra and twenty wheelchair places','culture',300,0,Y+.5,-4),hr('Fourteen tiers of brick: 1,250 seats','culture',620,0,Y+4,12),hr('The undercroft: two bars, cloakroom, 40 toilets','culture',540,-14,Y+1.5,14),hr('Backstage: six dressing rooms, wardrobe, green room','culture',144,-24,Y+1.5,-18),hr('The café on the pond and its deck','retail',99+66,30,Y+1.5,1),hr('The brick drum: two lifts, 140 steps','transport',66,DRUM.x,Y+1.5,DRUM.z)]},
   {n:'The ring walk, −16.3',t:'The ring walk · under the brick arcade at the top tier, a lift and four stairs to the crown walk',y:CV.top+.2,area:560,rooms:[hr('The ring walk under twenty brick arches','culture',560,0,CV.top+1.5,21)]},
   {n:'The crown walk, −11.3',t:'The crown walk · on the arcade roof; three bridges to the north bench; the bench walk up to the rim',y:AR.roof+.2,area:470+600,rooms:[hr('The crown walk on the arcade roof','green',470,0,AR.roof+1,25),hr('Three bridges to the north bench','transport',90,0,AR.roof+1,28),hr('The bench walk: ramps on brick arches, 1:14','green',600,-45,-6,-30)]},
   {n:'The rim, ±0',t:'The rim · the gatehouse, the bridge to the drum, the rim walk among the beeches',y:.2,area:220,rooms:[hr('The gatehouse: tickets, bar, coats','culture',220,-72,1.5,11),hr('The rim walk, 340 m round','green',1200,0,.5,-46)]}];
  fl.forEach((f,k)=>{const L=LV[k];L.userData.info={t:f.t,s:f.rooms.map(r=>r.nm).join(' · ')};L.userData.fl={name:f.n,lv:k,y:f.y,area:Math.round(f.area/10)*10,fg:L,rooms:f.rooms};M.floorList.push(L)});
  M.fps.push({name:'The brick bowl',x:0,z:4,w:54,d:31,ry:0,floors:1,top:AR.roof+1.1,lvTop:2,kind:'vol',label:false,use:'culture',y0:Y,area:1720},{name:'The iron frame and the stage',x:0,z:5,w:16,d:12,ry:0,floors:1,top:Y+FR.h,lvTop:0,kind:'vol',label:false,use:'culture',y0:Y,area:112},
   {name:'The brick drum',x:DRUM.x,z:-DRUM.z,w:9.2,d:9.2,ry:0,floors:1,top:3.2,lvTop:3,kind:'vol',label:false,use:'transport',y0:Y,area:66},{name:'The gatehouse',x:(GATE.x0+GATE.x1)/2,z:-(GATE.z0+GATE.z1)/2,w:16,d:14,ry:0,floors:1,top:GATE.h,lvTop:3,kind:'vol',label:false,use:'culture',y0:0,area:220},
   {name:'Backstage',x:(BACK.x0+BACK.x1)/2,z:-(BACK.z0+BACK.z1)/2,w:12,d:12,ry:0,floors:1,top:Y+BACK.h,lvTop:0,kind:'vol',label:false,use:'culture',y0:Y,area:144},{name:'The café on the pond',x:(CAFE.x0+CAFE.x1)/2,z:-(CAFE.z0+CAFE.z1)/2,w:11,d:9,ry:0,floors:1,top:Y+CAFE.h,lvTop:0,kind:'vol',label:false,use:'retail',y0:Y,area:99});M.R1=88;M.cy=-12;M.hk=1}
};
return function(p,Rr){M=K.M;R=Rr||M.R;gen();};
});
