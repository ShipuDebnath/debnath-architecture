/* Debnath Studio · Kiln Studios (kiln-studios) · project model, from the approved draft (sketches/kiln-studios-draft-1..8): the makers' quarter, A + B + C + D.
   On the Maashaven in Rotterdam-Zuid the concrete tile factory of 1938 is kept as the common house: workshops, a gallery, a café, a bike hall,
   60 studios on its two upper floors under a north-light sawtooth roof. Along its south face runs a tile-vaulted street, 86 m long, the makers'
   market. In the yard the three old bottle kilns are kept (the wood-fired ceramics workshop, the glaze lab, the gallery) and six new brick kilns
   stand among them as a village of round studios, linked at +8.8 by steel bridges. On the harbour corner the clay stack: six drums of glazed
   tile, 66 m, round a light well with a glass lift. The old quay crane is kept and turns again; a water taxi and the tram pass.
   x east, z south (the harbour), y up, metres. The sketches use z north: z here = −zN (tools/concept-sketch/kiln-studios-ABCD/geo.js). */
Studio.register('kiln-studios',function(K){'use strict';
const {box,mesh,inst,asset,T,reg}=K;
let M,R,ANIM;
const V=(x,y,z)=>new T.Vector3(x,y,z),D2R=Math.PI/180,PI=Math.PI,TAU=Math.PI*2;
const FH=4.4,WL=-1.4,QUAY=-44,ROAD={z0:36,z1:44},FARQ=-118;
const FAC={x0:-50,x1:30,z0:4,z1:30,f:3,teeth:10},DOCK={x0:-30,x1:-8,z0:30,z1:35};
const VA={x0:-50,x1:36,z0:-12,z1:1,h0:7,h1:12};
/* the old bottle kilns: x, zN, base radius, height, use */
const OLD=[{x:44,z:-2,r:7,h:18,use:'workshop',nm:'Old kiln 1 · the wood-fired ceramics workshop'},{x:60,z:-14,r:6,h:15,use:'lab',nm:'Old kiln 2 · the glaze lab'},{x:44,z:-25,r:6.5,h:16,use:'gallery',nm:'Old kiln 3 · the kiln gallery'}];
/* the new kilns: x, zN, base radius, floors, trade */
const NEW=[{x:-38,z:-22,r:6,f:5,t:'print'},{x:-20,z:-30,r:7,f:6,t:'wood'},{x:0,z:-22,r:6,f:5,t:'textile'},{x:18,z:-32,r:7.5,f:7,t:'paint'},{x:-6,z:-37.5,r:5,f:4,t:'jewel'},{x:28,z:-20,r:5.5,f:4,t:'glass'}];
const TRADE={print:'printmakers',wood:'woodworkers',textile:'weavers and textile makers',paint:'painters',jewel:'jewellers',glass:'glass and ceramics'};
const BRIDGES=[[0,1],[1,2],[1,4],[2,4],[2,5],[3,4]];
const TOW={x:-56,z:-33,well:2.4,rings:[[10,3],[8.5,2],[11,3],[7.5,2],[9.5,3],[6.5,2]],col:[0xb8603f,0x3f7f8a,0xc4714a,0xe9c25a,0xa94f36,0x2f6f7a],col2:[0xc9744f,0x5a95a0,0xd48a5f,0xd9ac3e,0xbf6447,0x478a95]};
const CRANE={x:62,z:-41};
const W=(x,y,zN)=>V(x,y,-zN);
const nkH=k=>k.f*FH+4;
const nkR=(k,y)=>{const t=Math.max(0,Math.min(1,y/nkH(k)));return t<.45?k.r*(1+.12*Math.sin(PI*t/.9)):k.r*(1-.62*(t-.45)/.55)};
const okR=(k,y)=>{const t=Math.max(0,Math.min(1,y/k.h)),r=k.r;if(t<.3)return r*(1+.06*Math.sin(PI*t/.6));if(t<.86){const u=(t-.3)/.56;return r*(1.06-.74*(u*.55+.45*(1-Math.cos(PI*u/2))))}return r*(.32+.05*((t-.86)/.14)**2)};
const TW=[];{let y=0;TOW.rings.forEach(([r,f],i)=>{TW.push({r,f,y0:y,y1:y+f*FH,k0:Math.round(y/FH),col:TOW.col[i],col2:TOW.col2[i]});y+=f*FH})}
const TOWH=TW[TW.length-1].y1;
const C={conc:0xc9c2b4,conc2:0xb4ada0,oak:0xc89a62,clt:0xd8b27a,steel:0x3a3f45,red:0xc4532f,dark:0x2b2f36,white:0xf2efe8,clay:0xc4714a,terra:0xb8603f,tile:[0xb8653f,0xbf6d47,0xb3613d,0xc2734b,0xba6a44],
 cloth:[0x8a3a2a,0x2f5f8d,0xe9c25a,0x3f5e3c,0xc4532f,0xf2efe8,0x6d655a,0x3f7f8a],pot:[0x3f7f8a,0xc4714a,0xe9e4da,0x2b2f36,0x8a9a5c,0xb8603f,0xd9c29a,0x5a95a0,0xe9c25a]};
const LAT=51.9;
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
 GBS=new Map();ANIM={wheels:[],fire:[],smoke:[]};
 const G0=M.L.ground,CX=M.L.context,LD=M.L.land,WA=M.L.water;
 const mk=lv=>{const g=new T.Group();g.userData.level=lv;g.userData.y0=0;M.L.building.add(g);M.floors.push(g);return g};
 const LV=[];for(let k=0;k<=15;k++)LV.push(mk(k));const band=k=>LV[Math.max(0,Math.min(15,Math.floor(k+1e-6)))];const byY=y=>band(y/FH);
 M.sunFn=h=>{const d=SDIR(h);return d};
 const KH=kilnHoles();
 ground();street();context();factory();vault();market();OLD.forEach((k,i)=>oldKiln(k,i));NEW.forEach((k,i)=>newKiln(k,i));tower();bridges();crane();movers();refine();refine2();refine3();
 flushGB();meta();
 /* ---------------------------------------------------------------- the ground: the yard of brick pavers, the quay, the harbour steps, the Maashaven, the far bank */
 function plane(zN0,zN1,x0=-1500,x1=1500,y=0,role='ground',par=G0){const g=new T.PlaneGeometry(x1-x0,zN1-zN0);g.rotateX(-PI/2);const m=mesh(par,g,role,{shadow:false});m.position.set((x0+x1)/2,y,-(zN0+zN1)/2);return m}
 function ground(){plane(QUAY,1500);plane(-1500,FARQ);plane(FARQ,QUAY,-1500,1500,WL,'water',WA);reg(0,-(QUAY+FARQ)/2,3000,QUAY-FARQ,1);
  const gS=gb(G0,'stone',0x8f887d,true);
  /* the quay wall, cut by the harbour steps */for(const [a,b] of[[-1500,-30],[20,1500]]){bxN(gS,a,b,WL-2.5,.12,QUAY-.9,QUAY);bxN(gb(G0,'stone',0x6d655a,false),a,b,.12,.3,QUAY-.9,QUAY-.1)}
  bxN(gS,-1500,1500,WL-2.5,.12,FARQ,FARQ+.9);
  /* the harbour steps: six granite steps down into the water, 50 m long */for(let k=0;k<7;k++){const y1=-k*.26,z1=QUAY-k*.72;bxN(gb(G0,'stone',k%2?0xa8a196:0x9d978c,true),-30+k*.3,20-k*.3,WL-2.5,y1,z1-.72,z1)}
  for(const x of[-30,20])bxN(gS,x-(x<0?1:0),x+(x<0?0:1),WL-2.5,.5,QUAY-5.2,QUAY);
  /* fenders, ladders, bollards along the quay */for(let x=-140;x<150;x+=9){if(x>-32&&x<22)continue;bxN(gb(G0,'timber',0x5a4030,false),x-.18,x+.18,WL-1.2,-.05,QUAY-1.15,QUAY-.9);inst(G0,'steel',x+4.5,.45,-(QUAY-.45),.32,.6,.32,0,0x2b2f36);inst(G0,'steel',x+4.5,.8,-(QUAY-.45),.42,.1,.42,0,0x2b2f36)}
  /* the apron: setts and the old crane rails */const gA=gb(G0,'stone',0x9d978c,false);bxN(gA,-160,160,0,.06,QUAY,-38);for(const zN of[-42.5,-39.5])for(const dz of[-.04,.04])bxN(gb(G0,'steel',0x5a5e63,false),-160,160,.06,.08,zN+dz-.04,zN+dz+.04);
  /* the yard: brick pavers laid in bands, granite strips between */const gY=gb(G0,'paint',0xb98a6c,false),gY2=gb(G0,'paint',0xa97a5c,false);for(let x=-74;x<76;x+=6)bxN(((x/6)|0)%2?gY:gY2,x,x+6,0,.07,-38,4);for(let x=-74;x<=76;x+=12)bxN(gb(G0,'stone',0xc9bfae,false),x-.2,x+.2,.07,.08,-38,4);
  /* the far bank */bxN(gb(G0,'stone',0x8f887d,false),-1500,1500,0,.05,FARQ-14,FARQ)}
 /* ---------------------------------------------------------------- the street: pavements, the tram tracks, the stop, the loading dock, plane trees, lamps */
 function street(){const gP=gb(G0,'paint',0xcfc7b8,false);bxN(gP,-160,160,0,.15,30,ROAD.z0);bxN(gP,-160,160,0,.15,ROAD.z1,48);bxN(gb(G0,'kerb',null,false),-160,160,0,.17,ROAD.z0-.25,ROAD.z0);bxN(gb(G0,'kerb',null,false),-160,160,0,.17,ROAD.z1,ROAD.z1+.25);
  box(G0,'road',0,.04,-(ROAD.z0+ROAD.z1)/2,3000,.08,ROAD.z1-ROAD.z0,{plain:true});const gR=gb(G0,'steel',0x6a6d71,false);for(const zc of[38.7,41.3])for(const d of[-.72,.72])bxN(gR,-1500,1500,.08,.1,zc+d-.04,zc+d+.04);for(const zc of[38.7,41.3])bxN(gb(G0,'paint',0x8d8a84,false),-1500,1500,.08,.09,zc-.9,zc+.9);
  /* catenary posts and wire */for(let x=-150;x<160;x+=30){for(const zN of[36.4,43.6]){inst(G0,'steel',x,3.5,-zN,.2,7,.2,0,0x5a5e63)}bxN(gb(G0,'steel',0x5a5e63,false),x-.04,x+.04,6.6,6.7,36.4,43.6)}for(const zc of[38.7,41.3])bxN(gb(G0,'cable',null,false),-1500,1500,5.95,6,zc-.02,zc+.02);
  /* the tram stop on the factory side */{const gs=gb(G0,'paint',0xd9d4cb,false);bxN(gs,-6,30,.15,.35,33.4,ROAD.z0);asset('bus_shelter',6,.35,-34.6,0,1,0x5a5e63,LD);asset('bus_shelter',20,.35,-34.6,0,1,0x5a5e63,LD);asset('sign_post',-4,.35,-35.4,0,1,0xc4532f,LD)}
  /* the loading dock: a concrete platform, a steel edge, a canopy, two vans */{const D=DOCK,g=gb(band(0),'concrete',null,true);bxN(g,D.x0,D.x1,0,1.15,D.z0,D.z1);bxN(gb(band(0),'steel',0x3a3f45,false),D.x0,D.x1,1.05,1.15,D.z1-.12,D.z1);for(let x=D.x0+1;x<D.x1;x+=3)bxN(gb(band(0),'timber',0x2b2f36,false),x,x+.5,.2,1,D.z1,D.z1+.2);
   for(let k=0;k<6;k++)bxN(gb(band(0),'steel',0x5a5e63,false),D.x0+.6,D.x0+1.6,0,.15+k*.2,D.z0+1+k*.32,D.z0+1.32+k*.32);
   bxN(gb(band(0),'steel',0x3a3f45,true),D.x0-1,D.x1+1,5.4,5.7,FAC.z1,D.z1+1.5);for(let x=D.x0;x<=D.x1;x+=5.5)beam(gb(band(0),'steel',0x3a3f45,false),W(x,5.55,D.z1+1.4),W(x,9.5,FAC.z1),V(1,0,0),.08,.08);
   asset('truck_delivery',-22,.08,-37.6,PI/2,1,0xf2f2ee,LD);asset('van',-12,.08,-37.6,PI/2,1,0x2f5f8d,LD);for(let k=0;k<5;k++)inst(band(0),'timber',-27+k*2.2,1.45,-(D.z0+2),1.2,.6,1,0,null)}
  for(let x=-150;x<160;x+=13){if(!(x>DOCK.x0-3&&x<DOCK.x1+3)&&!(x>-6&&x<30))asset('tree_plane',x,.15,-33.6,R()*6,1.05,0x4f7e40,LD);asset('tree_plane',x+6,.15,-46.4,R()*6,1.05,0x4f7e40,LD);asset('lamp_street',x+3,.15,-36,PI/2,1,0x2b2f36,LD)}
  for(let k=0;k<26;k++)person(-140+R()*280,-(R()<.5?31.5+R()*2:45+R()*2.5),.15,LD);for(let x=-140;x<140;x+=4.2)if(R()<.5&&!(x>-34&&x<32))asset('bicycle',x,.15,-31,PI/2,1,pick([0x2b2f36,0x8a3a2a,0x2f5f8d]),LD)}
 /* ---------------------------------------------------------------- the city round about: brick blocks of the 1930s north of the street, harbour sheds east and west, towers across the water */
 function context(){if(M.noCtx)return;const gC=gb(CX,'context',null,true),gW=gb(CX,'win',null,false);
  const block=(x0,x1,zN0,zN1,h,roof=0)=>{bxN(gC,x0,x1,0,h,zN0,zN1);if(roof)quad(gC,W(x0,h,zN0),W(x1,h,zN0),W(x1,h+3,(zN0+zN1)/2),W(x0,h+3,(zN0+zN1)/2),V(0,1,1));for(let y=2;y<h-1;y+=3)for(let x=x0+1.5;x<x1-1;x+=3.2)bxN(gW,x,x+1.4,y,y+1.7,zN0-.05,zN0+.02)};
  for(let x=-150;x<150;x+=34)block(x,x+30,48.5,62,13+((x/34|0)%3)*3,1);for(let x=-150;x<150;x+=34)block(x+2,x+28,70,84,16);
  /* harbour sheds: east and west, with sawtooth roofs */for(const [x0,x1] of[[76,150],[-150,-80]]){bxN(gC,x0,x1,0,9,-36,24);for(let z=-36;z<24;z+=6){quad(gC,W(x0,9,z),W(x1,9,z),W(x1,12,z+6),W(x0,12,z+6),V(0,1,-1))}for(let x=x0+2;x<x1-2;x+=4)bxN(gW,x,x+2,2,6,-36.06,-35.98)}
  /* the far bank: a line of offices and three towers */for(let x=-260;x<260;x+=26){const h=10+((x*7)%5+5)%5*2.5;bxN(gC,x,x+22,0,h,FARQ-34,FARQ-12);for(let y=2;y<h-1;y+=3.2)bxN(gW,x+1,x+21,y,y+1.6,FARQ-12.02,FARQ-11.96)}
  for(const [x,h,w] of[[-260,110,18],[230,150,22],[300,90,16]]){bxN(gC,x,x+w,0,h,FARQ-70,FARQ-70+w);for(let y=3;y<h-2;y+=3.4)bxN(gW,x+.6,x+w-.6,y,y+2,FARQ-70+w-.02,FARQ-70+w+.04)}
  /* boats moored: a barge, a tug, sloops */asset('boat_tug',-110,WL,-(QUAY-6),PI/2,1,0x8a3a2a,LD);asset('boat_houseboat',100,WL,-(QUAY-5),PI/2,1,0x3d5a6e,LD);asset('boat_sail',120,WL,-(QUAY-14),PI/2,.9,0xf2f2ee,LD);asset('boat_motor',30,WL,-(QUAY-8),.3,1,0xf2f2ee,LD);asset('boat_ferry',-70,WL,-(FARQ+12),PI/2,1,0xf2f2ee,LD)}
 /* ---------------------------------------------------------------- the factory of 1938: a concrete frame 8 × 6.5 m, brick infill, steel windows, a north-light sawtooth roof with PV on its south slopes */
 function factory(){const F=FAC,XS=[],ZS=[4,10.5,17,23.5,30],H=F.f*FH;for(let x=F.x0;x<=F.x1;x+=8)XS.push(x);
  const CORE=[{x0:-40.5,x1:-35.5,z0:19,z1:23.5,door:19},{x0:15.5,x1:20.5,z0:10.5,z1:15,door:15}];
  const gCon=k=>gb(band(k),'concrete',null,true),gBr=k=>gb(band(k),'brick',null,true,true),gGl=k=>gb(band(k),'glass',null,false,true),gSl=k=>gb(band(k),'slab',null,true),gPa=k=>gb(band(k),'partition',null,false),gIG=k=>gb(band(k),'glass',null,false,false);
  /* the ground slab, the floors with their core openings */bxN(gb(band(0),'concrete',0xb4ada0,false),F.x0,F.x1,0,.15,F.z0,F.z1);
  for(let k=1;k<F.f;k++){const y=k*FH,g=gSl(k);let xa=F.x0;for(const c of CORE){bxN(g,xa,c.x0,y-.3,y,F.z0,F.z1);bxN(g,c.x0,c.x1,y-.3,y,F.z0,c.z0);bxN(g,c.x0,c.x1,y-.3,y,c.z1,F.z1);xa=c.x1}bxN(g,xa,F.x1,y-.3,y,F.z0,F.z1)}
  /* columns and beams */for(const x of XS)for(const z of ZS)for(let k=0;k<F.f;k++)bxN(gCon(k),x-.25,x+.25,k*FH+(k?0:.15),(k+1)*FH-(k===F.f-1?0:.3),z-.25,z+.25);
  for(let k=1;k<=F.f;k++)for(const z of ZS)bxN(gCon(k-1),F.x0,F.x1,k*FH-.9,k*FH-.3,z-.2,z+.2);
  /* the cores: concrete, a stair of two flights, a lift */for(const c of CORE){for(let k=0;k<=F.f;k++){const y0=k*FH,y1=k<F.f?(k+1)*FH:H+3,g=gCon(Math.min(k,F.f)),gd=c.door;
    bxN(g,c.x0,c.x1,y0,y1,gd===c.z0?c.z1-.25:c.z0,gd===c.z0?c.z1:c.z0+.25);bxN(g,c.x0,c.x0+.25,y0,y1,c.z0,c.z1);bxN(g,c.x1-.25,c.x1,y0,y1,c.z0,c.z1);const zd=gd;bxN(g,c.x0,c.x0+1.2,y0,y1,zd-.12,zd+.12);bxN(g,c.x0+2.4,c.x1,y0,y1,zd-.12,zd+.12);bxN(g,c.x0+1.2,c.x0+2.4,y0+2.3,y1,zd-.12,zd+.12);
    if(k<F.f){const gs=gb(band(k),'concrete',0x9d978c,false),zA=c.z0+.4,zB=c.z1-.4;for(let s=0;s<8;s++){const y=y0+s*.275;bxN(gs,c.x0+2.6+s*.28,c.x0+2.9+s*.28,y,y+.275,(zA+zB)/2,zB)}for(let s=0;s<8;s++){const y=y0+2.2+s*.275;bxN(gs,c.x1-.6-s*.28,c.x1-.3-s*.28,y,y+.275,zA,(zA+zB)/2)}
     bxN(gb(band(k),'steel',0x8b95a0,false),c.x0+.4,c.x0+2.2,y0+.15,y0+2.4,c.z0+.5,c.z0+2.1)}}
   bxN(gCon(F.f),c.x0,c.x1,H+3,H+3.3,c.z0,c.z1)}
  /* the facades: per bay an edge beam, a brick sill, steel windows with mullions and a transom; the ground floor glazed full height to the vaulted street */
  const bay=(k,xa,xb,z,s,kind)=>{const y0=k*FH,gG=gGl(k),zz=z+s*.02,zg=z-s*.12;if(k>0)bxN(gCon(k),xa,xb,y0-.6,y0,Math.min(z,z+s*.35),Math.max(z,z+s*.35));
   if(kind==='open'){bxN(gG,xa+.3,xb-.3,y0+.15,y0+3.8,Math.min(zg,zg+.04),Math.max(zg,zg+.04));for(let x=xa+.3;x<=xb-.3+1e-3;x+=(xb-xa-.6)/4)inst(band(k),'frame',x,y0+2,-zg,.08,3.7,.1,0);inst(band(k),'frame',(xa+xb)/2,y0+3.1,-zg,xb-xa-.6,.08,.1,0);return}
   if(kind==='dock'){bxN(gb(band(k),'steel',0x5a5e63,true),xa+.5,xb-.5,y0+.15,y0+4.2,Math.min(zg,zg+s*.1),Math.max(zg,zg+s*.1));for(let y=y0+.5;y<y0+4.2;y+=.4)inst(band(k),'frame',(xa+xb)/2,y,-(zg+s*.06),xb-xa-1,.04,.04,0);bxN(gBr(k),xa+.25,xb-.25,y0+4.2,(k+1)*FH-.6,Math.min(z,z-s*.25),Math.max(z,z-s*.25));return}
   bxN(gBr(k),xa+.25,xb-.25,y0+(k?0:.15),y0+.9,Math.min(z,z-s*.25),Math.max(z,z-s*.25));bxN(gG,xa+.25,xb-.25,y0+.9,y0+3.8,Math.min(zg,zg+.04),Math.max(zg,zg+.04));
   const n=Math.round((xb-xa-.5)/.95);for(let q=1;q<n;q++)inst(band(k),'frame',xa+.25+q*(xb-xa-.5)/n,y0+2.35,-zz,.05,2.9,.07,0);inst(band(k),'frame',(xa+xb)/2,y0+2.9,-zz,xb-xa-.5,.06,.07,0);inst(band(k),'frame',(xa+xb)/2,y0+.92,-(z+s*.08),xb-xa-.4,.06,.2,0)};
  for(let i=0;i<XS.length-1;i++){const xa=XS[i],xb=XS[i+1];for(let k=0;k<F.f;k++){bay(k,xa,xb,F.z0,-1,k===0?'open':'win');bay(k,xa,xb,F.z1,1,k===0&&xa>=-26&&xb<=-10?'dock':k===0&&xa===2?'open':'win')}}
  bxN(gCon(F.f-1),F.x0,F.x1,H-.6,H,F.z0-.35,F.z0);bxN(gCon(F.f-1),F.x0,F.x1,H-.6,H,F.z1,F.z1+.35);
  /* the end walls: brick, a window per bay and floor, the bike hall door in the west */for(const [x,s] of[[F.x0,-1],[F.x1,1]])for(let j=0;j<ZS.length-1;j++){const za=ZS[j],zb=ZS[j+1];for(let k=0;k<F.f;k++){const y0=k*FH,g=gBr(k),xa=Math.min(x,x+s*.3),xb=Math.max(x,x+s*.3);
    if(k===0&&s<0&&j===1){bxN(g,xa,xb,y0+3.6,FH,za+.25,zb-.25);bxN(gGl(0),xa+.12,xa+.16,.15,3.6,za+.6,zb-.6);continue}
    bxN(g,xa,xb,y0+(k?0:.15),y0+1,za+.25,zb-.25);bxN(g,xa,xb,y0+3.6,(k+1)*FH,za+.25,zb-.25);bxN(g,xa,xb,y0+1,y0+3.6,za+.25,za+1.4);bxN(g,xa,xb,y0+1,y0+3.6,zb-1.4,zb-.25);bxN(gGl(k),xa+.12,xa+.16,y0+1,y0+3.6,za+1.4,zb-1.4);inst(band(k),'frame',x+s*.18,y0+2.3,-(za+zb)/2,.06,2.6,.05,0)}}
  /* the sawtooth: ten teeth, glass to the north, PV on the south slopes, steel gutters, gables */
  {const n=F.teeth,w=(F.z1-F.z0)/n,rH=2.6,gR=gb(band(3),'roof',null,true),gU=gb(band(2),'paint',0xf2efe8,false),gG=gGl(3),gS=gb(band(3),'steel',0x3a3f45,false);
   for(let k=0;k<n;k++){const za=F.z0+k*w,zb=za+w;quad(gR,W(F.x0,H,za),W(F.x1,H,za),W(F.x1,H+rH,zb),W(F.x0,H+rH,zb),V(0,1,1));quad(gU,W(F.x0,H-.15,za),W(F.x1,H-.15,za),W(F.x1,H+rH-.15,zb),W(F.x0,H+rH-.15,zb),V(0,-1,-1));
    bxN(gG,F.x0,F.x1,H,H+rH-.1,zb-.03,zb+.03);for(let x=F.x0+1.6;x<F.x1;x+=1.6)inst(band(3),'frame',x,H+rH/2,-zb-.05,.06,rH,.08,0);bxN(gS,F.x0,F.x1,H-.1,H+.12,za-.18,za+.18);
    for(const [x,s] of[[F.x0,-1],[F.x1,1]]){const gx=gb(band(3),'concrete',null,true);quad(gx,W(x,H,za),W(x,H,zb),W(x,H+rH,zb),W(x,H,za),V(s,0,0))}
    for(let x=F.x0+1.2;x<F.x1-1;x+=2.1)inst(band(3),'pv',x,H+rH/2+.08,-(za+w/2),2,.04,w*1.3,0,null,PI/4);
    for(const x of XS)beam(gb(band(2),'steel',0x3a3f45,false),W(x,H,za),W(x,H+rH,zb),V(1,0,0),.12,.25)}}
  factoryInside(CORE)}
 /* ---------------------------------------------------------------- inside the factory: the common house on the ground, studios above */
 function factoryInside(CORE){const F=FAC,g0=gb(band(0),'partition',null,false),gI0=gb(band(0),'glass',null,false,false);
  /* the bike hall, west: 160 bikes in five rows, a glass wall to the wood shop */for(let r=0;r<5;r++)for(let z=5;z<29;z+=.75)if(!(r===0&&z>10&&z<17))asset('bicycle',-49.2+r*1.6,.15,-z,PI/2*(r%2?1:-1),1,pick([0x2b2f36,0x8a3a2a,0x2f5f8d,0x3f5e3c,0xe9e4da]),band(0));bxN(gI0,-42.05,-41.95,.15,4.1,4.4,29.6);
  /* zones on the ground */const zone=(x0,x1,z0,z1,items,n)=>{for(let q=0;q<n;q++){const t=items[q%items.length],x=x0+1.6+(q%Math.max(1,Math.floor((x1-x0-2)/3.2)))*3.2,z=z0+1.8+Math.floor(q/Math.max(1,Math.floor((x1-x0-2)/3.2)))*2.8;if(z>z1-1.2)break;furn(band(0),t,x,z,.15,R()<.5?0:PI)}};
  zone(-42,-26,17.6,30,['bench','lathe','bench','shelf'],14);zone(-26,-2,17.6,30,['press','chest','bench','press'],20);zone(-2,14,17.6,30,['kilnbox','kilnbox','shelf','kilnbox'],14);zone(14,30,17.6,30,['loom','sew','loom','shelf'],14);
  zone(-42,-18,4.2,15,['plinth','plinth','plinth','sofa'],18);zone(-18,-2,4.2,15,['shelf','shelf','table'],10);zone(-2,14,4.2,15,['table','table','plant','table'],12);zone(22,30,4.2,15,['shelf','shelf'],4);
  /* the café counter and the shop till */bxN(gb(band(0),'timber',null,true),2,12,.15,1.1,13.2,14.2);bxN(gb(band(0),'steel',0x2b2f36,false),2,12,1.1,1.16,13.1,14.3);bxN(gb(band(0),'timber',null,true),-16,-10,.15,1.05,13.4,14.2);
  /* dust ducts and pendant lights over the workshops */for(const zN of[21,27])bxN(gb(band(0),'steel',0x8b95a0,false),-42,-2,3.4,3.8,zN-.2,zN+.2);for(let x=-40;x<30;x+=4)for(const zN of[8,12,21,26]){inst(band(0),'steel',x,3.75,-zN,.015,.7,.015,0,0x2b2f36);inst(band(0),'lamp',x,3.35,-zN,.25,.15,.25,0)}
  /* glass walls between the workshops and the hall */for(const x of[-26,-2,14])bxN(gI0,x-.05,x+.05,.15,4.1,17.6,29.6);bxN(gI0,-42,30,.15,4.1,17.55,17.65);
  /* the studios: 4 m wide either side of a corridor, glass to the corridor above a timber dado */
  const TY=['bench','easel','shelf','wheel','desk','loom','sofa','press','sew','plant','easel','bench'];
  for(let k=1;k<F.f;k++){const y=k*FH,gP=gb(band(k),'partition',null,false),gIG=gb(band(k),'glass',null,false,false),gT=gb(band(k),'timber',null,false);
   for(const [zc,zw] of[[15,4],[19,30]]){bxN(gT,F.x0+.3,F.x1-.3,y,y+1.1,zc-.06,zc+.06);bxN(gIG,F.x0+.3,F.x1-.3,y+1.1,y+FH-.9,zc-.03,zc+.03)}
   for(let x=F.x0+4;x<F.x1;x+=4){const inCore=CORE.some(c=>x>c.x0-.1&&x<c.x1+.1);if(!inCore){bxN(gP,x-.06,x+.06,y,y+FH-.9,F.z0+.3,15);bxN(gP,x-.06,x+.06,y,y+FH-.9,19,F.z1-.3)}}
   for(let x=F.x0;x<F.x1;x+=4){for(const [z0,z1] of[[F.z0,15],[19,F.z1]]){const inCore=CORE.some(c=>x+2>c.x0&&x+2<c.x1&&(z0+z1)/2>c.z0-3&&(z0+z1)/2<c.z1+3);if(inCore)continue;const n=2+((R()*2)|0);for(let q=0;q<n;q++){const t=TY[(R()*TY.length)|0],zz=z0+1.6+q*(z1-z0-3)/Math.max(1,n-1);furn(band(k),t,x+2,Math.min(zz,z1-1.4),y,q%2?0:PI)}if(R()<.5)person(x+2+R(),-(z0+z1)/2,y,band(k),{stand:1})}
    bxN(gb(band(k),'timber',0x8a5a2e,false),x+1.3,x+2.5,y,y+2.2,14.9,15.1);bxN(gb(band(k),'timber',0x8a5a2e,false),x+1.3,x+2.5,y,y+2.2,18.9,19.1)}
   for(let x=F.x0+2;x<F.x1;x+=6)person(x+R()*2,-17,y,band(k),{});for(let x=-48;x<30;x+=4){inst(band(k),'lamp',x+2,y+FH-.95,-9.5,.9,.08,.9,0);inst(band(k),'lamp',x+2,y+FH-.95,-24.5,.9,.08,.9,0);inst(band(k),'lamp',x+2,y+FH-.95,-17,.5,.08,.5,0)}}
  for(let k=0;k<30;k++)person(-40+R()*68,-(4.8+R()*24),.15,band(0),{stand:R()<.5})}
 /* ---------------------------------------------------------------- the vaulted street: a shell of thin tiles 86 × 13 m, rising 7 → 12 m, skylights along its crown, brick piers to the yard, steel to the factory */
 function vault(){const A=VA,nx=A.x1-A.x0,m=26,th=.16,P=(x,t,o=0)=>{const y=A.h0+(A.h1-A.h0)*Math.sin(PI*t),z=A.z0+(A.z1-A.z0)*t;const dy=(A.h1-A.h0)*PI*Math.cos(PI*t),dz=A.z1-A.z0,L=Math.hypot(dy,dz);return W(x,y-o*dz/L*1,z+o*dy/L*1)};
  const L2=band(2),gT=C.tile.map(c=>gb(L2,'paint',c,false)),gU=[0xd59a74,0xcf9068,0xdaa27c,0xd2946e].map(c=>gb(L2,'paint',c,false)),gE=gb(L2,'paint',0xa9573b,true),gG=gb(L2,'glass',null,false,false),gS=gb(L2,'steel',0x3a3f45,false);
  const hole=(i,j)=>{const t=(j+.5)/m;return(i%10===4||i%10===5)&&Math.abs(t-.5)<.13};const sol=(i,j)=>i>=0&&i<nx&&j>=0&&j<m&&!hole(i,j);
  for(let i=0;i<nx;i++){const xa=A.x0+i,xb=xa+1;for(let j=0;j<m;j++){const t0=j/m,t1=(j+1)/m;if(hole(i,j)){if(j===Math.floor(m*.37)+1&&i%10===4){/* the skylight: a glass hood over two cells */const ta=.37,tb=.63;const a=P(xa,ta),b=P(xa+2,ta),c=P(xa+2,tb),d=P(xa,tb);[a,b,c,d].forEach(q=>q.y+=.45);quad(gG,a,b,c,d,V(0,1,0));for(const x of[xa,xa+2])quad(gG,P(x,ta),P(x,tb),V().copy(P(x,tb)).add(V(0,.45,0)),V().copy(P(x,ta)).add(V(0,.45,0)),V(x===xa?-1:1,0,0));beam(gS,a,b,V(0,1,0),.06,.06);beam(gS,d,c,V(0,1,0),.06,.06);beam(gS,V().addVectors(a,d).multiplyScalar(.5),V().addVectors(b,c).multiplyScalar(.5),V(0,1,0),.05,.05)}continue}
    const g=gT[(i*7+j*13+((i*j)%5))%gT.length],gu=gU[(i+j*3)%gU.length],nrm=P(xa,(t0+t1)/2,-1).sub(P(xa,(t0+t1)/2));
    quad(g,P(xa,t0),P(xb,t0),P(xb,t1),P(xa,t1),nrm);quad(gu,P(xa,t0,th),P(xb,t0,th),P(xb,t1,th),P(xa,t1,th),V().copy(nrm).negate());
    if(!sol(i-1,j))quad(gE,P(xa,t0),P(xa,t1),P(xa,t1,th),P(xa,t0,th),V(-1,0,0));if(!sol(i+1,j))quad(gE,P(xb,t0),P(xb,t1),P(xb,t1,th),P(xb,t0,th),V(1,0,0));
    if(!sol(i,j-1))quad(gE,P(xa,t0),P(xb,t0),P(xb,t0,th),P(xa,t0,th),V(0,0,1));if(!sol(i,j+1))quad(gE,P(xa,t1),P(xb,t1),P(xb,t1,th),P(xa,t1,th),V(0,0,-1))}}
  /* tile courses: thin lines of mortar every metre across the crown, on top */for(let i=0;i<=nx;i+=2)for(let j=0;j<m;j+=1){if(hole(Math.min(i,nx-1),j))continue;const a=P(A.x0+i,j/m),b=P(A.x0+i,(j+1)/m);a.y+=.012;b.y+=.012;beam(gb(L2,'paint',0xd9c29a,false),a,b,V(0,1,0),.05,.02)}
  /* the springing: a steel edge beam on brick piers to the yard; a steel beam on round columns to the factory, glass strip above */
  const gB=gb(band(0),'brick',null,true),gSt=gb(band(1),'steel',0x3a3f45,true);for(let x=A.x0;x<=A.x1;x+=x>=30?6:8){bxN(gB,x-.45,x+.45,0,A.h0-.2,A.z0-.45,A.z0+.45);bxN(gb(band(1),'stone',0xc9bfae,false),x-.55,x+.55,A.h0-.3,A.h0-.1,A.z0-.55,A.z0+.55);
   beam(gSt,W(x,0,A.z1),W(x,A.h0-.2,A.z1),V(1,0,0),.28,.28);beam(gb(band(1),'steel',0x3a3f45,false),W(x,A.h0+.05,A.z0+.3),W(x,A.h0+.05,A.z1-.3),V(0,1,0),.05,.05);for(const z of[A.z0+.3,A.z1-.3])inst(band(1),'steel',x,A.h0+.05,-z,.25,.25,.06,0,0x3a3f45)}
  bxN(gSt,A.x0,A.x1,A.h0-.2,A.h0+.25,A.z0-.25,A.z0+.25);bxN(gSt,A.x0,A.x1,A.h0-.2,A.h0+.2,A.z1-.2,A.z1+.2);
  /* the glass strip between the vault and the factory, letting light down its face */{const gg=gb(band(1),'glass',null,false,false);quad(gg,W(A.x0,A.h0+.2,A.z1),W(A.x1,A.h0+.2,A.z1),W(A.x1,A.h0+.8,FAC.z0),W(A.x0,A.h0+.8,FAC.z0),V(0,1,0));for(let x=A.x0;x<=A.x1;x+=1.6)beam(gb(band(1),'steel',0x3a3f45,false),W(x,A.h0+.25,A.z1),W(x,A.h0+.85,FAC.z0),V(0,1,0),.06,.1)}
  /* the floor of the street: granite setts, a drain down the middle */bxN(gb(band(0),'stone',0xc9bfae,false),A.x0,A.x1,0,.1,A.z0,FAC.z0);bxN(gb(band(0),'steel',0x5a5e63,false),A.x0,A.x1,.1,.11,-5.9,-5.6)}
 /* ---------------------------------------------------------------- the makers' market: 26 stalls in two rows, bunting, pendants, benches, people */
 function market(){const A=VA,L=band(0);let n=0;for(let x=A.x0+4;x<A.x1-3;x+=6.4){if(n%5!==2)furn(L,'stall',x,-1.6,.1,0);if(n%4!==1)furn(L,'stall',x+3.2,-9.4,.1,PI);person(x,1.6,.1,L,{stand:1,ry:PI});if(n%4!==1)person(x+3.2,10.3,.1,L,{stand:1,ry:0});n++}
  for(let k=0;k<52;k++)personN(A.x0+2+R()*(A.x1-A.x0-4),-4.3-R()*3.4,.1,L,{});for(let k=0;k<16;k++)personN(A.x0+2+R()*(A.x1-A.x0-4),1.8+R()*1.6,.1,L,{});
  /* bunting across between the piers */const fl=C.cloth.map(c=>gb(band(1),'paint',c,false));for(let x=A.x0+4;x<A.x1;x+=8){const a=W(x,5.4,A.z0),b=W(x,5.4,A.z1);for(let q=0;q<22;q++){const t=q/22,p=V().lerpVectors(a,b,t);p.y-=Math.sin(PI*t)*.8;quad(fl[q%fl.length],V(p.x-.22,p.y,p.z),V(p.x+.22,p.y,p.z),V(p.x,p.y-.45,p.z),V(p.x,p.y-.45,p.z),V(0,0,1))}beam(gb(band(1),'steel',0x2b2f36,false),a,b,V(0,1,0),.012,.012)}
  /* pendants from the crown */for(let x=A.x0+2;x<A.x1;x+=4){if(((x-A.x0)|0)%10>=4&&((x-A.x0)|0)%10<6)continue;inst(band(1),'steel',x,8.6,5.5,.012,6.6,.012,0,0x2b2f36);inst(band(1),'lamp',x,5.05,5.5,.2,.14,.2,0);lathe(gb(band(1),'paint',[0x3f7f8a,0xe9c25a,0xc4714a,0x2f6f7a][((x-VA.x0)/4|0)%4],false),x,5.0,5.5,[[.42,0],[.36,.22],[.22,.42],[.06,.52]],14);lathe(gb(band(1),'paint',0xf2efe8,false),x,5.0,5.5,[[.42,0],[.36,.22],[.22,.42],[.06,.52]].map(([r,h])=>[r*.96,h-.015]),14)}
  /* benches between the piers, pots of olives */for(let x=A.x0+2;x<A.x1-4;x+=8){bxN(gb(L,'timber',null,true),x+1,x+6,.1,.55,A.z0+.2,A.z0+.8);furn(L,'plant',x+7,A.z0+.6,.1,0)}}
 /* ---------------------------------------------------------------- kilns: openings for the bridges, the three old bottle kilns, the six new ones */
 function angD(a,b){let d=(a-b)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;return d}
 function faceIn(a){return Math.atan2(-Math.cos(a),Math.sin(a))}
 function kilnHoles(){const H=NEW.map(()=>[]);for(const [a,b] of BRIDGES){const A=NEW[a],B=NEW[b],an=Math.atan2(B.z-A.z,B.x-A.x);H[a].push(an);H[b].push(an+PI)}H[0].push(Math.atan2(TOW.z-NEW[0].z,TOW.x-NEW[0].x));return H}
 function atRing(cx,cz,a,r,y){const p=PN(cx,cz,a,r,y);return p}
 function spinWheel(par,x,zN,y){furn(par,'wheel',x,zN,y,0);const g=new T.Group();g.position.copy(W(x,y+.5,zN));par.add(g);const h=mesh(g,new T.CylinderGeometry(.22,.22,.05,20),'paint',{use:0xd9d4cb,shadow:false});const c=mesh(g,new T.CylinderGeometry(.09,.13,.18,12),'paint',{use:0xb8603f,shadow:false});c.position.set(.05,.11,0);const mk2=mesh(g,new T.BoxGeometry(.2,.012,.03),'paint',{use:0x6d4a33,shadow:false});mk2.position.set(.1,.028,0);ANIM.wheels.push(g)}
 function oldKiln(k,i){const th=.6,ys=[];for(let y=0;y<k.h-.01;y+=.6)ys.push(y);ys.push(k.h);const doors=i===0?[PI,-PI/2]:[PI],wins=i===0?[]:[0,PI/2,-PI/2,PI*.75],glazed=i>0;
  const hole=(a,y0,y1)=>{for(const ad of doors){const d=Math.abs(angD(a,ad));if(d<1.35/k.r&&y1<=3.01)return glazed?'g':'o';if(d<.7/k.r&&y1<=3.61)return glazed?'g':'o'}for(const aw of wins){const d=Math.abs(angD(a,aw));if(d<.5/k.r&&y0>=1.79&&y1<=3.01)return 'g'}return 0};
  shell({cx:k.x,cz:k.z,n:48,ys,th,prof:y=>okR(k,y),hole,a0:PI/48,grp:y=>gb(byY(y),'brick',null,false,true),grpIn:y=>gb(byY(y),'paint',y<6&&i>0?0xe9e1d3:0x5a4034,false,true),glass:y=>gb(byY(y),'glass',null,false,true)});
  for(let y=4;y<k.h*.64;y+=1.3)ringBeam(gb(byY(y),'steel',0x2b2f36,false,true),k.x,k.z,okR(k,y)+.05,y,48,.08,.16);annulus(gb(band(0),'stone',0x8f887d,false),k.x,k.z,okR(k,0)-.05,okR(k,0)+.35,.45,.45,40);
  annulus(gb(band(0),'tile',null,false),k.x,k.z,0,okR(k,0)-th,.15,.15,40);const L=band(0),ri=okR(k,0)-th;
  for(const ad of doors){const p=PN(k.x,k.z,ad,okR(k,0)+.8,.0);bxN(gb(L,'stone',0xa8a196,false),p.x-1.4,p.x+1.4,0,.12,-p.z-1.2,-p.z+1.2)}
  if(k.use==='workshop'){/* the old oven inside, firing again: brick drum and dome, six glowing firemouths, the flue up the neck */const gO=gb(L,'brick',null,true);tube(gO,k.x,k.z,2.8,.15,2.6,28);lathe(gO,k.x,2.6,-k.z,[[2.8,0],[2.6,.6],[2.1,1.1],[1.4,1.5],[.6,1.65],[.5,1.7]],28);
   annulus(gb(L,'steel',0x2b2f36,false),k.x,k.z,0,.55,4.3,.05,16);tube(gb(byY(10),'steel',0x2b2f36,false),k.x,k.z,.5,4.3,k.h+.6,14);
   const fm=new T.MeshStandardMaterial({color:0x2a1208,emissive:0xff5a14,emissiveIntensity:1.6,roughness:.9});ANIM.fire.push(fm);for(let q=0;q<6;q++){const a=q/6*TAU+.3,p=PN(k.x,k.z,a,2.83,.55);const m=new T.Mesh(new T.BoxGeometry(.62,.55,.08),fm);m.position.copy(p);m.rotation.y=a+PI/2;m.castShadow=false;L.add(m);const q2=PN(k.x,k.z,a,3.1,0);for(let s=0;s<4;s++)inst(L,'timber',q2.x+Math.cos(a)*.3*s,.25+(s%2)*.25,q2.z-Math.sin(a)*.3*s,.9,.18,.18,a+PI/2,null)}
   /* a ring of six wheels, wedging benches, shelves of pots drying, a mezzanine for the greenware */const AW=[PI*.35,PI*.62,PI*.85,PI*1.2,PI*1.75,PI*2.05];AW.forEach(a=>{const p=PN(k.x,k.z,a,4.9,0);spinWheel(L,p.x,-p.z,.15);personN(p.x+.6*Math.cos(a),-p.z+.6*Math.sin(a),.15,L,{sit:1,ry:faceIn(a)})});
   for(const a of[PI*1.4,PI*1.55,-PI*.1,PI*.15]){const p=PN(k.x,k.z,a,ri-.4,0);furn(L,'shelf',p.x,-p.z,.15,faceIn(a))}{const p=PN(k.x,k.z,PI*1.0,3.9,0);furn(L,'bench',p.x,-p.z,.15,faceIn(PI))}
   const L1=band(1);annulus(gb(L1,'timber',null,true),k.x,k.z,4.1,okR(k,4.2)-th,4.2,.25,40);tube(gb(L1,'balu',null,false),k.x,k.z,4.1,4.2,5.2,40);ringBeam(gb(L1,'steel',0x2b2f36,false),k.x,k.z,4.1,5.2,40,.05,.05);for(let q=0;q<12;q++){const a=q/12*TAU;beam(gb(L,'timber',null,false),PN(k.x,k.z,a,4.2,.15),PN(k.x,k.z,a,4.2,4),V(1,0,0),.16,.16);if(q%2){const p=PN(k.x,k.z,a+.25,5.2,4.2);furn(L1,'shelf',p.x,-p.z,4.2,faceIn(a+.25))}}
   for(let s=0;s<15;s++){const a=PI*1.45+s*.075,p=PN(k.x,k.z,a,5.3,.15+s*.27);inst(L,'timber',p.x,p.y,p.z,.9,.06,.3,a,null)}
   /* smoke over the neck */const sg=new T.IcosahedronGeometry(1,1);for(let q=0;q<12;q++){const mt=new T.MeshBasicMaterial({color:0xcfcac2,transparent:true,opacity:.3,depthWrite:false});const m=new T.Mesh(sg,mt);m.castShadow=false;m.userData.ph=q/12;m.position.copy(W(k.x,k.h+1,k.z));LD.add(m);ANIM.smoke.push({m,x:k.x,y:k.h+.8,z:-k.z})}}
  if(k.use==='lab'){/* the glaze lab: benches round the wall, a sinking island, a wall of test tiles, buckets */for(let q=0;q<7;q++){const a=q/7*TAU+.5;if(Math.abs(angD(a,PI))<.6)continue;const p=PN(k.x,k.z,a,ri-.6,0);furn(L,'bench',p.x,-p.z,.15,faceIn(a))}
   bxN(gb(L,'steel',0x8b95a0,true),k.x-1.6,k.x+1.6,.15,1,k.z-.6,k.z+.6);bxN(gb(L,'paint',0xf2efe8,false),k.x-1.7,k.x+1.7,1,1.06,k.z-.7,k.z+.7);
   {const a=0,p=PN(k.x,k.z,a,ri-.15,0);for(let r=0;r<9;r++)for(let c=0;c<14;c++)inst(L,'paint',p.x-.02,1.2+r*.18,p.z-1.2+c*.18,.03,.15,.15,0,C.pot[(r*5+c*3)%C.pot.length]^((r*c)&0x101010))}
   for(let q=0;q<10;q++){const a=PI*.6+q*.12,p=PN(k.x,k.z,a,3.2,0);inst(L,'paint',p.x,.4,p.z,.36,.5,.36,0,C.pot[q%C.pot.length])}for(let q=0;q<3;q++)personN(k.x-1+q,k.z+(q-1)*1.2,.15,L,{stand:1})}
  if(k.use==='gallery'){/* the kiln gallery: plinths in a ring, pots on wall shelves, a tall vessel at the centre under the neck, spots */for(let q=0;q<10;q++){const a=q/10*TAU+.3;if(Math.abs(angD(a,PI))<.5)continue;const p=PN(k.x,k.z,a,3.8,0);furn(L,'plinth',p.x,-p.z,.15,faceIn(a))}
   lathe(gb(L,'paint',0x3f7f8a,false),k.x,.15,-k.z,[[.4,0],[.9,.6],[1,1.4],[.7,2.2],[.35,2.7],[.45,2.9]],24);
   for(let q=0;q<16;q++){const a=q/16*TAU;if(Math.abs(angD(a,PI))<.4)continue;const p=PN(k.x,k.z,a,ri-.3,0);for(const y of[1.3,2.1])lathe(gb(L,'paint',C.pot[(q+y*3|0)%C.pot.length],false),p.x,y,p.z,POTS[q%POTS.length],10);inst(L,'timber',p.x,1.28,p.z,.6,.04,.35,a+PI/2,null);inst(L,'timber',p.x,2.08,p.z,.6,.04,.35,a+PI/2,null)}
   ringBeam(gb(L,'steel',0x2b2f36,false),k.x,k.z,3.2,4.2,24,.06,.06);for(let q=0;q<10;q++){const p=PN(k.x,k.z,q/10*TAU,3.2,4.05);inst(L,'lamp',p.x,p.y,p.z,.16,.22,.16,0)}for(let q=0;q<6;q++){const a=R()*TAU,p=PN(k.x,k.z,a,2.4,0);personN(p.x,-p.z,.15,L,{stand:1})}}}
 /* ---------------------------------------------------------------- the new kilns: brick corbelled round a spiral stair, CLT floors, four round studios a floor, slit windows, a glass oculus */
 function newKiln(k,idx){const H=nkH(k),th=.44,n=40,da=TAU/n,a0=0,ys=[];for(let y=0;y<k.f*FH-1e-6;y+=.55)ys.push(+y.toFixed(3));for(let q=0;q<=5;q++)ys.push(k.f*FH+q*(H-k.f*FH)/5);
  const ws=[];for(let f=0;f<k.f;f++){const s=new Set();for(let q=0;q<8;q++){const a=f*.39+idx*.7+q*TAU/8;s.add(((Math.round((a-a0)/da-.5)%n)+n)%n)}ws.push(s)}
  const door=k.z<-36?-PI/2:PI/2,br=KH[idx];
  const hole=(a,y0,y1,i,j)=>{if(y0>=k.f*FH-1e-3)return 0;for(const ab of br){if(Math.abs(angD(a,ab))<1.25/nkR(k,9)&&y0>=2*FH-1e-3&&y1<=2*FH+2.76)return 'o'}const f=Math.floor((y0+1e-3)/FH),yl=y0-f*FH;
   if(f===0&&Math.abs(angD(a,door))<1.1/k.r&&y1<=2.76)return 'g';if(ws[f]&&ws[f].has(i)&&yl>=1.09&&yl<3.29)return 'g';return 0};
  const brick=idx%2?'fbrick':'brick';
  shell({cx:k.x,cz:k.z,n,ys,th,prof:y=>nkR(k,y),hole,a0,grp:y=>gb(byY(Math.min(y,k.f*FH-.1)),brick,null,false,true),grpIn:y=>gb(byY(Math.min(y,k.f*FH-.1)),'paint',0xece6da,false,true),glass:y=>gb(byY(y),'glass',null,false,true)});
  /* window sills of glazed tile, the stone plinth, the oculus */for(let f=0;f<k.f;f++)for(const i of ws[f]){const a=a0+(i+.5)*da,y=f*FH+1.1;const p=PN(k.x,k.z,a,nkR(k,y)+.06,y-.05);inst(byY(y),'paint',p.x,p.y,p.z,.14,.1,(nkR(k,y)*da)*1.05,a,0x3f7f8a)}
  annulus(gb(band(0),'stone',0x8f887d,false),k.x,k.z,nkR(k,0)-.05,nkR(k,0)+.3,.4,.4,32);const rTop=nkR(k,H);annulus(gb(byY(H-.5),'glass',null,false,false),k.x,k.z,0,rTop-th+.05,H-.05,.05,20);ringBeam(gb(byY(H-.5),'steel',0x2b2f36,false),k.x,k.z,rTop-th/2,H+.05,20,.12,.12);
  {const p=PN(k.x,k.z,door,nkR(k,0)+1.4,0);bxN(gb(band(0),'stone',0xa8a196,false),p.x-1.3,p.x+1.3,0,.1,-p.z-1.3,-p.z+1.3);const q=PN(k.x,k.z,door,nkR(k,2.9)+.4,2.95);inst(band(0),'steel',q.x,q.y,q.z,1.8,.08,1,door+PI/2,0x2b2f36)}
  /* floors, stair, studios */const TT={print:['press','chest','bench'],wood:['bench','lathe','shelf'],textile:['loom','sew','shelf'],paint:['easel','easel','sofa'],jewel:['jbench','jbench','shelf'],glass:['wheel','kilnbox','shelf']}[k.t];
  const aw0=PI/4+idx*.3,gS=gb(band(0),'steel',0x2b2f36,false);beam(gS,W(k.x,0,k.z),W(k.x,(k.f-1)*FH+1.2,k.z),V(1,0,0),.2,.2);
  for(let f=0;f<k.f;f++){const y=f*FH+(f?0:.15),L=band(f),rin=Math.min(nkR(k,y),nkR(k,y+FH-.3))-th-.05;
   if(f===0)annulus(gb(L,'concrete',0xb4ada0,false),k.x,k.z,0,nkR(k,0)-th,.15,.15,32);else{annulus(gb(L,'timber',0xd8b27a,true),k.x,k.z,2.05,nkR(k,y)-th+.02,y,.3,32);tube(gb(L,'balu',null,false),k.x,k.z,2.05,y,y+1,24);ringBeam(gb(L,'steel',0x2b2f36,false),k.x,k.z,2.05,y+1,24,.05,.05)}
   if(f<k.f-1){const gT=gb(L,'timber',null,true),a00=idx*1.3+f*TAU*1/16;for(let s=0;s<16;s++){const a=a00+s*TAU/16*0.94,c=PN(k.x,k.z,a,1.05,y+s*.275+.14);cube(gT,c,1.7,.06,.42,a);if(s%2===0){const p0=PN(k.x,k.z,a,1.85,y+s*.275+.14),p1=PN(k.x,k.z,a+TAU/16*.94*2,1.85,y+(s+2)*.275+.14);beam(gS,V(p0.x,p0.y+1,p0.z),V(p1.x,p1.y+1,p1.z),V(0,1,0),.05,.05);beam(gS,p0,V(p0.x,p0.y+1,p0.z),V(1,0,0),.03,.03)}}}
   const top=f===k.f-1;if(f>0&&!top)for(let q=0;q<4;q++){const a=aw0+q*PI/2;beam(gb(L,'partition',null,false),PN(k.x,k.z,a,2.95,y+(FH-.3)/2),PN(k.x,k.z,a,rin,y+(FH-.3)/2),V(0,1,0),.12,FH-.3)}
   const rooms=top||f===0?[0,1,2,3,4,5]:[0,1,2,3];rooms.forEach(q=>{const am=top||f===0?aw0+q*TAU/6:aw0+q*PI/2+PI/4,rm=(2.9+rin)/2+.2;const items=f===0?['shelf','table','plant']:top?[TT[q%3],'sofa','plant',TT[(q+1)%3],'easel','shelf']:[TT[q%3],TT[(q+1)%3]];
    if(top||f===0){const it=items[q%items.length],p=PN(k.x,k.z,am,rm,y);if(it==='wheel'&&k.t==='glass')spinWheel(L,p.x,-p.z,y);else furn(L,it,p.x,-p.z,y,faceIn(am))}
    else for(let s=0;s<2;s++){const a=am+(s?.42:-.42)*(4.8/rm),p=PN(k.x,k.z,a,rm,y),it=items[s];if(it==='wheel'&&k.t==='glass')spinWheel(L,p.x,-p.z,y);else furn(L,it,p.x,-p.z,y,faceIn(a))}
    const lp=PN(k.x,k.z,am,rm,y+FH-.9);inst(L,'lamp',lp.x,lp.y,lp.z,.5,.12,.5,0)});
   if(R()<.85){const a=R()*TAU,p=PN(k.x,k.z,a,3.2,y);personN(p.x,-p.z,y,L,{stand:1})}}
  if(k.f>=5){/* a roof terrace ring round the oculus of the bigger kilns? no: the cone stays brick, a ladder hatch only */}}
 /* ---------------------------------------------------------------- the clay stack: six drums of glazed tile on a light well, 66 m; a glass lift in the well; terraces where the drums step in */
 function tower(){const T0=TOW,cx=T0.x,cz=T0.z,wr=T0.well,CO={x0:cx-2.3,x1:cx+2.3,z0:cz+2.9,z1:cz+6};
  TW.forEach((d,di)=>{
   for(let f=0;f<d.f;f++){const k=d.k0+f,y=k*FH,L=band(k),top=y+FH,rIn=d.r-.45;
    /* the slab: an annulus round the well, its edge banded in the drum's colour */annulus(gb(L,'concrete',null,true),cx,cz,wr,d.r,y+(k?0:.15),k?.35:.15,48);if(k)tube(gb(L,'paint',d.col,false),cx,cz,d.r+.01,y-.35,y,48);
    /* glass skin and its mullions; the fins of glazed terracotta, a floor at a time */tube(gb(L,'glass',null,false,true),cx,cz,rIn,y+(k?0:.15),top-.35,48);const nm=Math.round(TAU*rIn/1.6);for(let q=0;q<nm;q++){const p=PN(cx,cz,q/nm*TAU,rIn+.03,y+FH/2-.18);inst(L,'frame',p.x,p.y,p.z,.06,FH-.35,.08,q/nm*TAU)}
    const nf=Math.round(TAU*d.r/.48);for(let q=0;q<nf;q++){const a=q/nf*TAU,tw=(k%2?1:-1)*(q%2?1:-1)*1.1/d.r,am=a+tw/2,dp=.24+.2*(.5+.5*Math.sin(a*5+k*.9)),gg=gb(L,'paint',(q%5===0||q%5===3)?d.col2:d.col,false,true);beam(gg,PN(cx,cz,a,d.r+.12+dp/2,y),PN(cx,cz,a+tw,d.r+.12+dp/2,top-.36),V(Math.cos(am),0,-Math.sin(am)),.12,dp)}
    /* the light well: a glass balustrade, the core with stair and lifts */if(k)tube(gb(L,'balu',null,false),cx,cz,wr+.02,y,y+1.1,24);ringBeam(gb(L,'steel',0x2b2f36,false),cx,cz,wr+.02,y+1.1,24,.05,.05);
    const gC=gb(L,'concrete',0xb4ada0,true),y0=y+(k?0:.15),y1=top-.35;bxN(gC,CO.x0,CO.x1,y0,y1,CO.z1-.25,CO.z1);bxN(gC,CO.x0,CO.x0+.25,y0,y1,CO.z0,CO.z1);bxN(gC,CO.x1-.25,CO.x1,y0,y1,CO.z0,CO.z1);bxN(gC,CO.x0,CO.x0+.8,y0,y1,CO.z0,CO.z0+.25);bxN(gC,CO.x0+2,CO.x0+2.6,y0,y1,CO.z0,CO.z0+.25);bxN(gC,CO.x1-.6,CO.x1,y0,y1,CO.z0,CO.z0+.25);bxN(gC,CO.x0+.8,CO.x1-.6,y0+2.3,y1,CO.z0,CO.z0+.25);bxN(gC,cx-.1,cx+.1,y0,y1,CO.z0,CO.z1);
    {const gs=gb(L,'concrete',0x9d978c,false);for(let s=0;s<8;s++)bxN(gs,CO.x0+.3,cx-.2,y+s*.275,y+s*.275+.06,CO.z0+.4+s*.3,CO.z0+.7+s*.3);for(let s=0;s<8;s++)bxN(gs,CO.x0+.3,cx-.2,y+2.2+s*.275,y+2.2+s*.275+.06,CO.z1-.6-s*.3,CO.z1-.3-s*.3);bxN(gb(L,'steel',0x8b95a0,false),cx+.4,CO.x1-.5,y0,y0+2.3,CO.z0+.5,CO.z1-.5)}
    /* studios: wedge rooms between radial walls, furnished */const nr=d.r>=9.5?7:4,ac=PI/2,sp=.82,arc=TAU-2*sp;const walls=[];for(let q=0;q<=nr;q++)walls.push(ac+sp+q*arc/nr);
    if(k>0){for(const a of walls)beam(gb(L,'partition',null,false),PN(cx,cz,a,4.3,y+(FH-.35)/2),PN(cx,cz,a,rIn-.08,y+(FH-.35)/2),V(0,1,0),.12,FH-.35);
     for(let q=0;q<nr;q++){const am=walls[q]+arc/nr/2,rm=(4.3+rIn)/2,items=[['desk','shelf','easel'],['bench','shelf','plant'],['sofa','easel','desk'],['loom','sew','plant'],['table','shelf','easel'],['jbench','desk','plant']][(q+k)%6];
      items.forEach((it,s)=>{const a=am+(s-1)*.55*(arc/nr)/1.2,r2=s===1?rIn-.9:rm;const p=PN(cx,cz,a,r2,y);furn(L,it,p.x,-p.z,y,faceIn(a))});const lp=PN(cx,cz,am,rm,y+FH-.75);inst(L,'lamp',lp.x,lp.y,lp.z,.6,.1,.6,0);if(R()<.6){const p=PN(cx,cz,am,rm+.6,y);personN(p.x,-p.z,y,L,{stand:1})}}}}
   /* where the next drum steps in, a terrace ring; where it steps out, a soffit in its colour */const nx=TW[di+1],ty=d.y1;if(nx){const L=band(d.k0+d.f);if(nx.r<d.r){annulus(gb(L,'concrete',null,true),cx,cz,nx.r,d.r,ty,.35,48);tube(gb(L,'paint',d.col,false),cx,cz,d.r+.01,ty-.35,ty,48);annulus(gb(L,'timber',0x8a5a2e,true),cx,cz,nx.r+.4,d.r,ty+.06,.06,48);tube(gb(L,'balu',null,false),cx,cz,d.r-.05,ty,ty+1.15,48);ringBeam(gb(L,'steel',0x2b2f36,false),cx,cz,d.r-.05,ty+1.15,48,.06,.06);
     const np=Math.round(TAU*(d.r-.9)/3.2);for(let q=0;q<np;q++){const a=q/np*TAU+.2,p=PN(cx,cz,a,d.r-.75,ty);inst(L,'paint',p.x,ty+.35,p.z,1.6,.6,.7,a+PI/2,0x6d655a);inst(L,'canopy',p.x,ty+1.05,p.z,.8,.6,.8,0,0x4f7e40);if(q%3===0){const b=PN(cx,cz,a+.12,(nx.r+d.r)/2+.2,ty);inst(L,'timber',b.x,ty+.45,b.z,1.6,.08,.45,a+.12+PI/2,null)}}
     for(let q=0;q<Math.round(d.r-nx.r);q++){const a=R()*TAU,p=PN(cx,cz,a,(nx.r+d.r)/2,ty);personN(p.x,-p.z,ty,L,{stand:R()<.5})}}else annulus(gb(L,'paint',d.col,false),cx,cz,d.r,nx.r,ty-.36,.02,48)}});
  /* the roof of the stack: a green roof, a timber pavilion, the dome over the well */{const d=TW[TW.length-1],y=TOWH,L=band(15);annulus(gb(L,'concrete',null,true),cx,cz,wr,d.r,y,.35,48);tube(gb(L,'paint',d.col,false),cx,cz,d.r+.01,y-.35,y,48);annulus(gb(L,'lawn',null,false),cx,cz,wr+1.2,d.r-1.2,y+.15,.15,40);tube(gb(L,'balu',null,false),cx,cz,d.r-.05,y,y+1.15,48);
   lathe(gb(L,'glass',null,false,false),cx,y,-cz,[[wr+.4,0],[wr+.2,.8],[wr-.6,1.6],[.2,2]],20);const gT=gb(L,'timber',null,true);for(let q=0;q<8;q++){const a=-PI/2-.9+q*.26;beam(gT,PN(cx,cz,a,d.r-1.6,y),PN(cx,cz,a,d.r-1.6,y+2.8),V(1,0,0),.16,.16);beam(gT,PN(cx,cz,a,wr+1.6,y),PN(cx,cz,a,wr+1.6,y+2.8),V(1,0,0),.16,.16);beam(gT,PN(cx,cz,a,wr+1.4,y+2.9),PN(cx,cz,a,d.r-1.4,y+2.9),V(0,1,0),.12,.25)}
   for(let q=0;q<4;q++){const a=-PI/2-.7+q*.4,p=PN(cx,cz,a,(wr+d.r)/2,y+.15);furn(L,'table',p.x,-p.z,y+.15,a)}for(let q=0;q<6;q++){const a=R()*TAU,p=PN(cx,cz,a,(wr+d.r)/2,y+.15);personN(p.x,-p.z,y+.15,L,{})}
   bxN(gb(L,'concrete',0xb4ada0,true),CO.x0,CO.x1,y,y+3,CO.z0,CO.z1)}
  /* the glass lift in the well, on two steel rails */{const gR=gb(M.L.building,'steel',0x2b2f36,false);for(const dx of[-.95,.95])bxN(gR,cx+dx-.06,cx+dx+.06,0,TOWH+2,cz-.06,cz+.06);const g=new T.Group();g.position.copy(W(cx,.15,cz));M.L.building.add(g);
   mesh(g,new T.BoxGeometry(1.5,2.4,1.5),'glass',{shadow:false}).position.y=1.2;const fr=mesh(g,new T.BoxGeometry(1.6,.12,1.6),'steel',{use:'c:0x2b2f36',shadow:false});fr.position.y=.06;const fr2=mesh(g,new T.BoxGeometry(1.6,.12,1.6),'steel',{use:'c:0x2b2f36',shadow:false});fr2.position.y=2.4;ANIM.lift=g}
  /* the café on the quay at the foot of the stack */{const L=band(0);bxN(gb(L,'timber',null,true),cx-3,cx+3,.15,1.1,cz-8.6,cz-7.7);for(let q=0;q<7;q++){const a=-PI/2+(q-3)*.62,p=PN(cx,cz,a,5.4,0);furn(L,'table',p.x,-p.z,.15,a)}
   for(let q=0;q<10;q++){const a=PI*.62+q*PI*.055,p=PN(cx,cz,a,12.8,0);asset('cafe_set',p.x,.07,p.z,a,1,0x2b2f36,LD);inst(LD,'steel',p.x,1.2,p.z,.05,2.4,.05,0,0x2b2f36);inst(LD,'fabric',p.x,2.4,p.z,2.4,.06,2.4,a,0xf2efe8);person(p.x+.6,p.z,.07,LD,{sit:1})}}}
 /* ---------------------------------------------------------------- the bridges between the kilns at +8.8: steel decks, oak treads, Warren trusses for parapets, mesh between */
 function bridges(){const y=2*FH,L=band(2);for(const [a,b] of BRIDGES){const A=NEW[a],B=NEW[b],dx=B.x-A.x,dz=B.z-A.z,l=Math.hypot(dx,dz),ux=dx/l,uz=dz/l,rA=nkR(A,y+1)-.4,rB=nkR(B,y+1)-.4,sA=[A.x+ux*rA,A.z+uz*rA],sB=[B.x-ux*rB,B.z-uz*rB],nx=-uz,nz=ux,len=Math.hypot(sB[0]-sA[0],sB[1]-sA[1]);
   const gS=gb(L,'steel',0x3a3f45,true),gT=gb(L,'timber',null,false),gM=gb(L,'balu',null,false);beam(gS,W(sA[0],y-.2,sA[1]),W(sB[0],y-.2,sB[1]),V(0,1,0),2.3,.34);beam(gT,W(sA[0],y+.01,sA[1]),W(sB[0],y+.01,sB[1]),V(0,1,0),2.1,.04);
   for(const s of[-1,1]){const o=1.15*s,P=(t,yy)=>W(sA[0]+(sB[0]-sA[0])*t+nx*o,yy,sA[1]+(sB[1]-sA[1])*t+nz*o);beam(gS,P(0,y-.32),P(1,y-.32),V(0,1,0),.12,.18);beam(gS,P(0,y+1.1),P(1,y+1.1),V(0,1,0),.1,.08);const nn=Math.max(2,Math.round(len/1.6));for(let q=0;q<=nn;q++){beam(gS,P(q/nn,y-.3),P(q/nn,y+1.1),V(nx,0,-nz),.06,.06);if(q<nn)beam(gS,P(q/nn,q%2?y+1.1:y-.3),P((q+1)/nn,q%2?y-.3:y+1.1),V(nx,0,-nz),.05,.05)}
    quad(gM,P(0,y+.05),P(1,y+.05),P(1,y+1.05),P(0,y+1.05),V(nx*s,0,-nz*s))}
   for(let q=0;q<Math.floor(len/5);q++){const t=(q+.5)/Math.floor(len/5);personN(sA[0]+(sB[0]-sA[0])*t+(R()-.5),sA[1]+(sB[1]-sA[1])*t+(R()-.5),y+.05,L,{ry:Math.atan2(ux,-uz)})}}}
 /* ---------------------------------------------------------------- the old quay crane, kept, painted red again, slewing slowly */
 function crane(){const c=CRANE,g0=gb(band(0),'paint',0xc4532f,true);for(const x of[c.x-4,c.x+4])for(const zN of[c.z-1.5,c.z+1.5]){beam(g0,W(x,.1,zN),W(x+(c.x-x)*.12,9,zN+(c.z-zN)*.12),V(1,0,0),.55,.55);inst(band(0),'steel',x,.35,-zN,1.2,.5,.9,0,0x2b2f36)}
  bxN(g0,c.x-4.2,c.x+4.2,9,10,c.z-1.9,c.z+1.9);for(const zN of[c.z-1.5,c.z+1.5]){beam(g0,W(c.x-4,1.5,zN),W(c.x+3.5,8.5,zN),V(0,0,1),.2,.2);beam(g0,W(c.x+4,1.5,zN),W(c.x-3.5,8.5,zN),V(0,0,1),.2,.2)}
  const G=new T.Group();G.position.copy(W(c.x,10,c.z));M.L.land.add(G);const gR=Geo(),gD=Geo(),gGl=Geo(),gW=Geo(),gC=Geo();
  {const t=new T.CylinderGeometry(2.6,2.6,.5,24);const m=mesh(G,t,'steel',{use:'c:0x2b2f36',shadow:false});m.position.y=.25}
  bx(gR,-2.2,2.2,.5,4.4,-3.6,1);bx(gW,-2.3,2.3,4.4,4.6,-3.7,1.1);for(let x=-1.8;x<1.8;x+=.9)bx(gGl,x,x+.6,2.6,3.4,-3.62,-3.6);bx(gR,-1.2,1.2,2.2,4.8,1,3);bx(gGl,-1.1,1.1,2.9,4.6,2.98,3.02);bx(gGl,1.18,1.22,2.9,4.6,1.2,2.9);bx(gGl,-1.22,-1.18,2.9,4.6,1.2,2.9);bx(gC,-1.8,1.8,1,3.4,-5.2,-3.6);
  const ap=V(0,12.5,-1);for(const x of[-1.6,1.6]){beam(gR,V(x,4.5,1),ap,V(0,0,1),.32,.32);beam(gR,V(x,4.5,-3.4),ap,V(0,0,1),.28,.28)}
  const th=18*D2R,J=26,p0=V(0,3,2.6),tip=V(0,3+J*Math.sin(th),2.6+J*Math.cos(th));const cord=(sx,sy,t)=>{const w=.75*(1-t*.7),h=.75*(1-t*.7);return V(sx*w,p0.y+(tip.y-p0.y)*t+sy*h,p0.z+(tip.z-p0.z)*t)};
  for(const sx of[-1,1])for(const sy of[-1,1])beam(gR,cord(sx,sy,0),cord(sx,sy,1),V(0,1,0),.16,.16);for(let q=0;q<13;q++){const t0=q/13,t1=(q+1)/13;for(const sx of[-1,1]){beam(gR,cord(sx,-1,t0),cord(sx,1,t1),V(1,0,0),.08,.08);beam(gR,cord(sx,-1,t0),cord(sx,1,t0),V(1,0,0),.08,.08)}beam(gR,cord(-1,1,t0),cord(1,1,t0),V(0,1,0),.07,.07);beam(gR,cord(-1,-1,t0),cord(1,-1,t1),V(0,1,0),.07,.07)}
  beam(gD,ap,tip,V(1,0,0),.05,.05);beam(gD,ap,V(0,4.5,-5),V(1,0,0),.05,.05);{const H=new T.Group();H.position.copy(tip);G.add(H);const cb=mesh(H,new T.BoxGeometry(.05,1,.05),'steel',{use:'c:0x2b2f36',shadow:false});const hk=new T.Group();H.add(hk);const hg=Geo(),hr=Geo(),ht=Geo(),hw=Geo();bx(hg,-.35,.35,-.9,0,-.3,.3);bx(hr,-.4,.4,-.95,-.75,-.4,.4);for(const s of[-1,1]){beam(hg,V(0,-.95,0),V(s*.9,-1.9,.6),V(0,0,1),.03,.03);beam(hg,V(0,-.95,0),V(s*.9,-1.9,-.6),V(0,0,1),.03,.03)}bx(hw,-1.05,1.05,-2.1,-1.95,-.75,.75);for(let q=0;q<4;q++)bx(ht,-.95,.95,-1.95+q*.12,-1.84+q*.12,-.65,.65);for(const [g,role,use] of[[hg,'steel','c:0x2b2f36'],[hr,'paint',0xc4532f],[ht,'paint',0xb8603f],[hw,'timber',null]]){const m=emit(hk,g,role,{use,edge:false});if(m)m.castShadow=false}ANIM.hoist={cb,hk}}
  for(const [g,role,use] of[[gR,'paint',0xc4532f],[gD,'steel','c:0x2b2f36'],[gGl,'glass',undefined],[gW,'paint',0xf2efe8],[gC,'paint',0x8d8a84]]){const m=emit(G,g,role,{use,edge:role==='paint'&&use===0xc4532f});if(m)m.castShadow=false}
  ANIM.crane=G}
 /* ---------------------------------------------------------------- what moves: a yellow water taxi round the harbour, the tram along the street */
 function movers(){if(M.noCtx)return;{const G=new T.Group();M.L.context.add(G);const gY=Geo(),gK=Geo(),gG=Geo(),gW=Geo();bx(gY,-4.2,3.4,-.5,.9,-1.3,1.3);cube(gY,V(4.1,.25,0),1.6,1.3,1.5,0);bx(gK,-4.25,4.8,.55,.75,-1.34,1.34);bx(gG,-2.2,2.2,.9,2.1,-1.1,1.1);bx(gW,-2.4,2.4,2.1,2.25,-1.2,1.2);bx(gY,-4.2,-3.6,.9,1.6,-1.2,1.2);
   for(const [g,role,use] of[[gY,'paint',0xf2c12e],[gK,'paint',0x2b2f36],[gG,'glass',undefined],[gW,'paint',0xf2efe8]]){const m=emit(G,g,role,{use,edge:false});if(m)m.castShadow=false}G.position.set(0,WL,64);ANIM.taxi=G}
  {const G=new T.Group();M.L.context.add(G);const gB=Geo(),gR2=Geo(),gG=Geo(),gD=Geo();for(let s=0;s<3;s++){const x0=-15+s*10.1;bx(gB,x0,x0+9.9,.45,3.1,-1.3,1.3);bx(gR2,x0-.01,x0+9.91,.45,1.05,-1.32,1.32);bx(gG,x0+.4,x0+9.5,1.45,2.6,-1.33,1.33)}bx(gB,14.9,15.6,.6,2.9,-1.1,1.1);bx(gB,-15.6,-14.9,.6,2.9,-1.1,1.1);for(const x of[-10,0,10])bx(gD,x-1.6,x+1.6,3.1,3.45,-.7,.7);beam(gD,V(0,3.45,0),V(1.4,4.6,0),V(0,0,1),.06,.06);beam(gD,V(1.4,4.6,0),V(0,5.75,0),V(0,0,1),.06,.06);bx(gD,-.8,.8,5.7,5.8,-.1,.1);for(let x=-14;x<15;x+=7)bx(gD,x-.9,x+.9,.15,.55,-1.1,1.1);
   for(const [g,role,use] of[[gB,'paint',0xf2f2ee],[gR2,'paint',0xc4532f],[gG,'glass',undefined],[gD,'steel','c:0x2b2f36']]){const m=emit(G,g,role,{use,edge:false});if(m)m.castShadow=false}G.position.set(-40,.08,-38.7);ANIM.tram=G}}
 /* ---------------------------------------------------------------- details in the yard: the log store for the wood kiln, big pots, lamps, benches, trees, bikes, people */
 function refine(){const L=band(0);{const x0=50,z0=-12;bxN(gb(L,'timber',null,true),x0,x0+8,2.6,2.8,z0-3,z0);for(const [x,z] of[[x0,z0-3],[x0+8,z0-3],[x0,z0],[x0+8,z0]])bxN(gb(L,'timber',null,false),x-.1,x+.1,0,2.6,z-.1,z+.1);for(let r=0;r<5;r++)for(let q=0;q<14;q++)inst(L,'timber',x0+.5+q*.52,.2+r*.36,-(z0-1.5),.42,.36,2.6,0,(r+q)%3?null:0x8a5a2e)}
  for(const [x,zN,s] of[[34,-8,1.6],[36.5,-9.5,1.2],[52,-4,1.4],[-46,-38.6,1.3],[-44,-40,1],[10,-16,1.5]]){lathe(gb(L,'paint',C.pot[(((x*3)|0)%9+9)%9],false),x,.07,-zN,POTS[(((x|0)%5)+5)%5].map(([r,h])=>[r*s*3,h*s*3]),16)}
  const TR=[[-28,-14.5],[-10,-14.6],[12,-14.8],[38,-14],[8,-41],[-20,-41],[32,-38],[52,-34],[66,-28],[-48,-15],[-68,-14],[70,-4],[-66,-2]];TR.forEach(([x,zN],q)=>{asset(q%2?'tree_lime':'tree_plane',x,.07,-zN,R()*6,.95,0x4f7e40,LD);bxN(gb(G0,'stone',0x8f887d,false),x-1.3,x+1.3,.07,.25,zN-1.3,zN+1.3);asset('bench_backless',x+2.2,.07,-zN,PI/2,1,0xb37b4a,LD)});
  for(const [x,zN] of[[-30,-25],[-10,-28],[8,-26],[28,-30],[40,-16],[-40,-34],[56,-24],[-20,-14],[20,-14]])asset('lamp_park',x,.07,-zN,0,1,0x2b2f36,LD);
  for(let x=-12;x<0;x+=.8)asset('bicycle',x,.07,15.6,0,1,pick([0x2b2f36,0x8a3a2a,0x2f5f8d]),LD);for(let x=40;x<50;x+=.8)asset('bicycle',x,.07,13.6,0,1,pick([0x2b2f36,0x8a3a2a,0x3f5e3c]),LD);
  const free2=(x,zN)=>{if(zN>-12.5)return false;for(const k of NEW)if(Math.hypot(x-k.x,zN-k.z)<k.r*1.15+.8)return false;for(const k of OLD)if(Math.hypot(x-k.x,zN-k.z)<k.r*1.12+.8)return false;if(Math.hypot(x-TOW.x,zN-TOW.z)<11.5)return false;return true};
  let n=0;for(let q=0;q<400&&n<75;q++){const x=-72+R()*144,zN=-43.5+R()*31;if(free2(x,zN)){personN(x,zN,.07,LD,{});n++}}
  for(let q=0;q<18;q++){const x=-28+q*2.6+R(),zN=QUAY-1.2-(q%3)*.72;personN(x,zN,-(q%3)*.26,LD,{sit:1,ry:0})}}
 /* ---------------------------------------------------------------- detail pass 2: lettering, vault ribs and glazed ends, factory sash and cornice, kiln bands and caps, the stack's crown, the yard's fire pit, the taxi pontoon */
 function letters(par,str,O,u,h,col,nrm){const F={K:"#...#|#..#.|#.#..|##...|#.#..|#..#.|#...#",I:".###.|..#..|..#..|..#..|..#..|..#..|.###.",L:"#....|#....|#....|#....|#....|#....|#####",N:"#...#|##..#|#.#.#|#..##|#...#|#...#|#...#",S:".####|#....|#....|.###.|....#|....#|####.",T:"#####|..#..|..#..|..#..|..#..|..#..|..#..",U:"#...#|#...#|#...#|#...#|#...#|#...#|.###.",D:"####.|#...#|#...#|#...#|#...#|#...#|####.",O:".###.|#...#|#...#|#...#|#...#|#...#|.###.",M:"#...#|##.##|#.#.#|#.#.#|#...#|#...#|#...#",A:".###.|#...#|#...#|#####|#...#|#...#|#...#",E:"#####|#....|#....|####.|#....|#....|#####",R:"####.|#...#|#...#|####.|#.#..|#..#.|#...#",C:".###.|#...#|#....|#....|#....|#...#|.###.",Y:"#...#|#...#|.#.#.|..#..|..#..|..#..|..#..",B:"####.|#...#|#...#|####.|#...#|#...#|####.",F:"#####|#....|#....|####.|#....|#....|#....","1":"..#..|.##..|..#..|..#..|..#..|..#..|.###.","9":".###.|#...#|#...#|.####|....#|...#.|.##..","3":"####.|....#|....#|.###.|....#|....#|####.","8":".###.|#...#|#...#|.###.|#...#|#...#|.###."};
  const p=h/7,g=gb(par,'paint',col,false);let cx=0;for(const ch of str){const gl=F[ch];if(gl){gl.split('|').forEach((row,r)=>{let s=-1;for(let c=0;c<=5;c++){const on=row[c]==='#';if(on&&s<0)s=c;if(!on&&s>=0){const a=V().copy(O).addScaledVector(u,(cx+s)*p),b=V().copy(O).addScaledVector(u,(cx+c)*p);const y=(6-r)*p;a.y+=y+p/2;b.y+=y+p/2;a.addScaledVector(nrm,.05);b.addScaledVector(nrm,.05);beam(g,a,b,nrm,p*.98,.08);s=-1}}})}cx+=6}}
 function refine2(){const L0=band(0);
  /* lettering: the factory's name over the loading dock, its year on the west gable, the market's name hung at the vault's west mouth */
  letters(band(0),'KILN STUDIOS',W(-7.5,5.75,DOCK.z1+1.45),V(-1,0,0),1.05,0xf2efe8,V(0,0,-1));
  letters(band(2),'1938',W(FAC.x0-.3,12.35,15.2),V(0,0,1),.75,0xe9e4da,V(-1,0,0));
  {const x=VA.x0-.4;bxN(gb(band(1),'steel',0x2b2f36,false),x-.05,x+.05,5.1,6.3,-10,-1.2);for(const zN of[-9.8,-1.4])bxN(gb(band(1),'steel',0x2b2f36,false),x-.03,x+.03,6.3,9.6,zN-.03,zN+.03);letters(band(1),'MAKERS MARKET',W(x,5.25,-1.6),V(0,0,1),.95,0xe9c25a,V(-1,0,0))}
  /* the vault: brick ribs under each pier, glazed tympana at both mouths, mortar courses on the underside */
  {const A=VA,th=.16,P=(x,t,o=0)=>{const y=A.h0+(A.h1-A.h0)*Math.sin(PI*t),z=A.z0+(A.z1-A.z0)*t;const dy=(A.h1-A.h0)*PI*Math.cos(PI*t),dz=A.z1-A.z0,Lq=Math.hypot(dy,dz);return W(x,y-o*dz/Lq,z+o*dy/Lq)},L2=band(2),gR=gb(L2,'brick',null,true);
   for(let x=A.x0+8;x<A.x1-1;x+=8)for(let j=0;j<26;j++)beam(gR,P(x,j/26,th+.2),P(x,(j+1)/26,th+.2),V(0,1,0),.5,.4);
   for(let i=0;i<=A.x1-A.x0;i++)for(let j=0;j<26;j+=2){const a=P(A.x0+i,j/26,th+.012),b=P(A.x0+i,(j+2)/26,th+.012);beam(gb(L2,'paint',0xe9d2b4,false),a,b,V(0,-1,0),.035,.01)}
   for(const x of[A.x0,A.x1]){const gG=gb(L2,'glass',null,false,false),gS=gb(L2,'steel',0x2b2f36,false),s=x<0?-1:1;for(let z=A.z0+.3;z<A.z1-.3;z+=1.3){const z2=Math.min(z+1.3,A.z1-.3),t0=(z-A.z0)/(A.z1-A.z0),t1=(z2-A.z0)/(A.z1-A.z0),y0=A.h0+(A.h1-A.h0)*Math.sin(PI*t0)-.1,y1=A.h0+(A.h1-A.h0)*Math.sin(PI*t1)-.1;quad(gG,W(x,4.6,z),W(x,4.6,z2),W(x,y1,z2),W(x,y0,z),V(s,0,0));beam(gS,W(x,4.5,z),W(x,y0,z),V(s,0,0),.08,.12)}beam(gS,W(x,4.5,A.z0),W(x,4.5,A.z1),V(0,1,0),.1,.2)}}
  /* the factory: steel sash bars, a concrete cornice, zinc downpipes, brick pilasters on the gables, the main door's canopy and a lit blade sign */
  {const F=FAC;for(let k=0;k<F.f;k++)for(let x=F.x0;x<F.x1;x+=8)for(const [z,s] of[[F.z0,-1],[F.z1,1]]){if(k===0)continue;for(const yy of[1.65,3.15])inst(band(k),'frame',x+4,k*FH+yy,-(z+s*.02),7.4,.04,.06,0)}
   for(const [z0,z1] of[[F.z0-.45,F.z1+.45]]){bxN(gb(band(2),'concrete',null,true),F.x0-.45,F.x1+.45,3*FH-.08,3*FH+.18,z0,z0+.5);bxN(gb(band(2),'concrete',null,true),F.x0-.45,F.x1+.45,3*FH-.08,3*FH+.18,z1-.5,z1)}
   for(let x=F.x0;x<=F.x1;x+=8){inst(band(1),'zinc',x+.45,3*FH/2,-(F.z1+.16),.16,3*FH,.16,0,null);inst(band(1),'zinc',x+.45,3*FH-.6,-(F.z1+.16),.4,.3,.3,0,null)}
   for(const [x,s] of[[F.x0,-1],[F.x1,1]])for(const z of[4,10.5,17,23.5,30])bxN(gb(band(1),'brick',null,true,true),Math.min(x,x+s*.55),Math.max(x,x+s*.55),.15,3*FH+.2,z-.4,z+.4);
   {const g=gb(band(0),'steel',0x2b2f36,true);bxN(g,1.6,10.4,3.9,4.1,F.z1,F.z1+2.8);bxN(gb(band(0),'glass',null,false,false),1.9,10.1,4.1,4.14,F.z1+.2,F.z1+2.6);for(const x of[2.2,9.8])beam(g,W(x,4.1,F.z1+2.7),W(x,7,F.z1+.1),V(1,0,0),.06,.06);
    bxN(gb(band(1),'steel',0x2b2f36,false),-.1,.1,4.6,11.8,F.z1+.2,F.z1+1.4);for(let q=0;q<4;q++){const ch='KILN'[q];letters(band(1),ch,W(.12,10.6-q*1.6,F.z1+1.25),V(0,0,1),1.2,0xe9c25a,V(1,0,0));letters(band(1),ch,W(-.12,10.6-q*1.6,F.z1+.35),V(0,0,-1),1.2,0xe9c25a,V(-1,0,0))}}}
  /* the new kilns: glazed bands at every floor, steel portals at the bridge doors, a zinc lantern over each oculus, their letters over the doors, uplights */
  NEW.forEach((k,idx)=>{const H=nkH(k),gc=[0x3f7f8a,0xe9c25a,0x2f6f7a,0xc4532f,0x5a95a0,0xd9ac3e][idx];for(let f=1;f<=k.f;f++){const y=f*FH;ringBeam(gb(byY(y-.2),'paint',gc,false,true),k.x,k.z,nkR(k,y)+.03,y-.12,40,.12,.3)}
   for(const ab of KH[idx]){const r=nkR(k,9.9)+.05,hw=1.25/nkR(k,9);const gS=gb(band(2),'steel',0x2b2f36,true);for(const s of[-1,1]){const p=PN(k.x,k.z,ab+s*hw,r,2*FH);beam(gS,p,V(p.x,2*FH+2.8,p.z),V(1,0,0),.18,.18)}beam(gS,PN(k.x,k.z,ab-hw,r,2*FH+2.85),PN(k.x,k.z,ab+hw,r,2*FH+2.85),V(0,1,0),.18,.22)}
   {const rT=nkR(k,H),L=byY(H-.5),gZ=gb(L,'zinc',null,true);for(let q=0;q<6;q++){const a=q/6*TAU;beam(gb(L,'steel',0x2b2f36,false),PN(k.x,k.z,a,rT*.55,H),PN(k.x,k.z,a,rT*.55,H+1.1),V(1,0,0),.07,.07)}lathe(gZ,k.x,H+1.05,-k.z,[[rT*.95,0],[rT*.8,.35],[rT*.3,.75],[.12,.95],[.12,1.4]],18)}
   {const door=k.z<-36?-PI/2:PI/2,p=PN(k.x,k.z,door,nkR(k,3.4)+.12,3.35),u=V(-Math.sin(door),0,-Math.cos(door)).negate(),nr=V(Math.cos(door),0,-Math.sin(door));letters(band(0),'ABCDEF'[idx],V().copy(p).addScaledVector(u,-.25),u,.6,gc,nr)}
   for(let q=0;q<4;q++){const a=q/4*TAU+.4,p=PN(k.x,k.z,a,nkR(k,0)+.5,.1);inst(band(0),'lamp',p.x,.2,p.z,.18,.12,.18,0)}});
  /* the old kilns: iron crowns at the necks, plaques by the doors */OLD.forEach((k,i)=>{ringBeam(gb(byY(k.h-1),'steel',0x2b2f36,false,true),k.x,k.z,okR(k,k.h)+.06,k.h-.2,32,.14,.4);ringBeam(gb(byY(k.h-1),'steel',0x2b2f36,false,true),k.x,k.z,okR(k,k.h-1.4)+.06,k.h-1.4,32,.1,.2);const p=PN(k.x,k.z,PI+.42,okR(k,1.6)+.05,1.6);inst(band(0),'paint',p.x,p.y,p.z,.04,.5,.7,PI,0xc9a46a)});
  /* the clay stack: rails top and bottom of every fin run, a crown of fins over the roof, lights under the cantilevers */{const cx=TOW.x,cz=TOW.z;TW.forEach(d=>{for(let f=0;f<d.f;f++){const k=d.k0+f,y=k*FH;ringBeam(gb(band(k),'steel',0x5a5e63,false,true),cx,cz,d.r+.22,y+.08,48,.1,.08);ringBeam(gb(band(k),'steel',0x5a5e63,false,true),cx,cz,d.r+.22,y+FH-.42,48,.1,.08)}});
   const d=TW[TW.length-1],L=band(15),nf=Math.round(TAU*d.r/.48);for(let q=0;q<nf;q+=2){const a=q/nf*TAU,h=3.2+1.4*Math.sin(a*3)**2;beam(gb(L,'paint',q%4?d.col:d.col2,false),PN(cx,cz,a,d.r+.22,TOWH),PN(cx,cz,a,d.r+.22,TOWH+h),V(Math.cos(a),0,-Math.sin(a)),.13,.34)}ringBeam(gb(L,'steel',0x2b2f36,false),cx,cz,d.r+.22,TOWH+3.1,48,.08,.08);
   for(let i=0;i<TW.length-1;i++){const a=TW[i],b=TW[i+1];if(b.r>a.r)for(let q=0;q<16;q++){const p=PN(cx,cz,q/16*TAU,(a.r+b.r)/2,a.y1-.42);inst(band(b.k0),'lamp',p.x,p.y,p.z,.25,.06,.25,0)}}}
  /* the yard: a ring of darker pavers round each kiln, a raku fire pit with stone seats, clay on pallets, a glazed sculpture, way-finding totems */
  {const gP=gb(G0,'paint',0x8f5a44,false);for(const k of NEW)annulus(gP,k.x,k.z,nkR(k,0)+.3,nkR(k,0)+1.8,.075,.005,40);for(const k of OLD)annulus(gP,k.x,k.z,okR(k,0)+.35,okR(k,0)+1.8,.075,.005,40);
   const fx=40,fz=-35;annulus(gb(L0,'stone',0xa8a196,true),fx,fz,2.2,2.9,.45,.45,32);annulus(gb(L0,'stone',0x9d978c,true),fx,fz,2.9,3.6,.9,.9,32);annulus(gb(L0,'stone',0x6d655a,false),fx,fz,0,2.2,.08,.08,24);lathe(gb(L0,'steel',0x2b2f36,true),fx,.08,-fz,[[.3,0],[.8,.25],[.95,.55],[1,.6]],20);
   const fm=new T.MeshStandardMaterial({color:0x2a1208,emissive:0xff6a1a,emissiveIntensity:1.6,roughness:.9});ANIM.fire.push(fm);for(let q=0;q<5;q++){const m=new T.Mesh(new T.ConeGeometry(.28-q*.03,.7+q*.12,6),fm);m.position.copy(W(fx+Math.cos(q*1.3)*.35,.95,fz+Math.sin(q*1.3)*.35));m.castShadow=false;L0.add(m);ANIM.flames=(ANIM.flames||[]).concat([m])}
   for(let q=0;q<12;q++){const a=q/12*TAU+.2,p=PN(fx,fz,a,q%2?2.6:3.3,0);personN(p.x,-p.z,q%2?.45:.9,LD,{sit:1,ry:faceIn(a)})}
   for(const [x,zN,n] of[[34,-6,6],[-28,32.5,8],[54,-20,4]])for(let q=0;q<n;q++){const xx=x+(q%3)*1.3,zz=zN+((q/3)|0)*1.3;inst(L0,'timber',xx,.12,-zz,1.2,.15,1.2,0,null);for(let s=0;s<6;s++)inst(L0,'paint',xx+(s%2-.5)*.55,.33+((s/2)|0)*.22,-zz,.5,.2,1.1,0,s%3?0xd9d4cb:0xc4714a)}
   {const sx=33,sz=-39;let y=.07;for(let q=0;q<7;q++){const r=.9-.08*q+.18*Math.sin(q*1.7);lathe(gb(L0,'paint',C.pot[q%C.pot.length],false),sx,y,-sz,[[r*.8,0],[r,.25],[r*.85,.55]],18);y+=.55}}
   for(const [x,zN,c] of[[-46,-8,0xc4532f],[-4,-13.2,0xe9c25a],[38,-12.6,0x3f7f8a],[-60,-20,0xc4532f],[20,-41,0x3f7f8a]]){inst(L0,'paint',x,1.3,-zN,.35,2.6,.9,0,c);inst(L0,'paint',x,2.75,-zN,.4,.3,1,0,0x2b2f36)}}
  /* the quay: a pontoon at the harbour steps for the water taxi, a gangway, quay lamps */{const g=gb(L0,'concrete',0x9d978c,true);bxN(g,-9,9,WL-.2,WL+.45,QUAY-9.5,QUAY-7);bxN(gb(L0,'timber',null,false),-8.8,8.8,WL+.45,WL+.5,QUAY-9.3,QUAY-7.2);for(const x of[-9,9])for(const zN of[QUAY-9.5,QUAY-7])inst(L0,'steel',x,WL+1,-zN,.4,4,.4,0,0x2b2f36);
   beam(gb(L0,'steel',0x3a3f45,false),W(0,-1.56,QUAY-5.04),W(0,WL+.5,QUAY-7.2),V(0,1,0),1.4,.12);for(const s of[-.7,.7])beam(gb(L0,'steel',0x2b2f36,false),W(s,-.56,QUAY-5.04),W(s,WL+1.5,QUAY-7.2),V(0,1,0),.05,.05);inst(L0,'paint',7.5,WL+1.7,-(QUAY-8.2),.1,2.4,.8,0,0xf2c12e);for(let q=0;q<4;q++)personN(-6+q*3.6,QUAY-8.3,WL+.5,LD,{stand:1})}
  for(let x=-130;x<140;x+=18)if(x<-32||x>22)asset('lamp_street',x,.06,-(QUAY+1.6),PI,1,0x2b2f36,LD)}
 /* ---------------------------------------------------------------- detail pass 3: the sky bridge from the clay stack to kiln A, floating gardens in the harbour, rugs and work on the studio walls, planters on the bridges, the stop's name */
 function refine3(){const L0=band(0);
  /* the sky bridge at +8.8: glass walls, a roof of glazed tile ribs, steel portals, oak floor */{const A=NEW[0],y=2*FH,L=band(2),dx=TOW.x-A.x,dz=TOW.z-A.z,l=Math.hypot(dx,dz),ux=dx/l,uz=dz/l,rA=nkR(A,y+1)-.4,sA=[A.x+ux*rA,A.z+uz*rA],sB=[TOW.x-ux*(TW[0].r+.05),TOW.z-uz*(TW[0].r+.05)],nx=-uz,nz=ux,len=Math.hypot(sB[0]-sA[0],sB[1]-sA[1]);
   const P=(t,o,yy)=>W(sA[0]+(sB[0]-sA[0])*t+nx*o,yy,sA[1]+(sB[1]-sA[1])*t+nz*o),gS=gb(L,'steel',0x2b2f36,true),gG=gb(L,'glass',null,false,false),gT=gb(L,'paint',0xb8603f,false),gO=gb(L,'timber',null,false);
   beam(gS,P(0,0,y-.25),P(1,0,y-.25),V(0,1,0),2.8,.4);beam(gO,P(0,0,y+.01),P(1,0,y+.01),V(0,1,0),2.5,.04);for(const s of[-1,1])quad(gG,P(0,1.3*s,y+.05),P(1,1.3*s,y+.05),P(1,1.3*s,y+2.7),P(0,1.3*s,y+2.7),V(nx*s,0,-nz*s));
   const n=Math.round(len/1.2);for(let q=0;q<=n;q++){const t=q/n;for(const s of[-1,1])beam(gS,P(t,1.32*s,y),P(t,1.32*s,y+2.75),V(1,0,0),.08,.1);beam(gS,P(t,-1.32,y+2.75),P(t,1.32,y+2.75),V(0,1,0),.08,.1);
    const c=q%3===0?0x3f7f8a:q%3===1?0xc4714a:0xe9c25a;const a1=P(t,-1.45,y+2.85),b1=P(t,0,y+3.35),c1=P(t,1.45,y+2.85);beam(gb(L,'paint',c,false),a1,b1,V(0,1,0),.32,.08);beam(gb(L,'paint',c,false),b1,c1,V(0,1,0),.32,.08)}
   beam(gb(L,'glass',null,false,false),P(0,0,y+3.1),P(1,0,y+3.1),V(0,1,0),2.6,.02);for(let q=0;q<3;q++)personN(sA[0]+(sB[0]-sA[0])*(q+.5)/3,sA[1]+(sB[1]-sA[1])*(q+.5)/3,y+.05,L,{})}
  /* floating gardens off the clay stack: rafts of reeds and willow, a timber walk from the quay */{const gR=gb(L0,'timber',0x8a5a2e,true),gW=gb(L0,'timber',null,false);const RF=[[-82,-54,5.5],[-96,-60,4.5],[-74,-64,4],[-90,-71,3.5]];RF.forEach(([x,zN,r],i)=>{annulus(gR,x,zN,0,r,WL+.3,.5,14,i*.4);annulus(gb(L0,'lawn',null,false),x,zN,0,r-.6,WL+.34,.04,14,i*.4);
    for(let q=0;q<Math.round(r*r*1.6);q++){const a=R()*TAU,rr=Math.sqrt(R())*(r-.8);const p=PN(x,zN,a,rr,WL+.34);inst(LD,'canopy',p.x,WL+.34+.5+R()*.4,p.z,.18,.9+R()*.6,.18,0,R()<.5?0x5f7a3a:0x7a8a45)}if(i<2)asset('tree_willow',x,WL+.34,-zN,R()*6,.7,0x6f8a3f,LD)});
   for(const [a,b] of[[[-72,QUAY],[-80,-50]],[[-80,-50],[-92,-57]],[[-80,-50],[-76,-61]],[[-92,-57],[-89,-68]]]){beam(gW,W(a[0],WL+.55,a[1]),W(b[0],WL+.55,b[1]),V(0,1,0),1.6,.12);const dd=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let q=0;q<=dd/2;q++){const t=q/(dd/2),x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;inst(L0,'timber',x,WL-.2,-z,.2,1.6,.2,0,0x5a4030)}}
   beam(gW,W(-72,-.02,QUAY),W(-72,WL+.55,QUAY-2.5),V(0,1,0),1.6,.1);for(let q=0;q<9;q++){const p=[[-82,-54],[-96,-60],[-74,-64],[-90,-71]][q%4];personN(p[0]+(R()-.5)*4,p[1]+(R()-.5)*4,WL+.34,LD,{sit:R()<.5})}}
  /* rugs and work on the walls of the factory studios */for(let k=1;k<FAC.f;k++){const y=k*FH,L=band(k);for(let x=FAC.x0;x<FAC.x1;x+=4)for(const [z0,z1] of[[FAC.z0,15],[19,FAC.z1]]){if(R()<.15)continue;inst(L,'fabric',x+2,y+.012,-(z0+z1)/2,2.4,.02,3.2,0,C.cloth[((R()*8)|0)]);
    for(const s of[0,1]){if(R()<.4)continue;const xx=x+(s?3.86:.14),zz=z0+2+R()*(z1-z0-4),w=.8+R()*1.2,h=.6+R()*.9;inst(L,'paint',xx,y+1.4+h/2,-zz,.03,h,w,0,C.cloth[((R()*8)|0)]);inst(L,'paint',xx+(s?-.01:.01),y+1.4+h/2,-zz,.02,h+.08,w+.08,0,0x2b2f36)}}}
  /* rugs in the kiln studios */NEW.forEach((k,idx)=>{for(let f=1;f<k.f;f++){const y=f*FH,L=band(f);for(let q=0;q<4;q++){const a=PI/4+idx*.3+q*PI/2+PI/4,p=PN(k.x,k.z,a,(2.9+nkR(k,y)-.5)/2,y+.012);inst(L,'fabric',p.x,p.y,p.z,1.6,.02,1.1,a+PI/2,C.cloth[(q+f+idx)%8])}}});
  /* planters on the bridges between the kilns */for(const [a,b] of BRIDGES){const A=NEW[a],B=NEW[b],dx=B.x-A.x,dz=B.z-A.z,l=Math.hypot(dx,dz),ux=dx/l,uz=dz/l,y=2*FH,rA=nkR(A,y+1),rB=nkR(B,y+1),n=Math.floor((l-rA-rB)/3);for(let q=0;q<n;q++){const t=rA+1.5+q*3;for(const s of[-1,1]){const x=A.x+ux*t+(-uz)*1.35*s,zN=A.z+uz*t+ux*1.35*s;inst(band(2),'paint',x,y+.95,-zN,.6,.3,.35,Math.atan2(-uz,ux),0x6d655a);inst(band(2),'canopy',x,y+1.2,-zN,.35,.3,.35,0,R()<.5?0x4f7e40:0xc4532f)}}}
  /* the stop's name */letters(band(0),'KILN STUDIOS',W(-1.5,3.05,34.5),V(1,0,0),.42,0xf2efe8,V(0,0,1))}
 /* ---------------------------------------------------------------- what moves, frame by frame */
 {const S=K.S,top=TOWH-FH+.15;M.anim=t=>{const real=S.view==='real';if(ANIM.crane)ANIM.crane.rotation.y=.55*Math.sin(t*.06);ANIM.wheels.forEach((g,i)=>g.rotation.y=t*(4.2+(i%5)*.6));
  const fi=1.5+.45*Math.sin(t*6.3)+.25*Math.sin(t*13.7+1)+.15*Math.sin(t*23.1);ANIM.fire.forEach(m=>m.emissiveIntensity=real?fi:fi*.45);if(ANIM.hoist){const ph=(t%70)/70,ss=u=>u*u*(3-2*u);let d;if(ph<.15)d=1;else if(ph<.5)d=1-ss((ph-.15)/.35);else if(ph<.65)d=0;else d=ss((ph-.65)/.35);const Lc=2+d*14;ANIM.hoist.cb.scale.y=Lc;ANIM.hoist.cb.position.y=-Lc/2;ANIM.hoist.hk.position.y=-Lc}if(ANIM.flames)ANIM.flames.forEach((m,i)=>{m.scale.y=.75+.35*Math.abs(Math.sin(t*(5.1+i*1.3)+i));m.rotation.y=t*(.8+i*.2)});
  ANIM.smoke.forEach(o=>{const p=(t*.045+o.m.userData.ph)%1;o.m.position.set(o.x+p*p*9,o.y+p*13,o.z-p*2);o.m.scale.setScalar(.7+p*3.4);o.m.material.opacity=(real?.34:.22)*(1-p)*Math.min(1,p*7)});
  if(ANIM.taxi){const u=t*.018,a=u*TAU,x=95*Math.cos(a),z=64+9*Math.sin(a),vx=-95*Math.sin(a),vz=9*Math.cos(a);ANIM.taxi.position.set(x,WL+.05+.06*Math.sin(t*1.7),z);ANIM.taxi.rotation.y=Math.atan2(-vz,vx);ANIM.taxi.rotation.z=.02*Math.sin(t*1.3)}
  if(ANIM.tram){const per=110,ph=(t%per)/per;let x;if(ph<.45)x=-360+ph/.45*370;else if(ph<.55)x=10;else x=10+(ph-.55)/.45*370;ANIM.tram.position.x=x;ANIM.tram.visible=Math.abs(x)<330}
  if(ANIM.lift){const per=48,ph=(t%per)/per,ss=u=>u*u*(3-2*u);let y;if(ph<.1)y=0;else if(ph<.45)y=ss((ph-.1)/.35);else if(ph<.6)y=1;else if(ph<.95)y=1-ss((ph-.6)/.35);else y=0;ANIM.lift.position.y=.15+y*top;ANIM.lift.visible=S.mode!=='explode'}}}
 /* ---------------------------------------------------------------- floors and buildings for the panel */
 function meta(){const hr=(n,us,ar,x,y,zN)=>({nm:n,use:us,ar,local:W(x,y,zN)});
  const lvName=k=>k===0?'Ground floor':k===15?'The roof of the clay stack':['','First','Second','Third','Fourth','Fifth','Sixth','Seventh','Eighth','Ninth','Tenth','Eleventh','Twelfth','Thirteenth','Fourteenth'][k]+' floor';
  for(let k=0;k<=15;k++){const L=LV[k],y=k*FH,rooms=[];let area=0;const kl=NEW.filter(n=>n.f>k);
   if(k===0){rooms.push(hr('The common house: workshops, gallery, shop, café, bike hall','civic',2080,-10,2,17),hr('The vaulted street: the makers’ market','retail',1118,-7,2,-5.5),hr('Old kiln 1 · wood-fired ceramics workshop','work',150,44,2,-2),hr('Old kiln 2 · glaze lab','work',110,60,2,-14),hr('Old kiln 3 · kiln gallery','culture',130,44,2,-25),hr('The clay stack café on the quay','retail',300,-56,2,-33),hr('Six kiln workshops on the yard','work',600,-10,2,-28));area=2080+1118+390+300+600}
   else{if(k<FAC.f){rooms.push(hr(`${37} studios in the factory`,'work',1700,-10,y+2,17));area+=2080}if(k===FAC.f){rooms.push(hr('The sawtooth roof: north light, 760 m² of PV','green',2080,-10,y+2,17))}
    if(kl.length){const st=kl.reduce((s,n)=>s+(k===n.f-1?1:4),0);rooms.push(hr(`${st} round studios in ${kl.length} kilns`,'work',kl.reduce((s,n)=>s+PI*nkR(n,y)**2*.85,0)|0,kl[0].x,y+2,kl[0].z));area+=kl.reduce((s,n)=>s+PI*nkR(n,y)**2*.85,0)}
    if(k===1)rooms.push(hr('The greenware gallery in old kiln 1','work',70,44,y,-2));if(k===2)rooms.push(hr('Six bridges between the kilns','transport',160,-10,y+1,-30));
    const d=TW.find(d=>k>=d.k0&&k<d.k0+d.f);if(d){const nr=d.r>=9.5?7:4;rooms.push(hr(`${nr} studios in the clay stack`,'work',(PI*(d.r*d.r-TOW.well**2)*.8)|0,TOW.x,y+2,TOW.z));area+=PI*(d.r*d.r-TOW.well**2)}
    const dt=TW.find((d,i)=>TW[i+1]&&d.y1===y&&TW[i+1].r<d.r);if(dt)rooms.push(hr('A terrace ring with planters','green',(PI*(dt.r**2-TW[TW.indexOf(dt)+1].r**2))|0,TOW.x+dt.r-1,y+1,TOW.z));if(k===15){rooms.push(hr('The roof garden and the pavilion','green',120,TOW.x,y+1,TOW.z));area+=120}}
   L.userData.info={t:k===0?'The ground · the common house, the market, the yard':`${lvName(k)}, +${(y).toFixed(1)}`,s:rooms.map(r=>r.nm).join(' · ')};L.userData.fl={name:lvName(k),lv:k,y:k?y:.2,area:Math.round(area/10)*10,fg:L,rooms};M.floorList.push(L)}
  M.fps.push({name:'The factory of 1938 · the common house',x:-10,z:-17,w:80,d:26,ry:0,floors:3,top:3*FH+2.6,lvTop:3,kind:'vol',label:false,use:'civic',y0:0,area:6240},{name:'The vaulted street',x:-7,z:5.5,w:86,d:13,ry:0,floors:1,top:VA.h1,lvTop:2,kind:'vol',label:false,use:'retail',y0:0,area:1118},
   ...OLD.map(k=>({name:k.nm,x:k.x,z:-k.z,w:2*k.r,d:2*k.r,ry:0,floors:1,top:k.h,lvTop:1,kind:'vol',label:false,use:k.use==='gallery'?'culture':'work',y0:0,area:Math.round(PI*k.r*k.r)})),
   ...NEW.map((k,i)=>({name:`New kiln ${'ABCDEF'[i]} · ${TRADE[k.t]}`,x:k.x,z:-k.z,w:2*k.r,d:2*k.r,ry:0,floors:k.f,top:nkH(k),lvTop:k.f-1,kind:'vol',label:false,use:'work',y0:0,area:Math.round(PI*k.r*k.r*k.f*.8)})),
   {name:'The clay stack',x:TOW.x,z:-TOW.z,w:22,d:22,ry:0,floors:15,top:TOWH,lvTop:15,kind:'vol',label:false,use:'work',y0:0,area:4000});
  M.R1=100;M.cy=12;M.hk=1.1}
};
return function(p,Rr){M=K.M;R=Rr||M.R;gen();};
});
