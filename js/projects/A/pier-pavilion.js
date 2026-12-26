/* Debnath Studio · Pier Pavilion (pier-pavilion) · project model, from the approved draft (sketches/pier-pavilion-c1..c8, option B).
   The old homepage swell, the roof of the first Terrace Market, made four times bigger: y = 4·(3.4 + .55 sin(1.05x/4 + .35u) + .2 cos(1.7u)
   + .18 sin(2.2x/4)), u = (zN − 4)/4, over 43.2 × 20.8 m, 9.9–17.1 m high, on five glulam trees standing on base plates bolted to the old
   quay slab. The dining deck hangs at +4.6 between the trees and six slim posts at the quay edge, above the 100-year flood: a glass dining
   room for 96 with a glass roof under the swell, the bar, a cork-clad kitchen, a terrace and a balcony bar over the Douro. The quay below
   stays public: the ten coloured stalls of the old market, on wheels. Cais da Ribeira, Porto. x east along the river, z south (the river),
   y up, metres. Geometry is shared with the sketches (tools/concept-sketch/pier-pavilion-B/geo.js, which uses z north: z here = −zN). */
Studio.register('pier-pavilion',function(K){'use strict';
const {box,mesh,inst,asset,T,ZQ,ground}=K;
let M,R;
const V=(x,y,z)=>new T.Vector3(x,y,z),D2R=Math.PI/180,PI=Math.PI;
/* ---------- design geometry (identical to the sketches) ---------- */
const KS=4,Y=(x,z)=>3.4+.55*Math.sin(x*1.05+z*.35)+.2*Math.cos(z*1.7)+.18*Math.sin(x*2.2);
const H=(x,z)=>KS*Y(x/KS,(-z-4)/KS);                                    /* the swell, ×4, centred on zN = 4 */
const RF={x0:-21.6,x1:21.6,z0:-14.4,z1:6.4},TH=.32,LT=.2,SOFF=-TH-2*LT;   /* roof extent; skin; two lath layers */
const TX=[-16,-8,0,8,16],TZ=-4,POSTS=[-18,-11,-4,3,10,17],PZ=5.4;
const DK={x0:-19,x1:19,z0:-6.5,z1:9,y:4.6};                               /* the deck */
const RM={x0:-18,x1:7,z0:-5.8,z1:7.5,h:3.8},KI={x0:9,x1:18,z0:-1.5,z1:7.5,h:3.8},BAR={x0:2.6,x1:6.4,z0:-4.8,z1:-2.2};
const ST={x0:-28,x1:-19.6,z0:-2.5,z1:-.5},LF={x0:-22.4,x1:-20.2,z0:-5.2,z1:-3};
const STALLS=Array.from({length:10},(_,i)=>({x:(-5+i*1.12)*4,z:i%2?-12.2:-9,w:2.9,d:2.2,h:3.2,c:[0xe07a4f,0xe9c25a,0x7fbf98,0x9aa8e0][i%4],face:i%2?-1:1,use:['Fish','Flowers','Port and wine','Books','Bakery','Cork and crafts','Coffee','Tiles','Fruit','Information'][i]}));
const yf=tx=>.68*H(tx,TZ);                                                 /* crown height of a tree */
/* ---------- merged-geometry builders ---------- */
function Geo(){return{p:[],u:[],i:[]}}
function quad(g,a,b,c,d,out){const n=g.p.length/3;for(const q of[a,b,c,d])g.p.push(q.x,q.y,q.z);g.u.push(0,0,1,0,1,1,0,1);
 const e1=V().subVectors(b,a),e2=V().subVectors(d,a),nn=V().crossVectors(e1,e2);if(out&&nn.dot(out)<0)g.i.push(n,n+3,n+2,n,n+2,n+1);else g.i.push(n,n+1,n+2,n,n+2,n+3)}
function beam(g,A,B,up,w,h){const t=V().subVectors(B,A),L=t.length();if(L<1e-3)return;t.normalize();const n=V().copy(up).addScaledVector(t,-up.dot(t));if(n.lengthSq()<1e-6)n.set(1,0,0);n.normalize();const b=V().crossVectors(t,n).normalize();
 const c=(P,sb,sn)=>V().copy(P).addScaledVector(b,sb*w/2).addScaledVector(n,sn*h/2);const a00=c(A,-1,-1),a10=c(A,1,-1),a11=c(A,1,1),a01=c(A,-1,1),b00=c(B,-1,-1),b10=c(B,1,-1),b11=c(B,1,1),b01=c(B,-1,1);
 quad(g,a10,b10,b11,a11,b);quad(g,a00,a01,b01,b00,V().copy(b).negate());quad(g,a01,a11,b11,b01,n);quad(g,a00,b00,b10,a10,V().copy(n).negate());quad(g,a00,a10,a11,a01,V().copy(t).negate());quad(g,b00,b01,b11,b10,t)}
function arm(g,P0,P1,P2,w0,h0,w1,h1,n=8){let prev=P0;for(let i=1;i<=n;i++){const t=i/n,a=(1-t)*(1-t),b=2*(1-t)*t,c=t*t;const P=V(a*P0.x+b*P1.x+c*P2.x,a*P0.y+b*P1.y+c*P2.y,a*P0.z+b*P1.z+c*P2.z);const f=(i-.5)/n;
  const up=V().subVectors(P,prev).cross(V(0,1,0)).cross(V().subVectors(P,prev));if(up.y<0)up.negate();beam(g,prev,P,up.lengthSq()>1e-6?up.normalize():V(0,1,0),w0+(w1-w0)*f,h0+(h1-h0)*f);prev=P}}
function cube(g,c,w,h,d,ry=0){const cs=Math.cos(ry),sn=Math.sin(ry),P=(x,y,z)=>V(c.x+x*cs+z*sn,c.y+y,c.z-x*sn+z*cs),X=w/2,Yh=h/2,Z=d/2;
 const p=[P(-X,-Yh,-Z),P(X,-Yh,-Z),P(X,Yh,-Z),P(-X,Yh,-Z),P(-X,-Yh,Z),P(X,-Yh,Z),P(X,Yh,Z),P(-X,Yh,Z)],o=i=>V().subVectors(p[i],c);
 quad(g,p[4],p[5],p[6],p[7],o(6).add(o(4)));quad(g,p[1],p[0],p[3],p[2],o(2).add(o(0)));quad(g,p[5],p[1],p[2],p[6],o(1).add(o(6)));quad(g,p[0],p[4],p[7],p[3],o(0).add(o(7)));quad(g,p[3],p[7],p[6],p[2],V(0,1,0));quad(g,p[0],p[1],p[5],p[4],V(0,-1,0))}
const bx=(g,x0,x1,y0,y1,z0,z1)=>cube(g,V((x0+x1)/2,(y0+y1)/2,(z0+z1)/2),x1-x0,y1-y0,z1-z0);
function emit(parent,g,role,o={}){if(!g.i.length)return null;const G2=new T.BufferGeometry();G2.setAttribute('position',new T.Float32BufferAttribute(g.p,3));G2.setAttribute('uv',new T.Float32BufferAttribute(g.u,2));G2.setIndex(g.i);G2.computeVertexNormals();return mesh(parent,G2,role,{edge:false,...o})}
/* a ribbon that follows the roof: polyline of [x,z], width w, at H+dy, thickness th */
function ribbon(g,pts,w,dy,th){const n=pts.length;for(let i=0;i<n-1;i++){const [xa,za]=pts[i],[xb,zb]=pts[i+1],tx=xb-xa,tz=zb-za,l=Math.hypot(tx,tz)||1,nx=-tz/l*w/2,nz=tx/l*w/2;
  const A=(x,z,d)=>V(x,H(x,z)+dy+d,z);const a0=A(xa+nx,za+nz,0),a1=A(xa-nx,za-nz,0),b0=A(xb+nx,zb+nz,0),b1=A(xb-nx,zb-nz,0),c0=A(xa+nx,za+nz,th),c1=A(xa-nx,za-nz,th),d0=A(xb+nx,zb+nz,th),d1=A(xb-nx,zb-nz,th);
  quad(g,c0,d0,d1,c1,V(0,1,0));quad(g,a0,b0,d0,c0,V(nx,0,nz));quad(g,a1,c1,d1,b1,V(-nx,0,-nz))}}
const skin=m=>{if(m){m.userData.skin=1;M.skins.push(m)}return m};
const PLAINUSE=new Set(['field','stucco','paint','container']);
let GBS;const gb=(parent,role,col=null,edge=true,sk=false)=>{const k=parent.uuid+'|'+role+'|'+col+'|'+edge+'|'+sk;let e=GBS.get(k);if(!e){e={parent,role,col,edge,sk,g:Geo()};GBS.set(k,e)}return e.g};
const flushGB=()=>GBS.forEach(e=>{const m=emit(e.parent,e.g,e.role,{use:e.col!=null?(PLAINUSE.has(e.role)?+e.col:'c:'+e.col):undefined,edge:e.edge});if(e.sk)skin(m)});
/* colours */
const C={oak:0xc89a62,larch:0xb98251,stone:0xbdb6a8,granite:0x9d978c,steelW:0xe6e9ea,dark:0x2b2f36,linen:0xf3efe6,cork:0x9c7650,brass:0xc9a24a,glassG:0x2f5e3c,red:0xc4532f,blue:0x3d5a6e,azul:0x3f6fa8,leaf:0x4f7e40,leaf2:0x6f9a4a,bread:0xc08a4a,ice:0xe8eef0};
/* ---------- the sun over Porto ---------- */
const LAT=41.15;
const SUN=(h,dec=23.44)=>{const r=D2R,Hh=(h-12)*15*r,L=LAT*r,D=dec*r;const alt=Math.asin(Math.sin(L)*Math.sin(D)+Math.cos(L)*Math.cos(D)*Math.cos(Hh));
 const az=Math.atan2(Math.sin(Hh),Math.cos(Hh)*Math.sin(L)-Math.tan(D)*Math.cos(L))/r+180;return{alt:alt/r,az}};
const SDIR=h=>{const s=SUN(h),a=s.az*D2R,e=s.alt*D2R;return[-Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)]};
/* ---------- people ---------- */
const WALKERS=['man_walk','woman_walk','woman_walk_bag','man_walk_backpack','man_walk_2','woman_walk_2','man_phone','woman_phone','child_walk'],STAND=['man_stand','woman_stand','man_stand_2','woman_stand_2','child_stand'],PCOL=[0x2b2f36,0x5b6b78,0x8a3a2a,0xd9d4cb,0x3f5e3c,0x6d655a,0xc4532f,0x2f5f8d,0xe8b24a];
const pick=a=>a[(R()*a.length)|0];
const person=(x,z,y,par,o={})=>asset(o.sit?pick(['man_sit','woman_sit']):pick(o.stand?STAND:R()<.6?WALKERS:STAND),x,y,z,o.ry!=null?o.ry:R()*6.283,1,o.col!=null?o.col:pick(PCOL),par);

const gen=()=>{
 GBS=new Map();
 const G0=M.L.ground,CX=M.L.context;
 const mk=(lv,y0=0)=>{const g=new T.Group();g.userData.level=lv;g.userData.y0=0;g.userData.yb=y0;/* geometry is absolute: the group sits at 0 */M.L.building.add(g);M.floors.push(g);return g};
 const L0=mk(0),L1=mk(1,DK.y),L2=mk(2,9.9);
 M.sunFn=h=>{const d=SDIR(h);return d};
 /* =================== the river and the quay =================== */
 ground({water:6});
 quay();swellRoof();trees();deck();room();bar();kitchen();terrace();stairLift();stalls();details();context();more();
 flushGB();meta();

 /* ---------------------------------------------------------------- the quay */
 function quay(){
  const gS=gb(G0,'stone','0xbdb6a8',false),gJ=gb(G0,'paint','0x9d978c',false);
  bx(gS,-120,120,0,.12,-23,5.4);
  /* granite setts in bands, joints every 1.2 m, a darker granite edge band and kerb */
  for(let x=-119.4;x<120;x+=1.2)bx(gJ,x-.01,x+.01,.12,.125,-23,4.4);for(let z=-22.4;z<4.4;z+=3.6)bx(gJ,-120,120,.12,.125,z-.01,z+.01);
  bx(gb(G0,'stone','0x8f897e',true),-120,120,0,.2,4.4,5.5);
  /* the quay wall face down to the water, with ladders and mooring rings */
  for(let x=-108;x<=108;x+=36){for(let y=-1.2;y<0;y+=.3)inst(G0,'steel',x,y,6.66,.6,.04,.05,0,0x3a3f45);inst(G0,'steel',x-.28,-.6,6.66,.05,1.3,.05,0,0x3a3f45);inst(G0,'steel',x+.28,-.6,6.66,.05,1.3,.05,0,0x3a3f45)}
  /* iron bollards along the edge, a life-ring post every 30 m */
  for(let x=-114;x<=114;x+=6){inst(G0,'body',x,.42,5,.34,.6,.34,0,0x2b2f36);inst(G0,'head',x,.76,5,.22,.12,.22,0,0x2b2f36)}
  for(let x=-105;x<=105;x+=30){inst(G0,'steel',x+3,.9,4.8,.08,1.6,.08,0,0x6a6d71);const g=new T.TorusGeometry(.32,.07,8,18);const m=mesh(G0,g,'paint',{use:0xd9472f});m.position.set(x+3,1.35,4.85);}
  /* the street behind the quay and the pavement in front of the houses */
  box(CX,'road',0,.1,-25.5,260,.12,5,{edge:false,plain:true,ry:1e-6});for(let x=-128;x<130;x+=6)inst(CX,'paint',x,.165,-25.5,2.4,.01,.12,0,0xf3ebd9);
  box(CX,'stone',0,.14,-27.6,260,.16,1.4,{edge:false,plain:true,use:0x9d978c});
 }
 /* ---------------------------------------------------------------- the swell */
 function swellRoof(){const RL=new T.Group();L2.add(RL);
  const st=.4,nx=Math.round((RF.x1-RF.x0)/st),nz=Math.round((RF.z1-RF.z0)/st),top=Geo(),sof=Geo();
  const P=(i,j,dy)=>{const x=RF.x0+i*st,z=RF.z0+j*st;return V(x,H(x,z)+dy,z)};
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){quad(top,P(i,j,0),P(i+1,j,0),P(i+1,j+1,0),P(i,j+1,0),V(0,1,0));quad(sof,P(i,j,-TH),P(i+1,j,-TH),P(i+1,j+1,-TH),P(i,j+1,-TH),V(0,-1,0))}
  skin(emit(RL,top,'shell',{edge:false}));skin(emit(RL,sof,'timber'));
  /* the lattice: two crossed layers of glulam laths at 2 m under the soffit */
  const lat=Geo(),up=V(0,1,0);for(let x=-20;x<=20.01;x+=2){let prev=null;for(let z=RF.z0+.25;z<=RF.z1-.25+1e-6;z+=1){const p=V(x,H(x,z)-TH-LT/2,z);if(prev)beam(lat,prev,p,up,.12,LT);prev=p}}
  for(let z=-14;z<=6.01;z+=2){let prev=null;for(let x=RF.x0+.25;x<=RF.x1-.25+1e-6;x+=1){const p=V(x,H(x,z)-TH-1.5*LT,z);if(prev)beam(lat,prev,p,up,.12,LT);prev=p}}
  emit(RL,lat,'timber',{edge:true});
  /* nodes: small steel plates where the laths cross over the trees' fingers */
  for(let x=-20;x<=20.01;x+=2)for(let z=-14;z<=6.01;z+=2)inst(RL,'steel',x,H(x,z)-TH-2*LT-.02,z,.22,.03,.22,0,0x6a6d71);
  /* the edge: a timber fascia and a zinc cap all round */
  const fas=Geo(),cap=Geo();const edge=(xa,za,xb,zb,o)=>{const n=Math.ceil(Math.hypot(xb-xa,zb-za)/.8);for(let k=0;k<n;k++){const x0=xa+(xb-xa)*k/n,z0=za+(zb-za)*k/n,x1=xa+(xb-xa)*(k+1)/n,z1=za+(zb-za)*(k+1)/n;
    quad(fas,V(x0,H(x0,z0)+SOFF,z0),V(x1,H(x1,z1)+SOFF,z1),V(x1,H(x1,z1)+.1,z1),V(x0,H(x0,z0)+.1,z0),o)}
   const pts=[];for(let k=0;k<=n;k++)pts.push([xa+(xb-xa)*k/n,za+(zb-za)*k/n]);ribbon(cap,pts,.5,.08,.06)};
  edge(RF.x0,RF.z0,RF.x1,RF.z0,V(0,0,-1));edge(RF.x1,RF.z0,RF.x1,RF.z1,V(1,0,0));edge(RF.x1,RF.z1,RF.x0,RF.z1,V(0,0,1));edge(RF.x0,RF.z1,RF.x0,RF.z0,V(-1,0,0));
  emit(RL,fas,'ftimber',{edge:true});emit(RL,cap,'frame');
  /* zinc ribs every 4 m over the shingles, a dark gutter round the eaves */
  const rib=Geo(),gtr=Geo();for(let x=-20;x<=20.01;x+=4){const pts=[];for(let z=RF.z0+.4;z<=RF.z1-.4+1e-6;z+=.4)pts.push([x,z]);ribbon(rib,pts,.14,0,.05)}
  for(let z=-12;z<=4.01;z+=4){const pts=[];for(let x=RF.x0+.4;x<=RF.x1-.4+1e-6;x+=.4)pts.push([x,z]);ribbon(rib,pts,.14,0,.05)}
  const per=(xa,za,xb,zb,ox,oz)=>{const n=Math.ceil(Math.hypot(xb-xa,zb-za)/.8),pts=[];for(let k=0;k<=n;k++)pts.push([xa+(xb-xa)*k/n+ox,za+(zb-za)*k/n+oz]);ribbon(gtr,pts,.45,0,.07)};
  per(RF.x0+.4,RF.z0,RF.x1-.4,RF.z0,0,.3);per(RF.x0+.4,RF.z1,RF.x1-.4,RF.z1,0,-.3);per(RF.x0,RF.z0+.4,RF.x0,RF.z1-.4,.3,0);per(RF.x1,RF.z0+.4,RF.x1,RF.z1-.4,-.3,0);
  emit(RL,rib,'zinc',{edge:true});emit(RL,gtr,'roofdark',{edge:true});
  /* rain chains at the low points of the eaves, into granite rain basins on the quay */
  {const lows=[];const scan=(xa,za,xb,zb)=>{const n=160;let prev=null,pp=null;for(let k=0;k<=n;k++){const x=xa+(xb-xa)*k/n,z=za+(zb-za)*k/n,h=H(x,z);if(pp&&prev&&prev.h<pp.h&&prev.h<=h)lows.push([prev.x,prev.z,prev.h]);pp=prev;prev={x,z,h}}};
   scan(RF.x0+1,RF.z0,RF.x1-1,RF.z0);scan(RF.x0+1,RF.z1,RF.x1-1,RF.z1);scan(RF.x0,RF.z0+1,RF.x0,RF.z1-1);scan(RF.x1,RF.z0+1,RF.x1,RF.z1-1);
   for(const [x,z,h] of lows){const ox=Math.abs(x)>21?Math.sign(x)*.4:0,oz=z<-14?-.4:z>6?.4:0,cx=x+ox,cz=z+oz;if(cz>4.5)continue;
    for(let y=h-.9;y>.7;y-=.32)inst(L2,'steel',cx,y,cz,.1,.26,.05,(y*7)%3,0x6a6d71);inst(L2,'frame',cx,h-.75,cz,.36,.22,.36,0);
    const gp=gb(L0,'stone','0x8f897e',true);bx(gp,cx-1.4,cx+1.4,.12,.62,cz-1.4,cz+1.4);bx(gb(L0,'lawn',null,false),cx-1.2,cx+1.2,.62,.66,cz-1.2,cz+1.2);
    for(let k=0;k<5;k++)asset(k%2?'reeds_clump':'grass_tuft',cx+(R()-.5)*2,.66,cz+(R()-.5)*2,R()*6,.7,0x5d7a3c,L0)}}
  /* pendant lights from the lattice over the quay, outside the deck */
  for(let x=-18;x<=18;x+=6)for(const z of[-13,-10.5,-7.5]){const y=H(x,z)+SOFF;inst(RL,'frame',x,(y+4.2)/2,z,.015,y-4.2,.015,0);inst(RL,'lamp',x,4.05,z,.35,.22,.35,0)}
 }
 /* ---------------------------------------------------------------- the five great trees */
 function trees(){const gq=Geo(),ga=Geo(),gf=Geo(),gp=Geo();
  for(const tx of TX){const top=yf(tx),z=TZ;
   /* four glulam quarter-columns round a rainwater pipe */
   for(const [dx,dz] of[[-1,-1],[1,-1],[-1,1],[1,1]])beam(gq,V(tx+dx*.19,.3,z+dz*.19),V(tx+dx*.16,top,z+dz*.16),V(1,0,0),.3,.3);
   beam(gp,V(tx,.3,z),V(tx,top,z),V(1,0,0),.14,.14);
   for(let y=1.6;y<top-.6;y+=2.4)inst(L2,'steel',tx,y,z,.74,.07,.74,0,0x5a5e63);
   /* the base plate bolted to the old slab, the cast-steel crown */
   inst(L2,'steel',tx,.17,z,3,.1,3,0,0x5a5e63);inst(L2,'steel',tx,.36,z,.9,.3,.9,0,0x5a5e63);for(const [dx,dz] of[[-1.3,-1.3],[1.3,-1.3],[-1.3,1.3],[1.3,1.3],[0,-1.3],[0,1.3],[-1.3,0],[1.3,0]])inst(L2,'body',tx+dx,.25,z+dz,.07,.08,.07,0,0x3a3f45);
   inst(L2,'steel',tx,top+.2,z,1.1,.5,1.1,0,0x5a5e63);inst(L2,'head',tx,top+.48,z,.5,.2,.5,0,0x5a5e63);
   /* two arms, east and west, each forking into three fingers to the lattice */
   for(const sd of[-1,1]){const P0=V(tx+sd*.45,top+.4,z),kx=tx+sd*3,Kp=V(kx,Math.min(top+3.4,H(kx,z)+SOFF-1),z);arm(ga,P0,V(tx+sd*1.6,top+1.6,z),Kp,.42,.62,.36,.5,8);
    inst(L2,'steel',Kp.x,Kp.y,Kp.z,.6,.6,.6,0,0x5a5e63);
    for(const [fx,fz] of[[sd*4.8,0],[sd*3.8,2.2],[sd*3.8,-2.2]]){const ex=tx+fx,ez=z+fz,ey=H(ex,ez)+SOFF;arm(gf,Kp,V((Kp.x+ex)/2,(Kp.y+ey)/2+.35,(Kp.z+ez)/2),V(ex,ey,ez),.28,.4,.22,.32,6);inst(L2,'steel',ex,ey-.08,ez,.42,.16,.42,0,0x5a5e63)}}
   /* uplights at the foot, a small brass plaque */
   for(const [dx,dz] of[[1,0],[-1,0],[0,1],[0,-1]])inst(L2,'lamp',tx+dx*.9,.3,z+dz*.9,.18,.12,.18,0);inst(L2,'paint',tx,1.5,z+.3,.3,.2,.02,0,C.brass)}
  emit(L2,gq,'timber',{edge:true});emit(L2,ga,'timber',{edge:true});emit(L2,gf,'timber',{edge:true});emit(L2,gp,'steel')}
 /* ---------------------------------------------------------------- the deck at +4.6 */
 function deck(){const y=DK.y,gD=gb(L1,'timber',null,true),gB=gb(L1,'timber','0xb98a55',true),gS=gb(L1,'steel','0x5a5e63',true),gF=gb(L1,'ftimber',null,true);
  /* CLT deck, glulam beams north–south at 2.4 m, two primary beams on the tree line and the post line */
  bx(gD,DK.x0,DK.x1,y-.24,y,DK.z0,DK.z1);for(let x=DK.x0+.6;x<DK.x1;x+=2.4)bx(gB,x-.1,x+.1,y-.62,y-.24,DK.z0+.2,DK.z1-.2);
  for(const z of[TZ,PZ])bx(gB,DK.x0,DK.x1,y-.9,y-.62,z-.18,z+.18);
  /* oak fascia all round, a drip edge */bx(gF,DK.x0-.06,DK.x1+.06,y-.66,y+.06,DK.z0-.06,DK.z0);bx(gF,DK.x0-.06,DK.x1+.06,y-.66,y+.06,DK.z1,DK.z1+.06);bx(gF,DK.x0-.06,DK.x0,y-.66,y+.06,DK.z0,DK.z1);bx(gF,DK.x1,DK.x1+.06,y-.66,y+.06,DK.z0,DK.z1);
  /* steel brackets clamping the trunks under the deck */for(const tx of TX){bx(gS,tx-.5,tx+.5,y-1.2,y-.9,TZ-.5,TZ+.5);for(const s of[-1,1])beam(gS,V(tx+s*.25,y-2.4,TZ),V(tx+s*1.2,y-.95,TZ),V(0,0,1),.12,.2)}
  /* six slim posts on the quay edge, base plates, cross-heads */
  for(const x of POSTS){inst(L1,'body',x,(y-.9)/2+.06,PZ,.3,y-.9-.12,.3,0,0x8b95a0);inst(L1,'steel',x,.15,PZ,.7,.06,.7,0,0x5a5e63);inst(L1,'steel',x,y-.95,PZ,.6,.1,.6,0,0x5a5e63)}
  /* glass balustrade round the deck edge, oak handrail, gaps at the stair and lift */
  const bal=(x0,x1,z0,z1)=>{const gl=gb(L1,'balu',null,false);bx(gl,x0,x1,y,y+1.05,z0,z1);const L=Math.max(x1-x0,z1-z0),alongX=(x1-x0)>(z1-z0);
   bx(gb(L1,'timber',null,true),x0-.02,x1+.02,y+1.05,y+1.12,z0-.03,z1+.03);for(let t=0;t<=L+1e-6;t+=1.5){const px=alongX?x0+t:(x0+x1)/2,pz=alongX?(z0+z1)/2:z0+t;inst(L1,'steel',px,y+.06,pz,.08,.12,.08,0,0x5a5e63)}};
  bal(DK.x0+.05,DK.x1-.05,DK.z1-.08,DK.z1-.04);bal(DK.x0+.05,DK.x1-.05,DK.z0+.04,DK.z0+.08);bal(DK.x1-.08,DK.x1-.04,DK.z0+.1,DK.z1-.1);
  bal(DK.x0+.04,DK.x0+.08,DK.z0+.1,LF.z0-.2);bal(DK.x0+.04,DK.x0+.08,ST.z1+.2,DK.z1-.1);
  /* the landing between stair, lift and deck */bx(gD,-20.4,DK.x0,y-.24,y,LF.z0-.1,ST.z1);bal(-20.4,DK.x0,ST.z1-.04,ST.z1);
 }
 /* ---------------------------------------------------------------- the glass dining room */
 function room(){const y=DK.y,h=RM.h,y1=y+h,gl=gb(L1,'glass',null,false,true),gm=gb(L1,'frame','0x3a3f45',true),gr=gb(L1,'steel','0xe6e9ea',true);
  /* walls: full-height glass, slim mullions at 1.8 m, a transom at the door head */
  const wall=(xa,za,xb,zb,o)=>{quad(gl,V(xa,y,za),V(xb,y,zb),V(xb,y1,zb),V(xa,y1,za),o);const L=Math.hypot(xb-xa,zb-za),n=Math.round(L/1.8);for(let k=0;k<=n;k++){const t=k/n,x=xa+(xb-xa)*t,z=za+(zb-za)*t;bx(gm,x-.04,x+.04,y,y1,z-.04,z+.04)}
   beam(gm,V(xa,y+2.6,za),V(xb,y+2.6,zb),V(0,1,0),.05,.07);beam(gm,V(xa,y+.02,za),V(xb,y+.02,zb),V(0,1,0),.08,.04)};
  wall(RM.x0,RM.z1,RM.x1,RM.z1,V(0,0,1));wall(RM.x0,RM.z0,RM.x1,RM.z0,V(0,0,-1));wall(RM.x0,RM.z0,RM.x0,RM.z1,V(-1,0,0));wall(RM.x1,RM.z0,RM.x1,RM.z1,V(1,0,0));
  /* the glass roof on a white steel grid, the trees passing through it in glass collars */
  quad(gl,V(RM.x0,y1,RM.z0),V(RM.x1,y1,RM.z0),V(RM.x1,y1,RM.z1),V(RM.x0,y1,RM.z1),V(0,1,0));
  for(let x=RM.x0;x<=RM.x1+1e-6;x+=1.8)bx(gr,x-.05,x+.05,y1-.22,y1,RM.z0,RM.z1);for(let z=RM.z0;z<=RM.z1+1e-6;z+=3.4)bx(gr,RM.x0,RM.x1,y1-.3,y1,z-.06,z+.06);
  bx(gr,RM.x0-.1,RM.x1+.1,y1-.32,y1+.05,RM.z0-.1,RM.z0+.02);bx(gr,RM.x0-.1,RM.x1+.1,y1-.32,y1+.05,RM.z1-.02,RM.z1+.1);
  for(const tx of TX.filter(t=>t<RM.x1)){inst(L1,'steel',tx,y1+.05,TZ,1,.1,1,0,0xe6e9ea);inst(L1,'balu',tx,y1+.35,TZ,.9,.5,.9,0)}
  /* doors: double doors from the landing in the west wall, a door to the terrace in the east */
  for(const [x,z] of[[RM.x0,-1.4],[RM.x0,-2.6],[RM.x1,-1.4]])inst(L1,'frame',x,y+1.2,z,.06,2.4,1.1,0,0x2b2f36);
  /* tables for four, set for dinner */
  const tables=[];for(let x=-16.2;x<6;x+=3.4)for(let zn=-6.1;zn<5;zn+=3.3){const z=-zn;if(TX.some(t=>Math.hypot(x-t,z-TZ)<1.9))continue;if(x>BAR.x0-1.2&&z<BAR.z1+1.2)continue;tables.push([x,z])}
  tables.forEach(([x,z],ti)=>{inst(L1,'body',x,y+.745,z,1.1,.03,1.1,0,C.linen);inst(L1,'body',x,y+.37,z,.1,.72,.1,0,C.dark);inst(L1,'body',x,y+.02,z,.55,.03,.55,0,C.dark);
   inst(L1,'body',x,y+.93,z,.07,.34,.07,0,ti%3?C.glassG:0x6d2a2a);inst(L1,'body',x+.12,y+.8,z+.1,.05,.08,.05,0,0xfff1d0);
   for(let c=0;c<4;c++){const t=c*PI/2+.78,cx=x+Math.cos(t)*.82,cz=z+Math.sin(t)*.82,ry=-t;
    inst(L1,'container',cx,y+.46,cz,.44,.05,.44,ry,C.oak);const bxp=x+Math.cos(t)*1.04,bzp=z+Math.sin(t)*1.04;inst(L1,'container',bxp,y+.74,bzp,.04,.34,.4,ry,C.oak);
    for(const [lx,lz] of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]]){const c2=Math.cos(t),s2=Math.sin(t);inst(L1,'steel',cx+lx*c2-lz*s2,y+.22,cz+lx*s2+lz*c2,.03,.44,.03,0,0x2b2f36)}
    const px=x+Math.cos(t)*.36,pz=z+Math.sin(t)*.36;inst(L1,'body',px,y+.77,pz,.27,.012,.27,0,0xffffff);inst(L1,'body',px+Math.sin(t)*.16,y+.84,pz-Math.cos(t)*.16,.05,.14,.05,0,0xe8eef0);
    if(R()<.62)asset(pick(['man_sit','woman_sit']),x+Math.cos(t)*.92,y,z+Math.sin(t)*.92,PI-t,1,pick(PCOL),L1)}
   /* a pendant light over every table, hung from the glass roof grid */
   inst(L1,'frame',x,(y+2.4+y1-.25)/2,z,.012,y1-.25-y-2.4,.012,0);inst(L1,'body',x,y+2.34,z,.34,.16,.34,0,C.brass);inst(L1,'lamp',x,y+2.22,z,.2,.12,.2,0)});
  /* waiters, a wine trolley, a service station by the kitchen passage, plants in big pots */
  for(const [x,z] of[[-11,-1.5],[-3,2.2],[2,-.8],[-15,4.6]])person(x,z,y,L1,{stand:true,col:0xf2f2ee,ry:R()*6});
  inst(L1,'container',5.8,y+.45,5.6,1.2,.9,.6,0,C.oak);inst(L1,'paint',5.8,y+.92,5.6,1.24,.04,.64,0,0xd8d4cc);for(let k=0;k<6;k++)inst(L1,'body',5.4+k*.15,y+1.08,5.6,.07,.3,.07,0,C.glassG);
  for(const [x,z] of[[-17.3,-5.1],[-17.3,6.8],[6.3,6.8]]){inst(L1,'body',x,y+.35,z,.7,.7,.7,0,0x9c8f82);inst(L1,'canopy',x,y+1.3,z,.55,.8,.55,0,C.leaf)}
 }
 /* ---------------------------------------------------------------- the bar */
 function bar(){const y=DK.y,b=BAR;
  const gC=gb(L1,'timber','0x6d4a33',true);bx(gC,b.x0,b.x1,y,y+1.05,b.z1-.7,b.z1);bx(gb(L1,'stone','0xe9e4da',true),b.x0-.05,b.x1+.05,y+1.05,y+1.1,b.z1-.78,b.z1+.08);
  bx(gC,b.x0,b.x0+.7,y,y+1.05,b.z0,b.z1-.7);
  /* the back bar against the east glass: shelves of bottles, a coffee machine, beer taps */
  bx(gb(L1,'timber','0x6d4a33',true),6.45,6.85,y,y+.95,b.z0,b.z1);for(let s=0;s<3;s++){inst(L1,'container',6.75,y+1.35+s*.42,(b.z0+b.z1)/2,.22,.03,b.z1-b.z0,0,C.oak);for(let k=0;k<14;k++)inst(L1,'body',6.75,y+1.5+s*.42,b.z0+.15+k*.18,.07,.26,.07,0,pick([C.glassG,0x6d2a2a,0xc9a24a,0x8a6a4a,0xe8eef0]))}
  inst(L1,'container',6.65,y+1.15,b.z0+.5,.4,.4,.55,0,0x8b95a0);inst(L1,'container',4.5,y+1.2,b.z1-.35,.5,.2,.08,0,0x8b95a0);for(let k=0;k<4;k++)inst(L1,'body',4.3+k*.14,y+1.32,b.z1-.3,.03,.22,.03,0,C.brass);
  for(let k=0;k<5;k++){const x=b.x0+.5+k*.72;inst(L1,'body',x,y+.38,b.z1+.5,.08,.76,.08,0,C.dark);inst(L1,'body',x,y+.78,b.z1+.5,.38,.05,.38,0,C.oak)}
  for(let k=0;k<3;k++)person(b.x0+.8+k*1.1,b.z1+.75,y,L1,{stand:true,ry:PI/2});person(5,b.z0+1.2,y,L1,{stand:true,col:0x2b2f36,ry:-PI/2});
  for(let k=0;k<6;k++)inst(L1,'lamp',b.x0+.4+k*.6,y+2.2,b.z1-.35,.12,.12,.12,0)}
 /* ---------------------------------------------------------------- the kitchen */
 function kitchen(){const y=DK.y,k=KI,y1=y+k.h,gW=gb(L1,'container',String(C.cork),true);
  /* cork-clad walls with a window strip to the terrace, a flat roof with the plant */
  bx(gW,k.x0,k.x1,y,y1,k.z0,k.z0+.2);bx(gW,k.x0,k.x1,y,y1,k.z1-.2,k.z1);bx(gW,k.x0,k.x0+.2,y,y1,k.z0,k.z1);bx(gW,k.x1-.2,k.x1,y,y1,k.z0,k.z1);
  {const gj=gb(L1,'paint','0x7a5a3c',false);for(let x=k.x0+.6;x<k.x1;x+=.6)for(const zz of[k.z0-.012,k.z1+.012])bx(gj,x-.012,x+.012,y,y1,zz-.004,zz+.004);for(let yy=y+.6;yy<y1;yy+=.6)for(const zz of[k.z0-.012,k.z1+.012])bx(gj,k.x0,k.x1,yy-.012,yy+.012,zz-.004,zz+.004);
   for(let zz=k.z0+.6;zz<k.z1;zz+=.6)bx(gj,k.x1+.008,k.x1+.016,y,y1,zz-.012,zz+.012);for(let yy=y+.6;yy<y1;yy+=.6)bx(gj,k.x1+.008,k.x1+.016,yy-.012,yy+.012,k.z0,k.z1)}
  quad(gb(L1,'glass',null,false,true),V(k.x0+1,y+1.2,k.z0-.02),V(k.x1-1,y+1.2,k.z0-.02),V(k.x1-1,y+2.6,k.z0-.02),V(k.x0+1,y+2.6,k.z0-.02),V(0,0,-1));
  bx(gb(L1,'roof',null,true),k.x0-.1,k.x1+.1,y1,y1+.25,k.z0-.1,k.z1+.1);for(const [x,z] of[[11,2],[15,4.5]]){inst(L1,'container',x,y1+.85,z,2.2,1.2,1.4,0,0xa8adb2);inst(L1,'body',x+1.4,y1+1,z,.5,1.5,.5,0,0x8b95a0)}
  bx(gb(L1,'steel','0x8b95a0',true),k.x0+1,k.x1-1,y1+.25,y1+.55,k.z1-1,k.z1-.6);
  /* inside: stainless benches along the walls, the cooking island under its hood, a cold room, two WCs at the west end */
  const gK=gb(L1,'steel','0xc9ced2',true);bx(gK,k.x0+2.4,k.x1-.3,y,y+.9,k.z1-1,k.z1-.2);bx(gK,k.x1-1,k.x1-.2,y,y+.9,k.z0+.3,k.z1-1);bx(gK,12,16,y,y+.9,1.6,3);bx(gK,11.8,16.2,y+2.4,y+2.9,1.4,3.2);
  inst(L1,'container',13,y+1.1,k.z0+.6,2.6,2.2,.8,0,0xd8dde0);for(let i=0;i<6;i++)inst(L1,'body',12.3+i*.65,y+.98,2.3,.28,.12,.28,0,0x2b2f36);
  bx(gb(L1,'partition',null,true),k.x0+.2,k.x0+2.2,y,y+2.6,k.z1-2.2,k.z1-2.1);bx(gb(L1,'partition',null,true),k.x0+1.2,k.x0+1.3,y,y+2.6,k.z1-2.1,k.z1-.2);
  for(let i=0;i<3;i++)person(12.5+i*1.6,4.2,y,L1,{stand:true,col:0xf2f2ee})}
 /* ---------------------------------------------------------------- terrace and balcony bar */
 function terrace(){const y=DK.y;
  for(let x=8.4;x<18.6;x+=2.1)for(const zn of[2.9,5.4]){if(TX.some(t=>Math.abs(x-t)<1.4))continue;const z=-zn;inst(L1,'body',x,y+.74,z,.8,.03,.8,0,0xf0ece4);inst(L1,'body',x,y+.37,z,.07,.72,.07,0,C.dark);
   for(let c=0;c<4;c++){const t=c*PI/2,cx=x+Math.cos(t)*.62,cz=z+Math.sin(t)*.62;inst(L1,'container',cx,y+.45,cz,.42,.04,.42,-t,0x3d5a6e);inst(L1,'container',x+Math.cos(t)*.82,y+.7,z+Math.sin(t)*.82,.04,.5,.4,-t,0x3d5a6e);if(R()<.5)asset(pick(['man_sit','woman_sit']),x+Math.cos(t)*.72,y,z+Math.sin(t)*.72,PI-t,1,pick(PCOL),L1)}}
  for(const [x,z] of[[18.2,-6],[18.2,-2.4],[8.2,-6]]){inst(L1,'body',x,y+.4,z,.8,.8,.8,0,0xb4583a);asset('shrub_flowering',x,y+.8,z,R()*6,.9,0x6f8a46,L1)}
  /* string lights between the trees over the terrace */
  for(const [a,b] of[[8,16]])for(let t=0;t<=1;t+=1/16){const x=a+(b-a)*t,yy=y+3.6-Math.sin(t*PI)*.6;inst(L1,'lamp',x,yy,TZ-1.6,.07,.07,.07,0)}
  /* the balcony bar along the river edge */
  bx(gb(L1,'timber',null,true),-17.5,6.5,y+1.02,y+1.08,DK.z1-.5,DK.z1-.1);for(let x=-17;x<6.4;x+=1.25){inst(L1,'body',x,y+.36,DK.z1-.9,.07,.72,.07,0,C.dark);inst(L1,'body',x,y+.74,DK.z1-.9,.36,.05,.36,0,C.oak);if(R()<.4)person(x,DK.z1-1.1,y,L1,{stand:true,ry:PI/2+(R()-.5)})}
  for(let x=-16;x<6;x+=3.1)inst(L1,'body',x,y+1.16,DK.z1-.3,.07,.16,.07,0,0xe8eef0)}
 /* ---------------------------------------------------------------- stair and glass lift */
 function stairLift(){const y=DK.y,n=26,rs=y/n,g=(ST.x1-ST.x0)/n,gS=gb(L0,'steel','0x5a5e63',true);
  for(let i=0;i<n;i++){const x=ST.x0+i*g+g/2;inst(L0,'timber',x,(i+1)*rs-.03,(ST.z0+ST.z1)/2,g+.04,.06,ST.z1-ST.z0-.1,0)}
  for(const z of[ST.z0+.04,ST.z1-.04]){beam(gS,V(ST.x0,0,z),V(ST.x1,y,z),V(0,1,0),.06,.36);const gl=gb(L0,'balu',null,false);quad(gl,V(ST.x0,.6,z),V(ST.x1,y+.6,z),V(ST.x1,y+1.6,z),V(ST.x0,1.6,z),V(0,0,1));beam(gb(L0,'timber',null,true),V(ST.x0,1.65,z),V(ST.x1,y+1.65,z),V(0,1,0),.07,.07)}
  for(let x=ST.x0+2;x<ST.x1;x+=3)inst(L0,'steel',x,(x-ST.x0)/(ST.x1-ST.x0)*y/2,(ST.z0+ST.z1)/2,.18,(x-ST.x0)/(ST.x1-ST.x0)*y,.18,0,0x5a5e63);
  /* the lift: a glass shaft on four steel posts, the car standing at the deck */
  const l=LF,gl2=gb(L0,'glass',null,false,true);for(const [x,z] of[[l.x0,l.z0],[l.x1,l.z0],[l.x0,l.z1],[l.x1,l.z1]])inst(L0,'steel',x,(y+3)/2,z,.14,y+3,.14,0,0x5a5e63);
  quad(gl2,V(l.x0,0,l.z0),V(l.x1,0,l.z0),V(l.x1,y+3,l.z0),V(l.x0,y+3,l.z0),V(0,0,-1));quad(gl2,V(l.x0,0,l.z1),V(l.x1,0,l.z1),V(l.x1,y+3,l.z1),V(l.x0,y+3,l.z1),V(0,0,1));quad(gl2,V(l.x0,0,l.z0),V(l.x0,0,l.z1),V(l.x0,y+3,l.z1),V(l.x0,y+3,l.z0),V(-1,0,0));
  bx(gb(L0,'steel','0x5a5e63',true),l.x0-.1,l.x1+.1,y+3,y+3.25,l.z0-.1,l.z1+.1);inst(L1,'container',(l.x0+l.x1)/2,y+1.15,(l.z0+l.z1)/2,1.6,2.3,1.6,0,0xd8dde0);
  for(const yy of[0,y])inst(L0,'frame',l.x1+.02,yy+1.1,(l.z0+l.z1)/2,.05,2.2,1.1,0,0x2b2f36);
  for(let i=0;i<4;i++)person(ST.x0+1+i*2,(ST.z0+ST.z1)/2,(i*2+1)/(ST.x1-ST.x0)*y,L0,{stand:true,ry:0})}
 /* ---------------------------------------------------------------- the ten stalls, on wheels */
 function stalls(){for(const s of STALLS){const {x,z,w,d,h,c,face}=s,x0=x-w/2,x1=x+w/2,z0=z-d/2,z1=z+d/2,fz=z+face*d/2;
   const gW=gb(L0,'container',String(c),true);bx(gW,x0,x1,.45,h-.5,z0,z1);
   /* the roof and the awning flap over the counter */bx(gb(L0,'container',String(c),true),x0-.35,x1+.35,h-.5,h-.36,z0-.35,z1+.35);inst(L0,'container',x,h-.95,fz+face*.55,w+.3,.04,1.1,0,c,face*-.4);
   /* the chassis and four wheels */bx(gb(L0,'steel','0x3a3f45',true),x0+.1,x1-.1,.3,.45,z0+.1,z1-.1);for(const [wx,wz] of[[x0+.4,z0+.3],[x1-.4,z0+.3],[x0+.4,z1-.3],[x1-.4,z1-.3]])inst(L0,'body',wx,.2,wz,.36,.12,.36,PI/2,0x2b2f36,PI/2,'YXZ');
   /* the counter, its opening, the name board, a lamp */bx(gb(L0,'timber',null,true),x0+.1,x1-.1,1.1,1.16,fz-face*.05,fz+face*.4);inst(L0,'container',x,1.75,fz+face*.01,w-.4,1.1,.02,0,0x3a2f28);
   inst(L0,'container',x,h-.18,fz+face*.36,w*.8,.34,.04,0,0xf3ebd9);inst(L0,'lamp',x,h-.65,fz+face*.3,.12,.1,.12,0);
   const gy=1.18,ox=fz+face*.2;
   if(s.use==='Fish'){inst(L0,'container',x,gy+.05,ox,w-.4,.1,.5,0,C.ice);for(let k=0;k<10;k++)inst(L0,'head',x0+.4+k*.22,gy+.13,ox+(k%2?.08:-.08),.09,.04,.03,R(),0x8b95a0)}
   else if(s.use==='Flowers'){for(let k=0;k<7;k++){const bx2=x0+.4+k*.33;inst(L0,'body',bx2,gy+.15,ox,.22,.3,.22,0,0x5b6b78);for(let j=0;j<5;j++)inst(L0,'head',bx2+(R()-.5)*.15,gy+.42+R()*.15,ox+(R()-.5)*.15,.07,.07,.07,0,pick([0xd94a5a,0xf0c23a,0xf2f2ee,0xb06ad0,0xe8803a]))}}
   else if(s.use==='Port and wine'){for(let r=0;r<2;r++)for(let k=0;k<14;k++)inst(L0,'body',x0+.3+k*.17,gy+.16+r*.36,ox-face*r*.2,.07,.3,.07,0,pick([0x3a1a1a,0x6d2a2a,0x2f5e3c,0xc9a24a]));inst(L0,'body',x1-.4,gy+.3,ox,.5,.6,.5,0,0x6d4a33)}
   else if(s.use==='Books'){for(let k=0;k<9;k++){const hh=.08+R()*.14;inst(L0,'container',x0+.35+k*.26,gy+hh/2,ox,.2,hh,.28,R()*.3,pick([C.red,C.blue,0xe8b24a,0x3f5e3c,0xd9d4cb]))}}
   else if(s.use==='Bakery'){for(let k=0;k<12;k++)inst(L0,'head',x0+.35+(k%6)*.4,gy+.07,ox+(k<6?-.1:.12),.16,.07,.09,0,C.bread)}
   else if(s.use==='Cork and crafts'){for(let k=0;k<8;k++)inst(L0,'container',x0+.4+k*.28,gy+.1,ox,.2,.2,.2,R(),C.cork)}
   else if(s.use==='Coffee'){inst(L0,'container',x-.4,gy+.25,ox,.5,.5,.4,0,0x8b95a0);for(let k=0;k<6;k++)inst(L0,'body',x+.3+k*.13,gy+.05,ox,.07,.08,.07,0,0xf2f2ee);for(const sx of[-1,1])asset('cafe_set',x+sx*1.6,.12,fz+face*2,R()*6,1,0x2b2f36,L0)}
   else if(s.use==='Tiles'){for(let k=0;k<7;k++)for(let r=0;r<2;r++)inst(L0,'container',x0+.4+k*.32,1.45+r*.32,fz+face*.03,.28,.28,.02,0,r%2?C.azul:0xe8eef0)}
   else if(s.use==='Fruit'){for(let k=0;k<4;k++){const cx=x0+.5+k*.62;inst(L0,'container',cx,gy+.08,ox,.5,.16,.4,0,0xb98a55);for(let j=0;j<6;j++)inst(L0,'head',cx+(R()-.5)*.35,gy+.2,ox+(R()-.5)*.25,.06,.06,.06,0,[0xe88a2a,0xc4532f,0x8fbf4a,0xf0c23a][k])}}
   else{inst(L0,'container',x,1.75,fz+face*.03,w-.6,1,.02,0,0xe9e2d4);inst(L0,'paint',x,1.75,fz+face*.04,w-.9,.7,.01,0,0x6f9fb8)}
   person(x+(R()-.5),z-face*.3,.45,L0,{stand:true,ry:face>0?-PI/2:PI/2});for(let k=0;k<2;k++)if(R()<.7)person(x+(R()-.5)*2,fz+face*(1.2+R()),.12,L0,{stand:true,ry:face>0?PI/2:-PI/2})}}
 /* ---------------------------------------------------------------- the quay under the roof */
 function details(){
  /* timber benches along the quay edge between the posts */for(let x=-17;x<17;x+=5.6)asset('bench_timber',x+1.2,.12,3.9,0,1.15,0xb37b4a,L0);
  /* bike stands, bins, a drinking fountain, a menu board at the stair foot */
  for(let k=0;k<5;k++)asset('bike_rack',22+k*1.4,.12,-7,PI/2,1,0x8b95a0,L0);for(let k=0;k<6;k++)asset('bicycle',22.2+k*1.1,.12,-6.6,PI/2,1,pick([0x2b2f36,0x3d5a6e,0x8a3a2a]),L0);
  for(const x of[-24,23])asset('bin_litter',x,.12,2,0,1,0x3a3f45,L0);asset('drinking_fountain',-24,.12,-6,0,1,0x8b95a0,L0);inst(L0,'container',-29,1,-1.5,.06,1.6,1,0,0x2b2f36);inst(L0,'paint',-29.04,1.2,-1.5,.01,1,.8,0,0xf3ebd9);
  /* people on the quay: walking, stopping at the stalls, sitting on the edge */
  for(let i=0;i<48;i++){const x=-40+R()*80,z=-22+R()*25;if(Math.abs(x)<22&&z>-14&&z<-7&&STALLS.some(s=>Math.abs(s.x-x)<2&&Math.abs(s.z-z)<1.8))continue;person(x,z,.12,M.L.land)}
  for(let i=0;i<8;i++)person(-40+R()*80,4.6+R()*.3,.12,M.L.land,{stand:true});
  /* street lamps along the quay outside the roof */for(let x=-100;x<=100;x+=16){if(Math.abs(x)<24)continue;asset('lamp_street',x,.12,3.2,PI/2,1,0x2b2f36)}
  /* rabelo boats moored at the quay, with port barrels, and boats on the river */
  for(const [x,z,s] of[[-44,10,1.1],[-30,11.4,1],[34,10.5,1.1],[50,12,.95]])rabelo(x,z,s);
  for(const [x,z,n,ry] of[[-70,40,'boat_ferry',0],[20,60,'boat_motor',.5],[60,32,'boat_rowboat',1.2],[-10,90,'boat_tug',2]])asset(n,x,-1.3,z,ry,1,0xe9e6df)}

 /* a rabelo, the flat-bottomed port boat of the Douro: long hull, upturned bow and stern, a square sail, the steering oar on its platform, barrels */
 function rabelo(x0,z0,s){const LD=M.L.land,gH=gb(LD,'timber','0x4a3626',true),gD=gb(LD,'timber','0x8a6a4a',true),gS=gb(LD,'paint','0xe4d9c2',false),L=16*s,W=3.4*s,y=-1.3;
  const sec=k=>{const t=k/12-.5,u=Math.abs(t)*2,yy=y+.6+Math.pow(u,3)*1.6,w=W*(1-.55*Math.pow(u,2.2));return[x0+t*L,yy,w]};
  for(let k=0;k<12;k++){const [xa,ya,wa]=sec(k),[xb,yb,wb]=sec(k+1);for(const sd of[-1,1]){quad(gH,V(xa,y-.2,z0+sd*wa*.38),V(xb,y-.2,z0+sd*wb*.38),V(xb,yb,z0+sd*wb/2),V(xa,ya,z0+sd*wa/2),V(0,0,sd))}
   quad(gH,V(xa,y-.2,z0-wa*.38),V(xa,y-.2,z0+wa*.38),V(xb,y-.2,z0+wb*.38),V(xb,y-.2,z0-wb*.38),V(0,-1,0));if(k>1&&k<10)bx(gD,xa,xb,y+.55,y+.62,z0-wa*.46,z0+wa*.46)}
  /* the mast, yard and square sail, the stern platform and the long steering oar */
  inst(LD,'body',x0+L*.05,y+5,z0,.18,9,.18,0,0x4a3626);inst(LD,'body',x0+L*.05,y+8.9,z0,.14,.14,W*1.5,0,0x4a3626);
  quad(gS,V(x0+L*.05+.12,y+8.8,z0-W*.72),V(x0+L*.05+.12,y+8.8,z0+W*.72),V(x0+L*.05+.12,y+2.6,z0+W*.66),V(x0+L*.05+.12,y+2.6,z0-W*.66),V(1,0,0));quad(gS,V(x0+L*.05+.1,y+8.8,z0+W*.72),V(x0+L*.05+.1,y+8.8,z0-W*.72),V(x0+L*.05+.1,y+2.6,z0-W*.66),V(x0+L*.05+.1,y+2.6,z0+W*.66),V(-1,0,0));
  bx(gD,x0-L*.42,x0-L*.28,y+2.2,y+2.32,z0-W*.35,z0+W*.35);for(const sd of[-1,1])inst(LD,'body',x0-L*.35,y+1.5,z0+sd*W*.3,.1,1.4,.1,0,0x4a3626);
  beam(gH,V(x0-L*.34,y+2.6,z0),V(x0-L*.62,y-.5,z0),V(0,1,0),.16,.16);beam(gH,V(x0-L*.6,y-.3,z0),V(x0-L*.7,y-.9,z0),V(0,0,1),.08,.7);
  for(let r=0;r<2;r++)for(let k=0;k<5;k++)inst(LD,'body',x0-L*.2+k*1.05*s,y+1.05,z0+(r-.5)*.95*s,.8*s,.9*s,.8*s,PI/2,0x7a5a3a,PI/2,'YXZ');
  for(let k=0;k<5;k++)for(const r of[-1,1])inst(LD,'steel',x0-L*.2+k*1.05*s+r*.25*s,y+1.05,z0,.04,.84*s,1.66*s,0,0x3a3f45);
  if(R()<.7)person(x0-L*.35,z0,y+2.32,LD,{stand:true})}
 /* ---------------------------------------------------------------- the Ribeira, the bridge, Gaia */
 function context(){if(M.noCtx)return;
  const gH=new Map(),hg=(col)=>{const k=String(col);if(!gH.has(k))gH.set(k,Geo());return gH.get(k)};const gT=Geo(),gW=Geo(),gBal=Geo(),gShop=Geo(),gAw=new Map();
  const PAST=[0xf2d7a6,0xe8b4a0,0xcfe0e3,0xf4efe4,0xe7c97a,0xb9d0b2,0xf0c6b0,0xd9dfe8,0x6f8fb8,0xb0674a];
  let x=-130,i=0;while(x<130){const w=5+R()*3.4,fl=4+((R()*3)|0),h=4.2+(fl-1)*3.1,d=12,z0=-28-d,z1=-28,col=PAST[(R()*PAST.length)|0];
   bx(hg(col),x,x+w-.06,0,h,z0,z1);
   /* a tile roof, a cornice, tall windows with iron balconies, a shopfront at the ground */
   {const ry=h,a=V(x,ry,z1),b=V(x+w-.06,ry,z1),c=V(x+w-.06,ry+2.2,(z0+z1)/2),dd=V(x,ry+2.2,(z0+z1)/2),e=V(x+w-.06,ry,z0),f=V(x,ry,z0);quad(gT,a,b,c,dd,V(0,1,1));quad(gT,f,dd,c,e,V(0,1,-1))}
   bx(gW,x,x+w-.06,h-.25,h,z1,z1+.25);const nw=Math.max(2,Math.floor(w/1.9));
   for(let f=1;f<fl;f++){const yy=4.2+(f-1)*3.1;for(let k=0;k<nw;k++){const wx=x+(k+.5)*(w-.06)/nw;bx(gW,wx-.5,wx+.5,yy+.4,yy+2.6,z1,z1+.04);inst(CX,'win',wx,yy+1.5,z1+.06,.86,2,.04,0,null);
     if(f<fl-1||R()<.5){bx(gBal,wx-.65,wx+.65,yy+.28,yy+.38,z1,z1+.6);for(let t=-.6;t<=.61;t+=.15)inst(CX,'frame',wx+t,yy+.85,z1+.58,.02,.9,.02,0,0x2b2f36);inst(CX,'frame',wx,yy+1.3,z1+.58,1.3,.04,.04,0,0x2b2f36)}}}
   for(let k=0;k<nw;k++){const wx=x+(k+.5)*(w-.06)/nw;bx(gShop,wx-.7,wx+.7,.12,3.2,z1,z1+.05);const ac=pick([0x8a3a2a,0x3d5a6e,0x3f5e3c,0xc4532f]);inst(CX,'container',wx,3.3,z1+.8,1.6,.05,1.6,0,ac,-.35)}
   if(R()<.55)for(let k=0;k<2;k++){asset('cafe_set',x+1.2+k*2.2,.14,-26.4,R()*6,1,0x2b2f36);if(R()<.6)person(x+1.6+k*2.2,-26.2,.14,M.L.land,{sit:true})}
   /* azulejo fronts on some houses, flower pots and laundry on the balconies, chimneys, doors */
   if(R()<.22){const tc=pick([0x3f6fa8,0x2f7d7a,0x6a8fbf,0xc9a24a]);for(let yy=3.6;yy<h-.5;yy+=.34)for(let xx=x+.2;xx<x+w-.3;xx+=.34)if(R()<.92)inst(CX,'paint',xx,yy,z1+.015,.3,.3,.012,0,((Math.round(xx/.34)+Math.round(yy/.34))%2)?tc:0xeef1f2)}
   for(let f=1;f<fl;f++){const yy=4.2+(f-1)*3.1;for(let k=0;k<nw;k++){const wx=x+(k+.5)*(w-.06)/nw;
     if(R()<.35)for(let q=-1;q<=1;q+=2){inst(CX,'body',wx+q*.45,yy+.5,z1+.45,.2,.2,.2,0,0xb4583a);inst(CX,'canopy',wx+q*.45,yy+.72,z1+.45,.26,.22,.26,0,pick([0x4f7e40,0xd94a5a,0xe8803a,0xb06ad0]))}
     if(R()<.18){const ly=yy+2.75;inst(CX,'frame',wx,ly,z1+.5,1.6,.012,.012,0,0x2b2f36);for(let c=0;c<4;c++)inst(CX,'container',wx-.6+c*.4,ly-.28,z1+.5,.28,.5,.015,(R()-.5)*.2,pick([0xf2f2ee,0xd94a5a,0x3d5a6e,0xe8b24a,0x8fbf4a,0xb06ad0]))}
     if(R()<.6)inst(CX,'container',wx,yy+1.5,z1+.08,.04,2,.04,0,0x2b2f36)}}
   for(let k=0;k<1+(R()*2|0);k++)inst(CX,'container',x+.8+R()*(w-1.6),h+1.4,-34+R()*4,.5,1.6,.6,0,0xd9d4cb);
   inst(CX,'container',x+w*.25,1.3,z1+.07,1.1,2.4,.05,0,pick([0x3d5a6e,0x6d2a2a,0x3f5e3c,0x2b2f36]));inst(CX,'lamp',x+w*.25,3.1,z1+.3,.15,.2,.15,0);
   x+=w;i++}
  emit(CX,gW,'stucco',{use:0xf4efe4,edge:true});emit(CX,gBal,'stone',{use:'c:0xd9d4cb',edge:true});emit(CX,gShop,'win',{edge:false});
  /* a block with a gable roof along x, merged (box() in context would make the engine lay pavements round it) */
  const gable=(x0,x1,z0,z1,y0,h,pt,col)=>{bx(hg(col),x0,x1,y0,y0+h,z0,z1);const zc=(z0+z1)/2,y=y0+h,a=V(x0,y,z1+.3),b=V(x1,y,z1+.3),c=V(x1,y+pt,zc),d=V(x0,y+pt,zc),e=V(x1,y,z0-.3),f=V(x0,y,z0-.3);quad(gT,a,b,c,d,V(0,1,1));quad(gT,f,d,c,e,V(0,1,-1));
   const gE=hg(col);quad(gE,V(x0,y,z0),V(x0,y,z1),V(x0,y+pt,zc),V(x0,y+pt,zc),V(-1,0,0));quad(gE,V(x1,y,z1),V(x1,y,z0),V(x1,y+pt,zc),V(x1,y+pt,zc),V(1,0,0))};
  /* the second row up the hill */for(let x2=-130;x2<130;){const w=8+R()*6,h=14+R()*8;gable(x2,x2+w-.1,-56,-40,0,h,2.6,PAST[(R()*8)|0]);x2+=w}
  /* Ponte Luís I, downstream to the east: an iron arch with its two decks */
  {const gA=Geo(),bxX=118,zN=6,zS=176,span=zS-zN,ap=44,up=V(1,0,0);let prev=null;for(let k=0;k<=40;k++){const t=k/40,z=zN+span*t,yy=-1+ap*4*t*(1-t);const p=V(bxX,yy,z);if(prev)for(const dx of[-3,3]){beam(gA,V(bxX+dx,prev.y,prev.z),V(bxX+dx,p.y,p.z),up,.6,1.6)}prev=p}
   for(let k=1;k<40;k+=2){const t=k/40,z=zN+span*t,yy=-1+ap*4*t*(1-t);for(const dx of[-3,3])beam(gA,V(bxX+dx,yy,z),V(bxX+dx,ap,z),up,.3,.3)}
   bx(gA,bxX-4.5,bxX+4.5,ap,ap+1.2,zN-40,zS+40);bx(gA,bxX-4.5,bxX+4.5,9,10.2,zN-2,zS+2);for(const z of[zN-30,zN-15,zS+15,zS+30])bx(gA,bxX-2.5,bxX+2.5,0,ap,z-1.5,z+1.5);
   emit(CX,gA,'steel',{use:'c:0x5a5e63',edge:true})}
  /* Vila Nova de Gaia across the river: the port lodges with their red roofs */
  {const gh=gb(CX,'lawn',null,false);for(let t=0;t<6;t++){bx(gh,-260,260,-1,4+t*9,214+t*30,246+t*30);const gw=gb(CX,'stone','0xb7ae9f',true);bx(gw,-260,260,-1,4.6+t*9,213.4+t*30,214.2+t*30)}
   for(let t=1;t<6;t++)for(let x2=-240+R()*10;x2<240;){const w=7+R()*7,h=8+R()*6,d=12,zz=220+(t-1)*30+R()*8;gable(x2,x2+w-.4,zz,zz+d,4+(t-1)*9,h,2,pick([0xf4efe4,0xf2d7a6,0xe8b4a0,0xd9dfe8]));x2+=w+R()*6}
   for(let k=0;k<40;k++)asset(pick(['tree_cypress','tree_stonepine','tree_cypress']),-240+R()*480,4+((R()*5)|0)*9+5,240+R()*120,R()*6,1.4,0x5d7a3c)}
  for(let x2=-180;x2<180;){const w=16+R()*20,h=7+R()*6,d=24;gable(x2,x2+w-.5,190,190+d,0,h,3,pick([0xf4efe4,0xe9dcc6,0xf2d7a6]));x2+=w}
  bx(gb(CX,'stone','0x9d978c',false),-200,200,0,.8,182,190);
  gH.forEach((g,k)=>emit(CX,g,'stucco',{use:+k,edge:true}));emit(CX,gT,'tile',{edge:true})}

 /* ---------------------------------------------------------------- the small things */
 function more(){const y=DK.y,LD=M.L.land;
  /* larch shingle courses over the swell, every 0.5 m */
  {const g=gb(L2,'ftimber','0x9a6a40',false,true);for(let z=RF.z0+.5;z<RF.z1-.3;z+=.5){const pts=[];for(let x=RF.x0+.25;x<=RF.x1-.25+1e-6;x+=.4)pts.push([x,z]);ribbon(g,pts,.05,.004,.018)}}
  /* the dining room: oak boards, place settings, bread, napkins, a host desk, a wine wall */
  for(let x=RM.x0+.15;x<RM.x1;x+=.15)inst(L1,'paint',x,y+.004,(RM.z0+RM.z1)/2,.008,.004,RM.z1-RM.z0-.1,0,0x9a7246);
  for(let x=-16.2;x<6;x+=3.4)for(let zn=-6.1;zn<5;zn+=3.3){const z=-zn;if(TX.some(t=>Math.hypot(x-t,z-TZ)<1.9))continue;if(x>BAR.x0-1.2&&z<BAR.z1+1.2)continue;
   inst(L1,'head',x-.12,y+.8,z-.1,.16,.08,.12,0,C.bread);
   for(let c=0;c<4;c++){const t=c*PI/2+.78,ct=Math.cos(t),st=Math.sin(t),px=x+ct*.36,pz=z+st*.36;
    inst(L1,'balu',px-st*.2+ct*.08,y+.86,pz+ct*.2+st*.08,.06,.14,.06,0);inst(L1,'body',px-st*.2+ct*.08,y+.8,pz+ct*.2+st*.08,.03,.04,.03,0,0x6d2a2a);
    inst(L1,'steel',px+st*.18,y+.765,pz-ct*.18,.02,.006,.18,-t,0xc9ced2);inst(L1,'steel',px-st*.18,y+.765,pz+ct*.18,.02,.006,.18,-t,0xc9ced2);
    inst(L1,'body',px+ct*.02,y+.79,pz+st*.02,.1,.03,.1,-t,0xd94a3a);
    inst(L1,'container',x+ct*.82,y+.49,z+st*.82,.4,.03,.4,-t,0x8a3a2a)}}
  inst(L1,'container',RM.x0+1.6,y+.55,-2,.6,1.1,.9,0,C.oak);inst(L1,'lamp',RM.x0+1.6,y+1.15,-2,.12,.1,.12,0);person(RM.x0+2.3,-2.2,y,L1,{stand:true,col:0x2b2f36,ry:PI});
  for(let k=0;k<8;k++)for(let r=0;r<5;r++)inst(L1,'body',RM.x0+.25,y+.4+r*.45,4+k*.35,.1,.32,.08,0,pick([C.glassG,0x6d2a2a,0x3a1a1a,0xc9a24a]));inst(L1,'balu',RM.x0+.3,y+1.3,5.2,.4,2.5,3,0);
  /* coat rack, umbrella stand and a dog under a table */
  inst(L1,'body',RM.x0+.5,y+.9,-4.6,.05,1.8,.05,0,C.dark);for(let k=0;k<4;k++)inst(L1,'container',RM.x0+.5+(k%2-.5)*.3,y+1.4,-4.6+(k>1?.25:-.25),.25,.6,.12,0,pick(PCOL));
  /* the kitchen: shelves of pans and crates, pans on the range, the pass, chefs' hats */
  for(let k=0;k<6;k++){inst(L1,'steel',11+k*1.1,y+1.8,KI.z1-.35,.9,.03,.3,0,0xc9ced2);for(let j=0;j<3;j++)inst(L1,'body',10.8+k*1.1+j*.3,y+1.92,KI.z1-.35,.2,.18,.2,0,pick([0x8b95a0,0xb07a50,0x3a3f45]))}
  for(let i=0;i<6;i++)inst(L1,'body',12.3+i*.65,y+1.08,2.3,.26,.1,.26,0,0x3a3f45);for(let k=0;k<6;k++)inst(L1,'steel',12.2+k*.7,y+2.2,2.3,.02,.3,.02,0,0x8b95a0),inst(L1,'body',12.2+k*.7,y+2.02,2.3,.22,.04,.22,0,0xb07a50);
  bx(gb(L1,'steel','0xc9ced2',true),k0(),k0()+1.4,y+.9,y+1,KI.z0+.3,KI.z0+1.3);function k0(){return KI.x0+.4}
  for(let i=0;i<3;i++)inst(L1,'body',12.5+i*1.6,y+1.9,4.2,.22,.22,.22,0,0xffffff);
  /* the deck: downlights on the beams under it, a drain pipe on each post, heaters on the terrace, a menu stand at the landing */
  for(let x=DK.x0+1.8;x<DK.x1;x+=2.4)for(let z=DK.z0+1;z<DK.z1;z+=2.5)inst(L1,'lamp',x,y-.66,z,.12,.04,.12,0);
  for(const x of POSTS)inst(L1,'steel',x+.22,(y-.6)/2,PZ,.08,y-.6,.08,0,0x6a6d71);
  for(const [x,z] of[[9,-4],[14,-6],[18.4,-3.8]]){inst(L1,'body',x,y+1.1,z,.08,2.2,.08,0,0x3a3f45);inst(L1,'steel',x,y+2.25,z,.6,.12,.6,0,0x8b95a0);inst(L1,'body',x,y+.06,z,.44,.1,.44,0,0x3a3f45);inst(L1,'lamp',x,y+2.16,z,.24,.04,.24,0)}
  inst(L1,'container',-19.8,y+.6,-1.6,.5,1.2,.04,0,C.dark);inst(L1,'paint',-19.78,y+.75,-1.6,.42,.8,.01,0,0xf3ebd9);for(const z of[-4.8,-.9])asset('shrub_round',-20,y,z,R()*6,.9,0x4f7e40,L1),inst(L1,'body',-20,y+.25,z,.6,.5,.6,0,0xb4583a);
  /* the stalls: striped awnings, crates under the counters, the vendor's stool, chalk price boards, a line of bulbs between them */
  for(const st of STALLS){const fz=st.z+st.face*st.d/2;for(let k=0;k<6;k++)inst(L0,'paint',st.x-st.w/2+.25+k*.5,st.h-.94-st.face*.0,fz+st.face*.55,.22,.045,1.12,0,0xf6f1e6,st.face*-.4);
   for(let k=0;k<3;k++)inst(L0,'container',st.x-.9+k*.9,.62,fz+st.face*.35,.7,.34,.45,0,0xb98a55);inst(L0,'body',st.x+.6,.75,st.z-st.face*.2,.3,.6,.3,0,C.oak);
   inst(L0,'container',st.x+st.w/2+.35,.55,fz+st.face*.3,.04,.8,.5,0,0x2b2f36);inst(L0,'paint',st.x+st.w/2+.375,.6,fz+st.face*.3,.01,.6,.4,0,0x3a3f45);for(let k=0;k<4;k++)inst(L0,'paint',st.x+st.w/2+.385,.4+k*.12,fz+st.face*.3,.005,.02,.28,0,0xf3f3f0)}
  for(let i=0;i<STALLS.length-1;i++){const a=STALLS[i],b=STALLS[i+1];for(let t=.1;t<.95;t+=.12){const x=a.x+(b.x-a.x)*t,z=a.z+(b.z-a.z)*t;inst(L0,'lamp',x,3.4-Math.sin(t*PI)*.35,z,.08,.1,.08,0)}}
  /* gulls on the bollards and the roof, and over the river */
  const gull=(x,yy,z,fly,par=LD)=>{const ry=R()*6.28;inst(par,'head',x,yy,z,.16,.13,.32,ry,0xf3f3f0);inst(par,'head',x+Math.sin(ry)*.16,yy+.08,z+Math.cos(ry)*.16,.09,.09,.1,ry,0xf3f3f0);inst(par,'body',x,yy+(fly?.02:.04),z,fly?.95:.3,.02,fly?.18:.22,ry,0x9aa3aa);if(!fly)inst(par,'body',x,yy-.12,z,.03,.12,.03,0,0xe8a23a)};
  for(let x=-114;x<=114;x+=6)if(R()<.25)gull(x,1.0,5,false,M.L.ground);for(let k=0;k<6;k++){const x=-20+R()*40,z=-14+R()*20;gull(x,H(x,z)+.15,z,false,L2)}for(let k=0;k<14;k++)gull(-80+R()*160,8+R()*18,10+R()*80,true);
  /* the street: a few cars and a taxi, a delivery van, kiosk, sign posts, hydrant */
  for(let k=0;k<9;k++){const x=-120+k*27+R()*8;asset(pick(['car_hatchback','car_sedan','car_taxi','car_compact_ev','car_estate']),x,.16,k%2?-24.4:-26.6,k%2?PI/2:-PI/2,1,pick([0xd9d4cb,0x2b2f36,0x8a3a2a,0x3d5a6e,0xf2f2ee]))}
  asset('truck_delivery',-36,.16,-24.3,PI/2,1,0xf2f2ee);asset('kiosk',-34,.12,-20,0,1,0x3f5e3c,L0);asset('fire_hydrant',30,.12,-22.6,0,1,0xc4532f,L0);for(const x of[-60,-30,40,70])asset('sign_post',x,.12,-22.8,0,1,0x5a5e63,L0);
  for(let x=-110;x<110;x+=4)if(Math.abs(x)>24)asset('bollard',x,.12,-23,0,1,0x2b2f36,L0);
  /* the river: buoys, a cruise boat with its passengers, two kayaks */
  for(const [x,z] of[[-60,26],[0,30],[60,26],[90,40]]){inst(LD,'paint',x,-1.05,z,.7,.5,.7,0,0xd9472f);inst(LD,'body',x,-.6,z,.06,.5,.06,0,0x3a3f45)}
  {const bx0=-40,bz=48,gc=gb(LD,'paint','0xf4f1ea',true),gd=gb(LD,'paint','0x2f5f8d',true);bx(gc,bx0-14,bx0+14,-1.6,.4,bz-3,bz+3);bx(gd,bx0-14,bx0+14,-.2,.1,bz-3.02,bz+3.02);bx(gc,bx0-10,bx0+8,.4,2.6,bz-2.6,bz+2.6);bx(gb(LD,'glass',null,false),bx0-9.9,bx0+7.9,1,2.2,bz-2.65,bz+2.65);bx(gc,bx0-11,bx0+9,2.6,2.75,bz-2.9,bz+2.9);
   for(let k=0;k<16;k++)person(bx0-9+R()*16,bz-2+R()*4,2.75,LD,{stand:true})}
  for(const [x,z] of[[26,22],[29,24]])asset('boat_kayak',x,-1.3,z,.3,1,0xe8b24a);
  /* the bridge: a metro on the top deck, cars and people on the lower one, lamps */
  {const bxX=118;for(let k=0;k<4;k++){inst(CX,'container',bxX-1.2,46.7,-10+k*14.5,2.6,3,14,0,0xe9e6df);inst(CX,'win',bxX-2.52,47.2,-10+k*14.5,.02,1,12.5,0,null);inst(CX,'win',bxX+.12,47.2,-10+k*14.5,.02,1,12.5,0,null)}
   for(let z=-30;z<220;z+=12){inst(CX,'body',bxX+4.2,48,z,.1,3.4,.1,0,0x2b2f36);inst(CX,'lamp',bxX+3.9,49.6,z,.3,.15,.3,0)}
   for(let k=0;k<8;k++)asset(pick(['car_hatchback','car_sedan','car_taxi']),bxX+(k%2?1.6:-1.6),10.2,20+k*18,k%2?0:PI,1,pick([0xd9d4cb,0x2b2f36,0x8a3a2a]),CX);for(let k=0;k<10;k++)person(bxX+(R()<.5?-3.8:3.8),40+R()*120,10.2,CX)}
 }
 /* ---------------------------------------------------------------- floors, footprints, labels */
 function meta(){
  L0.userData.info={t:'The quay · ten stalls, five trees, the stair and lift',s:'±0.0 · 900 m² of public quay under the roof'};
  L0.userData.fl={name:'Quay',lv:0,y:.12,area:900,fg:L0,rooms:[...STALLS.map(s=>({nm:s.use,use:'retail',ar:6,local:V(s.x,2,s.z)})),{nm:'Public quay',use:'green',ar:500,local:V(0,1.6,1)},{nm:'Stair and lift',use:'transport',ar:30,local:V(-24,1.6,-1.5)}]};
  L1.userData.info={t:'The deck · dining room, bar, kitchen, terrace',s:'+4.6 · 590 m², 96 covers inside, terrace and balcony bar'};
  L1.userData.fl={name:'Deck',lv:1,y:DK.y,area:590,fg:L1,rooms:[{nm:'Dining room',use:'retail',ar:330,local:V(-8,DK.y+1.6,2)},{nm:'Bar',use:'retail',ar:20,local:V(4.5,DK.y+1.6,-3.5)},{nm:'Kitchen and WCs',use:'work',ar:81,local:V(13.5,DK.y+1.6,3)},{nm:'Terrace',use:'retail',ar:60,local:V(13,DK.y+1.4,-4.2)},{nm:'Balcony bar',use:'retail',ar:35,local:V(-6,DK.y+1.4,8.4)}]};
  L2.userData.info={t:'The swell · five great trees',s:'9.9 to 17.1 m · 900 m² of larch roof on a glulam lattice'};
  L2.userData.fl={name:'Roof',lv:2,y:H(0,TZ),area:900,fg:L2,rooms:TX.map((t,i)=>({nm:`Great tree ${i+1}`,use:'green',ar:0,local:V(t,yf(t)-2,TZ)}))};
  M.floorList.push(L0,L1,L2);
  M.fps.push({name:'The swell',x:0,z:-4,w:43.2,d:20.8,ry:0,floors:1,top:17.1,lvTop:2,kind:'vol',label:false,use:'green',y0:0,area:900},
   {name:'Dining deck',x:0,z:(DK.z0+DK.z1)/2,w:DK.x1-DK.x0,d:DK.z1-DK.z0,ry:0,floors:1,top:DK.y+RM.h,lvTop:1,kind:'vol',label:false,use:'retail',y0:DK.y-.6,area:590});

  M.R1=50;M.cy=6;M.hk=1.1}
};
return function(p,Rr){M=K.M;R=Rr||M.R;gen();};
});
