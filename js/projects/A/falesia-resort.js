/* Debnath Studio · Falésia Resort (falesia-resort) · project model, site 1: the cove, option M, the twisted towers.
   The Algarve, a cove of ochre sandstone cliffs 30 m high, off the N125. Seven identical towers on the cliff top, three in front and four behind in the gaps,
   so every villa sees the open Atlantic. Each tower: 22 × 16 m, eleven storeys (a lobby and ten whole-floor villas); every floor turned 0.11 rad (about 6°)
   on the one below round a fixed concrete core and a ring of eight columns, the slabs cantilevered, a terrace all round each villa.
   One service road behind the towers, a spur to each front tower between the back ones, a car park to each building on its land side.
   A promenade along the cliff edge, a restaurant and infinity pool on the edge between the front towers, a glass lift down the cliff to the beach.
   Built to be taken apart storey by storey: the model opens in the exploded view.
   x east, z south (engine), y up; W(x,y,zN) takes z NORTH as in the sketches (tools/concept-sketch/falesia-resort-two-sites-v3). Sea at y = 0. */
Studio.register('falesia-resort',function(K){'use strict';
const {box,mesh,inst,asset,T,reg,tree,AGEO}=K;
let M,R;
const V=(x,y,z)=>new T.Vector3(x,y,z),D2R=Math.PI/180,PI=Math.PI,TAU=Math.PI*2;
const W=(x,y,zN)=>V(x,y,-zN);
const TOP=30,ROAD=120,FH=3.4,NF=11,PL=.4;                    /* plateau +30, the N125 at 120 m north; eleven storeys of 3.4 m on a 0.4 m podium */
const E=x=>{const c=Math.exp(-((x/42)**2));return -38+10*Math.sin(x/37)+44*c};   /* the cliff edge, z north of each x */
const CLZ=(x,y)=>E(x)-4*(1-y/TOP);                                                /* the cliff face leans back 4 m over its height */
const BW=22,BD=16,TW=.11,GU=9.0,GV=6.8,CR=3.0,COLR=5.2;    /* tower 22 × 16; the turn per floor; the glass line ±9.0 × ±6.8; the core ±3; the column ring radius */
/* the seven towers: three in front following the cliff, four behind in the gaps */
const TWR=[{x:-46,z:-7.2,row:0},{x:8,z:33.6,row:0},{x:62,z:3.9,row:0},{x:-73,z:71.6,row:1},{x:-19,z:71.6,row:1},{x:35,z:71.6,row:1},{x:89,z:71.6,row:1}];
TWR.forEach((t,i)=>{t.b=(i%2?1:-1)*.1;t.i=i});
const ZSP=97.6,LANEX=40,REST={x:-19,z:E(-19)+16},LIFTX=8;
const yF=f=>TOP+PL+f*FH;                                    /* the top of the slab of storey f (0 the lobby, 1..10 villas, 11 the roof) */
const angF=(t,f)=>t.b+f*TW;
/* a point in a tower's turned frame: local u along the 22 m side, v along the 16 m side, v+ = the land side when the turn is 0 */
const LP=(t,A,u,v,y)=>W(t.x+u*Math.cos(A)-v*Math.sin(A),y,t.z+u*Math.sin(A)+v*Math.cos(A));
const LX=(t,A,u,v)=>[t.x+u*Math.cos(A)-v*Math.sin(A),t.z+u*Math.sin(A)+v*Math.cos(A)];
const C={white:0xf4f2ec,white2:0xedeae1,soffit:0xeceae4,conc:0xb9b4aa,conc2:0xa8a398,oak:0xc49a62,oak2:0xd9b98a,lime:0xefe9dc,steel:0x30343a,steel2:0x6a6f75,
 stone:0xd8cfbb,stone2:0xc9bfa8,deck:0xb48a5a,sand:0xe9d6ad,sand2:0xdcc59a,maq:0x8f8c55,maq2:0x868651,road:0x5e5b57,kerb:0xcfc9bd,water:0x6fb4c6,
 och:[0xc98a4b,0xd9a066,0xb8763f,0xe3b67e,0xcf9254,0xbf7f45,0xdcae74],marble:0xe8e4dc,
 cloth:[0x8a3a2a,0x2f5f8d,0xe9c25a,0x3f5e3c,0xc4532f,0xf2efe8,0x6d655a,0x3f7f8a],pot:[0x3f7f8a,0xc4714a,0xe9e4da,0x2b2f36,0x8a9a5c,0xb8603f,0xd9c29a,0x5a95a0,0xe9c25a],
 sofa:[0xd9d0c0,0x5b6b78,0x8a6a4a,0x3f5e3c,0xe9e1d2,0x2f3d4c],car:[0xf2f2f0,0x1f2226,0x6b7680,0x8a1f1f,0x2f4f6f,0xc9c4b8,0x3f5e3c]};
const LAT=37.1;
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
 LV=[...Array(NF+1).keys()].map(mk);
 M.sunFn=h=>{const d=SDIR(h);return d};
 water();plateau();cliff();beach();stacks();n125();roads();carParks();promenade();restaurant();cliffLift();
 TWR.forEach(t=>{podium(t);for(let f=0;f<NF;f++){storey(t,f);if(f)villa(t,f);else lobby(t)}roof(t);core(t)});
 details();planting();people();flushGB();lite();meta();
};
function lite(){const FLAT=new Set(['road','lawn','path','water','sand','stone','kerb','paint']);M.L.ground.traverse(o=>{if(o.isMesh)o.castShadow=false});M.L.water.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh)o.castShadow=false});
 for(const L of[M.L.context,M.L.land])L.traverse(o=>{if(o.isMesh&&o.userData&&FLAT.has(o.userData.role))o.castShadow=false})}
/* ---------------------------------------------------------------- the Atlantic */
function water(){const g=new T.PlaneGeometry(5000,5000);g.rotateX(-PI/2);mesh(M.L.water,g,'water',{shadow:false})}
/* ---------------------------------------------------------------- the plateau: dry maquis and umbrella pines, flat at +30 */
const XW=300,ZN1=300;
function plateau(){const g1=gb(G0,'field',C.maq,false),g2=gb(G0,'field',C.maq,false);const dx=6;
 for(let x=-XW;x<XW;x+=dx){const x1=x+dx,e0=E(x),e1=E(x1);let z=Math.min(e0,e1);const zs=[];for(let q=Math.ceil((z+1)/12)*12;q<ZN1;q+=12)zs.push(q);zs.push(ZN1);
  let za0=e0,za1=e1;for(const zb of zs){const g=hr(x*.3+zb*.7)<.5?g1:g2;if(zb<=Math.max(za0,za1)){continue}quad(g,W(x,TOP,za0),W(x1,TOP,za1),W(x1,TOP,zb),W(x,TOP,zb),V(0,1,0));za0=zb;za1=zb}}
 /* the side of the model: the plateau's thickness shown at the edges */const gS=gb(G0,'paint',C.och[2],false);for(const x of[-XW,XW])quad(gS,W(x,0,E(x)-4),W(x,0,ZN1),W(x,TOP,ZN1),W(x,TOP,E(x)),V(Math.sign(x),0,0));quad(gS,W(-XW,0,ZN1),W(XW,0,ZN1),W(XW,TOP,ZN1),W(-XW,TOP,ZN1),V(0,0,-1))}
/* ---------------------------------------------------------------- the cliff: ochre sandstone in bands, weathered, leaning back, with ledges and caves */
const CAVES=[[-92,9,7],[118,7,6]],STK=[[-112,-78,9,19],[-96,-66,5,11],[128,-70,8,16],[142,-60,4,8],[30,-62,3,6]];
/* rock surface: layered noise, so the face is broken into beds, ledges, runnels and blocks instead of flat bands */
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),h=(a,b)=>hr(a*1.37+b*57.31);return(h(i,j)*(1-u)+h(i+1,j)*u)*(1-v)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*v};
const fbm=(x,y,o=4)=>{let a=.5,s=0;for(let i=0;i<o;i++){s+=a*vn(x,y);x=x*2.03+17.1;y=y*2.03+9.7;a*=.5}return s};
const BANDS=[[0,2.2,0xb27139,.1],[2.2,4.6,0xd59c62,.75],[4.6,6.1,0xc38344,.2],[6.1,9.4,0xe0b27a,.85],[9.4,10.6,0xb5733a,0],[10.6,13.8,0xd9aa70,.7],[13.8,15.2,0xae6b33,.05],[15.2,18.9,0xd69c62,.9],[18.9,20.1,0xc98a4b,.25],[20.1,23.6,0xe0b27a,.8],[23.6,25.2,0xc07f42,.1],[25.2,28.4,0xd9aa70,.75],[28.4,TOP+1,0xe9cb9a,1]];
const bandAt=y=>{let k=0;while(k<BANDS.length-1&&y>BANDS[k][1])k++;return k};
function rockMesh(par,P,C2,I){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));const c=new T.Color(),A=new Float32Array(C2.length*3);C2.forEach(([h,k],i)=>{c.setHex(h).convertSRGBToLinear();A[i*3]=c.r*k;A[i*3+1]=c.g*k;A[i*3+2]=c.b*k});g.setAttribute('color',new T.BufferAttribute(A,3));g.setIndex(I);g.computeVertexNormals();return mesh(par,g,'cliff',{})}
function cliff(){const gully=x=>-2.4*Math.pow(Math.max(0,Math.sin(x*.093+1.3)),9)-1.3*Math.pow(Math.max(0,Math.sin(x*.21+.4)),12)-.9*Math.pow(Math.max(0,Math.sin(x*.47+2)),10);
 const dip=x=>Math.sin(x*.011)*1.1+Math.sin(x*.037+1)*.45;
 const prof=(x,y)=>{const yy=y+dip(x)+(fbm(x*.12,y*.5,2)-.4)*.9,k=bandAt(yy),[a,b,,hd]=BANDS[k],t=(yy-a)/(b-a),nx=BANDS[Math.min(BANDS.length-1,k+1)][3],e=t>.8?(t-.8)/.2:0;return(hd+(nx-hd)*e)*.95};
 const nz=(x,y)=>prof(x,y)+(fbm(x*.09,y*.05,3)-.45)*3.2+(fbm(x*.42,y*.3,4)-.47)*1.9+(fbm(x*1.3+40,y*1.6,3)-.44)*.65+gully(x)*(.3+.7*(1-y/TOP));
 const dx=.85,nx=Math.round(2*XW/dx),ny=46,P=[],Cc=[],I=[];
 for(let j=0;j<=ny;j++){const y=j/ny*TOP;for(let i=0;i<=nx;i++){const x=-XW+i*dx,ft=y>TOP-1.2?(TOP-y)/1.2:1,d=y<.01?nz(x,.2)*.6+.4:nz(x,y)*ft,yv=y+(y>1&&y<TOP-1?(fbm(x*.7,y*.9,2)-.4)*.5:0),w=W(x,yv,CLZ(x,y)-d);P.push(w.x,w.y,w.z);
   const yy=y+dip(x)+(fbm(x*.12,y*.5,2)-.4)*.9,k=bandAt(yy),stain=.80+.34*fbm(x*.5,y*.09+3,3)-.12*Math.max(0,1-y/2.5),rec=1-.30*Math.max(0,Math.min(1,.55-BANDS[k][3]));Cc.push([BANDS[k][2],stain*rec*(y<1.1?.62:1)])}}
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;I.push(a,a+1,b+1,a,b+1,b)}
 rockMesh(G0,P,Cc,I);
 /* two sea caves at the foot of the headlands */const gC=gb(G0,'paint',0x1d140e,false);for(const [cx,w,h] of CAVES){const n2=12;for(let k=0;k<n2;k++){const a0=PI*k/n2,a1=PI*(k+1)/n2,z=Math.min(CLZ(cx-w/2,0),CLZ(cx,0),CLZ(cx+w/2,0))-3.1,p=a=>W(cx+w/2*Math.cos(a)*(1+.08*Math.sin(a*7)),h*Math.sin(a)*(1+.1*Math.sin(a*5+1)),z);quad(gC,W(cx+w/2*Math.cos(a0),0,z),W(cx+w/2*Math.cos(a1),0,z),p(a1),p(a0),V(0,0,1))}}
 /* the blocks fallen at the foot, and the scree */const bp=[],bc=[],bi=[];const ico=new T.IcosahedronGeometry(1,2),ip=ico.attributes.position,key=new Map(),vs=[],ix=[];for(let i=0;i<ip.count;i++){const k=[ip.getX(i),ip.getY(i),ip.getZ(i)].map(v=>v.toFixed(3)).join();if(!key.has(k)){key.set(k,vs.length);vs.push([ip.getX(i),ip.getY(i),ip.getZ(i)])}ix.push(key.get(k))}
 for(let i=0;i<300;i++){const x=-XW+hr(i*3.1)*2*XW,s=.45+hr(i*7)*hr(i*2.3)*(i%4?1.7:4.2);if(beachW(x)>2&&hr(i)<.86)continue;const z=CLZ(x,0)-1.2-hr(i*5)*7,n0=bp.length/3,ry=hr(i*11)*6;for(const [a,b,c] of vs){const q=.62+.75*fbm(a*1.4+i*3.7,b*1.4+c*1.7+i,3),m=Math.max(Math.abs(a),Math.abs(b),Math.abs(c)),f=q/(.45+.55*m*1.25),X2=a*f*1.35,Z2=c*f,w=W(x+(X2*Math.cos(ry)-Z2*Math.sin(ry))*s,s*.25+b*f*.8*s,z+(X2*Math.sin(ry)+Z2*Math.cos(ry))*s);bp.push(w.x,w.y,w.z);bc.push([[0xb98049,0xcf9a62,0xc38c52][i%3],.72+.3*q-(w.y<.5?.25:0)])}for(let k=0;k<ix.length;k+=3)bi.push(n0+ix[k],n0+ix[k+2],n0+ix[k+1])}
 rockMesh(G0,bp,bc,bi)}
/* ---------------------------------------------------------------- the beach in the cove: sand from the cliff foot to the foam */
const beachW=x=>Math.max(0,16*(1-((x-10)/38)**2));
function beach(){const g=gb(G0,'sand',C.sand,false),g2=gb(G0,'sand',C.sand2,false),gF=gb(new T.Group(),'paint',0xf6f4ef,false);for(let x=-28;x<48;x+=2){const w0=beachW(x),w1=beachW(x+2);if(w0<.2&&w1<.2)continue;const z0=CLZ(x,0),z1=CLZ(x+2,0);
  quad(g2,W(x,.9,z0),W(x+2,.9,z1),W(x+2,.5,z1-w1*.4),W(x,.5,z0-w0*.4),V(0,1,0));quad(g,W(x,.5,z0-w0*.4),W(x+2,.5,z1-w1*.4),W(x+2,.04,z1-w1),W(x,.04,z0-w0),V(0,1,0));
  quad(gF,W(x,.06,z0-w0-.2),W(x+2,.06,z1-w1-.2),W(x+2,.06,z1-w1-1.2),W(x,.06,z0-w0-1.2),V(0,1,0));if(w0>3)quad(gF,W(x,.05,z0-w0-3.5),W(x+2,.05,z1-w1-3.5),W(x+2,.05,z1-w1-4),W(x,.05,z0-w0-4),V(0,1,0))}
 /* parasols and towels on the sand */for(let i=0;i<22;i++){const x=-14+hr(i*1.7)*50,w=beachW(x);if(w<5)continue;const z=CLZ(x,0)-2-hr(i*4.3)*(w-4);parasol(LD,x,.5+(w>0?0:0),z,C.cloth[i%8]);put(LD,'fabric',x+.8,.52,-z,hr(i)*3,0,0,0,1.8,.02,.9,C.cloth[(i+3)%8])}}
function parasol(par,x,y,zN,col){const z=-zN;inst(par,'steel',x,y+1.2,z,.05,2.4,.05,0,0xdddddd);const g=gb(par,'fabric',col,false);const n=8,r=1.4;for(let k=0;k<n;k++){const a=k/n*TAU,b=(k+1)/n*TAU;const P=a2=>V(x+r*Math.cos(a2),y+2.15,z+r*Math.sin(a2)),A=V(x,y+2.55,z);const n0=g.p.length/3;for(const q of[A,P(a),P(b)])g.p.push(q.x,q.y,q.z);g.u.push(0,0,1,0,0,1);g.i.push(n0,n0+2,n0+1,n0,n0+1,n0+2)}}
/* ---------------------------------------------------------------- the sea stacks off the headlands: ochre pillars with green tops */
function stacks(){const gT=gb(G0,'field',C.maq,false),P=[],Cc=[],I=[];for(const [x,z,r,h] of STK){const n=44,m=22,b0=P.length/3;
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const a=(i%n)/n*TAU,y=j/m*h,k=bandAt(y*1.05+x*.02),f=1-.27*y/h+.05*Math.sin(a*3+x)+(fbm(Math.cos(a)*2+x,Math.sin(a)*2+y*.28,4)-.46)*.62+(BANDS[k][3]-.5)*.09+(y<1.4?-.06:0),w=W(x+r*f*Math.cos(a),y,z+r*f*Math.sin(a));P.push(w.x,w.y,w.z);Cc.push([BANDS[k][2],(.8+.35*fbm(a*3+x,y*.2,3))*(y<1?.6:1)])}
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=b0+j*(n+1)+i,b=a+n+1;I.push(a,b,b+1,a,b+1,a+1)}
  const c=gT.p.length/3;const tp=W(x,h+.35,z);gT.p.push(tp.x,tp.y,tp.z);gT.u.push(0,0);for(let i=0;i<n;i++){const q=(b0+m*(n+1)+i)*3;gT.p.push(P[q],P[q+1]+.02,P[q+2]);gT.u.push(0,1)}for(let i=0;i<n;i++)gT.i.push(c,c+1+i,c+1+(i+1)%n)}
 rockMesh(G0,P,Cc,I)}
/* ---------------------------------------------------------------- the N125: two lanes, verges, a guard rail, lamps */
function n125(){const g=gb(G0,'road',C.road,false),gL=gb(G0,'paint',0xf4f1ea,false),gK=gb(G0,'kerb',C.kerb,false),y=TOP+.06;bxN(g,-XW,XW,TOP,y,ROAD-5,ROAD+5);
 for(let x=-XW;x<XW;x+=9)bxN(gL,x,x+4.5,y,y+.01,ROAD-.08,ROAD+.08);bxN(gL,-XW,XW,y,y+.01,ROAD-4.75,ROAD-4.6);bxN(gL,-XW,XW,y,y+.01,ROAD+4.6,ROAD+4.75);for(const s of[-1,1])bxN(gK,-XW,XW,TOP,TOP+.15,ROAD+s*5-.15,ROAD+s*5+.15);
 for(let x=-XW+20;x<XW;x+=40){asset('lamp_street',x,TOP,-(ROAD-6),PI,1,undefined,LD)}for(let x=-XW;x<XW;x+=4){if(Math.abs(x-LANEX)<12)continue;asset('guardrail_4m',x+2,TOP,-(ROAD-6.2),0,1,undefined,LD)}
 /* cars on the N125 */for(let i=0;i<8;i++){const x=-260+i*70+hr(i)*20,s=i%2?-1:1;asset(['car_compact_ev','car_estate','car_taxi','van'][i%4],x,y,-(ROAD+s*2.4),s>0?PI/2:-PI/2,1,C.car[i%7],LD)}
 /* the resort's sign at the turning */const gS2=gb(LD,'stone',C.stone2,true);bxN(gS2,LANEX+6,LANEX+12,TOP,TOP+1.4,ROAD-8,ROAD-7.4);put(LD,'paint',LANEX+9,TOP+.9,-(ROAD-8.05),0,0,0,0,4.6,.5,.04,0x2b2f36)}
/* ---------------------------------------------------------------- the resort's road: the lane in, the spine behind the towers, a spur to each front tower, drives to the back ones */
function road(g,gK,gL,A,B,w){const [ax,az]=A,[bx,bz]=B,L=Math.hypot(bx-ax,bz-az),ux=(bx-ax)/L,uz=(bz-az)/L,nx=-uz*w/2,nz=ux*w/2,y=TOP+.05;
 quad(g,W(ax+nx,y,az+nz),W(bx+nx,y,bz+nz),W(bx-nx,y,bz-nz),W(ax-nx,y,az-nz),V(0,1,0));
 for(const s of[1,-1]){const ox=nx*s*1.04,oz=nz*s*1.04;quad(gK,W(ax+ox,TOP+.14,az+oz),W(bx+ox,TOP+.14,bz+oz),W(bx+nx*s,TOP+.14,bz+nz*s),W(ax+nx*s,TOP+.14,az+nz*s),V(0,1,0))}
 for(let d=2;d<L-2;d+=6){const x0=ax+ux*d,z0=az+uz*d;quad(gL,W(x0-uz*.06,y+.01,z0+ux*.06),W(x0+ux*3-uz*.06,y+.01,z0+uz*3+ux*.06),W(x0+ux*3+uz*.06,y+.01,z0+uz*3-ux*.06),W(x0+uz*.06,y+.01,z0-ux*.06),V(0,1,0))}}
function roads(){const g=gb(G0,'road',C.road,false),gK=gb(G0,'kerb',C.kerb,false),gL=gb(G0,'paint',0xf4f1ea,false);
 road(g,gK,gL,[LANEX,ROAD-5],[LANEX,ZSP],7);road(g,gK,gL,[-104,ZSP],[118,ZSP],7);
 for(const t of TWR){if(t.row===0)road(g,gK,gL,[t.x,ZSP-3.5],[t.x,t.z+12],6);else road(g,gK,gL,[t.x+6,ZSP-3.5],[t.x+6,t.z+10],5.5)}
 /* the turning circles at the spur ends, the drop-off in front of each lobby */const gT=gb(G0,'road',C.road,false);for(const t of TWR){const zc=t.row?t.z+12.5:t.z+13.5,xc=t.row?t.x+6:t.x;const n=20;for(let k=0;k<n;k++){const a=k/n*TAU,b=(k+1)/n*TAU,r=5.5;const n0=gT.p.length/3;for(const q of[W(xc,TOP+.051,zc),W(xc+r*Math.cos(a),TOP+.051,zc+r*Math.sin(a)),W(xc+r*Math.cos(b),TOP+.051,zc+r*Math.sin(b))])gT.p.push(q.x,q.y,q.z);gT.u.push(0,0,1,0,0,1);gT.i.push(n0,n0+2,n0+1)}}
 /* street lamps along the spine and the spurs */for(let x=-100;x<118;x+=22)asset('lamp_street',x,TOP,-(ZSP+4.5),0,1,undefined,LD);for(const t of TWR)if(t.row===0)for(let z=t.z+20;z<ZSP-8;z+=18)asset('lamp_bollard',t.x+3.6,TOP,-z,0,1,undefined,LD)}
/* ---------------------------------------------------------------- the car parks: one to each building, on its land side; bays, trees between them, cars */
const PKS=TWR.map(t=>t.row?{x:t.x-6,z:t.z+16,w:20,d:11,ry:0}:{x:t.x+13,z:t.z+19,w:14,d:16,ry:0});
function carParks(){const g=gb(G0,'road',0x67645f,false),gL=gb(G0,'paint',0xf4f1ea,false),gK=gb(G0,'kerb',C.kerb,false);let n=0,cars=0;
 for(const p of PKS){const x0=p.x-p.w/2,x1=p.x+p.w/2,z0=p.z-p.d/2,z1=p.z+p.d/2,y=TOP+.05;bxN(g,x0,x1,TOP,y,z0,z1);for(const [a,b,c,d] of[[x0-.3,x1+.3,z0-.3,z0],[x0-.3,x1+.3,z1,z1+.3],[x0-.3,x0,z0,z1],[x1,x1+.3,z0,z1]])bxN(gK,a,b,TOP,TOP+.14,c,d);
  const deep=p.d>=14;/* bays 2.5 wide, 5 deep, on one or two sides of an aisle */const rows=deep?[[z1-5,z1],[z0,z0+5]]:[[z1-5,z1]];
  for(const [za,zb] of rows)for(let x=x0+.2;x+2.5<=x1;x+=2.5){bxN(gL,x,x+.1,y,y+.01,za,zb);n++;if(hr(x*.7+za)<.72){const zc=(za+zb)/2;asset(['car_compact_ev','car_estate','car_taxi','car_compact_ev','van'][Math.floor(hr(x+za*3)*5)],x+1.25,y,-zc,za>p.z?0:PI,1,C.car[Math.floor(hr(x*3+za)*7)],LD);cars++}}
  /* a pine in each car park, its shade on the cars */tree(x1-1.5,-(z0+1.5),1.1,'tree_stonepine',TOP);
  /* EV chargers */for(let k=0;k<2;k++)put(LD,'steel',x0+1+k*2.5,TOP+.7,-(z1+.5),0,0,0,0,.3,1.4,.25,0x2b6f5f)}
 M.parking=n;M.cars=cars}
/* ---------------------------------------------------------------- the promenade along the cliff edge: a timber walk 3 m wide set 3 m back, a low rail on the sea side, benches and bollard lights */
function promenade(){const gD=gb(LD,'timber',C.deck,false),gB=gb(LD,'timber',0x8a6a44,false),gR=gb(LD,'steel',C.steel,false);const off=3,w=3.2;
 for(let x=-150;x<170;x+=2){const z0=E(x)+off,z1=E(x+2)+off;quad(gD,W(x,TOP+.18,z0),W(x+2,TOP+.18,z1),W(x+2,TOP+.18,z1+w),W(x,TOP+.18,z0+w),V(0,1,0));quad(gB,W(x,TOP,z0),W(x+2,TOP,z1),W(x+2,TOP+.18,z1),W(x,TOP+.18,z0),V(0,0,1));
  for(let k=0;k<4;k++)if(k===0)bxN(gD,x,x+.04,TOP+.181,TOP+.19,z0,z0+w);
  /* the rail: timber posts, two steel wires */if(Math.round(x)%4===0){const zr=E(x)+1.4;bxN(gB,x-.06,x+.06,TOP,TOP+1.05,zr-.06,zr+.06)}}
 const P=[];for(let x=-150;x<=170;x+=4)P.push(W(x,TOP+1,E(x)+1.4));cylP(gR,P,.012,4);const P2=P.map(p=>V(p.x,p.y-.45,p.z));cylP(gR,P2,.012,4);
 for(let x=-140;x<165;x+=26){if(Math.abs(x-REST.x)<20||Math.abs(x-LIFTX)<6)continue;asset('bench_timber',x,TOP+.18,-(E(x)+off+w+.6),PI,1,undefined,LD);asset('lamp_bollard',x+4,TOP+.18,-(E(x+4)+off+w+.3),0,1,undefined,LD)}
 /* paths from each tower to the promenade */const gP=gb(G0,'path',C.stone,false);for(const t of TWR){const zA=t.z-BD/2-1,zB=E(t.x)+off+w;if(t.row)continue;for(const s of[-1,1])bxN(gP,t.x+s*4-1,t.x+s*4+1,TOP,TOP+.08,zB,zA)}
 for(const t of TWR)if(t.row){/* the back towers: a path down the gap to the edge */const x=t.x+(t.x<0?13:-13);bxN(gP,x-1,x+1,TOP,TOP+.08,E(x)+off+w,t.z)}}
/* ---------------------------------------------------------------- the restaurant on the edge: a long low glass pavilion under a white roof, an infinity pool spilling to the sea */
function restaurant(){const L=LD,{x,z}=REST,w=28,d=12,h=4.4,gW=gb(L,'concrete',C.white,true),gG=gb(L,'glass',null,false),gF=gb(L,'stone',C.marble,false),gS=gb(L,'steel',C.steel,false),gP=gb(L,'paint',C.water,false),gC=gb(L,'stone',C.stone,false);
 /* the floor, the roof slab overhanging 2.5 m, slim steel columns */bxN(gF,x-w/2,x+w/2,TOP,TOP+.3,z,z+d);bxN(gW,x-w/2-2.5,x+w/2+2.5,TOP+h,TOP+h+.45,z-2.5,z+d+1.2);
 for(let k=0;k<=8;k++)for(const zz of[z-2,z+d+.6]){const xx=x-w/2-2+k*(w+4)/8;inst(L,'steel',xx,TOP+h/2+.15,-zz,.14,h-.3,.14,0,C.steel)}
 /* glass all round, mullions every 1.4 m */for(const [a,b,c,dd] of[[x-w/2,z,x+w/2,z],[x-w/2,z+d,x+w/2,z+d],[x-w/2,z,x-w/2,z+d],[x+w/2,z,x+w/2,z+d]]){quad(gG,W(a,TOP+.3,b),W(c,TOP+.3,dd),W(c,TOP+h,dd),W(a,TOP+h,b),null);const L2=Math.hypot(c-a,dd-b),n=Math.round(L2/1.4);for(let k=0;k<=n;k++){const px=a+(c-a)*k/n,pz=b+(dd-b)*k/n;bxN(gS,px-.04,px+.04,TOP+.3,TOP+h,pz-.04,pz+.04)}}
 /* the kitchen block at the land end, solid white */bxN(gW,x+w/2-7,x+w/2-.2,TOP+.3,TOP+h,z+d-5,z+d-.2);
 /* tables inside and out */for(let i=0;i<5;i++)for(let j=0;j<2;j++)furn(L,'table',x-w/2+3+i*4.2,z+2.2+j*4,TOP+.3,0);for(let i=0;i<6;i++)furn(L,'table',x-w/2+2+i*4.5,z-1.5,TOP+.3,0);
 /* the bar counter */bxN(gW,x+w/2-12,x+w/2-8,TOP+.3,TOP+1.4,z+d-4,z+d-3.2);for(let k=0;k<4;k++)stool(L,x+w/2-11.5+k*1,TOP+.3,-(z+d-4.6));
 /* the infinity pool on the edge: its far lip level with the water, the overflow channel below */const p0=x-w/2-2,p1=x+w/2+2,pz0=E(x)+7,pz1=z-4,yP=TOP+.1;bxN(gC,p0-1,p1+1,TOP,TOP+.12,pz1,pz1+1.2);quad(gP,W(p0,yP,pz0),W(p1,yP,pz0),W(p1,yP,pz1),W(p0,yP,pz1),V(0,1,0));
 for(const [a,b,c,dd,o] of[[p0,pz0,p1,pz0,V(0,0,1)],[p0,pz1,p1,pz1,V(0,0,-1)],[p0,pz0,p0,pz1,V(-1,0,0)],[p1,pz0,p1,pz1,V(1,0,0)]])quad(gC,W(a,yP-1.4,b),W(c,yP-1.4,dd),W(c,yP,dd),W(a,yP,b),o.negate());
 for(let k=0;k<10;k++){const xx=p0+1+k*(p1-p0-2)/9;put(L,'timber',xx,TOP+.12,-(pz1+2.6),0,0,.22,0,.7,.08,1.9,C.oak);put(L,'fabric',xx,TOP+.12,-(pz1+2.6),0,0,.3,.3,.66,.05,1.1,0xf2efe8)}
 for(let k=0;k<3;k++)parasol(L,p0+6+k*12,TOP+.12,pz1+4.2,0xf2efe8);
 L.userData.r=1;M.restaurant=1}
/* ---------------------------------------------------------------- the glass lift down the cliff to the beach, its bridge from the promenade, a deck on the sand */
function cliffLift(){const x=LIFTX,zt=E(x),zb=CLZ(x,0),gG=gb(LD,'glass',null,false),gS=gb(LD,'steel',C.steel2,false),gD=gb(LD,'timber',C.deck,false);const zc=zb-2.2;
 for(const [a,b] of[[-1.5,1.5]]){const x0=x+a,x1=x+b,z0=zc-1.5,z1=zc+1.5;for(const [p,q,r,s,o] of[[x0,z0,x1,z0,V(0,0,1)],[x0,z1,x1,z1,V(0,0,-1)],[x0,z0,x0,z1,V(-1,0,0)],[x1,z0,x1,z1,V(1,0,0)]])quad(gG,W(p,0,q),W(r,0,s),W(r,TOP+3,s),W(p,TOP+3,q),o);
  for(const [px,pz] of[[x0,z0],[x1,z0],[x0,z1],[x1,z1]])bxN(gS,px-.1,px+.1,0,TOP+3.2,pz-.1,pz+.1);for(let y=0;y<TOP+3;y+=3.3)bxN(gS,x0,x1,y,y+.12,z0-.05,z0+.05);bxN(gS,x0-.2,x1+.2,TOP+3,TOP+3.4,z0-.2,z1+.2)}
 /* the car of the lift, halfway up */bxN(gS,x-1.2,x+1.2,14,14.2,zc-1.2,zc+1.2);bxN(gG,x-1.2,x+1.2,14.2,16.6,zc-1.2,zc+1.2);
 /* the bridge to the promenade, the deck at the bottom */bxN(gD,x-1.2,x+1.2,TOP+.1,TOP+.3,zc+1.5,E(x)+3);bxN(gD,x-6,x+6,.4,.6,zc-6,zc-1.5);for(let k=-5;k<=5;k+=2.5)inst(LD,'steel',x+k,.2,-(zc-6),.12,.8,.12,0,C.steel)}
/* ---------------------------------------------------------------- the towers: a fixed core and ring of columns; each storey a slab turned 0.11 rad on the one below */
const bxL=(g,t,A,u0,u1,v0,v1,y0,y1)=>cube(g,LP(t,A,(u0+u1)/2,(v0+v1)/2,(y0+y1)/2),u1-u0,y1-y0,v1-v0,A);
const putL=(par,kind,t,A,u,v,y,w,h,d,col,r2=0)=>put(par,kind,t.x,y,-t.z,A,u,0,-v,w,h,d,col,r2);
const qL=(g,t,A,a,b,y0,y1,out)=>quad(g,LP(t,A,a[0],a[1],y0),LP(t,A,b[0],b[1],y0),LP(t,A,b[0],b[1],y1),LP(t,A,a[0],a[1],y1),out);
/* the outward normal of a local side, in world terms */const nL=(A,nu,nv)=>V(nu*Math.cos(A)-nv*Math.sin(A),0,-(nu*Math.sin(A)+nv*Math.cos(A)));
const SIDES=(u,v)=>[[[-u,-v],[u,-v],0,-1],[[u,-v],[u,v],1,0],[[u,v],[-u,v],0,1],[[-u,v],[-u,-v],-1,0]];
/* the podium of stone, the entrance canopy over the drop-off */
function podium(t){const L=LV[0],A=t.b,gS=gb(L,'stone',C.stone2,true),gW=gb(L,'concrete',C.white,true),gP=gb(L,'stone',C.stone,false);
 bxL(gS,t,A,-13,13,-10,10,TOP,TOP+PL);/* the paved forecourt on the land side */bxL(gP,t,A,-6,6,10,15,TOP,TOP+.12);
 /* the canopy: a thin white blade on four steel posts */bxL(gW,t,A,-5,5,9.4,15,TOP+4.2,TOP+4.5);for(const u of[-4.4,4.4])for(const v of[11,14.4])putL(L,'steel',t,A,u,v,TOP+2.3,.16,3.9,.16,C.steel);
 for(let k=0;k<6;k++)putL(L,'lamp',t,A,-3.75+k*1.5,12.2,TOP+4.15,.3,.04,.3,null);
 /* planters either side of the door, with olive trees */for(const u of[-8,8]){bxL(gS,t,A,u-1.4,u+1.4,10.2,12.4,TOP,TOP+.8);const [x,z]=LX(t,A,u,11.3);inst(L,'canopy',x,TOP+3.2,-z,2.4,2.2,2.4,0,0x6f8a55);inst(L,'trunk',x,TOP+1.6,-z,.22,1.8,.22,0,0x6a5a48)}}
/* one storey: its slab, the terrace deck, the glass wall with its mullions, the balustrade, the columns, the soffit lights */
function storey(t,f){const L=LV[f],A=angF(t,f),y0=yF(f),y1=yF(f+1)-.32,gW=gb(L,'concrete',C.white,true),gG=gb(L,'glass',null,false),gM=gb(L,'steel',C.steel,false),gT=gb(L,'timber',C.deck,false),gI=gb(L,'timber',f?C.oak2:C.marble,false),gB=gb(L,'glass',0xcfe3ea,false),gR=gb(L,'steel',C.steel2,false),gC=gb(L,'concrete',C.conc,true);
 /* the slab (the podium is the lobby's) and its fascia with a drip */if(f){bxL(gW,t,A,-BW/2,BW/2,-BD/2,BD/2,y0-.32,y0);}
 /* the floor inside, the terrace deck outside */bxL(gI,t,A,-GU,GU,-GV,GV,y0,y0+.03);if(f){for(const [u0,u1,v0,v1] of[[-BW/2,BW/2,GV,BD/2],[-BW/2,BW/2,-BD/2,-GV],[GU,BW/2,-GV,GV],[-BW/2,-GU,-GV,GV]])bxL(gT,t,A,u0+.05,u1-.05,v0+.05,v1-.05,y0,y0+.05)}
 /* the glass wall: floor to ceiling, mullions every 1.5 m, a transom at the door head */for(const [a,b,nu,nv] of SIDES(GU,GV)){const len=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.round(len/1.5),o=nL(A,nu,nv);
  for(let k=0;k<n;k++){const p=[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n],q=[a[0]+(b[0]-a[0])*(k+1)/n,a[1]+(b[1]-a[1])*(k+1)/n];qL(gG,t,A,p,q,y0+.03,y1,o);
   const [mx,mz]=LX(t,A,p[0],p[1]);inst(L,'steel',mx,(y0+y1)/2,-mz,.07,y1-y0,.07,A,C.steel)}
  const [ax,az]=LX(t,A,a[0],a[1]),[bx2,bz]=LX(t,A,b[0],b[1]);beam(gM,W(ax,y1-.42,az),W(bx2,y1-.42,bz),V(0,1,0),.06,.08);beam(gM,W(ax,y0+.06,az),W(bx2,y0+.06,bz),V(0,1,0),.08,.1)}
 /* the balustrade at the slab edge: clear glass, a steel handrail, posts every 1.8 m */if(f){const eu=BW/2-.12,ev=BD/2-.12;for(const [a,b,nu,nv] of SIDES(eu,ev)){const o=nL(A,nu,nv);qL(gB,t,A,a,b,y0+.05,y0+1.05,o);const [ax,az]=LX(t,A,a[0],a[1]),[bx2,bz]=LX(t,A,b[0],b[1]);cyl(gR,W(ax,y0+1.08,az),W(bx2,y0+1.08,bz),.025,.025,6);
   const len=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.round(len/1.8);for(let k=0;k<n;k++){const p=[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n],[px,pz]=LX(t,A,p[0],p[1]);inst(L,'steel',px,y0+.56,-pz,.04,1.02,.04,A,C.steel2)}}}
 /* the columns: eight round columns on a fixed ring, carrying the slabs as they turn */for(let k=0;k<8;k++){const a=k/8*TAU+PI/8,x=t.x+COLR*Math.cos(a),z=t.z+COLR*Math.sin(a);cyl(gC,W(x,y0,z),W(x,y1+.32,z),.32,.32,12)}
 /* the soffit lights under the slab above, round the terrace */if(f<NF-1||true){const A2=angF(t,f+1),gL=gb(L,'lamp',null,false);for(const [a,b] of SIDES(BW/2-1.1,BD/2-1.1).map(s=>[s[0],s[1]])){const n=3;for(let k=0;k<n;k++){const p=[a[0]+(b[0]-a[0])*(k+.5)/n,a[1]+(b[1]-a[1])*(k+.5)/n];const [x,z]=LX(t,A2,p[0],p[1]);if(Math.abs(p[0])<GU+.3&&Math.abs(p[1])<GV+.3)continue;inst(L,'paint',x,y1-.02,-z,.22,.03,.22,0,0xfff6dc)}}}
}
/* the core: two lifts, a stair, risers; fixed, board-marked concrete, through every storey and up past the roof */
function core(t){for(let f=0;f<=NF;f++){const L=LV[f],y0=f?yF(f)-.32:TOP,y1=f<NF?yF(f+1)-.32:yF(NF)+3.6,gC=gb(L,'concrete',C.conc,true),gD=gb(L,'steel',0x9aa0a6,false),gS=gb(L,'concrete',C.conc2,false),gK=gb(L,'paint',0x2b2f36,false),c=CR,th=.3,x=t.x,z=t.z;
  /* the four walls, with two lift doors on the north, the stair door on the east */const dh=Math.min(2.3,y1-y0-.2);
  const wallX=(z0,z1,xa,xb,gaps)=>{let a=xa;for(const [g0,g1] of gaps){if(g0>a)bxN(gC,a,g0,y0,y1,z0,z1);bxN(gC,g0,g1,y0+dh,y1,z0,z1);a=g1}if(a<xb)bxN(gC,a,xb,y0,y1,z0,z1)};
  const wallZ=(x0,x1,za,zb,gaps)=>{let a=za;for(const [g0,g1] of gaps){if(g0>a)bxN(gC,x0,x1,y0,y1,a,g0);bxN(gC,x0,x1,y0+dh,y1,g0,g1);a=g1}if(a<zb)bxN(gC,x0,x1,y0,y1,a,zb)};
  const top=f===NF;wallX(z+c-th,z+c,x-c,x+c,top?[]:[[x-2.2,x-1],[x+.4,x+1.6]]);wallX(z-c,z-c+th,x-c,x+c,[]);wallZ(x+c-th,x+c,z-c,z+c,top?[]:[[z-2.4,z-1.4]]);wallZ(x-c,x-c+th,z-c,z+c,[]);
  /* the shafts: a wall between the lifts and the stair; the lift doors */bxN(gC,x-c,x+c,y0,y1,z+.3,z+.5);bxN(gC,x-.15+.3,x+.15+.3,y0,y1,z+.5,z+c-th);if(!top)for(const [a,b] of[[x-2.2,x-1],[x+.4,x+1.6]]){bxN(gD,a,(a+b)/2-.01,y0+.03,y0+dh,z+c-th-.06,z+c-th);bxN(gD,(a+b)/2+.01,b,y0+.03,y0+dh,z+c-th-.06,z+c-th);inst(L,'lamp',(a+b)/2,y0+dh+.25,-(z+c+.02),.5,.08,.02,0,null)}
  /* the stair: two flights and a landing in the south half */if(!top&&y1-y0>2){const H=y1-y0+.32,n=10,rs=H/(2*n);for(let k=0;k<n;k++){bxN(gS,x-c+th+.2+k*.27,x-c+th+.2+(k+1)*.27,y0,y0+(k+1)*rs,z-c+th,z-c+th+1.1);bxN(gS,x+c-th-.2-(k+1)*.27,x+c-th-.2-k*.27,y0+H/2,y0+H/2+(k+1)*rs,z-c+th+1.2,z+.3)}bxN(gS,x+c-th-1.2,x+c-th,y0+H/2-.15,y0+H/2,z-c+th,z+.3);
   cylP(gK,[W(x-c+th+.2,y0+.9,z-c+th+1.15),W(x-c+th+.2+n*.27,y0+H/2+.9,z-c+th+1.15)],.025,5)}
  /* the floor number, by the lift */if(!top&&f)put(L,'paint',x-.4,y0+1.6,-(z+c+.01),0,0,0,0,.3,.3,.02,0x2b2f36)}
 /* the lift motor room and plant on top, louvres */const L=LV[NF],y=yF(NF)+3.6,gC=gb(L,'concrete',C.conc,true),gV=gb(L,'steel',0x8a9096,false);bxN(gC,t.x-CR,t.x+CR,y,y+.3,t.z-CR,t.z+CR);for(let k=0;k<10;k++)bxN(gV,t.x-CR+.2+k*.58,t.x-CR+.3+k*.58,yF(NF)+1,y-.1,t.z-CR-.05,t.z-CR)}
/* the roof: a garden for the top villa, a pool, a pergola, planters at the glass parapet, solar panels on the core */
function roof(t){const L=LV[NF],A=angF(t,NF),y0=yF(NF),gW=gb(L,'concrete',C.white,true),gT=gb(L,'timber',C.deck,false),gB=gb(L,'glass',0xcfe3ea,false),gR=gb(L,'steel',C.steel2,false),gS=gb(L,'stone',C.stone,false),gP=gb(L,'paint',C.water,false),gPl=gb(L,'concrete',0xd8d2c4,false),gPv=gb(L,'pv',0x23324a,false),gWo=gb(L,'timber',0x8a6a44,false);
 bxL(gW,t,A,-BW/2,BW/2,-BD/2,BD/2,y0-.32,y0);bxL(gT,t,A,-BW/2+.2,BW/2-.2,-BD/2+.2,BD/2-.2,y0,y0+.06);
 /* the parapet: glass and a steel rail */const eu=BW/2-.12,ev=BD/2-.12;for(const [a,b,nu,nv] of SIDES(eu,ev)){qL(gB,t,A,a,b,y0+.06,y0+1.15,nL(A,nu,nv));const [ax,az]=LX(t,A,a[0],a[1]),[bx2,bz]=LX(t,A,b[0],b[1]);cyl(gR,W(ax,y0+1.18,az),W(bx2,y0+1.18,bz),.03,.03,6)}
 /* the pool on the sea side, stone coping */const pu0=-9.6,pu1=-3.6,pv0=-7.2,pv1=-4.4;bxL(gS,t,A,pu0-.4,pu1+.4,pv0-.4,pv1+.4,y0+.06,y0+.4);bxL(gP,t,A,pu0,pu1,pv0,pv1,y0+.4,y0+.42);
 for(let k=0;k<3;k++){putL(L,'timber',t,A,-1.8+k*1.1,-6,y0+.3,.7,.1,1.9,C.oak);putL(L,'fabric',t,A,-1.8+k*1.1,-6.3,y0+.4,.66,.06,1.1,0xf2efe8)}
 /* the pergola over the outdoor kitchen and table */for(const u of[3.8,9.8])for(const v of[2,7])putL(L,'timber',t,A,u,v,y0+1.3,.16,2.5,.16,C.oak);for(const v of[2,7])bxL(gWo,t,A,3.6,10,v-.1,v+.1,y0+2.5,y0+2.7);for(let k=0;k<12;k++)bxL(gWo,t,A,3.8+k*.53,3.9+k*.53,1.9,7.1,y0+2.7,y0+2.82);
 furn(L,'table',...LX(t,A,6.8,4.6),y0+.06,A);bxL(gPl,t,A,4,9.6,6.4,7.4,y0+.06,y0+.95);
 /* planters along the parapet with olives, lavender and grasses */for(const [u,v,w,d] of[[0,7.2,8,.9],[-8,6,4,.9],[10,-4,.9,4],[-10.2,-1,.9,4]]){bxL(gPl,t,A,u-w/2,u+w/2,v-d/2,v+d/2,y0+.06,y0+.7);for(let k=0;k<3;k++){const [x,z]=LX(t,A,u+(w>d?(k-1)*w/3:0),v+(w>d?0:(k-1)*d/3));inst(L,'canopy',x,y0+1.2,-z,.9,.8,.9,0,[0x7f9455,0x9c8fb8,0xa7a86c][k])}}
 /* solar panels on the core's top */const yc=yF(NF)+3.9;for(let i=0;i<4;i++)for(let j=0;j<3;j++){const x=t.x-CR+.4+i*1.35,z=t.z-CR+.4+j*1.9;bxN(gPv,x,x+1.2,yc+.1,yc+.16,z,z+1.7)}}
/* ---------------------------------------------------------------- a whole-floor villa: living and kitchen at the west end, two bedrooms and baths at the east, a library on the sea side, the hall by the lift;
   oak floors, white walls, furniture, lamps, curtains; outside a deck all round, a plunge pool, loungers and a table */
const W2=(t,A,u,v)=>LX(t,A,u,v);
function villa(t,f){const L=LV[f],A=angF(t,f),y0=yF(f)+.03,y1=yF(f+1)-.36,gW=gb(L,'concrete',C.white2,true),gA=gb(L,'paint',0xe9e4da,false),gK=gb(L,'stone',0x3a3633,false),gKw=gb(L,'concrete',0xf2efe8,false),gWa=gb(L,'paint',0x9fcbd6,false),gS=gb(L,'stone',C.stone,false),gF=gb(L,'fabric',0xefe7d6,false),gR=gb(L,'fabric',C.cloth[(t.i+f)%8],false),gM=gb(L,'glass',0xdfe9ec,false);
 const R2=(a,b)=>hr(t.i*31+f*7+a*3.7+b)/*steady per villa*/;
 /* the partitions */const wall=(u0,u1,v0,v1)=>bxL(gW,t,A,u0,u1,v0,v1,y0,y1);
 wall(4.55,4.67,-6.8,-5.6);wall(4.55,4.67,-4.6,1.0);wall(4.55,4.67,2.0,6.8);wall(4.67,9,-.56,-.44);wall(4.67,5,2.44,2.56);wall(6,9,2.44,2.56);wall(4.67,5,-.56,-.44);
 wall(-8.2,-5.2,-.66,-.54);wall(-1.46,-1.34,4.6,6.8);wall(1.34,1.46,4.6,6.8);
 /* the living room: an L sofa facing the sea, armchairs, a low table, a rug, the television on the fin wall */
 bxL(gR,t,A,-8.6,-5.4,-5.8,-2.2,y0,y0+.015);const sc=C.sofa[(t.i+f)%6];putL(L,'fabric',t,A,-7,-2.0,y0+.22,3.2,.44,.9,sc);putL(L,'fabric',t,A,-7,-1.65,y0+.62,3.2,.5,.2,sc);putL(L,'fabric',t,A,-8.65,-3.2,y0+.22,.9,.44,2.4,sc);putL(L,'fabric',t,A,-9.0,-3.2,y0+.62,.2,.5,2.4,sc);
 for(let k=0;k<4;k++)putL(L,'fabric',t,A,-8.2+k*.8,-1.8,y0+.6,.45,.4,.14,C.cloth[(k+f)%8]);putL(L,'timber',t,A,-7,-4,y0+.2,1.4,.4,.8,C.oak);putL(L,'paint',t,A,-7.3,-4,y0+.45,.25,.12,.25,C.pot[f%9]);putL(L,'paint',t,A,-6.7,-3.9,y0+.44,.4,.05,.3,0x2b2f36);
 for(const u of[-5.4]){putL(L,'fabric',t,A,u,-5.4,y0+.25,.85,.5,.85,0xb9a58a);putL(L,'fabric',t,A,u+.3,-5.4,y0+.62,.2,.45,.85,0xb9a58a)}
 putL(L,'paint',t,A,-6.7,-.72,y0+1.4,1.6,.9,.04,0x15181c);putL(L,'timber',t,A,-6.7,-.8,y0+.25,2.6,.45,.4,C.oak);
 /* the floor lamp and the pendant over the table */putL(L,'steel',t,A,-5.6,-2.2,y0+.8,.03,1.6,.03,C.steel);putL(L,'lamp',t,A,-5.6,-2.2,y0+1.65,.36,.3,.36,null);
 /* the kitchen: a run of tall units on the north, an island with stools; the dining table for eight */
 bxL(gKw,t,A,-8.8,-5.2,5.9,6.6,y0,y0+2.3);bxL(gK,t,A,-8.8,-5.2,5.9,6.6,y0+.88,y0+.92);for(let k=0;k<6;k++)putL(L,'steel',t,A,-8.5+k*.6,5.88,y0+1.5,.02,.5,.02,C.steel2);
 bxL(gKw,t,A,-8.2,-5.8,3.8,4.8,y0,y0+.88);bxL(gK,t,A,-8.3,-5.7,3.7,4.9,y0+.88,y0+.93);for(let k=0;k<3;k++){const [sx,sz]=LXe(t,A,-7.8+k*.9,3.3);stool(L,sx,y0,sz)}
 putL(L,'steel',t,A,-7.4,4.3,y0+.96,.5,.03,.4,0x2b2f36);putL(L,'paint',t,A,-6.3,4.4,y0+1.02,.3,.18,.3,C.pot[(f+2)%9]);for(let k=0;k<3;k++){putL(L,'steel',t,A,-7.8+k*.9,4.3,y1-.5,.01,1,.01,C.steel);putL(L,'lamp',t,A,-7.8+k*.9,4.3,y1-1.05,.22,.2,.22,null)}
 const [dx1,dz1]=LX(t,A,-7,1.3),[dx2,dz2]=LX(t,A,-7,1.3);furn(L,'table',dx1,dz1,y0,A);const [ex,ez]=LX(t,A,-5.4,1.3);furn(L,'table',ex,ez,y0,A);
 /* the library on the sea side: a daybed under the glass, shelves on the core side */putL(L,'fabric',t,A,0,-6.1,y0+.25,2.6,.5,.9,0xe9e1d2);for(let k=0;k<3;k++)putL(L,'fabric',t,A,-.9+k*.9,-5.8,y0+.6,.5,.35,.14,C.cloth[(k+f+3)%8]);
 bxL(gA,t,A,-3.2,3.2,-4.75,-4.45,y0,y0+2.2);for(let r=0;r<4;r++)for(let k=0;k<10;k++)if(R2(r,k)<.8)putL(L,'paint',t,A,-2.9+k*.62,-4.42,y0+.3+r*.5,.4,.32,.06,C.pot[(r*3+k)%9]);
 putL(L,'fabric',t,A,2.4,-5.6,y0+.25,.8,.5,.8,0x8a6a4a);putL(L,'steel',t,A,3.1,-5.9,y0+.8,.03,1.6,.03,C.steel);putL(L,'lamp',t,A,3.1,-5.9,y0+1.65,.36,.3,.36,null);
 /* the master bedroom on the sea: the bed facing south, side tables and lamps, a bench; the wardrobe wall */
 putL(L,'timber',t,A,6.8,-2.4,y0+.18,2.1,.36,2.3,C.oak);putL(L,'fabric',t,A,6.8,-2.5,y0+.45,2,.22,2.1,0xf7f5f0);putL(L,'fabric',t,A,6.8,-3.1,y0+.58,2.05,.06,1.1,C.cloth[(f+t.i)%8]);
 putL(L,'fabric',t,A,6.8,-1.0,y0+.95,2.3,1.1,.1,0xb9a58a);for(const u of[6.3,7.3])putL(L,'fabric',t,A,u,-1.4,y0+.62,.6,.16,.36,0xffffff);
 for(const u of[5.4,8.2]){putL(L,'timber',t,A,u,-1.4,y0+.25,.5,.5,.42,C.oak);putL(L,'lamp',t,A,u,-1.4,y0+.68,.26,.36,.26,null)}putL(L,'fabric',t,A,6.8,-4.1,y0+.22,1.6,.44,.45,0x5b6b78);
 bxL(gKw,t,A,8.2,8.9,-6.6,-4.4,y0,y0+2.3);
 /* the master bath: a freestanding tub at the glass, twin basins, a walk-in shower, the WC */
 const [tx,tz]=LX(t,A,8.1,1);putL(L,'stone',t,A,8.1,1,y0+.3,.85,.6,1.8,0xf7f5f0);putL(L,'paint',t,A,8.1,1,y0+.61,.65,.02,1.6,0x9fcbd6);bxL(gS,t,A,5.0,7.0,2.0,2.42,y0,y0+.85);for(const u of[5.5,6.5])putL(L,'stone',t,A,u,2.2,y0+.9,.42,.08,.32,0xffffff);bxL(gM,t,A,5.0,7.0,2.42,2.44,y0+1.1,y0+2.2);
 bxL(gM,t,A,5.0,5.02,-.4,1.0,y0,y0+2.1);putL(L,'stone',t,A,5.4,.3,y0+.2,.4,.4,.55,0xffffff);
 /* the second bedroom on the land side, a desk; its shower room */putL(L,'timber',t,A,7,4.9,y0+.18,1.7,.36,2.1,C.oak);putL(L,'fabric',t,A,7,4.8,y0+.42,1.6,.2,1.9,0xf7f5f0);putL(L,'fabric',t,A,7,6.0,y0+.9,1.8,1,.1,0x8a9a8f);
 const [kx,kz]=LX(t,A,5.6,3.4);furn(L,'desk',kx,kz,y0,A+PI/2);
 /* the hall by the lift: a console, a mirror, a coat cupboard; powder room and laundry */putL(L,'stone',t,A,0,4.9,y0+.45,1.6,.9,.4,0xd8cfbb);putL(L,'glass',t,A,0,4.75,y0+1.6,1.1,1.1,.03,0xdfe9ec);putL(L,'paint',t,A,0,4.9,y0+1.0,.2,.2,.2,C.pot[(f+5)%9]);
 putL(L,'stone',t,A,-2.6,6.2,y0+.2,.4,.4,.55,0xffffff);putL(L,'concrete',t,A,2.6,6.1,y0+.45,.6,.9,.6,0xf2efe8);putL(L,'concrete',t,A,3.4,6.1,y0+.45,.6,.9,.6,0xf2efe8);
 /* art on the walls, plants */putL(L,'paint',t,A,4.5,-3,y0+1.6,.03,1.1,1.6,C.cloth[(f+1)%8]);furn(L,'plant',...LX(t,A,-8.6,-.2),y0,0);furn(L,'plant',...LX(t,A,3.9,-6.2),y0,0);furn(L,'plant',...LX(t,A,8.6,5.6),y0,0);
 /* curtains at the bedroom glass, half drawn */if(R2(9,9)<.7){for(const [a,b] of[[[4.8,-6.62],[6.2,-6.62]],[[8.82,-6.6],[8.82,-5.2]]])qL(gF,t,A,a,b,y0+.03,y1,null)}
 /* the terrace: deck, a plunge pool at the west end, loungers on the sea side, a table for six, planters at the corners */
 const pu0=-10.75,pu1=-9.25,pv0=-5.4,pv1=-1.4;bxL(gS,t,A,pu0-.12,pu1+.12,pv0-.12,pv1+.12,y0+.02,y0+.5);bxL(gWa,t,A,pu0,pu1,pv0,pv1,y0+.5,y0+.52);
 for(let k=0;k<2;k++){putL(L,'timber',t,A,-1.4+k*1.2,-7.4,y0+.2,.7,.1,1.9,C.oak,PI/2);putL(L,'fabric',t,A,-1.4+k*1.2,-7.4,y0+.29,.66,.06,1.1,0xf2efe8,PI/2)}
 const [ox,oz]=LX(t,A,-10,3.4);furn(L,'table',ox,oz,y0,A+PI/2);for(const [u,v] of[[-10.4,7.4],[10.4,7.4],[10.4,-7.4],[-10.4,-7.4]]){putL(L,'concrete',t,A,u,v,y0+.4,.9,.8,.9,0xd8d2c4);const [x,z]=LX(t,A,u,v);inst(L,'canopy',x,y0+1.05,-z,.55,.6,.55,0,0x6f8a55)}}
const LXe=(t,A,u,v)=>{const [x,z]=LX(t,A,u,v);return[x,-z]};
/* ---------------------------------------------------------------- the lobby: double glass, a stone desk, sofas round a low table, a wall of art, plants, the lift hall */
function lobby(t){const L=LV[0],A=t.b,y0=TOP+PL+.03,gS=gb(L,'stone',0xd8cfbb,true),gM=gb(L,'steel',C.steel,false);
 bxL(gS,t,A,3.4,7.8,2.6,3.6,y0,y0+1.1);bxL(gb(L,'stone',0x3a3633,false),t,A,3.3,7.9,2.5,3.7,y0+1.1,y0+1.16);putL(L,'paint',t,A,5.6,3.05,y0+1.25,.4,.25,.3,0x2b2f36);
 for(const [u,v,r] of[[-6,-3,0],[-6,-5.6,PI],[-3.4,-4.3,PI/2]]){const [x,z]=LX(t,A,u,v);furn(L,'sofa',x,z,y0,A+r)}putL(L,'stone',t,A,-6,-4.3,y0+.22,1.4,.44,1,0x3a3633);
 putL(L,'paint',t,A,-8.9,1,y0+1.8,.04,1.8,3.2,C.cloth[t.i%8]);for(const [u,v] of[[-8.4,5.8],[8.4,5.8],[8.4,-5.8],[-1,-6]])furn(L,'plant',...LX(t,A,u,v),y0,0);
 /* the entrance: glass doors in a steel frame on the land side, a mat */for(const u of[-1.6,0,1.6])putL(L,'steel',t,A,u,GV,y0+1.4,.08,2.8,.12,C.steel);putL(L,'steel',t,A,0,GV,y0+2.8,3.4,.1,.14,C.steel);putL(L,'paint',t,A,0,GV-1.2,y0+.01,2.4,.01,1.4,0x3a3633);
 for(let k=0;k<5;k++)putL(L,'lamp',t,A,-6+k*3,0,yF(1)-.7,.5,.12,.5,null);
 /* the luggage trolley, the post boxes */putL(L,'steel',t,A,7.4,5.6,y0+.9,.9,.04,.5,0xc9a24a);putL(L,'steel',t,A,7.4,5.6,y0+.12,.9,.06,.5,0xc9a24a);bxL(gM,t,A,8.6,8.9,-2,0,y0+.4,y0+1.9)}
/* ---------------------------------------------------------------- the planting: umbrella pines, cork oaks, maquis; kept clear of the towers, roads and car parks */
const clearOf=(x,z)=>{if(z<E(x)+8)return false;for(const t of TWR)if(Math.hypot(x-t.x,z-t.z)<16)return false;if(Math.abs(x-LANEX)<7&&z>ZSP-4)return false;if(Math.abs(z-ZSP)<7&&x>-108&&x<122)return false;if(Math.abs(z-ROAD)<9)return false;
 for(const t of TWR){const xs=t.row?t.x+6:t.x;if(Math.abs(x-xs)<6&&z>t.z&&z<ZSP)return false}for(const p of PKS)if(Math.abs(x-p.x)<p.w/2+3&&Math.abs(z-p.z)<p.d/2+3)return false;if(Math.abs(x-REST.x)<20&&z<REST.z+15)return false;return true};
function planting(){let n=0;for(let i=0;i<620&&n<240;i++){const x=-XW+10+hr(i*1.31)*(2*XW-20),z=E(x)+8+hr(i*2.77)*(ZN1-E(x)-14);if(!clearOf(x,z))continue;tree(x,-z,.9+hr(i*5.3)*.5,hr(i)<.8?'tree_stonepine':'tree_cypress',TOP);n++}
 for(let i=0;i<260;i++){const x=-XW+hr(i*3.7)*2*XW,z=E(x)+5+hr(i*5.9)*(ZN1-E(x)-8);if(!clearOf(x,z)&&z>E(x)+8)continue;asset(['shrub_round','grass_tuft','grass_tuft','shrub_round'][i%4],x,TOP,-z,i,1.2,undefined,LD)}M.trees=n}
/* ---------------------------------------------------------------- the details: the small things that make the place read as lived in and built properly.
   boats on the water and on the sand, a lifeguard chair and a beach kiosk, gulls on the ledges and in the air, dry-stone walls along the lane and the spine,
   a bus shelter on the N125, solar carports over the parking bays; and in every building, on every floor: downlights in the ceiling, a dark shadow line at the slab edge,
   the kitchen appliances, an outdoor shower and a pool ladder on the terrace, a fire cabinet and a green exit sign at the core */
const ROUND=typeof DR0!=='undefined',BEACHX=ROUND?-75:10;
function details(){
 /* boats: sailing boats and a motor launch out in the bay, kayaks and a rowing boat by the beach, a dinghy pulled up on the sand */
 const BT=[['boat_sail',-60,70,.4,1.2],['boat_sail',85,120,-.9,1.3],['boat_motor',30,95,2.2,1],['boat_sail',-130,150,1.1,1.25],['boat_motor',140,60,-1.6,1]];
 for(const [n,x,off,ry,s] of BT)asset(n,x,0,-(E(x)-4-off),ry,s,0xf4f2ec,M.L.water||G0);
 for(let k=0;k<3;k++){const x=BEACHX-6+k*5;asset(k==1?'boat_rowboat':'boat_kayak',x,0,-(E(x)-4-(ROUND?12:20)-k*2),.3+k*.5,1,[0xd9534f,0xf2c14e,0x3b7dd8][k],M.L.water||G0)}
 {const x=BEACHX+3;asset('boat_rowboat',x,.1,-(E(x)-4-beachW(x)*.45),1.3,1,0x5b8bb0,G0)}
 /* the lifeguard chair: four legs, a seat high up, a flag; and the kiosk at the back of the beach */
 {const x=BEACHX-2,zN=E(x)-4-beachW(x)*.55,gT=gb(G0,'timber',0xf4f2ec,false),gR=gb(G0,'paint',0xd9473f,false);
  for(const [dx,dz] of[[-.6,-.5],[.6,-.5],[-.6,.5],[.6,.5]])beam(gT,W(x+dx,0,zN+dz),W(x+dx*.55,2.1,zN+dz*.55),V(0,0,1),.1,.1);
  bxN(gT,x-.5,x+.5,2.05,2.15,zN-.45,zN+.45);bxN(gR,x-.5,x+.5,2.15,2.75,zN+.38,zN+.45);bxN(gT,x-.45,x+.45,2.6,2.65,zN-.4,zN+.4);
  for(let k=0;k<5;k++)bxN(gT,x+.62,x+.68,.3+k*.42,.36+k*.42,zN-.3,zN+.3);cyl(gT,W(x+.5,2.1,zN-.45),W(x+.5,4.3,zN-.45),.025,.025,6);bxN(gR,x+.52,x+1.3,3.7,4.25,zN-.46,zN-.44)}
 {const x=BEACHX+(ROUND?5:-12),zN=E(x)-4-1.8;if(!asset('kiosk',x,0,-zN,PI,1,0xe9e1cf,G0)){const g=gb(G0,'timber',0xe9e1cf,true);bxN(g,x-1.5,x+1.5,0,2.4,zN-1.2,zN+1.2);bxN(gb(G0,'fabric',0x2f6f8f,false),x-1.8,x+1.8,2.3,2.5,zN-1.6,zN+1.3)}}
 /* gulls: standing on the ledges of the cliff, and wheeling over the water */
 for(let i=0;i<26;i++){const x=-120+hr(i*4.3)*250,y=[6.1,13.8,20.1,28.4][i%4];asset('gull',x,y,-(CLZ(x,y)-.5),hr(i)*TAU,.9,0xf4f2ec,G0)}
 for(let i=0;i<14;i++){const x=-110+hr(i*9.1)*230,y=14+hr(i*2.7)*30;asset('gull',x,y,-(E(x)-12-hr(i*5.3)*60),hr(i*3)*TAU,1,0xf4f2ec,G0)}
 /* dry-stone walls: along both sides of the lane from the N125, and on the north side of the spine; coursed in two tones, the top a little uneven */
 const gD=gb(G0,'paint',0xcdbb98,false),gD2=gb(G0,'paint',0xb9a581,false);
 const dwall=(xa,za,xb,zb)=>{const L=Math.hypot(xb-xa,zb-za),n=Math.max(1,Math.round(L/1.3));for(let k=0;k<n;k++){const a=k/n,b=(k+1)/n,x0=xa+(xb-xa)*a,z0=za+(zb-za)*a,x1=xa+(xb-xa)*b,z1=za+(zb-za)*b,h=.7+hr(x0*1.7+z0)*.18;
   cube(k%2?gD:gD2,W((x0+x1)/2,TOP+h/2,(z0+z1)/2),Math.hypot(x1-x0,z1-z0)+.02,h,.5,Math.atan2(z1-z0,x1-x0));cube(gD2,W((x0+x1)/2,TOP+h+.06,(z0+z1)/2),Math.hypot(x1-x0,z1-z0)*.9,.12,.38,Math.atan2(z1-z0,x1-x0))}};
 for(const s of[-5,5])dwall(LANEX+s,ZSP+5.6,LANEX+s,ROAD-9);
 dwall(-100,ZSP+5.6,LANEX-5,ZSP+5.6);dwall(LANEX+5,ZSP+5.6,114,ZSP+5.6);
 /* the bus shelter on the N125: a glass back, a thin roof, a bench, the timetable */
 {const x=LANEX+14,zN=ROAD-5.2,gG=gb(G0,'glass',null,false),gS=gb(G0,'steel',C.steel,false),gW=gb(G0,'concrete',C.white,true);
  for(const dx of[-1.9,1.9])bxN(gS,x+dx-.05,x+dx+.05,TOP,TOP+2.5,zN-.05,zN+.05);bxN(gG,x-1.9,x+1.9,TOP+.15,TOP+2.4,zN-.02,zN+.02);bxN(gW,x-2.1,x+2.1,TOP+2.5,TOP+2.62,zN-1.4,zN+.15);
  bxN(gb(G0,'timber',C.oak,false),x-1.5,x+1.5,TOP+.42,TOP+.48,zN-.6,zN-.15);bxN(gb(G0,'paint',0x1f4f7a,false),x+1.6,x+1.85,TOP+.9,TOP+2.1,zN-.08,zN-.03)}
 /* solar carports over the bays: a cantilevered PV roof on steel posts at the back of each row; the pine in the car park keeps its sky */
 const gPV=gb(G0,'pv',null,false),gPs=gb(G0,'steel',C.steel,false);
 for(const p of PKS){const x0=p.x-p.w/2,x1=p.x+p.w/2,z0=p.z-p.d/2,z1=p.z+p.d/2,rows=p.d>=14?[[z1-5,z1,1],[z0,z0+5,0]]:[[z1-5,z1,1]];
  for(const [za,zb,north] of rows){const xe=north?x1-.3:x1-3.4,zo=north?zb-.25:za+.25;bxN(gPV,x0+.3,xe,TOP+2.62,TOP+2.7,za-.2,zb+.1);
   for(let x=x0+1;x<xe;x+=5){bxN(gPs,x-.08,x+.08,TOP,TOP+2.6,zo-.08,zo+.08);bxN(gPs,x-.05,x+.05,TOP+2.5,TOP+2.6,za,zb)}bxN(gPs,x0+.3,xe,TOP+2.5,TOP+2.6,zo-.06,zo+.06)}}
 TWR.forEach(towerKit);
}
function towerKit(t){
 for(let f=0;f<=NF;f++){const L=LV[f],y0=f?yF(f):TOP+PL,A=ROUND?0:angF(t,f);
  /* the shadow line: a dark reveal just under the slab edge, which makes the slabs read as thin, crisp blades */
  if(f){const gR=gb(L,'paint',0x3c3a37,false),y=yF(f)-.2;if(ROUND)ringBeam(gR,t.x,t.z,RF(f)+.012,y,56,.03,.035);else{const eu=BW/2+.01,ev=BD/2+.01;bxL(gR,t,A,-eu,eu,ev,ev+.02,y,y+.035);bxL(gR,t,A,-eu,eu,-ev-.02,-ev,y,y+.035);bxL(gR,t,A,eu,eu+.02,-ev,ev,y,y+.035);bxL(gR,t,A,-eu-.02,-eu,-ev,ev,y,y+.035)}}
  /* the core: a red fire-hose cabinet beside the stair door, a green exit sign over it */
  {const x=t.x+CR+.17,z=t.z;inst(L,'paint',x,y0+1.3,-(z-1.9),.08,.8,.6,0,0xc8312b);inst(L,'paint',x,y0+2.45,-z,.06,.16,.42,0,0x2fa35a)}
  if(f<1||f>=NF)continue;
  /* the downlights, set in the underside of the slab above (they travel with that slab in the exploded view) */
  {const Lu=LV[f+1],gL=gb(Lu,'lamp',null,false),yl=yF(f+1)-.325;
   if(ROUND){const rg=RG(f);for(const r of[5.6,8.4,11])if(r<rg-.6){const n=Math.round(TAU*r/2.6);for(let k=0;k<n;k++){const a=(k+.5)/n*TAU,u=r*Math.cos(a),v=r*Math.sin(a);bxL(gL,t,A,u-.09,u+.09,v-.09,v+.09,yl-.02,yl)}}}
   else for(let u=-7.8;u<=7.81;u+=2.6)for(let v=-5.4;v<=5.41;v+=2.7){if(Math.abs(u)<CR+.9&&Math.abs(v)<CR+.9)continue;bxL(gL,t,A,u-.09,u+.09,v-.09,v+.09,yl-.02,yl)}}
  if(!ROUND){
   /* the kitchen: an integrated steel fridge at the end of the tall run, a black-glass oven at eye height, the hob on the worktop */
   putL(L,'steel',t,A,-8.35,5.86,y0+1.03,.8,2.0,.03,0xc9ccce);putL(L,'paint',t,A,-6.1,5.86,y0+1.25,.6,.6,.03,0x1e2023);putL(L,'paint',t,A,-6.9,6.25,y0+.925,.6,.01,.5,0x141516);
   /* the terrace: a steel ladder into the plunge pool, an outdoor shower beside it, a barbecue by the table */
   for(const dv of[-.25,.25])cyl(gb(L,'steel',C.steel2,false),LP(t,A,-9.4,-3.4+dv,y0+.3),LP(t,A,-9.05,-3.4+dv,y0+1.05),.02,.02,6);
   {const g=gb(L,'steel',C.steel2,false);cyl(g,LP(t,A,-10.4,-6.3,y0),LP(t,A,-10.4,-6.3,y0+2.2),.035,.035,6);cyl(g,LP(t,A,-10.4,-6.3,y0+2.2),LP(t,A,-10.05,-6.3,y0+2.2),.025,.025,6);putL(L,'steel',t,A,-10.0,-6.3,y0+2.15,.22,.03,.22,C.steel2);putL(L,'timber',t,A,-10.2,-6.3,y0+.03,.8,.04,.8,C.oak)}
   putL(L,'paint',t,A,-10.3,5.7,y0+.45,.6,.9,.9,0x2b2f36);putL(L,'steel',t,A,-10.3,5.7,y0+.93,.62,.06,.92,C.steel2)}
  else{
   /* round villas: the pool ladder and the outdoor shower by the pool on the south-west, a barbecue on the east deck */
   const rg=RG(f),PA2=(a,r)=>[r*Math.cos(a),r*Math.sin(a)],gS=gb(L,'steel',C.steel2,false);
   {const a=-PI*.62,[u,v]=PA2(a,rg+.12),ct=Math.cos(a+PI/2),st=Math.sin(a+PI/2);for(const d of[-.25,.25])cyl(gS,LP(t,A,u+ct*d,v+st*d,y0+1.05),LP(t,A,u+ct*d+Math.cos(a)*.35,v+st*d+Math.sin(a)*.35,y0+.3),.02,.02,6)}
   {const [u,v]=PA2(-PI*.73,rg+.6);cyl(gS,LP(t,A,u,v,y0),LP(t,A,u,v,y0+2.2),.035,.035,6);putL(L,'steel',t,A,u,v,y0+2.15,.22,.03,.22,C.steel2);putL(L,'timber',t,A,u,v,y0+.03,.8,.04,.8,C.oak)}
   if(RF(f)-rg>1.3){const [u,v]=PA2(PI*.2,rg+.65);putL(L,'paint',t,A,u,v,y0+.45,.6,.9,.6,0x2b2f36,PI*.2);putL(L,'steel',t,A,u,v,y0+.93,.62,.06,.62,C.steel2,PI*.2)}}}
}
/* ---------------------------------------------------------------- people: on the beach and in the sea, along the promenade, at the restaurant and its pool, in the lobbies, the villas and on their terraces, on the roofs, by the cars */
function people(){let n=0;const P=(x,zN,y,par,o)=>{personN(x,zN,y,par,o);n++};
 for(let i=0;i<40;i++){const x=-16+R()*52,w=beachW(x);if(w<4)continue;const z=CLZ(x,0)-1.5-R()*(w-2);P(x,z,.5,LD,R()<.4?{sit:1}:{})}
 /* swimmers: heads and shoulders in the surf */for(let i=0;i<10;i++){const x=-6+R()*36,z=CLZ(x,0)-beachW(x)-3-R()*10;const g=gb(LD,'paint',0xd9a98a,false);lathe(g,x,-.1,-z,[[.16,0],[.18,.12],[.12,.25],[.01,.38]],6);n++}
 for(let i=0;i<34;i++){const x=-140+R()*300;if(Math.abs(x-REST.x)<18)continue;P(x,E(x)+4.6,TOP+.18,LD)}
 /* the restaurant: diners at the tables, guests on the loungers */for(let i=0;i<16;i++){const k=i%5,j=(i/5|0)%2;asset(R()<.5?'man_sit':'woman_sit',REST.x-14+3+k*4.2+(i%2?-.4:.4),TOP+.3,-(REST.z+2.2+j*4+(i%2?.65:-.65)),i%2?0:PI,1,pick(PCOL),LD);n++}
 for(let i=0;i<7;i++){asset(R()<.5?'man_sit':'woman_sit',REST.x-16+1+i*3.4,TOP+.3,-(REST.z-4+2.6),PI,1,pick(PCOL),LD);n++}
 /* the lobbies, the drop-offs */for(const t of TWR){for(let k=0;k<3;k++){const [x,z]=LX(t,t.b,-4+R()*8,-3+R()*8);P(x,z,TOP+PL+.03,LV[0],{stand:1})}const [x,z]=LX(t,t.b,2,12);P(x,z,TOP+.12,LV[0],{stand:1})}
 /* in the villas and out on the terraces */for(const t of TWR)for(let f=1;f<NF;f++){const A=angF(t,f),y=yF(f)+.03;if(R()<.3){const [x,z]=LX(t,A,-7+R()*3,-3.5+R()*2);P(x,z,y,LV[f],{stand:1})}if(R()<.25){const [x,z]=LX(t,A,-6+R()*12,-7.4);P(x,z,y,LV[f],{stand:1})}if(R()<.1){const [x,z]=LX(t,A,10.2,-2+R()*4);P(x,z,y,LV[f],{stand:1})}}
 /* on the roofs */for(const t of TWR){const A=angF(t,NF),y=yF(NF)+.06;for(let k=0;k<2;k++){const [x,z]=LX(t,A,-2+R()*10,-2+R()*6);P(x,z,y,LV[NF],{stand:1})}}
 /* by the car parks and on the paths */for(const p of PKS)if(R()<.6)P(p.x+(R()-.5)*p.w*.6,p.z-p.d/2-1,TOP+.08,LD);for(const t of TWR)if(t.row===0)P(t.x+4,t.z-12,TOP+.08,LD);M.crowd=n}
/* ---------------------------------------------------------------- the storeys, for the panel and the exploded view */
function meta(){const rm=(n,us,ar,x,y,zN)=>({nm:n,use:us,ar,local:W(x,y,zN)});const t0=TWR[1];
 const fl=[{n:'Ground, +30: seven lobbies',t:'The ground floor · seven glass lobbies on stone podiums, each with a stone desk, sofas, the lift hall and a canopy over its drop-off; the car parks behind, the promenade, the restaurant and its infinity pool on the edge',y:TOP,area:7*BW*BD,rooms:[rm('Lobby, tower 2','civic',250,t0.x,TOP+1,t0.z),rm('The restaurant','civic',340,REST.x,TOP+1,REST.z+6)]}];
 for(let f=1;f<NF;f++)fl.push({n:`Villa floor ${f}, +${Math.round(yF(f))}`,t:`Floor ${f} · seven whole-floor villas, one in each tower, every slab turned ${Math.round(f*TW/D2R)}° on the ground floor; living and kitchen west, two bedrooms east, a library on the sea, a deck all round with a plunge pool`,y:yF(f),area:7*BW*BD,rooms:TWR.slice(0,3).map((t,k)=>rm(`Villa ${f}${'ABCDEFG'[k]}`,'residential',300,t.x,yF(f)+1,t.z))});
 fl.push({n:`The roofs, +${Math.round(yF(NF))}`,t:'The roofs · a garden for each top villa: a pool on the sea side, a pergola and outdoor kitchen, planters of olive and lavender at the glass parapet; solar panels on the cores',y:yF(NF),area:7*BW*BD,rooms:TWR.slice(0,3).map(t=>rm('Roof garden','green',250,t.x,yF(NF)+1,t.z))});
 fl.forEach((f,k)=>{const L=LV[k];L.userData.info={t:f.t,s:f.rooms.map(r=>r.nm).join(' · ')};L.userData.fl={name:f.n,lv:k,y:f.y,area:Math.round(f.area/10)*10,fg:L,rooms:f.rooms};M.floorList.push(L)});
 TWR.forEach((t,k)=>M.fps.push({name:`Tower ${k+1}`,x:t.x,z:-t.z,w:BW,d:BD,ry:-t.b,floors:NF,top:yF(NF)+4,lvTop:NF,kind:'vol',label:false,use:'residential',y0:TOP,area:BW*BD}));
 M.R1=175;M.cy=TOP+18;M.hk=1;M.gapX=7;M.walkStart={x:LANEX+2.5,z:-(ROAD-10),yaw:PI};M.startMode=window.__noEx?null:'explode'}
return function(p,Rr){M=K.M;R=Rr||M.R;gen();};
});
