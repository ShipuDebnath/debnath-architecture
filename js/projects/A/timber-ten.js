/* Debnath Studio · Timber Ten (timber-ten) · project model, from the approved draft (sketches/timber-ten-c1..c8): the twin towers.
   On the old shipyard quay at Eriksberg, Gothenburg, two timber towers of 24 storeys, 75.8 m: the ship, a hull in plan with its bow to the
   Göta älv, 44 curved glulam frames round a concrete core, six flats a floor with balconies between the frames; and the raft, ten tubes of
   cross-laminated timber 9 × 9 m, 12 to 24 storeys, tied by glulam beams every six floors, one flat per tube per floor. Between them a timber
   plaza with the old crane rails and a Saturday market; the slipway is a harbour bath stepping into the river, with a sauna at its end.
   x east, z south (the river), y up, metres. The sketches use z north: z here = −zN (tools/concept-sketch/timber-ten-twin/geo.js). */
Studio.register('timber-ten',function(K){'use strict';
const {box,mesh,inst,asset,T,ZQ,ground}=K;
let M,R;
const V=(x,y,z)=>new T.Vector3(x,y,z),D2R=Math.PI/180,PI=Math.PI;
/* ---------- design geometry (identical to the sketches; z flipped where it is used) ---------- */
const FH=3.1,GFH=4.5,QUAY=30,yF=i=>i===0?0:GFH+(i-1)*FH,HT=f=>GFH+(f-1)*FH;
const SH={x:-27,z:4,zB:-15,zS:23,f:24};                                       /* the ship, sketch coordinates (z north) */
const shipW=t=>16+5*Math.sin(PI*t);
const shipTap=z=>{if(z<SH.z-3){const u=(SH.z-3-z)/(SH.z-3-SH.zB);return Math.sqrt(Math.max(0,1-u*u))}if(z>SH.zS-6){const u=(z-(SH.zS-6))/6;return Math.sqrt(Math.max(0,1-u*u))}return 1};
/* the hull's ring at height fraction t, in engine coordinates [x, z] */
const shipRing=(t,n=44)=>{const pts=[];for(let i=0;i<n;i++){const u=i/n,side=u<.5?1:-1,v=u<.5?u*2:(1-u)*2,zN=SH.zB+(SH.zS-SH.zB)*(.5-.5*Math.cos(PI*v));pts.push([SH.x+side*shipW(t)/2*shipTap(zN),-zN])}return pts};
const RF={x:20,z:6,s:9,gap:1.2,tubes:[[-1.5,1,14],[-.5,1,18],[.5,1,22],[1.5,1,16],[-1,0,20,1],[0,0,24],[1,0,21,1],[-1.5,-1,12],[-.5,-1,17],[.5,-1,19]]};
const tubes=()=>{const p=RF.s+RF.gap;return RF.tubes.map(([gx,gz,f,c])=>({x:RF.x+gx*p,z:-(RF.z+gz*p*.92),f,core:!!c}))};
const BATH={x0:31,x1:49,z0:QUAY,z1:QUAY+25},SAUNA={x:40,z:QUAY+29},CRN={x:-66,z:-18};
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
/* a vertical quad between two plan points */
const wallQ=(g,[xa,za],[xb,zb],y0,y1,out)=>quad(g,V(xa,y0,za),V(xb,y0,zb),V(xb,y1,zb),V(xa,y1,za),out);
/* colours */
const C={spruce:0xc9a46a,spruce2:0xb98a55,glulam:0xc08a52,oak:0xc89a62,steel:0x5a5e63,dark:0x2b2f36,linen:0xf3efe6,rust:0xa65a3f,deck:0xb98a5a,leaf:0x4f7e40,sofa:[0x5b6b78,0x8a3a2a,0x3f5e3c,0xc9a46a,0x6d655a,0x2f5f8d]};
/* ---------- the sun over Gothenburg ---------- */
const LAT=57.7;
const SUN=(h,dec=23.44)=>{const r=D2R,Hh=(h-12)*15*r,L=LAT*r,D=dec*r;const alt=Math.asin(Math.sin(L)*Math.sin(D)+Math.cos(L)*Math.cos(D)*Math.cos(Hh));
 const az=Math.atan2(Math.sin(Hh),Math.cos(Hh)*Math.sin(L)-Math.tan(D)*Math.cos(L))/r+180;return{alt:alt/r,az}};
const SDIR=h=>{const s=SUN(h),a=s.az*D2R,e=s.alt*D2R;return[-Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)]};
/* ---------- people ---------- */
const WALKERS=['man_walk','woman_walk','woman_walk_bag','man_walk_backpack','man_walk_2','woman_walk_2','man_phone','woman_phone','child_walk'],STAND=['man_stand','woman_stand','man_stand_2','woman_stand_2','child_stand'],PCOL=[0x2b2f36,0x5b6b78,0x8a3a2a,0xd9d4cb,0x3f5e3c,0x6d655a,0xc4532f,0x2f5f8d,0xe8b24a];
const pick=a=>a[(R()*a.length)|0];
const person=(x,z,y,par,o={})=>asset(o.sit?pick(['man_sit','woman_sit']):o.kid?pick(['child_walk','child_stand']):pick(o.stand?STAND:R()<.6?WALKERS:STAND),x,y,z,o.ry!=null?o.ry:R()*6.283,1,o.col!=null?o.col:pick(PCOL),par);

const gen=()=>{
 GBS=new Map();
 const G0=M.L.ground,CX=M.L.context,LD=M.L.land;
 const mk=lv=>{const g=new T.Group();g.userData.level=lv;g.userData.y0=0;M.L.building.add(g);M.floors.push(g);return g};
 const L0=mk(0),L1=mk(1),L2=mk(2),L3=mk(3);const band=i=>i<1?L0:i<9?L1:i<17?L2:L3;
 M.sunFn=h=>{const d=SDIR(h);return d};
 ground({water:QUAY});
 quay();ship();raft();bath();plaza();crane();halls();street();river();refine();
 flushGB();meta();

 /* ---------------------------------------------------------------- a home, furnished: u runs along the façade, w runs in from the glass */
 function flat(Lb,y,y1,M0,n,tt,U,Dp,lite){const ry=Math.atan2(-tt.z,tt.x),su=Math.min(1,U/4.1),sw=Math.min(1,Dp/6.6),
   P=(u,w)=>V().copy(M0).addScaledVector(n,-w*sw).addScaledVector(tt,u*su),
   b=(kind,u,w,yy,sx,sy,sz,col,dr=0)=>{const q=P(u,w);inst(Lb,kind,q.x,y+yy,q.z,sx,sy,sz,ry+dr,col)},FH2=y1-y-.3,mir=R()<.5?-1:1,m=u=>u*mir;
  const sofa=pick(C.sofa),wood=pick([C.oak,0x9a6a40,0xd8b88a]),rug=pick([0xc9bfae,0x8a6a5a,0x5b6b78,0xd9cfbf,0x7a8a6a,0xb4583a]);
  /* living: a rug, an L-sofa with a back and cushions, a coffee table, an armchair, a sideboard, a floor lamp, a big plant by the glass */
  b('paint',m(-1.6),2.4,.035,3,.01,2.2,rug);b('container',m(-1.6),3.3,.24,2.5,.42,.9,sofa);b('container',m(-1.6),3.72,.62,2.5,.42,.2,sofa);b('container',m(-3),2.6,.24,.9,.42,1.7,sofa);
  for(let k=0;k<3;k++)b('container',m(-2.4+k*.75),3.55,.52,.45,.32,.12,pick([0xf3efe6,0xe9c25a,0xb4583a,0x2f5f8d]));
  b('container',m(-1.5),2.3,.2,1,.36,.6,wood);b('container',m(-1.2),2.3,.4,.3,.05,.3,0xf3efe6);b('container',m(.1),2.1,.26,.75,.45,.8,pick([0xd9cfbf,0x8a3a2a,0x3f5e3c]),-.5);b('container',m(.1),2.38,.6,.75,.4,.14,pick([0xd9cfbf,0x8a3a2a,0x3f5e3c]),-.5);
  b('container',m(-1.6),.9,.25,2.2,.5,.42,wood);b('frame',m(-1.6),.82,1.05,1.3,.75,.04,0x1b1e22);
  b('steel',m(-3.4),3.9,.8,.04,1.6,.04,0x2b2f36);b('lamp',m(-3.4),3.9,1.65,.36,.28,.36,null);
  b('body',m(-3.5),.7,.25,.45,.5,.45,0xb4583a);b('canopy',m(-3.5),.7,1.1,.9,1.3,.9,pick([C.leaf,0x5d7a3c,0x3f6a35]));
  if(!lite){/* books: a tall shelf along the side wall */const sh=m(-3.95);b('container',sh,5.2,1.05,.35,2.1,1.6,wood);for(let r=0;r<4;r++)for(let k=0;k<5;k++)b('container',sh+.02*mir,4.55+k*.3,.3+r*.5,.28,.3,.22,pick([0x8a3a2a,0x2f5f8d,0xe9c25a,0x3f5e3c,0xf3efe6,0x2b2f36]))}
  /* dining: a table on two trestles, six chairs, a pendant on a cord */
  {const u0=m(1.9),w0=2.6;b('container',u0,w0,.74,1.9,.05,.95,wood);for(const du of[-.75,.75])b('container',u0+du,w0,.36,.08,.72,.8,0x2b2f36);
   for(const du of[-.6,0,.6])for(const dw of[-.68,.68]){b('container',u0+du,w0+dw,.45,.42,.05,.42,0x2b2f36);b('container',u0+du,w0+dw*1.28,.7,.42,.45,.04,0x2b2f36)}
   b('steel',u0,w0,FH2-.4,.015,.8,.015,0x2b2f36);b('lamp',u0,w0,FH2-.85,.5,.16,.5,null);b('canopy',u0+.3,w0,.85,.18,.2,.18,pick([0xd94a5a,0xe8b24a,0xf2f2ee]))}
  /* kitchen: an island with a stone top and three stools, a back run with a hob and a hood, wall cupboards, a tall fridge and oven column */
  {const u0=m(1.6),wi=4.3,wb=5.5,cab=pick([0xe9e4da,0x3f4a3f,0x2f3a45,0xc9b9a0]);b('container',u0,wi,.45,2.4,.88,.9,cab);b('container',u0,wi,.91,2.5,.04,1,0xd8d3c8);for(const du of[-.7,0,.7]){b('body',u0+du,wi-.7,.33,.32,.66,.32,0x2b2f36);b('container',u0+du,wi-.7,.68,.36,.04,.36,wood)}
   b('container',u0,wb,.45,3.2,.88,.62,cab);b('container',u0,wb,.91,3.3,.04,.65,0xd8d3c8);b('steel',u0-.5,wb,.94,.6,.02,.5,0x1b1e22);b('steel',u0-.5,wb+.1,1.85,.7,.35,.4,0x8b8f94);b('container',u0+.6,wb+.12,1.75,1.6,.7,.36,cab);
   b('steel',u0+1.95,wb,1.1,.65,2.2,.62,0xc9cbcd);b('frame',u0+.6,wb-.3,.95,.5,.02,.3,0x9aa3aa)}
  /* the bedroom behind a timber partition: a bed with a headboard, pillows and a throw, two night tables with lamps, a wardrobe */
  {b('partition',m(-.4),5.6,FH2/2,.1,FH2,3.4,null);const u0=m(-2.4),w0=5.4;b('container',u0,w0,.25,1.7,.45,2.05,C.linen);b('container',u0,w0-.55,.5,1.72,.06,.8,pick([0x5b6b78,0x8a6a5a,0x3f5e3c,0xc9a46a,0xb4583a]));b('container',u0,w0+1.04,.6,1.8,1.1,.08,wood);
   for(const du of[-.42,.42])b('container',u0+du,w0+.78,.53,.6,.14,.35,0xf8f6f0);for(const du of[-1.15,1.15]){b('container',u0+du,w0+.8,.25,.45,.5,.4,wood);b('lamp',u0+du,w0+.8,.66,.22,.22,.22,null)}
   if(!lite)b('container',m(-3.85),w0-.3,1.1,.6,2.2,1.8,pick([0xe9e4da,wood]))}
  /* a bathroom pod by the core */b('paint',m(3.1),6.15,1.15,2.1,2.3,1.6,0xf2f0ea);b('frame',m(2.3),5.34,1.05,.8,2.05,.04,wood);
  /* downlights; somebody home */for(const [u,w] of[[-1.6,2.2],[1.6,4.4],[-2.4,5.2],[0,1]])b('paint',m(u),w,FH2-.03,.22,.03,.22,0xfff3d6);
  if(R()<.2){const q=P(m(-1.6),3.25);person(q.x,q.z,y+.04,Lb,{sit:true,ry:ry+PI})}if(R()<.14){const q=P(m(1.6),3.6);person(q.x,q.z,y+.04,Lb,{stand:true,ry:ry})}
 }
 /* ---------------------------------------------------------------- the quay: timber deck, granite edge, crane rails */
 function quay(){const gD=gb(G0,'timber',String(C.deck),false),gJ=gb(G0,'paint','0x8a6a4a',false),gG=gb(G0,'stone','0x9d978c',true),gR=gb(G0,'steel','0x5a5e63',false);
  bx(gb(G0,'site',null,false),-130,130,0,.08,-34,QUAY-1.4);
  for(const [xa,xb,za,zb] of[[-55,30,-34,QUAY-1.4],[50,55,-34,QUAY-1.4],[30,50,-34,QUAY-1.4]]){bx(gD,xa,xb,.08,.18,za,zb);for(let x=xa;x<xb;x+=.24)bx(gJ,x-.008,x+.008,.18,.182,za,zb)}
  bx(gG,-130,30,0,.32,QUAY-1.4,QUAY);bx(gG,50,130,0,.32,QUAY-1.4,QUAY);for(let x=-128;x<130;x+=1.6)bx(gb(G0,'paint','0x7d776c',false),x-.01,x+.01,.32,.322,QUAY-1.4,QUAY);
  /* the crane rails, kept in the deck */for(const x of[-9,-5])bx(gR,x-.08,x+.08,.18,.22,-34,QUAY-1.4);
  /* bollards, mooring rings, ladders in the quay wall */for(let x=-120;x<=120;x+=8){if(x>29&&x<51)continue;inst(G0,'body',x,.6,QUAY-.6,.36,.56,.36,0,0x2b2f36);inst(G0,'head',x,.92,QUAY-.6,.24,.12,.24,0,0x2b2f36)}
  for(let x=-112;x<=112;x+=32){if(x>25&&x<55)continue;for(let y=-1.4;y<.3;y+=.3)inst(G0,'steel',x,y,QUAY+.06,.6,.04,.05,0,0x3a3f45);for(const d of[-.28,.28])inst(G0,'steel',x+d,-.6,QUAY+.06,.05,1.8,.05,0,0x3a3f45)}
  for(let x=-108;x<=108;x+=36){if(x>25&&x<55)continue;inst(G0,'steel',x+4,.9,QUAY-.9,.08,1.6,.08,0,0x6a6d71);const g=new T.TorusGeometry(.32,.07,8,18);const m=mesh(G0,g,'paint',{use:0xd9472f});m.position.set(x+4,1.35,QUAY-.85)}
 }
 /* ---------------------------------------------------------------- the ship */
 function ship(){const f=SH.f,H=HT(f),n=44,ringT=t=>shipRing(t,n),gC=gb(L0,'concrete',null,true);
  /* the concrete core, in bands */for(let i=0;i<f;i++){const Lb=band(i);bx(gb(Lb,'concrete',null,true),SH.x-4,SH.x+4,yF(i),yF(i+1),-SH.z-5,-SH.z+5)}bx(gb(L3,'timber',String(0x9a6e44),true),SH.x-4,SH.x+4,H,H+3,-SH.z-5,-SH.z+5);for(let k=0;k<4;k++)inst(L3,'pv',SH.x-2.8+k*1.9,H+3.12,-SH.z,1.7,.05,8.6,0,null);
  for(let i=0;i<=f;i++){const Lb=band(Math.min(i,f-1)),y=yF(i),t=y/H,r=ringT(t),gS=gb(Lb,'slab',null,true);
   /* the floor: a fan from the core, an edge band */for(let k=0;k<n;k++){const q=(k+1)%n;quad(gS,V(SH.x,y+.02,-SH.z),V(r[q][0],y+.02,r[q][1]),V(r[k][0],y+.02,r[k][1]),V(SH.x,y+.02,-SH.z),V(0,1,0));quad(i>0?gb(band(i-1),'timber',String(C.spruce),false):gS,V(SH.x,y-.3,-SH.z),V(r[k][0],y-.3,r[k][1]),V(r[q][0],y-.3,r[q][1]),V(SH.x,y-.3,-SH.z),V(0,-1,0));
    const o=V((r[k][0]+r[q][0])/2-SH.x,0,(r[k][1]+r[q][1])/2+SH.z);quad(gS,V(r[k][0],y-.3,r[k][1]),V(r[q][0],y-.3,r[q][1]),V(r[q][0],y+.02,r[q][1]),V(r[k][0],y+.02,r[k][1]),o)}
   if(i===f)break;
   const y1=yF(i+1),r1=ringT(y1/H),gG=gb(Lb,'glass',null,false,true),gM=gb(Lb,'frame','0x2d3137',false);
   /* the glass between the frames, set 0.5 m inside the frame line; mullions; a transom */
   for(let k=0;k<n;k++){const q=(k+1)%n,a=r[k],b=r[q],a1=r1[k],b1=r1[q],o=V((a[0]+b[0])/2-SH.x,0,(a[1]+b[1])/2+SH.z);quad(gG,V(a[0],y+.05,a[1]),V(b[0],y+.05,b[1]),V(b1[0],y1-.3,b1[1]),V(a1[0],y1-.3,a1[1]),o);
    beam(gM,V(a[0],y+.05,a[1]),V(a1[0],y1-.3,a1[1]),o.clone().normalize(),.07,.07);beam(gM,V(a[0],y+1.1,a[1]),V(b[0],y+1.1,b[1]),V(0,1,0),.05,.05);
    /* a balcony in every other bay above the ground: a timber deck between two frames, a glass balustrade, a pot, a chair */
    if(i>0&&k%2===0&&(i+k)%4!==1){const ol=o.clone().normalize(),A=V(a[0],y,a[1]),B=V(b[0],y,b[1]),A2=A.clone().addScaledVector(ol,1.15),B2=B.clone().addScaledVector(ol,1.15),gBd=gb(Lb,'timber',String(C.oak),true);
     quad(gBd,A,B,B2,A2,V(0,1,0));quad(gBd,A.clone().setY(y-.12),A2.clone().setY(y-.12),B2.clone().setY(y-.12),B.clone().setY(y-.12),V(0,-1,0));quad(gBd,A2.clone().setY(y-.12),B2.clone().setY(y-.12),B2,A2,ol);
     const gBl=gb(Lb,'balu',null,false);quad(gBl,A2,B2,B2.clone().setY(y+1.05),A2.clone().setY(y+1.05),ol);beam(gb(Lb,'steel','0x3a3f45',false),A2.clone().setY(y+1.05),B2.clone().setY(y+1.05),V(0,1,0),.05,.05);
     if(R()<.45){const P=V().addVectors(A,B).multiplyScalar(.5).addScaledVector(ol,.6);inst(Lb,'body',P.x,y+.2,P.z,.35,.4,.35,0,0xb4583a);inst(Lb,'canopy',P.x,y+.65,P.z,.45,.55,.45,0,pick([C.leaf,0x6f9a4a,0xd94a5a]))}
     if(R()<.25){const P=V().addVectors(A,B).multiplyScalar(.5).addScaledVector(ol,.55);inst(Lb,'container',P.x+.4,y+.45,P.z,.45,.05,.45,0,0x2b2f36);if(R()<.3)person(P.x,P.z,y,Lb,{stand:true})}}
    /* blinds behind some panes */if(i>0&&R()<.22){const hh=R()<.5?1.2:y1-y-.6;quad(gb(Lb,'paint',pick(['0xf3efe6','0xe8e2d4','0xd9cfbf']),false),V(a[0]-o.x*.03,y1-.35-hh,a[1]-o.z*.03),V(b[0]-o.x*.03,y1-.35-hh,b[1]-o.z*.03),V(b[0]-o.x*.03,y1-.35,b[1]-o.z*.03),V(a[0]-o.x*.03,y1-.35,a[1]-o.z*.03),o)}}
   /* inside: six flats, partitions from the core to the façade, a home in each */
   if(i>0){const gP=gb(Lb,'partition',null,true),six=shipRing(t,6);for(const [px,pz] of six){const cx=SH.x+Math.sign(px-SH.x)*3.9,cz=-SH.z+Math.sign(pz+SH.z)*4.9;wallP(gP,[cx,cz],[px-(px-SH.x)*.04,pz-(pz+SH.z)*.04],y+.02,y1-.3)}
    /* six homes: find each flat's façade midpoint, its normal, its depth to the core, and furnish it */{const rr=shipRing(t,48),inCore=(x,z)=>Math.abs(x-SH.x)<4.3&&Math.abs(z+SH.z)<5.3;
     for(let q=0;q<6;q++){const k=8*q+4,A=rr[k-1],B=rr[k+1],Mq=rr[k],tt=V(B[0]-A[0],0,B[1]-A[1]).normalize();let nn=V(tt.z,0,-tt.x);if(nn.x*(Mq[0]-SH.x)+nn.z*(Mq[1]+SH.z)<0)nn.negate();
      let D=0;while(D<14&&!inCore(Mq[0]-nn.x*D,Mq[1]-nn.z*D))D+=.25;const c0=rr[8*q],c1=rr[(8*q+8)%48],U=Math.hypot(c1[0]-c0[0],c1[1]-c0[1])/2*(q%3===1?.62:.42);
      flat(Lb,y,y1,V(Mq[0]-nn.x*.35,y,Mq[1]-nn.z*.35),nn,tt,U,D-.6,q%3!==1)}
     /* the oak floor, and the glulam ribs under the slab that carry it to the frames */{const gO=gb(Lb,'timber',String(C.oak),false),gRb=gb(band(i-1),'timber',String(C.glulam),true),r0=shipRing(t,n);
      for(let k=0;k<n;k++){const q2=(k+1)%n;quad(gO,V(SH.x,y+.05,-SH.z),V(r0[q2][0]*.985+SH.x*.015,y+.05,r0[q2][1]*.985-SH.z*.015),V(r0[k][0]*.985+SH.x*.015,y+.05,r0[k][1]*.985-SH.z*.015),V(SH.x,y+.05,-SH.z),V(0,1,0));
       const ox=r0[k][0]-SH.x,oz=r0[k][1]+SH.z,l=Math.hypot(ox,oz)||1,ux=ox/l,uz=oz/l;let s0=0;while(s0<l&&inCore(SH.x+ux*s0,-SH.z+uz*s0))s0+=.2;beam(gRb,V(SH.x+ux*s0,y-.48,-SH.z+uz*s0),V(r0[k][0]-ux*.1,y-.48,r0[k][1]-uz*.1),V(0,1,0),.16,.36)}}
     /* the core: lift doors, flat doors, a lit lobby ring */{const gD=gb(Lb,'frame','0x8b8f94',false),gDw=gb(Lb,'timber',String(C.oak),false);for(const sx of[-1,1]){const xa=Math.min(SH.x+sx*4,SH.x+sx*4.04),xb=Math.max(SH.x+sx*4,SH.x+sx*4.04);bx(gD,xa,xb,y+.05,y+2.2,-SH.z-1.4,-SH.z-.3);bx(gD,xa,xb,y+.05,y+2.2,-SH.z+.3,-SH.z+1.4);
       for(const dz of[-3.6,3.6])bx(gDw,Math.min(SH.x+sx*4,SH.x+sx*4.04),Math.max(SH.x+sx*4,SH.x+sx*4.04),y+.05,y+2.2,-SH.z+dz-.5,-SH.z+dz+.5)}
      for(const sz of[-1,1])bx(gDw,SH.x-.5,SH.x+.5,y+.05,y+2.2,Math.min(-SH.z+sz*5,-SH.z+sz*5.04),Math.max(-SH.z+sz*5,-SH.z+sz*5.04));for(const [dx,dz] of[[4.6,0],[-4.6,0],[0,5.6],[0,-5.6]])inst(Lb,'paint',SH.x+dx,y1-.33,-SH.z+dz,.25,.03,.25,0,0xfff3d6)}}}
   else{/* the ground floor: the restaurant in the bow, the lobby at the stern */for(let k=0;k<16;k++){const a=k/16*PI+PI/2,px=SH.x+Math.cos(a)*6.5*.9,pz=-SH.z+8+Math.sin(a)*0;}
    for(let k=0;k<10;k++){const px=SH.x-5+(k%2)*10*.5+((k>>1)%2)*2.5,pz=-SH.z+4+(k>>1)*2.6;inst(L0,'container',px,.76,pz,.9,.05,.9,0,C.oak);for(const [dx,dz] of[[-.7,0],[.7,0]]){inst(L0,'container',px+dx,.47,pz+dz,.42,.05,.42,0,0x2b2f36);if(R()<.6)person(px+dx,pz+dz,.02,L0,{sit:true,ry:dx>0?-PI/2:PI/2})}}
    inst(L0,'container',SH.x,1.05,-SH.z+13.5,6,1,.7,0,0x6d4a33);for(let k=0;k<12;k++)inst(L0,'body',SH.x-2.6+k*.45,1.7,-SH.z+13.85,.08,.28,.08,0,pick([0x2f5e3c,0x6d2a2a,0xc9a24a]));person(SH.x,-SH.z+14.2,.02,L0,{stand:true,col:0x2b2f36,ry:PI});
    for(let k=0;k<4;k++)person(SH.x-3+k*2,-SH.z-6,.02,L0,{stand:true})}}
  /* the 44 glulam frames, 300 × 600, curved, 0.7 m outside the glass, on cast-steel shoes */
  const gF=gb(L0,'timber',String(C.glulam),true);for(let k=0;k<n;k++){let prev=null;for(let j=0;j<=f;j++){const y=yF(j),r=ringT(y/H)[k],ox=r[0]-SH.x,oz=r[1]+SH.z,l=Math.hypot(ox,oz)||1,P=V(r[0]+ox/l*.75,y,r[1]+oz/l*.75);if(prev)beam(gb(band(Math.min(j-1,f-1)),'timber',String(C.glulam),true),prev,P,V(ox/l,0,oz/l),.3,.6);prev=P}
   const r0=ringT(0)[k],ox=r0[0]-SH.x,oz=r0[1]+SH.z,l=Math.hypot(ox,oz)||1;inst(L0,'steel',r0[0]+ox/l*.75,.3,r0[1]+oz/l*.75,.7,.5,.7,-Math.atan2(oz,ox),0x3a3f45)}
  /* the keel line: a steel ring at every eighth floor ties the frames */for(const j of[8,16]){const y=yF(j),r=ringT(y/H);for(let k=0;k<n;k++){const q=(k+1)%n,a=r[k],b=r[q],oa=V(a[0]-SH.x,0,a[1]+SH.z).normalize(),ob=V(b[0]-SH.x,0,b[1]+SH.z).normalize();beam(gb(band(j),'steel','0x4a4e53',false),V(a[0],y+.3,a[1]).addScaledVector(oa,.75),V(b[0],y+.3,b[1]).addScaledVector(ob,.75),V(0,1,0),.16,.3)}}
  /* the deck on top: a garden, a pergola, a glass rail, a plant screen, people up there */
  {const y=H+.05,r=ringT(1),gL=gb(L3,'lawn',null,false);for(let k=0;k<n;k++){const q=(k+1)%n;quad(gL,V(SH.x,y+.2,-SH.z),V(r[q][0]*.97+SH.x*.03,y+.2,r[q][1]*.97-SH.z*.03),V(r[k][0]*.97+SH.x*.03,y+.2,r[k][1]*.97-SH.z*.03),V(SH.x,y+.2,-SH.z),V(0,1,0));wallP(gb(L3,'balu',null,false),r[k],r[q],y,y+1.1)}
   for(let k=0;k<8;k++){inst(L3,'timber',SH.x-3.5+k,y+1.5,-SH.z+8,.12,2.8,.12,0,null);inst(L3,'timber',SH.x-3.5+k,y+1.5,-SH.z+12,.12,2.8,.12,0,null)}inst(L3,'timber',SH.x,y+2.9,-SH.z+8,8,.12,.12,0,null);inst(L3,'timber',SH.x,y+2.9,-SH.z+12,8,.12,.12,0,null);for(let k=0;k<10;k++)inst(L3,'timber',SH.x-3.6+k*.8,y+2.96,-SH.z+10,.08,.08,4.4,0,null);
   for(let x=-4.6;x<=4.6;x+=.3)for(const z of[-5.6,5.6])inst(L3,'timber',SH.x+x,y+4.2,-SH.z+z,.06,2.4,.06,0,null);for(let k=0;k<10;k++)asset(pick(['shrub_round','shrub_flowering','grass_tuft','wildflowers']),SH.x+(R()-.5)*12,y+.25,-SH.z-6-R()*8,R()*6,1,0x5d7a3c,L3);for(let k=0;k<5;k++)person(SH.x+(R()-.5)*10,-SH.z-4-R()*8,y+.25,L3,{stand:true})}
  /* the bow terrace on the quay */for(let k=0;k<6;k++){const px=SH.x-3+(k%3)*3,pz=-SH.zB+2.5+(k>2?2.4:0);asset('cafe_set',px,.18,pz,R()*6,1,0x2b2f36,LD);if(R()<.7)person(px+.5,pz,.18,LD,{sit:true})}
 }
 function wallP(g,[xa,za],[xb,zb],y0,y1){const dx=xb-xa,dz=zb-za,l=Math.hypot(dx,dz)||1,nx=-dz/l*.06,nz=dx/l*.06;quad(g,V(xa+nx,y0,za+nz),V(xb+nx,y0,zb+nz),V(xb+nx,y1,zb+nz),V(xa+nx,y1,za+nz),V(nx,0,nz));quad(g,V(xa-nx,y0,za-nz),V(xb-nx,y0,zb-nz),V(xb-nx,y1,zb-nz),V(xa-nx,y1,za-nz),V(-nx,0,-nz))}
 /* ---------------------------------------------------------------- the raft */
 function raft(){const TB=tubes(),h=RF.s/2;
  const open=(t,face)=>{/* is this face free of a neighbour, at storey i? returns the height up to which it is covered */let cov=0;for(const u of TB){if(u===t)continue;const dx=u.x-t.x,dz=u.z-t.z;
    if(face==='x+'&&dx>8&&dx<11&&Math.abs(dz)<8)cov=Math.max(cov,u.f);if(face==='x-'&&dx<-8&&dx>-11&&Math.abs(dz)<8)cov=Math.max(cov,u.f);if(face==='z+'&&dz>8&&dz<11&&Math.abs(dx)<8)cov=Math.max(cov,u.f);if(face==='z-'&&dz<-8&&dz>-11&&Math.abs(dx)<8)cov=Math.max(cov,u.f)}return cov};
  for(const t of TB){const H=HT(t.f),x0=t.x-h,x1=t.x+h,z0=t.z-h,z1=t.z+h;
   const faces=[['x-',x0,-1],['x+',x1,1],['z-',z0,-1],['z+',z1,1]];
   for(let i=0;i<t.f;i++){const Lb=band(i),y=yF(i),y1=yF(i+1),gW=gb(Lb,'timber',String(t.core?C.spruce2:C.spruce),true),gWn=gb(Lb,'win',null,false),gFr=gb(Lb,'frame','0x2d3137',false),gE=gb(Lb,'steel','0x6a6d71',false),gGl=gb(Lb,'glass',null,false,true);
    /* the CLT slab over the storey (and under the ground floor), an oak floor inside, a slab edge band */bx(gW,x0,x1,y1-.3,y1,z0,z1);if(i===0)bx(gW,x0,x1,0,.2,z0,z1);if(!t.core)bx(gb(Lb,'timber',String(C.oak),false),x0+.3,x1-.3,i===0?.2:y,(i===0?.2:y)+.03,z0+.3,z1-.3);bx(gE,x0-.04,x1+.04,y1-.12,y1,z0-.04,z1+.04);
    const facesOpen=[];
    for(const [fc,v,s] of faces){const cov=open(t,fc),alongX=fc[0]==='z',pt=(a,yy,o=0)=>alongX?V(a,yy,v+s*o):V(v+s*o,yy,a),bxF=(g,a0,a1,yy0,yy1,o0,o1)=>{const A=pt(a0,yy0,o0),B=pt(a1,yy1,o1);bx(g,Math.min(A.x,B.x),Math.max(A.x,B.x),yy0,yy1,Math.min(A.z,B.z),Math.max(A.z,B.z))};const c0=alongX?t.x:t.z;
     const nrm=alongX?V(0,0,s):V(s,0,0),aLo=alongX?c0-h:c0-h+.3,aHi=alongX?c0+h:c0+h-.3,yBot=i===0?.2:y,yTop=y1-.3;
     const ops=[];if(!t.core&&i>=cov){if(i===0)ops.push([c0-3.6,c0+3.6,.3,y1-.5]);else ops.push([c0-h+.3,c0-h+3.4,y+.5,y1-.4],[c0+.6,c0+3.2,y+.5,y1-.4]);facesOpen.push({fc,v,s,alongX,c0,nrm,pt,bxF})}
     /* the CLT wall, 300 thick, with real openings */{const wl=(a0,a1,yy0,yy1)=>{if(a1-a0>.01&&yy1-yy0>.01)bxF(gW,a0,a1,yy0,yy1,-.3,0)};let cur=aLo;for(const [a0,a1,o0,o1] of ops){const A0=Math.max(a0,aLo);wl(cur,A0,yBot,yTop);wl(A0,a1,yBot,o0);wl(A0,a1,o1,yTop);cur=a1}wl(cur,aHi,yBot,yTop)}
     if(t.core){if(i%2===0&&i>=cov)bxF(gWn,c0-.3,c0+.3,y+.6,y1-.6,-.02,.03);continue}
     if(i<cov)continue;
     for(const [a0,a1,o0,o1] of ops){const A0=Math.max(a0,aLo);
      /* the glass, set 150 into the wall; a bronze-dark frame, a mullion, an outer aluminium sill, a head flashing */quad(gGl,pt(A0,o0,-.15),pt(a1,o0,-.15),pt(a1,o1,-.15),pt(A0,o1,-.15),nrm);
      bxF(gFr,A0,a1,o0,o0+.06,-.2,-.1);bxF(gFr,A0,a1,o1-.06,o1,-.2,-.1);bxF(gFr,A0,A0+.06,o0,o1,-.2,-.1);bxF(gFr,a1-.06,a1,o0,o1,-.2,-.1);
      if(i>0){bxF(gFr,(A0+a1)/2-.03,(A0+a1)/2+.03,o0,o1,-.19,-.11);bxF(gFr,A0,a1,o0+.95,o0+1.0,-.19,-.11)}else for(let q=1;q<4;q++)bxF(gFr,A0+(a1-A0)*q/4-.04,A0+(a1-A0)*q/4+.04,o0,o1,-.19,-.1);
      bxF(gb(Lb,'steel','0x8b8f94',false),A0-.05,a1+.05,o0-.06,o0,-.1,.08);bxF(gb(Lb,'steel','0x8b8f94',false),A0-.05,a1+.05,o1,o1+.05,0,.05);
      if(i>0&&R()<.28){const hh=R()<.5?1:o1-o0-.1;bxF(gb(Lb,'paint',pick(['0xf3efe6','0xe8e2d4','0xd9cfbf','0xb9b0a0']),false),A0+.05,a1-.05,o1-hh,o1,-.29,-.27)}
      /* window boxes with flowers under some sills */if(i>0&&i<8&&R()<.12){bxF(gb(Lb,'container','0x3a3f45',true),A0+.2,a1-.2,o0-.45,o0-.1,.05,.4);for(let q=0;q<6;q++){const P=pt(A0+.35+(a1-A0-.7)*q/5,o0,.22);inst(Lb,'canopy',P.x,o0-.02,P.z,.3,.24,.26,0,pick([0xd94a5a,0xe8b24a,0xf2f2ee,C.leaf,0xb565a7]))}}}
     /* a little steel balcony on some floors */if(i>0&&(i+t.f+(fc.charCodeAt(0)))%5===0){bxF(gb(Lb,'steel','0x3a3f45',true),c0+.4,c0+3.4,y-.08,y+.04,0,1.2);bxF(gb(Lb,'balu',null,false),c0+.4,c0+3.4,y+.04,y+1.05,1.16,1.2);bxF(gb(Lb,'steel','0x3a3f45',false),c0+.4,c0+3.4,y+1.05,y+1.1,1.14,1.22);for(const a of[c0+.5,c0+3.3])bxF(gb(Lb,'steel','0x3a3f45',false),a-.03,a+.03,y+.04,y+1.05,1.15,1.21);
      const P=pt(c0+1.2,y,.6),Q=pt(c0+2.6,y,.6);if(R()<.5){inst(Lb,'body',P.x,y+.24,P.z,.35,.4,.35,0,0xb4583a);inst(Lb,'canopy',P.x,y+.7,P.z,.45,.55,.45,0,C.leaf)}if(R()<.7){inst(Lb,'container',Q.x,y+.45,Q.z,.42,.04,.42,0,0x2b2f36);inst(Lb,'container',Q.x,y+.72,Q.z,.42,.5,.04,0,0x2b2f36)}if(R()<.2)person(Q.x,Q.z,y+.04,Lb,{stand:true})}}
    /* inside the flat */if(!t.core&&i>0&&facesOpen.length){const F=facesOpen[(i*3+t.f)%facesOpen.length],M0=F.pt(F.c0,y,-.3),tt=F.alongX?V(1,0,0):V(0,0,1);flat(Lb,y,y1,M0,F.nrm,tt,4.1,8.4,i===1&&false)}}
   /* vertical spruce battens over the CLT, the core tubes darker */{const gBt=gb(band(0),'timber',String(t.core?0x9a6e44:0xb4874f),false);for(const [fc,v,s] of faces){const alongX=fc[0]==='z',c0=alongX?t.x:t.z;for(let a=c0-h+.2;a<c0+h;a+=.5){const P0=alongX?[a-.025,a+.025,v+s*.02,v+s*.07]:[v+s*.02,v+s*.07,a-.025,a+.025];const yb=Math.max(open(t,fc)>0?yF(open(t,fc)):0,t.core?0:GFH-.3);if(yb>=H-.1)continue;if((a>c0-h+.3&&a<c0-h+3.4)||(a>c0+.6&&a<c0+3.2))continue;bx(gBt,Math.min(P0[0],P0[1]),Math.max(P0[0],P0[1]),yb,H,Math.min(P0[2],P0[3]),Math.max(P0[2],P0[3]))}}}
   /* the roof garden on every tube */{const y=H,gL=gb(L3,'lawn',null,false);bx(gL,x0+.3,x1-.3,y,y+.25,z0+.3,z1-.3);for(const [xa,xb,za,zb] of[[x0,x1,z0,z0+.06],[x0,x1,z1-.06,z1],[x0,x0+.06,z0,z1],[x1-.06,x1,z0,z1]])bx(gb(L3,'balu',null,false),xa,xb,y,y+1.1,za,zb);
    if(t.core){bx(gb(L3,'concrete',null,true),t.x-2.5,t.x+2.5,y,y+3,t.z-2.5,t.z+2.5)}else{for(let k=0;k<4;k++)asset(pick(['shrub_round','shrub_flowering','grass_tuft']),t.x+(R()-.5)*7,y+.25,t.z+(R()-.5)*7,R()*6,1,0x5d7a3c,L3);if(R()<.6){inst(L3,'container',t.x,y+.6,t.z,1.6,.06,.9,0,C.oak);person(t.x+1,t.z,y+.25,L3,{stand:true})}if(t.f%3===0)for(let k=0;k<3;k++)inst(L3,'pv',t.x-3+k*3,y+.7,t.z+3,2.4,.05,1.6,0,null)}}}
  /* glulam ties every six floors in the gaps between neighbours */
  const gT=gb(L2,'timber',String(C.glulam),true);for(const f of[6,12,18]){const y=yF(f)+.4;for(const t of TB)for(const u of TB){if(u===t||t.f<f+1||u.f<f+1)continue;const dx=u.x-t.x,dz=u.z-t.z;if(!(dx>8&&dx<11&&Math.abs(dz)<1)&&!(dz>8&&dz<11&&Math.abs(dx)<6)&&!(dz>8&&dz<11&&Math.abs(dx)>4&&Math.abs(dx)<6))continue;
    if(Math.abs(dz)<1){for(const oz of[-3,3])beam(gT,V(t.x+h,y,t.z+oz),V(u.x-h,y,u.z+oz),V(0,1,0),.4,.6)}else{const mx=(t.x+u.x)/2;for(const ox of[-1.5,1.5])beam(gT,V(mx+ox,y,t.z+h),V(mx+ox,y,u.z-h),V(0,1,0),.4,.6)}}}
  /* the ground floor: a boat club with kayaks, a bike hall, a bakery, the lobby */{const tb=TB;const kay=tb[7];for(let k=0;k<6;k++)asset('boat_kayak',kay.x-3+k*1.2,.2+(k%2)*.5,kay.z,PI/2,.9,pick([0xe8b24a,0xc4532f,0x3d6fb8]),L0);
   const bh=tb[1];for(let k=0;k<6;k++)asset('bicycle',bh.x-3+k*1.2,.18,bh.z,PI/2,1,pick([0x2b2f36,0x3d5a6e,0x8a3a2a,0xe8b24a]),L0);const bk=tb[3];inst(L0,'container',bk.x,1,bk.z+2,5,1,.7,0,0x6d4a33);for(let k=0;k<10;k++)inst(L0,'head',bk.x-2+k*.45,1.6,bk.z+2,.18,.08,.1,0,0xc08a4a);person(bk.x,bk.z+3,.18,L0,{stand:true,col:0xf2f2ee});
   for(const t of tb)if(!t.core){const D=[t.x,t.z-h-.05];inst(L0,'frame',D[0]-1.2,1.3,D[1],1.6,2.6,.08,0,0x2d3137)}}
 }
 /* ---------------------------------------------------------------- the harbour bath on the slipway, and the sauna */
 function bath(){const B=BATH,gD=gb(L0,'timber',String(C.deck),true),gJ=gb(L0,'paint','0x8a6a4a',false),gS=gb(L0,'steel','0x5a5e63',false);
  for(const xw of[B.x0-1,B.x1])bx(gb(G0,'concrete',null,true),xw,xw+1,-3.8,.32,B.z0-1.4,B.z1);for(let k=0;k<7;k++)bx(gb(G0,'concrete',null,true),B.x0,B.x1,-3.8,-k*.42-.67,B.z0+k*3.6,B.z0+k*3.6+3.6);
  for(let k=0;k<7;k++){const z0=B.z0+k*3.6,y=.18-k*.42;bx(gD,B.x0,B.x1,y-.25,y,z0,z0+3.6);for(let x=B.x0+.3;x<B.x1;x+=.3)bx(gJ,x-.006,x+.006,y,y+.003,z0,z0+3.6);bx(gD,B.x0,B.x1,y-.67,y-.25,z0+3.5,z0+3.6)}
  for(const x of[B.x0+.2,B.x1-.2]){for(let k=0;k<7;k++){const z=B.z0+k*3.6+1.8,y=.18-k*.42;inst(L0,'steel',x,y+.55,z,.05,1.1,.05,0,0x5a5e63)}beam(gS,V(x,1.28,B.z0),V(x,1.28-6*.42,B.z0+6*3.6+1.8),V(0,1,0),.05,.05)}
  for(const x of[B.x0+4,B.x1-4]){for(let y=-3.2;y<-2.2;y+=.3)inst(L0,'steel',x,y,B.z0+6*3.6+3.7,.5,.04,.05,0,0x5a5e63)}
  inst(L0,'steel',B.x1+.6,1,B.z0+1,.08,1.8,.08,0,0x6a6d71);{const g=new T.TorusGeometry(.32,.07,8,18);const m=mesh(L0,g,'paint',{use:0xd9472f});m.position.set(B.x1+.6,1.5,B.z0+1.05)}
  /* swimmers, sunbathers, towels */for(let k=0;k<6;k++){const z=B.z0+(R()*3)*3.6,y=.18-Math.floor((z-B.z0)/3.6)*.42;asset(pick(['man_sit','woman_sit']),B.x0+2+R()*(B.x1-B.x0-4),y,z,R()*6,1,pick(PCOL),L0);inst(L0,'paint',B.x0+2+R()*14,y+.01,z+.5,.8,.01,1.8,R()*3,pick([0xd94a5a,0x3d6fb8,0xe8b24a,0xf2f2ee]))}
  for(let k=0;k<8;k++)inst(LD,'head',B.x0+2+R()*14,-1.2,B.z0+16+R()*8,.24,.24,.24,0,0xd9b48a);
  /* on the quay behind: the sun deck, loungers, the changing huts */for(let k=0;k<6;k++){inst(L0,'container',B.x0+2+k*2.8,.4,QUAY-6,.7,.12,1.9,0,0xf3efe6);if(R()<.6)person(B.x0+2+k*2.8,QUAY-6,.45,L0,{sit:true})}for(let k=0;k<3;k++){const x0=B.x0+2+k*5,x1=x0+2.4,z0=QUAY-12,z1=QUAY-10,gh=gb(L0,'paint',['0xd94a5a','0x3d6fb8','0xe8b24a'][k],true);bx(gh,x0,x1,.18,2.4,z0,z1);quad(gb(L0,'roofdark',null,true),V(x0-.2,2.4,z0-.2),V(x1+.2,2.4,z0-.2),V(x1+.2,3.1,(z0+z1)/2),V(x0-.2,3.1,(z0+z1)/2),V(0,1,-1));quad(gb(L0,'roofdark',null,true),V(x1+.2,2.4,z1+.2),V(x0-.2,2.4,z1+.2),V(x0-.2,3.1,(z0+z1)/2),V(x1+.2,3.1,(z0+z1)/2),V(0,1,1));for(const xe of[x0,x1])quad(gh,V(xe,2.4,z0),V(xe,2.4,z1),V(xe,3.1,(z0+z1)/2),V(xe,3.1,(z0+z1)/2),V(xe===x0?-1:1,0,0));inst(L0,'paint',(x0+x1)/2,1.1,z1+.03,.8,1.9,.04,0,0xf3efe6)}
  /* the sauna: tarred timber, a steel stove pipe, a jetty, a ladder into the river */
  {const s=SAUNA,g=gb(L0,'paint','0x3a2a20',true);bx(g,s.x-4,s.x+4,-.4,3.6,s.z-3,s.z+3);const zc=s.z;quad(gb(L0,'roofdark',null,true),V(s.x-4.4,3.6,s.z-3.4),V(s.x+4.4,3.6,s.z-3.4),V(s.x+4.4,5.4,zc),V(s.x-4.4,5.4,zc),V(0,1,-1));quad(gb(L0,'roofdark',null,true),V(s.x+4.4,3.6,s.z+3.4),V(s.x-4.4,3.6,s.z+3.4),V(s.x-4.4,5.4,zc),V(s.x+4.4,5.4,zc),V(0,1,1));
   bx(gD,s.x-5,s.x+5,-.65,-.4,s.z-4,s.z+3);for(const xe of[s.x-4,s.x+4])quad(g,V(xe,3.6,s.z-3),V(xe,3.6,s.z+3),V(xe,5.4,zc),V(xe,5.4,zc),V(xe<s.x?-1:1,0,0));inst(L0,'steel',s.x+2.4,5.4,zc,.3,3,.3,0,0x2b2f36);bx(gb(L0,'win',null,false),s.x-2,s.x+2,1.2,2.4,s.z+3,s.z+3.04);inst(L0,'paint',s.x-3,1.1,s.z-3.02,1,2.2,.04,0,0x6d4a33);
   bx(gD,s.x-4,s.x+4,-.4,-.15,s.z+3,s.z+6);for(let y=-2.6;y<-.4;y+=.3)inst(L0,'steel',s.x,y,s.z+6.05,.6,.04,.05,0,0x3a3f45);for(let k=0;k<3;k++)person(s.x-3+k*2,s.z+4.5,-.15,L0,{stand:true})}}
 /* ---------------------------------------------------------------- the plaza: market, trees, benches, lamps, people */
 function plaza(){for(let j=0;j<6;j++){const x0=-12+(j%2)*5,z0=-(-18+j*6)-2,c=[0xe07a4f,0xe9c25a,0x7fbf98,0x9aa8e0][j%4],g=gb(LD,'container',String(c),true);bx(g,x0,x0+3,.6,2.4,z0,z0+2);bx(gb(LD,'container','0xf3ebd9',true),x0-.4,x0+3.4,2.4,2.55,z0-.6,z0+2.4);bx(gb(LD,'timber',null,true),x0,x0+3,1.1,1.16,z0-.4,z0);
   for(const [wx,wz] of[[x0+.3,z0+.3],[x0+2.7,z0+.3],[x0+.3,z0+1.7],[x0+2.7,z0+1.7]])inst(LD,'body',wx,.35,wz,.3,.1,.3,PI/2,0x2b2f36,PI/2,'YXZ');for(let k=0;k<6;k++)inst(LD,'head',x0+.3+k*.45,1.24,z0-.2,.18,.12,.18,0,pick([0xe88a2a,0xc4532f,0x8fbf4a,0xf0c23a,0xd94a5a]));person(x0+1.5,z0+1,.6,LD,{stand:true,ry:PI});for(let k=0;k<2;k++)if(R()<.8)person(x0+.5+k*2,z0-1.4,.18,LD,{stand:true,ry:0})}
  for(const [x,zN] of[[-48,-20],[-6,26],[48,24],[-46,24]]){asset(pick(['tree_lime','tree_birch','tree_oak']),x,.18,-zN,R()*6,1,0x5d7a3c,LD);asset('tree_grate',x,.18,-zN,0,1,0x3a3f45,LD)}
  for(const [x,zN,ry] of[[-12,-26,0],[-3,-26,0],[-45,-28,0],[10,-28,0],[-50,10,PI/2],[45,-10,PI/2]])asset('bench_timber',x,.18,-zN,ry,1,0xb37b4a,LD);
  for(let x=-50;x<=50;x+=12)asset('lamp_park',x,.18,26,0,1,0x2b2f36,LD);for(let k=0;k<8;k++)asset('bike_rack',-50+k*1.4,.18,-28,0,1,0x8b95a0,LD);for(let k=0;k<8;k++)if(R()<.7)asset('bicycle',-50+k*1.4,.18,-27.6,0,1,pick([0x2b2f36,0x3d5a6e,0x8a3a2a,0xe8b24a]),LD);
  for(let i=0;i<90;i++){const x=-54+R()*108,z=-33+R()*61;if(Math.hypot(x-SH.x,(z+SH.z)*.5)<12||tubes().some(t=>Math.abs(t.x-x)<5&&Math.abs(t.z-z)<5)||(x>30&&x<50&&z>12))continue;person(x,z,.18,LD)}}
 /* ---------------------------------------------------------------- the old gantry crane, kept */
 function crane(){const c=CRN,g=gb(CX,'paint',String(C.rust),true),z=-c.z;for(const dz of[-7,7]){beam(g,V(c.x-10,0,z+dz),V(c.x-4,42,z+dz),V(0,0,1),1.2,1.2);beam(g,V(c.x+10,0,z+dz),V(c.x+4,42,z+dz),V(0,0,1),1.2,1.2);beam(g,V(c.x-7,20,z+dz),V(c.x+7,20,z+dz),V(0,1,0),.6,.6)}
  for(const s of[-1,1])beam(g,V(c.x+s*7,20,z-7),V(c.x+s*7,20,z+7),V(0,1,0),.6,.6);bx(g,c.x-50,c.x+30,42,46,z-8,z-6);bx(g,c.x-50,c.x+30,42,46,z+6,z+8);for(let x=c.x-48;x<c.x+30;x+=6){bx(g,x-.2,x+.2,42,46,z-6,z+6)}
  bx(gb(CX,'paint','0xd9d4cb',true),c.x-6,c.x+2,46,49,z-4,z+4);bx(gb(CX,'win',null,false),c.x-6.02,c.x-5.98,47,48.4,z-3,z+3);for(const dz of[-7,7])bx(gb(CX,'steel','0x3a3f45',false),c.x-12,c.x+12,0,1,z+dz-1,z+dz+1);for(const x of[c.x-1,c.x+1])bx(gb(CX,'steel','0x3a3f45',false),x-.08,x+.08,.1,.14,-34,QUAY)}
 /* ---------------------------------------------------------------- the shipyard halls and the road */
 function halls(){const g=gb(CX,'brick','0xa65a3f',true),gR=gb(CX,'roofdark',null,true),gW=gb(CX,'win',null,false);for(const x of[-90,-30,30,90]){const z0=-70,z1=-46,h=13.5,zc=(z0+z1)/2;bx(g,x-23,x+23,0,h,z0,z1);quad(gR,V(x-23.4,h,z1+.4),V(x+23.4,h,z1+.4),V(x+23.4,h+4.5,zc),V(x-23.4,h+4.5,zc),V(0,1,1));quad(gR,V(x+23.4,h,z0-.4),V(x-23.4,h,z0-.4),V(x-23.4,h+4.5,zc),V(x+23.4,h+4.5,zc),V(0,1,-1));
   for(const xe of[x-23,x+23])quad(g,V(xe,h,z0),V(xe,h,z1),V(xe,h+4.5,zc),V(xe,h+4.5,zc),V(xe<x?-1:1,0,0));for(let xx=x-21;xx<x+20;xx+=4){bx(gW,xx,xx+2.6,3,10,z1,z1+.04)}bx(gb(CX,'paint','0x3a3f45',true),x-5,x+5,0,9,z1,z1+.06)}}
 function street(){box(CX,'road',0,.06,-38.5,400,.1,9,{edge:false,plain:true,ry:1e-6});for(let x=-190;x<200;x+=10)inst(CX,'paint',x,.12,-38.5,4,.01,.15,0,0xf3ebd9);bx(gb(CX,'paint','0x9a4a3a',false),-200,200,.08,.13,-34,-35.4);
  for(let k=0;k<12;k++){const x=-170+k*30+R()*8;asset(pick(['car_hatchback','car_sedan','car_taxi','car_compact_ev','car_estate','van']),x,.1,k%2?-36.8:-40.2,k%2?-PI/2:PI/2,1,pick([0xd9d4cb,0x2b2f36,0x8a3a2a,0x3d5a6e,0xf2f2ee]))}asset('bus_city',20,.1,-40.2,PI/2,1,0x3d6fb8);asset('bus_shelter',22,.12,-34.6,0,1,0x3a3f45,LD);for(let x=-190;x<200;x+=24)asset('lamp_street',x,.1,-34.4,0,1,0x2b2f36,LD)}
 /* ---------------------------------------------------------------- the river: the ferry, boats, the far bank of the city */
 function river(){if(M.noCtx)return;for(const [x,z,n,ry,s] of[[-40,80,'boat_ferry',.1,1.2],[60,70,'boat_sail',1.4,1],[-90,60,'boat_motor',.6,1],[95,110,'boat_tug',2.2,1],[20,52,'boat_rowboat',.4,1]])asset(n,x,-1.3,z,ry,s,0xe9e6df);
  const g=new Map(),hg=c=>{const k=String(c);if(!g.has(k))g.set(k,Geo());return g.get(k)},gW=Geo();for(let x=-260;x<260;){const w=18+R()*26,h=10+R()*26,c=pick([0xe9dcc6,0xd9cfbf,0xa65a3f,0xc9a46a,0xf4efe4]);bx(hg(c),x,x+w-3,0,h,300,326);for(let y=3;y<h-2;y+=3.2)bx(gW,x+1,x+w-4,y,y+1.4,299.96,300.02);x+=w}
  bx(gb(CX,'stone','0x9d978c',false),-280,280,-1,.6,292,300);g.forEach((G2,k)=>emit(CX,G2,'stucco',{use:+k,edge:true}));emit(CX,gW,'win')}
 /* ---------------------------------------------------------------- the second detail pass */
 function refine(){const TB=tubes(),h=RF.s/2,f=SH.f,H=HT(f),n=44;
  /* the ship: a cast-steel node and a steel strut at every frame–slab junction */
  for(let k=0;k<n;k++)for(let j=1;j<=f;j++){const y=yF(j),r=shipRing(y/H,n)[k],ox=r[0]-SH.x,oz=r[1]+SH.z,l=Math.hypot(ox,oz)||1,ux=ox/l,uz=oz/l,Lb=band(Math.min(j,f-1));
   inst(Lb,'steel',r[0]+ux*.75,y-.12,r[1]+uz*.75,.74,.34,.38,Math.atan2(-uz,ux),0x3a3f45);beam(gb(Lb,'steel','0x4a4e53',false),V(r[0],y-.16,r[1]),V(r[0]+ux*.45,y-.16,r[1]+uz*.45),V(0,1,0),.09,.09)}
  /* the ship lobby and restaurant: pendants on cords, an open kitchen behind the bar, a reception desk, the post wall, lift doors, plants */
  {for(let k=0;k<10;k++){const px=SH.x-5+(k%2)*5+((k>>1)%2)*2.5,pz=-SH.z+4+(k>>1)*2.6;inst(L0,'steel',px,GFH-.75,pz,.015,1.5,.015,0,0x2b2f36);inst(L0,'lamp',px,GFH-1.55,pz,.5,.2,.5,0)}
   const gK=gb(L0,'steel','0xb9bcbf',true);bx(gK,SH.x-3.2,SH.x+3.2,.02,.92,-SH.z+11.4,-SH.z+12.1);bx(gK,SH.x-1.6,SH.x+1.6,2.2,2.8,-SH.z+11.3,-SH.z+12.2);for(let k=0;k<4;k++)inst(L0,'steel',SH.x-2.4+k*1.6,.96,-SH.z+11.75,.5,.06,.5,0,0x1b1e22);
   person(SH.x-1.5,-SH.z+12.6,.02,L0,{stand:true,col:0xf2f2ee,ry:PI});person(SH.x+1.2,-SH.z+12.6,.02,L0,{stand:true,col:0xf2f2ee,ry:PI});
   bx(gb(L0,'timber',String(C.oak),true),SH.x-2,SH.x+2,.02,1.1,-SH.z-7.6,-SH.z-6.9);const gPo=gb(L0,'frame','0x8b8f94',false);for(let a=0;a<8;a++)for(let b2=0;b2<5;b2++)bx(gPo,SH.x-3.6+a*.9+.04,SH.x-3.6+a*.9+.86,.6+b2*.36,.6+b2*.36+.32,-SH.z-5.06,-SH.z-5.02);
   for(const sx of[-1,1]){const xa=Math.min(SH.x+sx*4,SH.x+sx*4.04),xb=Math.max(SH.x+sx*4,SH.x+sx*4.04);bx(gPo,xa,xb,.05,2.4,-SH.z-1.4,-SH.z-.3);bx(gPo,xa,xb,.05,2.4,-SH.z+.3,-SH.z+1.4)}
   for(const [dx,dz] of[[-5.5,-9],[5.5,-9],[-6,9],[6,9]]){inst(L0,'body',SH.x+dx,.4,-SH.z+dz,.7,.8,.7,0,0x6d655a);inst(L0,'canopy',SH.x+dx,1.6,-SH.z+dz,1.1,1.8,1.1,0,C.leaf)}
   asset('bench_backless',SH.x-4,.02,-SH.z-9.5,0,1,0xb37b4a,L0)}
  /* the ship's roof: the wheelhouse, a glass room for everyone in the house, with a green roof; the mast at the bow with its stays and a lantern */
  {const y0=H+.25,x0=SH.x-5.5,x1=SH.x+5.5,z0=-SH.z-9.8,z1=-SH.z-5.4,hh=3.2,gT=gb(L3,'timber',String(C.glulam),true),gGw=gb(L3,'glass',null,false,true);
   for(const [a,b2,o] of[[[x0,z0],[x1,z0],V(0,0,-1)],[[x1,z1],[x0,z1],V(0,0,1)],[[x0,z1],[x0,z0],V(-1,0,0)],[[x1,z0],[x1,z1],V(1,0,0)]])quad(gGw,V(a[0],y0,a[1]),V(b2[0],y0,b2[1]),V(b2[0],y0+hh,b2[1]),V(a[0],y0+hh,a[1]),o);
   for(let x=x0;x<=x1+.01;x+=1.1)for(const z of[z0,z1])bx(gT,x-.08,x+.08,y0,y0+hh,z-.08,z+.08);for(let z=z0+1.1;z<z1;z+=1.1)for(const x of[x0,x1])bx(gT,x-.08,x+.08,y0,y0+hh,z-.08,z+.08);
   bx(gT,x0-.7,x1+.7,y0+hh,y0+hh+.35,z0-.7,z1+.7);bx(gb(L3,'lawn','0x7a8a4a',false),x0-.6,x1+.6,y0+hh+.35,y0+hh+.45,z0-.6,z1+.6);bx(gb(L3,'timber',String(C.oak),false),x0,x1,y0,y0+.05,z0,z1);
   bx(gb(L3,'container','0x6d4a33',true),SH.x-2,SH.x+2,y0,y0+1.05,z1-1.1,z1-.5);for(let k=0;k<4;k++){const px=SH.x-3.6+k*2.4,pz=z0+1.4;inst(L3,'container',px,y0+.74,pz,.8,.05,.8,0,C.oak);inst(L3,'body',px,y0+.37,pz,.1,.72,.1,0,0x2b2f36);for(const d of[-.6,.6]){inst(L3,'container',px+d,y0+.45,pz,.4,.05,.4,0,0x2b2f36);if(R()<.6)person(px+d,pz,y0,L3,{sit:true,ry:d>0?-PI/2:PI/2})}inst(L3,'lamp',px,y0+hh-.5,pz,.4,.14,.4,0)}
   person(SH.x,z1-.2,y0,L3,{stand:true,ry:PI});
   const mz=-SH.z-17.5,mt=y0+14,gM=gb(L3,'steel','0xd9d4cb',true);beam(gM,V(SH.x,y0,mz),V(SH.x,mt,mz),V(1,0,0),.28,.28);beam(gM,V(SH.x-2.2,mt-3,mz),V(SH.x+2.2,mt-3,mz),V(0,1,0),.12,.12);
   for(const [dx,dz] of[[-4.2,2.5],[4.2,2.5],[0,-4.4],[-2.2,0],[2.2,0]]){const A=dz===0?V(SH.x+dx,mt-3,mz):V(SH.x,mt-.4,mz);beam(gb(L3,'steel','0x3a3f45',false),A,V(SH.x+dx,y0+.1,mz+dz),V(0,1,0),.025,.025)}
   inst(L3,'lamp',SH.x,mt+.25,mz,.45,.45,.45,0);bx(gb(L3,'paint','0xc4532f',false),SH.x+.15,SH.x+2.1,mt-1.6,mt-.4,mz-.02,mz+.02)}
  /* the raft: entrance canopies, lit ground floors, a dark steel coping, louvred plant rooms on the core tubes */
  for(const t of TB){const H2=HT(t.f),x0=t.x-h,x1=t.x+h,z0=t.z-h,z1=t.z+h,gCp=gb(L3,'steel','0x3a3f45',false);
   for(const [xa,xb,za,zb] of[[x0-.06,x1+.06,z0-.06,z0+.06],[x0-.06,x1+.06,z1-.06,z1+.06],[x0-.06,x0+.06,z0,z1],[x1-.06,x1+.06,z0,z1]])bx(gCp,xa,xb,H2-.2,H2+.02,za,zb);
   if(t.core){const gL=gb(L3,'timber','0x8a6a4a',true);for(let a=-2.6;a<=2.6;a+=.3)for(const s of[-1,1]){bx(gL,t.x+a-.03,t.x+a+.03,H2+.3,H2+3.2,t.z+s*2.7-.06,t.z+s*2.7+.06);bx(gL,t.x+s*2.7-.06,t.x+s*2.7+.06,H2+.3,H2+3.2,t.z+a-.03,t.z+a+.03)}continue}
   bx(gb(L0,'steel','0x3a3f45',true),t.x-2.8,t.x+.4,GFH-1.4,GFH-1.25,z0-1.8,z0);for(const dx of[-2.6,.2])inst(L0,'steel',t.x+dx,GFH-1.4,z0-1.75,.06,.04,.06,0,0x3a3f45);
   for(const [dx,dz] of[[-2.2,-2.2],[2.2,-2.2],[-2.2,2.2],[2.2,2.2]]){inst(L0,'steel',t.x+dx,GFH-.75,t.z+dz,.015,.9,.015,0,0x2b2f36);inst(L0,'lamp',t.x+dx,GFH-1.25,t.z+dz,.45,.18,.45,0)}}
  /* the raft's ground floors, each a different room on the plaza */
  {const T=TB,g0=.2;
   /* the boat club: racks for the kayaks, paddles, lockers, a bench */{const t=T[7],gR=gb(L0,'steel','0x6a6d71',false);for(const dz of[-.6,.6])for(let k=0;k<4;k++)bx(gR,t.x-3.4+k*2.2,t.x-3.3+k*2.2,g0,1.4,t.z+dz-.05,t.z+dz+.05);for(let k=0;k<8;k++)inst(L0,'timber',t.x+3.6,1.2,t.z-3+k*.4,.06,1.9,.12,0,null);for(let k=0;k<6;k++)inst(L0,'container',t.x-3.5+k*.6,1.1,t.z+3.8,.55,1.8,.5,0,pick([0x3d6fb8,0xe8b24a,0xc4532f]));asset('bench_backless',t.x,g0,t.z+2.6,0,1,0xb37b4a,L0);person(t.x+1,t.z+2,g0,L0,{stand:true})}
   /* the bike hall: two-tier racks, a pump, a workbench */{const t=T[1],gR=gb(L0,'steel','0x8b95a0',false);for(const dz of[1.8,3.6]){bx(gR,t.x-4,t.x+4,1.7,1.78,t.z+dz-.4,t.z+dz+.4);for(let k=0;k<7;k++)asset('bicycle',t.x-3.4+k*1.1,1.8,t.z+dz,PI/2,1,pick([0x2b2f36,0x3d5a6e,0x8a3a2a,0xe8b24a,0xf2f2ee]),L0)}bx(gb(L0,'timber',String(C.oak),true),t.x-3.8,t.x-1.8,g0,1.05,t.z-3.9,t.z-3.2);inst(L0,'steel',t.x+3.6,.8,t.z-3.6,.12,1.2,.12,0,0xc4532f)}
   /* the bakery: a glass counter with bread, ovens, shelves of loaves, a few tables, a queue */{const t=T[3];bx(gb(L0,'glass',null,false,true),t.x-2.5,t.x+2.5,1.5,1.9,t.z+1.65,t.z+2.35);const gSt=gb(L0,'steel','0x9aa0a6',true);bx(gSt,t.x-3.8,t.x-1,g0,2.2,t.z+3.5,t.z+4.2);bx(gSt,t.x+1,t.x+3.8,g0,2.2,t.z+3.5,t.z+4.2);for(let r2=0;r2<4;r2++){bx(gb(L0,'timber',String(C.oak),false),t.x-.9,t.x+.9,.6+r2*.5,.64+r2*.5,t.z+3.7,t.z+4.2);for(let k=0;k<5;k++)inst(L0,'head',t.x-.7+k*.35,.74+r2*.5,t.z+3.95,.26,.14,.18,0,pick([0xc08a4a,0x9a6a3a,0xd9a860]))}
    for(let k=0;k<3;k++){const px=t.x-3+k*3,pz=t.z-2.4;inst(L0,'container',px,.95,pz,.7,.04,.7,0,0xf3efe6);inst(L0,'body',px,.57,pz,.08,.74,.08,0,0x2b2f36);for(const d of[-.55,.55])inst(L0,'container',px+d,.65,pz,.38,.04,.38,0,0x2b2f36);if(R()<.7)person(px-.55,pz,g0,L0,{sit:true,ry:PI/2})}for(let k=0;k<3;k++)person(t.x-1+k*.8,t.z+.6,g0,L0,{stand:true,ry:0})}
   /* the corner shop: shelves of groceries, a till */{const t=T[2];for(let k=0;k<3;k++){bx(gb(L0,'container','0xe9e4da',true),t.x-3.4,t.x+1.6,g0,1.8,t.z-2+k*1.8,t.z-1.6+k*1.8);for(let r2=0;r2<3;r2++)for(let q=0;q<9;q++)inst(L0,'container',t.x-3.2+q*.55,.55+r2*.5,t.z-2.25+k*1.8,.45,.3,.2,0,pick([0xd94a5a,0xe8b24a,0x7fbf98,0x3d6fb8,0xf2f2ee,0xc4532f]))}bx(gb(L0,'timber',String(C.oak),true),t.x+2.4,t.x+3.8,g0,1.05,t.z-3,t.z-1);person(t.x+3.1,t.z-.5,g0,L0,{stand:true,ry:PI})}
   /* the house lobby at the foot of the tallest tube: the post wall, a long bench, a reading table */{const t=T[5],gP=gb(L0,'frame','0x8b8f94',false);for(let a=0;a<9;a++)for(let b2=0;b2<6;b2++)bx(gP,t.x-4.1+a*.9,t.x-4.1+a*.9+.84,.5+b2*.34,.5+b2*.34+.3,t.z+4.1,t.z+4.18);bx(gb(L0,'timber',String(C.oak),true),t.x-3,t.x+3,g0,.65,t.z-3.9,t.z-3.4);inst(L0,'body',t.x+3,.55,t.z,.6,.7,.6,0,0x6d655a);inst(L0,'canopy',t.x+3,1.7,t.z,1,1.8,1,0,C.leaf);person(t.x-1,t.z-3.65,g0,L0,{sit:true,ry:0})}
   /* the bike repair and the daycare */{const t=T[8];bx(gb(L0,'timber',String(C.oak),true),t.x-3.8,t.x+1,g0,1,t.z+3.4,t.z+4.1);for(let k=0;k<3;k++)asset('bicycle',t.x-2.5+k*1.6,g0,t.z+1,0,1,pick([0x2b2f36,0x3d5a6e,0xe8b24a]),L0);person(t.x,t.z+2.6,g0,L0,{stand:true,col:0x3d5a6e})}
   {const t=T[9];for(const [dx,dz,c] of[[-2,-2,0xe8b24a],[2,-2,0x7fbf98],[-2,2,0x9aa8e0],[2,2,0xe07a4f]])bx(gb(L0,'field',String(c),false),t.x+dx-1.6,t.x+dx+1.6,g0,g0+.03,t.z+dz-1.6,t.z+dz+1.6);for(let k=0;k<2;k++){inst(L0,'container',t.x-1.5+k*3,.5,t.z,1.2,.04,.7,0,0xf3efe6);for(let q=0;q<3;q++)person(t.x-1.9+k*3+q*.45,t.z+.6,g0,L0,{kid:true})}}}
  /* the raft's roofs: each one its own room in the sky */
  {const byF=f2=>TB.find(t=>t.f===f2&&!t.core),top=t=>HT(t.f)+.25;
   {const t=byF(12),y=top(t),gG=gb(L3,'glass',null,false,true),gFm=gb(L3,'frame','0xe9e6df',false),x0=t.x-3,x1=t.x+3,z0=t.z-2,z1=t.z+2,yh=y+2.2,yr=y+3.4;/* the greenhouse */
    for(const [a,b2] of[[[x0,z0],[x1,z0]],[[x1,z1],[x0,z1]]])quad(gG,V(a[0],y,a[1]),V(b2[0],y,b2[1]),V(b2[0],yh,b2[1]),V(a[0],yh,a[1]),V(0,0,a[1]===z0?-1:1));for(const xe of[x0,x1]){quad(gG,V(xe,y,z0),V(xe,y,z1),V(xe,yh,z1),V(xe,yh,z0),V(xe<t.x?-1:1,0,0));quad(gG,V(xe,yh,z0),V(xe,yh,z1),V(xe,yr,t.z),V(xe,yr,t.z),V(xe<t.x?-1:1,0,0))}
    quad(gG,V(x0,yh,z0),V(x1,yh,z0),V(x1,yr,t.z),V(x0,yr,t.z),V(0,1,-1));quad(gG,V(x1,yh,z1),V(x0,yh,z1),V(x0,yr,t.z),V(x1,yr,t.z),V(0,1,1));for(let x=x0;x<=x1+.01;x+=1){beam(gFm,V(x,y,z0),V(x,yh,z0),V(0,0,-1),.05,.05);beam(gFm,V(x,y,z1),V(x,yh,z1),V(0,0,1),.05,.05);beam(gFm,V(x,yh,z0),V(x,yr,t.z),V(0,1,0),.05,.05);beam(gFm,V(x,yh,z1),V(x,yr,t.z),V(0,1,0),.05,.05)}
    for(const dz of[-1.1,1.1]){bx(gb(L3,'container','0x6d4a33',true),x0+.3,x1-.3,y,y+.6,t.z+dz-.4,t.z+dz+.4);for(let k=0;k<9;k++)inst(L3,'canopy',x0+.6+k*.6,y+.75,t.z+dz,.4,.35,.4,0,pick([C.leaf,0x6f9a4a,0xd94a5a]))}person(t.x,t.z,y,L3,{stand:true})}
   {const t=byF(14),y=top(t);bx(gb(L3,'field','0xd9c29a',false),t.x-3,t.x,y,y+.08,t.z-3,t.z);asset('play_slide',t.x+1.5,y,t.z+1.5,0,1,0xe8b24a,L3);asset('play_swing',t.x-1.8,y,t.z+2,0,1,0x3d6fb8,L3);for(let k=0;k<3;k++)person(t.x-2+k,t.z-1.5,y,L3,{kid:true})}
   {const t=byF(16),y=top(t);for(let k=0;k<4;k++)for(const dz of[-1.5,1.5])inst(L3,'timber',t.x-3+k*2,y+1.3,t.z+dz,.12,2.6,.12,0,null);for(const dz of[-1.5,1.5])inst(L3,'timber',t.x,y+2.6,t.z+dz,6.4,.14,.14,0,null);for(let k=0;k<9;k++)inst(L3,'timber',t.x-3.2+k*.8,y+2.7,t.z,.08,.08,3.4,0,null);inst(L3,'container',t.x,y+.75,t.z,3.4,.05,.9,0,C.oak);for(let k=0;k<6;k++)person(t.x-1.4+(k%3)*1.4,t.z+(k<3?-.75:.75),y,L3,{sit:true,ry:k<3?0:PI});inst(L3,'steel',t.x+3.2,y+.5,t.z-3,.9,1,.6,0,0x2b2f36)}
   {const t=byF(17),y=top(t);for(let k=0;k<4;k++)inst(L3,'container',t.x-3+k*.9,y+.35,t.z+3,.5,.6,.45,0,pick([0xe8b24a,0xf2f2ee,0x7fbf98]));for(const dx of[-2,0,2]){bx(gb(L3,'container','0x6d4a33',true),t.x+dx-.6,t.x+dx+.6,y,y+.5,t.z-3,t.z+1.5);for(let k=0;k<6;k++)inst(L3,'canopy',t.x+dx,y+.62,t.z-2.6+k*.75,.5,.35,.5,0,pick([0x6f9a4a,C.leaf,0x8fbf4a]))}person(t.x+3,t.z,y,L3,{stand:true})}
   {const t=byF(19),y=top(t);for(let k=0;k<4;k++){inst(L3,'container',t.x-2.7+k*1.8,y+.3,t.z+1.5,.7,.12,1.9,0,0xf3efe6);if(R()<.6)person(t.x-2.7+k*1.8,t.z+1.5,y+.1,L3,{sit:true})}inst(L3,'paint',t.x,y+2.4,t.z+1.5,3,.04,3,0,0xf3ebd9);inst(L3,'steel',t.x,y+1.2,t.z+1.5,.06,2.4,.06,0,0x3a3f45)}
   {const t=byF(22),y=top(t);bx(gb(L3,'timber',String(C.oak),true),t.x-3,t.x+3,y,y+1.1,t.z+2.6,t.z+3.3);for(let k=0;k<4;k++){const px=t.x-2.4+k*1.6,pz=t.z-1;inst(L3,'container',px,y+1.05,pz,.6,.04,.6,0,C.oak);inst(L3,'body',px,y+.52,pz,.07,1.04,.07,0,0x2b2f36);person(px+.45,pz,y,L3,{stand:true})}
    const gw=gb(L3,'steel','0x2b2f36',false);for(const s of[-1,1]){beam(gw,V(t.x-4,y+3,t.z+s*3.5),V(t.x+4,y+3,t.z-s*3.5),V(0,1,0),.02,.02);for(let k=0;k<=8;k++){const u=k/8;inst(L3,'lamp',t.x-4+8*u,y+2.85-Math.sin(PI*u)*.35,t.z+s*3.5*(1-2*u),.14,.14,.14,0)}}for(const [dx,dz] of[[-4,3.5],[4,-3.5],[-4,-3.5],[4,3.5]])inst(L3,'steel',t.x+dx,y+1.5,t.z+dz,.06,3,.06,0,0x2b2f36)}
   {const t=byF(24),y=top(t);bx(gb(L3,'timber',String(C.deck),false),t.x-3.8,t.x+3.8,y,y+.08,t.z-3.8,t.z+3.8);for(const [dx,dz,ry] of[[0,-3.2,0],[0,3.2,PI],[-3.2,0,PI/2]])asset('bench_timber',t.x+dx,y+.08,t.z+dz,ry,1,0xb37b4a,L3);inst(L3,'steel',t.x+2.6,y+.7,t.z+2.6,.08,1.2,.08,0,0x2b2f36);inst(L3,'steel',t.x+2.6,y+1.35,t.z+2.6,.6,.15,.15,.7,0x2b2f36);for(let k=0;k<4;k++)person(t.x+(R()-.5)*5,t.z+(R()-.5)*5,y+.08,L3,{stand:true})}}
  /* the plaza: granite strips laid along the old slipway, bins, a fountain, string lights over the market */
  {const gGr=gb(LD,'stone','0x8f8a80',false);for(let x=-54;x<=29;x+=6)bx(gGr,x-.15,x+.15,.18,.195,-33.5,QUAY-1.6);for(const [x,z] of[[-20,-30],[-2,22],[-40,6],[28,-30]])asset('bin_litter',x,.18,z,0,1,0x3a3f45,LD);asset('drinking_fountain',-16,.18,20,0,1,0x8b95a0,LD);
   const gw=gb(LD,'steel','0x2b2f36',false);for(let j=0;j<5;j++){const xa=-12+(j%2)*5+1.5,za=-(-18+j*6)-2+1,xb=-12+((j+1)%2)*5+1.5,zb=-(-18+(j+1)*6)-2+1;beam(gw,V(xa,3.4,za),V(xb,3.4,zb),V(0,1,0),.02,.02);for(let k=1;k<6;k++){const u=k/6;inst(LD,'lamp',xa+(xb-xa)*u,3.3-Math.sin(PI*u)*.4,za+(zb-za)*u,.16,.16,.16,0)}}
   for(let j=0;j<6;j++){const x0=-12+(j%2)*5,z0=-(-18+j*6)-2;inst(LD,'steel',x0+1.5,3,z0+1,.06,.9,.06,0,0x2b2f36)}}
  /* the bath: a lifeguard chair, showers, a flag; the quay: timber fenders, a houseboat and boats along the edge */
  {const B=BATH;inst(L0,'timber',B.x1-1.5,1.3,QUAY-2,.08,2.4,.08,0,null);inst(L0,'container',B.x1-1.5,2.5,QUAY-2,.7,.06,.7,0,0xe9e6df);inst(L0,'container',B.x1-1.5,2.85,QUAY-1.7,.7,.6,.06,0,0xd9472f);
   for(let k=0;k<3;k++){inst(L0,'steel',B.x0+1+k*1.6,1.2,QUAY-3.5,.07,2.2,.07,0,0x8b8f94);inst(L0,'steel',B.x0+1+k*1.6,2.28,QUAY-3.25,.07,.07,.5,0,0x8b8f94)}inst(L0,'steel',B.x0-.5,3,QUAY-1,.08,6,.08,0,0xd9d4cb);inst(L0,'paint',B.x0+.3,5.4,QUAY-1,1.5,1,.03,0,0x3d6fb8)
   const gFd=gb(G0,'timber','0x6d4a33',true);for(let x=-126;x<128;x+=4){if(x>29&&x<51)continue;bx(gFd,x-.15,x+.15,-1.6,.25,QUAY,QUAY+.25)}
   if(!M.noCtx){asset('boat_houseboat',-84,-1.3,QUAY+5,0,1,0xe9e6df);asset('boat_sail',-62,-1.3,QUAY+4,PI/2,.9,0xf2f2ee);asset('boat_motor',70,-1.3,QUAY+4,PI/2,1,0xe9e6df);asset('boat_rowboat',58,-1.3,QUAY+2.5,1.3,1,0x3d6fb8)}}
 }
 /* ---------------------------------------------------------------- floors, footprints, labels */
 function meta(){const TB=tubes();
  L0.userData.info={t:'The ground · the plaza, the bath, the market',s:'±0.0 · restaurant in the bow, boat club and bike hall in the raft, the sauna on the slip'};
  L0.userData.fl={name:'Ground floor',lv:0,y:.2,area:5200,fg:L0,rooms:[{nm:'Restaurant in the bow',use:'retail',ar:260,local:V(SH.x,2,-SH.z+4)},{nm:'Ship lobby',use:'transport',ar:90,local:V(SH.x,2,-SH.z-12)},{nm:'Boat club',use:'civic',ar:81,local:V(TB[0].x,2,TB[0].z)},{nm:'Bike hall',use:'work',ar:81,local:V(TB[1].x,2,TB[1].z)},{nm:'Bakery',use:'retail',ar:81,local:V(TB[3].x,2,TB[3].z)},{nm:'Harbour bath',use:'green',ar:640,local:V(40,1,28)},{nm:'Sauna',use:'civic',ar:48,local:V(SAUNA.x,2,SAUNA.z)},{nm:'Market plaza',use:'retail',ar:700,local:V(-7,1.5,0)}]};
  L1.userData.info={t:'Storeys 1 to 8',s:'the ship: six flats a floor; the raft: one flat a tube'};L1.userData.fl={name:'Storeys 1–8',lv:1,y:yF(1),area:9200,fg:L1,rooms:[{nm:'The ship, flats',use:'res',ar:4500,local:V(SH.x,yF(4),-SH.z)},{nm:'The raft, flats',use:'res',ar:4700,local:V(RF.x,yF(4),-RF.z)}]};
  L2.userData.info={t:'Storeys 9 to 16',s:'the glulam ties at the 12th floor'};L2.userData.fl={name:'Storeys 9–16',lv:2,y:yF(9),area:8800,fg:L2,rooms:[{nm:'The ship, flats',use:'res',ar:4600,local:V(SH.x,yF(12),-SH.z)},{nm:'The raft, flats',use:'res',ar:4200,local:V(RF.x,yF(12),-RF.z)}]};
  L3.userData.info={t:'Storeys 17 to 24 and the roof gardens',s:'both towers to 75.8 m'};L3.userData.fl={name:'Storeys 17–24',lv:3,y:yF(17),area:5800,fg:L3,rooms:[{nm:'The ship, deck garden',use:'green',ar:380,local:V(SH.x,HT(24)+1,-SH.z)},{nm:'The raft, top tube',use:'res',ar:81,local:V(TB[5].x,HT(24)+1,TB[5].z)}]};
  M.floorList.push(L0,L1,L2,L3);
  M.fps.push({name:'The ship',x:SH.x,z:-SH.z-(SH.zS+SH.zB)/2+SH.z,w:21,d:SH.zS-SH.zB,ry:0,floors:SH.f,top:HT(SH.f),lvTop:3,kind:'vol',label:false,use:'res',y0:0,area:560},
   {name:'The raft',x:RF.x,z:-RF.z,w:4*RF.s+3*RF.gap,d:2*(RF.s+RF.gap)*.92+RF.s,ry:0,floors:24,top:HT(24),lvTop:3,kind:'vol',label:false,use:'res',y0:0,area:Math.round(81*TB.reduce((a,t)=>a+t.f,0)/24)});
  M.R1=95;M.cy=28;M.hk=1.1}
};
return function(p,Rr){M=K.M;R=Rr||M.R;gen();};
});
