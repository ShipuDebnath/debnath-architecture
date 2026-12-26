/* Debnath Studio · Fold House (fold-house) · project model, redesigned from the concept sketches (sketches/fold-house-c1..c4.jpg).
   A south slope in Skåne falling 1 in 3 to a lake, with 60-year Scots pines. The house is one folded sheet of forest floor:
   - the GROUND ROOM (54 m) is carved into a cut terrace; its roof is the forest floor itself, level with the land behind;
   - fifteen sitting steps fold up from that roof, skewed parallel to the wing, to the upper roof;
   - the BEDROOM WING (40 m, board-marked concrete) starts at grade in the forest, stays level as the land falls, rests on one
     tapered blade wall and flies 14 m out over the slope; an oculus 6 m across lets pine 1 grow straight through it;
   - pine 2 is caught in the fold between the two wings; nothing is cut. A wood-fired sauna and jetty sit at the lake.
   Coordinates: x east, z south (lake), y up, metres. Explode levels: 0 ground room · 1 roof meadow, steps, bedroom wing · 2 wing roof. */
Studio.register('fold-house',function(K){'use strict';
const {box,mesh,inst,asset,AGEO,T,terrain,people,ZQ,ribbon,curve,pickA}=K;
let M;const CC=String(0xcfc8bc);
/* ---------- design geometry (same numbers as the concept sketches) ---------- */
const X0=-42,X1=12,Z0=-6.6,Z1=2.6,H1=3.6,RF=4.0,RM0=4.25;            /* ground room: plan, ceiling, roof, meadow */
const O=[4,-2],D=[-0.259,0.966],N=[0.966,0.259],ROT=Math.atan2(-D[1],D[0]),HW=4.8,T0=-14,T1=26,BL=12,OC=18.5,OR=3.0;
const YB=4.4,FF2=4.9,YC=8.1,YT=8.5,RM1=8.75,NS=15,TR=.85,RISE=(RM1-RM0)/NS; /* wing levels and the sitting steps */
const SL=.3,base=(x,z)=>z<-7?RM0+(-7-z)*.04:RM0-(z+7)*SL;
const inTer=(x,z)=>x>-60&&x<16&&z>Z0;
const hf=(x,z)=>{let b=base(x,z);if(inTer(x,z))b=Math.min(b,0);return b+(inTer(x,z)&&b<=0?0:Math.sin(x*.21)*Math.cos(z*.17)*.12)};
const P=(t,s=0)=>[O[0]+t*D[0]+s*N[0],O[1]+t*D[1]+s*N[1]];
const edgeX=(z,s)=>{const t=(z-O[1]-s*N[1])/D[1];return O[0]+t*D[0]+s*N[0]};
const xe=z=>edgeX(z,-HW),xE=z=>edgeX(z,HW),xs=z=>xe(z)-NS*TR;
const ZT=7.17; /* where the natural slope meets the terrace */
/* ---------- helpers ---------- */
function prism(parent,role,pts,y0,y1,o={}){const sh=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z)));
 const g=new T.ExtrudeGeometry(sh,{depth:y1-y0,bevelEnabled:false,curveSegments:24});g.rotateX(-Math.PI/2);const m=mesh(parent,g,role,{edge:o.edge!==false,use:o.use});m.position.y=y0;return m}
function wallZ(parent,role,x0,z0,z1,th,top){const sh=new T.Shape();sh.moveTo(z0,0);for(let z=z0;z<=z1+.001;z+=.5)sh.lineTo(z,Math.max(.2,top(z)));sh.lineTo(z1,0);sh.lineTo(z0,0);
 const g=new T.ExtrudeGeometry(sh,{depth:th,bevelEnabled:false});g.applyMatrix4(new T.Matrix4().set(0,0,-1,x0+th,0,1,0,0,1,0,0,0,0,0,0,1));g.computeVertexNormals();return mesh(parent,g,role,{edge:true})}
const circ=(cx,cy,r)=>{const h=new T.Path();h.absarc(cx,cy,r,0,Math.PI*2,true);return h};
const F={
 sofa(g,x,y,z,len,dep,ry,col){const c=Math.cos(ry),s=Math.sin(ry),L=(a,b)=>[x+a*c+b*s,z-a*s+b*c];const k=(role,a,yy,b,sx,sy,sz,cl)=>{const [px,pz]=L(a,b);inst(g,role,px,y+yy,pz,sx,sy,sz,ry,cl)};
  k('paint',0,.2,0,len,.4,dep,col);k('paint',0,.62,-dep/2+.12,len,.5,.24,col);k('paint',-len/2+.1,.5,0,.2,.3,dep,col);k('paint',len/2-.1,.5,0,.2,.3,dep,col);
  const n=Math.max(1,Math.round(len/.9));for(let i=0;i<n;i++)k('fabric',-len/2+(i+.5)*len/n,.46,.06,len/n-.04,.12,dep-.36,0xe9e2d3)},
 table(g,x,y,z,l,w,h=.74,ry=0,top='timber'){inst(g,top,x,y+h-.03,z,l,.05,w,ry);const c=Math.cos(ry),s=Math.sin(ry);for(const [a,b] of[[-l/2+.08,-w/2+.08],[l/2-.08,-w/2+.08],[-l/2+.08,w/2-.08],[l/2-.08,w/2-.08]])inst(g,'paint',x+a*c+b*s,y+(h-.05)/2,z-a*s+b*c,.05,h-.05,.05,ry,0x2b2b2b)},
 chair(g,x,y,z,ry,col=0x6b4a33){const c=Math.cos(ry),s=Math.sin(ry);inst(g,'timber',x,y+.45,z,.44,.04,.44,ry);inst(g,'paint',x-.2*s,y+.72,z-.2*c,.44,.5,.04,ry,col);for(const [a,b] of[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]])inst(g,'paint',x+a*c+b*s,y+.22,z-a*s+b*c,.035,.44,.035,ry,0x2b2b2b)},
 bed(g,x,y,z,ry,w=1.8,l=2.1,col=0xd8cfc0){const c=Math.cos(ry),s=Math.sin(ry),L=(a,b)=>[x+a*c+b*s,z-a*s+b*c];const k=(role,a,yy,b,sx,sy,sz,cl)=>{const [px,pz]=L(a,b);inst(g,role,px,y+yy,pz,sx,sy,sz,ry,cl)};
  k('timber',0,.15,0,w+.1,.3,l+.1);k('fabric',0,.4,0,w,.2,l,0xf4f1ea);k('paint',0,.53,.25,w+.04,.06,l*.62,col);k('paint',0,.62,-l/2-.04,w+.3,1.0,.08,0x7d6a55);
  for(const a of[-w/4,w/4])k('fabric',a,.6,-l/2+.3,w/2-.12,.14,.4,0xffffff);for(const a of[-w/2-.4,w/2+.4]){k('timber',a,.25,-l/2+.25,.45,.5,.4);k('lamp',a,.62,-l/2+.25,.16,.22,.16)}},
 shelf(g,x,y,z,len,h,ry,dep=.35){const c=Math.cos(ry),s=Math.sin(ry);inst(g,'timber',x,y+h/2,z,len,h,.03,ry);const R=M.R;for(let r=0;r<Math.floor(h/.38);r++){const yy=y+.05+r*.38;inst(g,'timber',x+(dep/2)*s,yy,z+(dep/2)*c,len,.03,dep,ry);
   let a=-len/2+.05;while(a<len/2-.1){const bw=.03+R()*.05,bh=.2+R()*.12;if(R()<.85)inst(g,'paint',x+a*c+(dep/2)*s,yy+bh/2+.02,z-a*s+(dep/2)*c,bw,bh,.22,ry,pickA(R,[0x8a3a2a,0x2f4a3a,0xd8cfbf,0x3d5a6e,0xb2823a,0x22252b,0xe0d6c0,0x6b4a6e]));a+=bw+.005+(R()<.08?.25:0)}}},
 rug(g,x,y,z,w,d,col,ry=0){inst(g,'paint',x,y+.012,z,w,.02,d,ry,col)},
 pend(g,x,yc,z,drop=1.2){inst(g,'paint',x,yc-drop/2,z,.012,drop,.012,0,0x222222);inst(g,'lamp',x,yc-drop,z,.42,.16,.42)},
 pot(g,x,y,z,s=.5){inst(g,'paint',x,y+.22*s,z,.5*s,.44*s,.5*s,0,0x8a6a4a);if(AGEO.shrub_round)asset('shrub_round',x,y+.4*s,z,0,.42*s,0x557a42,g)},
 tub(g,x,y,z,ry){inst(g,'stone',x,y+.28,z,.8,.56,1.7,ry);inst(g,'paint',x,y+.5,z,.62,.06,1.5,ry,0x9fc9d6)},
 basin(g,x,y,z,ry,len=1.4){const c=Math.cos(ry),s=Math.sin(ry);inst(g,'timber',x,y+.55,z,len,.5,.5,ry);inst(g,'stone',x,y+.84,z,len,.06,.52,ry);inst(g,'glass',x+.27*s,y+1.55,z+.27*c,len*.9,.9,.02,ry)},
 wc(g,x,y,z,ry){inst(g,'stone',x,y+.2,z,.38,.4,.6,ry)},
 lounger(g,x,y,z,ry){inst(g,'timber',x,y+.25,z,.7,.06,1.9,ry);inst(g,'fabric',x,y+.32,z+.1,.66,.08,1.4,ry,0xe8e1d2);inst(g,'timber',x,y+.5,z-.75,.7,.06,.6,ry,null,-.6)}
};
const gen=(p,R)=>{M.hf=hf;M.tc=[0x2d4a30,0x35553a,0x3e5c3c,0x2f4f2c];
 /* ================= LAND ================= */
 const lerp=(a,b,t)=>{t=Math.max(0,Math.min(1,t));const c=s=>Math.round(((a>>s)&255)*(1-t)+((b>>s)&255)*t);return(c(16)<<16)|(c(8)<<8)|c(0)};
 terrain(240,220,240,220,hf,(x,y,z)=>{if(z>48)return y<-12.5?0x6b6450:0xb5a682;if(inTer(x,z)&&y>-.05&&y<.05)return 0xa39b8b;const n=.5+.32*Math.sin(x*.13+z*.07)*Math.cos(z*.11-x*.05)+.18*Math.sin(x*.71+z*.53);return lerp(0x4b5c33,0x6d6446,n)});
 box(M.L.water,'water',0,-12.9,160,700,.06,220,{edge:false,shadow:false});
 wallZ(M.L.ground,'concrete',15.95,Z0,ZT,.5,z=>base(16,z));wallZ(M.L.ground,'concrete',-60.5,Z0,ZT,.5,z=>base(-60,z));
 box(M.L.ground,'concrete',(-60+X0)/2-.3,RM0/2,Z0-.25,X0+60+.6,RM0,.5);box(M.L.ground,'concrete',(X1+16)/2+.2,RM0/2,Z0-.25,16-X1+.4,RM0,.5);
 /* terrace: stone apron, oak deck around a black-lined lap pool (25 x 3.6) */
 box(M.L.ground,'stone',(X0+X1)/2,.03,Z1+.6,X1-X0+2,.06,1.2,{edge:false});
 {const g=M.L.ground,px=-46.5,pz=4.6,pw=25,pd=3.6;
  box(g,'timber',px,.08,pz-pd/2-.65,pw+6,.12,1.3,{edge:false});box(g,'timber',px,.08,pz+pd/2+.6,pw+6,.12,1.2,{edge:false});box(g,'timber',px-pw/2-1.8,.08,pz,2.6,.12,pd,{edge:false});box(g,'timber',-30,.08,pz,8,.12,pd+2.6,{edge:false});
  for(const [x,z,w,d] of[[px,pz-pd/2-.2,pw+.8,.4],[px,pz+pd/2+.2,pw+.8,.4],[px-pw/2-.2,pz,.4,pd],[px+pw/2+.2,pz,.4,pd]])box(g,'stone',x,.17,z,w,.1,d,{edge:false});
  box(g,'pool',px,-.6,pz,pw,1.3,pd,{edge:false,shadow:false});const w=box(M.L.water,'pool',px,.12,pz,pw,.04,pd,{edge:false});w.userData.unit={t:'Lap pool',s:'25 × 3.6 m · heated by the ground-source pump · reflects the pines'};
  for(const x of[-32.6,-30.2,-27.8])F.lounger(M.L.land,x,.14,pz+.2,0)}
 /* the summer room under the wing: oak deck, long table, a fire bowl */
 prism(M.L.ground,'timber',[P(6.6,-HW+.6),P(BL-.8,-HW+.6),P(BL-.8,HW-.6),P(6.6,HW-.6)],0,.14,{edge:false});
 {const g=M.L.land,c=P(9.2,1.2);F.table(g,c[0],.14,c[1],4.2,1.0,.74,ROT);const rc=Math.cos(ROT),rs=Math.sin(ROT);for(let i=-1.5;i<=1.5;i+=1){for(const sd of[-.75,.75])F.chair(g,c[0]+i*rc+sd*rs,.14,c[1]-i*rs+sd*rc,ROT+(sd>0?Math.PI:0),0x2f4a3a)}
  const fb=P(8.6,-3.0);inst(g,'steel',fb[0],.45,fb[1],1.0,.3,1.0);inst(g,'slit',fb[0],.62,fb[1],.6,.06,.6)}
 /* the ring bench around pine 2 */
 {const g=new T.TorusGeometry(3.4,.28,6,48);g.rotateX(Math.PI/2);const m=mesh(M.L.land,g,'timber',{edge:false});m.position.set(-12,.45,8.2);m.scale.y=.6;for(let k=0;k<16;k++){const a=k/16*6.283;inst(M.L.land,'paint',-12+Math.cos(a)*3.4,.22,8.2+Math.sin(a)*3.4,.08,.44,.08,0,0x2b2b2b)}
  m.userData.unit={t:'Pine 2 · caught in the fold',s:'Scots pine, c. 60 years · a ring bench keeps feet off the roots'}}
 /* heritage pines and a thinned forest with a wide clearing for the house and the view */
 const p1=P(OC),GL=M.L.ground;asset('tree_pine',p1[0],hf(...p1),p1[1],.6,1.55,0x3a5a36,GL);asset('tree_pine',-12,hf(-12,8.2),8.2,2.1,1.4,0x3a5a36,GL);asset('tree_pine',-30,hf(-30,-17),-17,4.0,1.45,0x3a5a36,GL);
 const keep=(x,z)=>{if(z>46)return false;if(z>-29&&z<-23)return false;if(x>-74&&x<30&&z>-26&&z<34)return false;if(x>-20&&x<26&&z>30&&z<46)return false;return true};
 let k=0;for(let i=0;i<900&&k<165;i++){const x=-118+R()*236,z=-108+R()*156;if(!keep(x,z))continue;k++;const r=R(),y=hf(x,z);
  if(r<.6)asset('tree_pine',x,y,z,R()*6.3,.9+R()*.45,pickA(R,M.tc));else if(r<.78)asset('tree_spruce',x,y,z,R()*6.3,.75+R()*.4,pickA(R,M.tc));else asset('tree_birch',x,y,z,R()*6.3,.65+R()*.35,0x6f8f4a)}
 for(const [x,z] of[[-66,-12],[-70,14],[24,-20],[28,10],[-58,26],[20,32],[-36,30]])asset(R()<.5?'tree_birch':'tree_pine',x,hf(x,z),z,R()*6,.8,R()<.5?0x6f8f4a:0x35553a);
 for(let i=0;i<70;i++){const x=-70+R()*100,z=-24+R()*68;if(inTer(x,z)&&z<ZT)continue;if(z>46)continue;asset(R()<.6?'grass_tuft':'shrub_round',x,hf(x,z),z,R()*6,R()<.6?1.4:.35,R()<.5?0x5a6e3a:0x3f5a34)}
 /* forest road, drive and carport (solar roof) */
 const yr=base(0,-26);box(M.L.ground,'road',0,yr+.08,-26,238,.14,6,{edge:false,plain:true});for(let x=-117;x<117;x+=6)inst(M.L.ground,'paint',x,yr+.16,-26,2.6,.01,.12,0,0xe8e4d8);
 ribbon(M.L.ground,curve([[36,-23.5],[33,-19],[23,-17],[11,-17]],24),3.6,(x,z)=>hf(x,z)+.08,'path');
 {const g=M.L.building,y=base(0,-20);box(M.L.ground,'stone',24,y+.08,-20,11,.14,6.6,{edge:false});
  for(const x of[19,29])for(const z of[-23,-17])box(g,'steel',x,y+1.3,z,.14,2.6,.14,{edge:false});const cp=box(g,'timber',24,y+2.7,-20,11.4,.22,7);inst(g,'pv',24,y+2.84,-20,11,.04,6.6);
  cp.userData.unit={t:'Carport',s:'2 cars · timber roof with 4 kWp solar · EV charging'};asset('car_estate',22,y+.15,-20,Math.PI/2,1,0x2a3440);asset('car_compact_ev',26,y+.15,-20,Math.PI/2,1,0xc9c2b4)}
 /* forest path to the lake, jetty and the wood-fired sauna */
 ribbon(M.L.ground,curve([[-60,10],[-44,18],[-26,28],[-6,38],[8,46],[12,48.6]],60),1.2,(x,z)=>hf(x,z)+.06,'path');
 {const y0=-12.6,sg=new T.Group();M.L.building.add(sg);sg.userData.unit={t:'Sauna on the lake',s:'Wood-fired · 18 m² · black-stained pine · steps into the water'};
  box(sg,'timber',13,y0+.15,47.2,7.4,.3,5,{edge:false});box(sg,'roofdark',13,y0+1.6,47.2,6,2.6,4);box(sg,'glass',13,y0+1.6,49.23,4.8,2.2,.06);box(sg,'roofdark',13,y0+3.05,47.2,6.8,.25,5,{rx:-.08});box(sg,'steel',15,y0+3.8,46,.3,1.6,.3);
  for(let i=0;i<6;i++)inst(sg,'timber',11.8+i*.5,y0+.9,47.8,.42,.05,.9);
  box(sg,'timber',13,y0+.25,55,2.4,.12,14,{edge:false});for(let z=49;z<=61;z+=2)for(const x of[11.9,14.1])inst(sg,'post',x,y0-.3,z,.16,1.2,.16);
  asset('boat_rowboat',15.8,-12.85,58,.2,1,0x7a3626);asset('boat_kayak',10,-12.85,55,-.1,1,0xb2523a)}
 /* ================= GROUND ROOM · level 0 ================= */
 const L0=new T.Group();L0.userData.level=0;M.L.building.add(L0);M.floors.push(L0);const fur0=new T.Group();L0.add(fur0);
 {const L=X1-X0,zc=(Z0+Z1)/2,sk=m=>{m.userData.skin=1;return m};
  L0.userData.unit={t:'Ground room',s:`${L} m long · carved under the roof meadow · frameless glass to the lake`};
  box(L0,'slab',(X0+X1)/2,-.2,zc,L,.4,Z1-Z0+.2,{edge:false});box(fur0,'timber',(X0+X1)/2,.015,zc,L-.2,.03,Z1-Z0-.3,{edge:false});
  box(L0,'concrete',(X0+X1)/2,RF/2,Z0-.2,L+.8,RF,.4);
  sk(box(L0,'concrete',X0-.2,RF/2,Z0+2.2,.4,RF,4.4));sk(box(L0,'concrete',X0-.2,RF/2,Z1-1.2,.4,RF,2.4));box(L0,'glass',X0-.2,H1/2,Z0+5.3,.06,H1,1.8);
  sk(box(L0,'concrete',X1+.2,RF/2,zc,.4,RF,Z1-Z0));
  box(L0,'glass',(X0+X1)/2,H1/2,Z1-.05,L,H1,.06);for(let x=X0+2.4;x<X1-.1;x+=2.4)inst(L0,'frame',x,H1/2,Z1-.05,.05,H1,.1);inst(L0,'frame',(X0+X1)/2,H1-.04,Z1-.05,L,.08,.12);
  for(let x=X0+3;x<X1-2;x+=6)if(x<-15||x>0)inst(L0,'slit',x,.35,Z0-.01,1.6,.08,.04)}
 /* ================= ROOF MEADOW, STEPS, BEDROOM WING · level 1 ================= */
 const L1=new T.Group();L1.userData.level=1;M.L.building.add(L1);M.floors.push(L1);
 {const ov=2.0,zo=Z1+ov;
  prism(L1,'slab',[[X0-.4,Z0+1.0],[xs(Z0+1.0),Z0+1.0],[xs(zo),zo],[X0-.4,zo]],H1,RF);prism(L1,'glass',[[X0+.4,Z0-.4],[xs(Z0-.4),Z0-.4],[xs(Z0+1.0),Z0+1.0],[X0+.4,Z0+1.0]],RF-.08,RF-.02,{edge:false});
  prism(L1,'slab',[[X0-.4,Z0-.4],[X0+.4,Z0-.4],[X0+.4,Z0+1.0],[X0-.4,Z0+1.0]],H1,RF);
  const lw=prism(L1,'lawn',[[X0-.2,Z0-.3],[xs(Z0-.3),Z0-.3],[xs(zo-.2),zo-.2],[X0-.2,zo-.2]],RF,RM0,{edge:false});lw.userData.unit={t:'Roof meadow',s:'The forest floor, lifted · moss, blueberry and heather on 250 mm soil · level with the land behind'};
  prism(L1,'timber',[[X0-.2,Z1+.05],[xs(Z1+.05),Z1+.05],[xs(zo-.05),zo-.05],[X0-.2,zo-.05]],H1-.08,H1,{edge:false});
  for(let i=0;i<80;i++){const x=X0+R()*(xs(0)-X0-1),z=Z0+R()*(zo-Z0-.6);if(AGEO.grass_tuft)asset(R()<.6?'grass_tuft':'wildflowers',x,RM0,z,R()*6,R()<.6?1.2:.7,R()<.5?0x5d6e3a:0x6f7a48,L1)}
  for(let i=0;i<30;i++){const x=X0+1+R()*(xs(0)-X0-3),z=Z0+.5+R()*8;if(AGEO.shrub_round)asset('shrub_round',x,RM0,z,R()*6,.32+R()*.2,0x3d5a34,L1)}
  const bal=(a,b,y)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),ry=Math.atan2(-dz,dx);inst(L1,'balu',(a[0]+b[0])/2,y+.55,(a[1]+b[1])/2,l,1.1,.03,ry);inst(L1,'steel',(a[0]+b[0])/2,y+1.1,(a[1]+b[1])/2,l,.04,.06,ry)};
  bal([X0-.3,zo-.1],[xs(zo-.1),zo-.1],RM0);bal([X0-.3,Z0-.2],[X0-.3,zo-.1],RM0);
  box(L1,'concrete',-27,6.0,Z0+1.0,1.4,4.0,1.4);box(L1,'steel',-27,8.05,Z0+1.0,.5,.14,.5);
  /* fifteen sitting steps, skewed parallel to the wing: 300 mm blocks, so the ceiling of the fold room steps up with them */
  for(let i=0;i<NS;i++){const a=z=>xe(z)-(NS-i)*TR,b=z=>xe(z)-(NS-1-i)*TR,y0=RM0-.35+i*RISE,y1=RM0+(i+1)*RISE;
   const m=prism(L1,'concrete',[[a(Z0-.4),Z0-.4],[b(Z0-.4),Z0-.4],[b(zo),zo],[a(zo),zo]],y0,y1);
   prism(L1,'timber',[[a(Z0-.3)+.03,Z0-.3],[b(Z0-.3)-.08,Z0-.3],[b(zo-.1)-.08,zo-.1],[a(zo-.1)+.03,zo-.1]],y1,y1+.04,{edge:false});
   if(i===7)m.userData.unit={t:'The fold · fifteen sitting steps',s:`From the roof meadow (+${RM0}) to the wing roof (+${RM1}) · 300 mm risers, 850 mm seats facing the lake`};
   if(y0>H1+.02){const xa=a(Z1),xb=xe(Z1);prism(L1,'glass',[[xa,Z1-.08],[xb,Z1-.08],[xb,Z1-.02],[xa,Z1-.02]],H1,y0,{edge:false});inst(L1,'frame',xa,(H1+y0)/2,Z1-.05,.06,y0-H1,.08);
    prism(L1,'concrete',[[a(Z0),Z0-.4],[xe(Z0),Z0-.4],[xe(Z0),Z0],[a(Z0),Z0]],RF,y0+.02,{edge:false})}
   const zz=zo-.1,aa=a(zz);bal([aa,zz],[aa+TR,zz],y1)}
  prism(L1,'slab',[[xE(Z0-.4),Z0-.4],[X1+.4,Z0-.4],[X1+.4,zo],[xE(zo),zo]],H1,RF);prism(L1,'lawn',[[xE(Z0-.3),Z0-.3],[X1+.3,Z0-.3],[X1+.3,zo-.2],[xE(zo-.2),zo-.2]],RF,RM0,{edge:false});
  bal([X1+.3,Z0],[X1+.3,zo-.1],RM0);bal([xE(zo-.1),zo-.1],[X1+.3,zo-.1],RM0);
  prism(L1,'slab',[[xe(Z0-.4),Z0-.4],[xE(Z0-.4),Z0-.4],[xE(zo),zo],[xe(zo),zo]],H1,YB);
 }
 /* the bedroom wing, in its own frame: u along the wing (t), w across (west side positive) */
 const g2=new T.Group();g2.position.set(O[0],0,O[1]);g2.rotation.y=ROT;L1.add(g2);const f2=new T.Group();g2.add(f2);
 const L2=new T.Group();L2.userData.level=2;M.L.building.add(L2);const g3=new T.Group();g3.position.copy(g2.position);g3.rotation.copy(g2.rotation);L2.add(g3);
 const gB=new T.Group();gB.position.copy(g2.position);gB.rotation.copy(g2.rotation);M.L.building.add(gB);
 g2.userData.unit={t:'Bedroom wing',s:`${T1-T0} m · board-marked concrete · five bedrooms · flies ${T1-BL} m beyond its one blade wall`};
 {const len=T1-T0,uc=(T0+T1)/2;
  const plate=(y0,y1,role,par,inset=0)=>{const sh=new T.Shape();sh.moveTo(T0+inset,-HW+inset);sh.lineTo(T1-inset,-HW+inset);sh.lineTo(T1-inset,HW-inset);sh.lineTo(T0+inset,HW-inset);sh.lineTo(T0+inset,-HW+inset);sh.holes.push(circ(OC,0,OR+(role==='lawn'?.15:0)));
   const g=new T.ExtrudeGeometry(sh,{depth:y1-y0,bevelEnabled:false,curveSegments:56});g.rotateX(-Math.PI/2);const m=mesh(par,g,role,{edge:role!=='lawn'});m.position.y=y0;return m};
  plate(YB,FF2,'slab',g2);box(f2,'timber',uc,FF2+.015,0,len-.8,.03,2*HW-.8,{edge:false});
  const wall=(w,spans)=>{const z=w>0?HW-.175:-HW+.175;let u=T0;const seg=(a,b,y0,y1)=>{if(b-a<.02||y1-y0<.02)return;const m=box(g2,'concrete',(a+b)/2,(y0+y1)/2,z,b-a,y1-y0,.35,{use:CC});m.userData.skin=1;M.skins.push(m)};
   spans.forEach(([a,b,s0,h0,kind])=>{seg(u,a,YB,YT);seg(a,b,YB,s0);seg(a,b,h0,YT);if(kind!=='door')box(g2,kind||'win',(a+b)/2,(s0+h0)/2,z-(w>0?.08:-.08),b-a,h0-s0,.05,{edge:false});u=b});seg(u,T1,YB,YT)};
  wall(1,[[-12.4,-10.0,5.3,7.8,'glass'],[-8.8,-5.8,5.3,7.8,'glass'],[-3.4,-2.0,FF2,7.2,'door'],[-1.0,1.0,7.0,7.8],[2.0,5.0,6.8,7.8],[6.4,9.0,FF2,7.9,'glass'],[10.0,13.0,FF2,7.9,'glass'],[13.8,15.0,7.0,7.8],[22.0,25.6,FF2,7.9,'glass']]);
  wall(-1,[[-13.2,-10.0,6.4,7.6],[-9.0,-1.8,6.4,7.6],[-.6,5.0,6.4,7.6],[6.0,12.8,6.4,7.6],[14.0,15.0,6.4,7.6],[22.0,25.6,FF2,7.9,'glass']]);
  {const m=box(g2,'concrete',T0+.175,(YB+YT)/2,-2.2,.35,YT-YB,5.2,{use:CC});m.userData.skin=1;M.skins.push(m);box(g2,'glass',T0+.15,(FF2+7.8)/2,2.4,.05,7.8-FF2,3.4,{edge:false});inst(g2,'frame',T0+.12,(FF2+7.8)/2,2.4,.08,7.8-FF2,.06);
   box(g2,'slab',T0-1.0,YT-.2,1.8,2.0,.4,5.0);const gy=hf(...P(T0-1.6,-1.8));box(g2,'stone',T0-.9,Math.max(gy,4.2)+.12,2.4,1.8,.24,3.4,{edge:false})}
  box(g2,'glass',T1-.12,(FF2+YC)/2,0,.06,YC-FF2,2*HW-.7,{edge:false});for(let w=-HW+.35;w<=HW-.34;w+=2.35)inst(g2,'frame',T1-.12,(FF2+YC)/2,w,.1,YC-FF2,.06);box(g2,'concrete',T1-.2,(YC+YT)/2,0,.4,YT-YC,2*HW,{use:CC});
  plate(YC,YT,'slab',g3);
  /* oculus */
  {const cg=new T.CylinderGeometry(OR,OR,YC-FF2,56,1,true);const c=mesh(g2,cg,'glass',{edge:false});c.position.set(OC,(FF2+YC)/2,0);c.userData.unit={t:'The oculus',s:`${2*OR} m across · a glass ring through the cantilever · pine 1 grows straight through, untouched`};
   for(const y of[FF2+.03,YC-.03]){const rg=new T.TorusGeometry(OR,.06,6,72);rg.rotateX(Math.PI/2);const r=mesh(g2,rg,'steel',{edge:false});r.position.set(OC,y,0)}
   for(let i=0;i<20;i++){const a=i/20*6.283;inst(g2,'frame',OC+Math.cos(a)*OR,(FF2+YC)/2,Math.sin(a)*OR,.05,YC-FF2,.05,-a)}
   const s=mesh(g2,new T.CylinderGeometry(OR+.02,OR+.02,YT-YB,56,1,true),'concrete',{edge:false});s.position.set(OC,(YB+YT)/2,0);s.material=s.material.clone();s.material.side=T.BackSide}
  /* partitions: corridor along the east side (w −4.45…−3.25) */
  const ph=YC-FF2,part=(u,w0,w1)=>box(f2,'partition',u,FF2+ph/2,(w0+w1)/2,.12,ph,w1-w0,{edge:false,shadow:false});
  [-9.5,-5.0,-1.5,1.5,5.5,9.5,13.5,15.3].forEach(u=>part(u,-3.25,4.45));
  for(const [a,b] of[[-9.5,-8.6],[-7.8,-5.0],[-1.5,-.4],[.4,1.5],[1.5,2.3],[3.1,5.5],[5.5,6.3],[7.1,9.5],[13.5,13.9],[14.7,15.3]])box(f2,'partition',(a+b)/2,FF2+ph/2,-3.25,b-a,ph,.12,{edge:false,shadow:false});
  const y=FF2;
  F.shelf(f2,-13.6,y,-1.0,2.4,2.4,Math.PI/2);inst(f2,'timber',-11.5,y+.25,3.9,2.4,.5,.5);F.pot(f2,-10.2,y,3.6,1.1);F.rug(f2,-11.8,y,0,3.0,4.0,0xb9b0a2);
  F.bed(f2,-7.2,y,1.6,-Math.PI/2,1.6,2.0,0x9aa79a);inst(f2,'timber',-5.6,y+1.2,3.8,.6,2.4,1.2);F.rug(f2,-7.2,y,1.4,2.8,3.0,0xc9b79c);
  F.shelf(f2,-3.2,y,-3.1,3.2,3.0,Math.PI);F.shelf(f2,-3.2,y,4.2,1.6,3.0,0);inst(f2,'paint',-2.6,y+.4,.8,1.2,.8,.9,0,0x6b4a33);inst(f2,'paint',-3.9,y+.4,.8,.9,.8,.9,0,0x2f4a3a);F.pend(f2,-3.2,YC,.8,1.8);
  F.tub(f2,0,y,3.2,Math.PI/2);F.basin(f2,.4,y,-2.7,Math.PI,1.6);F.wc(f2,-.9,y,-1.8,0);inst(f2,'stone',0,y+.01,.6,2.8,.02,7.0);
  F.bed(f2,3.5,y,1.6,-Math.PI/2,1.4,2.0,0xd98a5a);inst(f2,'timber',3.5,y+.74,3.9,1.6,.04,.6);F.chair(f2,3.5,y,3.4,Math.PI);F.rug(f2,3.5,y,1.4,2.4,2.6,0xe8b24a);
  F.bed(f2,7.5,y,1.4,-Math.PI/2,1.6,2.0,0x3d5a6e);inst(f2,'timber',9.0,y+1.2,1.2,.6,2.4,3.6);F.pot(f2,6.2,y,3.8,.9);F.rug(f2,7.5,y,1.4,2.6,2.8,0xb9b0a2);
  F.sofa(f2,11.5,y,3.4,3.2,.95,Math.PI,0x8a7a62);F.sofa(f2,11.5,y,-1.4,3.2,.95,0,0x8a7a62);inst(f2,'timber',11.5,y+.2,1.0,1.6,.4,1.0);F.rug(f2,11.5,y,1.0,3.8,4.4,0xc9b79c);F.shelf(f2,9.8,y,1.0,4.0,2.6,Math.PI/2);
  F.basin(f2,14.4,y,4.1,0,1.4);F.tub(f2,14.4,y,0,0);inst(f2,'stone',14.4,y+.01,1.4,1.7,.02,5.4);
  F.sofa(f2,OC,y,3.9,3.4,.9,0,0xb2523a);F.sofa(f2,OC,y,-3.9,3.4,.9,Math.PI,0xb2523a);
  F.bed(f2,24.0,y,0,-Math.PI/2,2.0,2.1,0xd8cfc0);inst(f2,'timber',22.5,y+.55,0,.12,1.1,3.0);F.rug(f2,23.8,y,0,2.8,3.8,0xa65a3f);F.chair(f2,25.0,y,-3.6,Math.PI*.75,0x2f4a3a);F.chair(f2,25.0,y,3.6,Math.PI*.25,0x2f4a3a);
  for(let u=-12.5;u<22;u+=3.2)F.pend(f2,u,YC,-3.85,.25);
  const lm=plate(YT,RM1,'lawn',g3,.25);lm.userData.unit={t:'Lookout in the pine crowns',s:`Wing roof +${RM1} · ${(RM1-hf(...P(T1))).toFixed(1)} m above the forest floor at the tip · reached by the sitting steps`};
  {const sh=new T.Shape();sh.moveTo(15,-HW+.3);sh.lineTo(T1-.3,-HW+.3);sh.lineTo(T1-.3,HW-.3);sh.lineTo(15,HW-.3);sh.lineTo(15,-HW+.3);sh.holes.push(circ(OC,0,OR+.2));const g=new T.ExtrudeGeometry(sh,{depth:.06,bevelEnabled:false,curveSegments:56});g.rotateX(-Math.PI/2);const m=mesh(g3,g,'timber',{edge:false});m.position.y=RM1}
  for(let u=-13.2;u<-5.5;u+=1.25)inst(g3,'pv',u,RM1+.06,0,1.1,.04,8.2);
  const rb=(u0,w0,u1,w1)=>{const dl=Math.hypot(u1-u0,w1-w0),ry=Math.atan2(-(w1-w0),u1-u0);inst(g3,'balu',(u0+u1)/2,RM1+.55,(w0+w1)/2,dl,1.1,.03,ry);inst(g3,'steel',(u0+u1)/2,RM1+1.1,(w0+w1)/2,dl,.04,.06,ry)};
  const tN=(Z0-O[1]+HW*N[1])/D[1],tS=(Z1+2-O[1]+HW*N[1])/D[1];rb(T0+.1,-HW+.1,T1-.1,-HW+.1);rb(T1-.1,-HW+.1,T1-.1,HW-.1);rb(tS,HW-.1,T1-.1,HW-.1);rb(T0+.1,HW-.1,tN,HW-.1);rb(T0+.1,-HW+.1,T0+.1,HW-.1);
  {const rg=new T.TorusGeometry(OR+.25,.03,6,72);rg.rotateX(Math.PI/2);for(const yy of[RM1+.35,RM1+.95]){const r=mesh(g3,rg,'steel',{edge:false});r.position.set(OC,yy,0)}}
  for(let i=0;i<50;i++){const u=-5+R()*19,w=(R()-.5)*8.4;if(Math.hypot(u-OC,w)<OR+.6)continue;if(AGEO.grass_tuft)asset(R()<.7?'grass_tuft':'wildflowers',u,RM1,w,R()*6,R()<.7?1.1:.6,0x5d6e3a,g3)}
  {const gy=hf(...P(BL))-.3,sh=new T.Shape();sh.moveTo(-.3,gy);sh.lineTo(.3,gy);sh.lineTo(.7,YB);sh.lineTo(-.7,YB);sh.lineTo(-.3,gy);const g=new T.ExtrudeGeometry(sh,{depth:2*HW-1.4,bevelEnabled:false});g.translate(BL,0,-(HW-.7));const m=mesh(gB,g,'concrete',{edge:true,use:CC});
   m.userData.unit={t:'The blade',s:`One tapered wall, 1.4 m at the top · takes the wing down to rock · ${T1-BL} m of air beyond`}}
 }
 /* ================= GROUND ROOM INTERIOR ================= */
 {const y=0,g=fur0,zc=(Z0+Z1)/2;
  F.table(g,-38,y,zc-.6,4.4,1.3);for(const x of[-39.5,-38,-36.5])F.chair(g,x,y,zc+.4,Math.PI);F.shelf(g,X0+.4,y,zc-1.2,4.6,2.8,Math.PI/2);inst(g,'timber',-36,y+1.1,Z0+.4,3.4,2.2,.6);F.pend(g,-38,H1,zc-.6,1.4);F.pot(g,-34,y,Z1-.8,1);
  box(g,'partition',-33,1.5,Z0+3.1,.15,3.0,6.2,{edge:false});box(g,'partition',-30,1.5,Z0+3.1,.15,3.0,6.2,{edge:false});box(g,'partition',-31.5,1.5,Z0+6.2,3,3.0,.12,{edge:false});F.basin(g,-31.5,y,Z0+.4,Math.PI,2.0);F.wc(g,-32.3,y,Z0+3,Math.PI/2);
  box(g,'concrete',-27,1.0,Z0+.5,3.0,2.0,1.0);box(g,'slit',-27,.75,Z0+1.02,1.6,.55,.04,{edge:false});box(g,'stone',-24,.22,Z0+.5,9,.44,1.0,{edge:false});
  F.sofa(g,-24.5,y,zc+2.4,5.4,1.0,Math.PI,0x8a7a62);F.sofa(g,-21,y,zc,2.8,.9,-Math.PI/2,0x8a7a62);inst(g,'timber',-24.5,y+.2,zc,2,.4,1.1);F.rug(g,-24,y,zc,6.4,4.6,0xc9b79c);inst(g,'paint',-28,y+.4,zc,.8,.8,.8,0,0x2f4a3a);F.pot(g,-19.6,y,Z1-.8,1.1);
  F.table(g,-8.6,y,zc+.8,6.2,1.15);for(let i=0;i<6;i++){F.chair(g,-11.2+i*1.04,y,zc,0,0x3a3a3a);F.chair(g,-11.2+i*1.04,y,zc+1.6,Math.PI,0x3a3a3a)}F.chair(g,-12.1,y,zc+.8,-Math.PI/2,0x3a3a3a);F.chair(g,-5.1,y,zc+.8,Math.PI/2,0x3a3a3a);
  for(let i=0;i<8;i++){const x=-11.6+i*.85,z=zc+.8,k=Math.max(0,Math.min(NS-1,Math.floor((x-xs(z))/TR))),cy=RM0-.35+k*RISE;F.pend(g,x,cy,z,cy-1.95)}
  F.sofa(g,-15.5,y,zc+2.6,3.0,.9,Math.PI,0x6e7b6a);F.pot(g,-17.5,y,zc+2.8,1.2);
  {const n=28,r=FF2/n,run=.3,zs=Z0+.7,xt=xe(zs)-.6,x0=xt-n*run;for(let i=0;i<n;i++){inst(g,'timber',x0+i*run+run/2,(i+1)*r-.03,zs,run+.02,.06,1.1);inst(g,'concrete',x0+i*run+run/2,(i+.5)*r,zs+.6,run,r,.08)}
   inst(g,'balu',x0+n*run/2,FF2/2+.6,zs+.65,n*run,FF2-.4,.03);const st=box(g,'timber',xt+.7,FF2-.06,zs,1.4,.12,1.2,{edge:false});st.userData.unit={t:'Stair to the bedroom wing',s:`${n} oak treads under the stepped ceiling · arrives through a door in the wing’s wall`}}
  {const kx=(xe(zc)+xE(zc))/2;inst(g,'stone',kx,y+.46,zc+.6,5.2,.92,1.2);inst(g,'timber',kx,y+.94,zc+.6,5.3,.04,1.3);for(let i=0;i<5;i++)inst(g,'paint',kx-2+i,y+.38,zc+1.5,.38,.76,.38,0,0x2b2b2b);
   inst(g,'timber',kx,y+.46,Z0+.45,7.6,.92,.65);inst(g,'stone',kx,y+.94,Z0+.45,7.6,.04,.68);inst(g,'timber',kx+4.4,y+1.2,Z0+.45,1.2,2.4,.65);for(const dx of[-1.8,0,1.8])F.pend(g,kx+dx,H1,zc+.6,1.4)}
  box(g,'partition',xE(Z0)+.8,1.5,zc,.12,3.0,Z1-Z0-.4,{edge:false});F.shelf(g,X1-1,y,Z0+.4,1.8,2.6,0);F.pot(g,X1-.8,y,Z1-.8,.9)}
 /* ================= floors ================= */
 M.floors.push(L2);L2.userData.info={t:'Wing roof · Level 2',s:`Meadow and lookout deck · top +${RM1} m · 12 kWp solar flush in the moss`};
 const V3=(x,y,z)=>new T.Vector3(x,y,z),wp=(t,s,yy=FF2+1.4)=>{const [x,z]=P(t,s);return V3(x,yy,z)},A2=Math.round((T1-T0)*2*HW-Math.PI*OR*OR);
 L2.userData.fl={name:'Wing roof and lookout',lv:2,y:RM1,area:A2,rooms:[{nm:'Lookout deck',use:'event',ar:96,local:wp(21,0,RM1+1.4)},{nm:'Roof meadow',use:'event',ar:200,local:wp(2,0,RM1+1.4)}],fg:L2};
 const pp=(x,z,yy)=>people(1,x,z,0,0,{y:yy});pp(xs(0)+5*TR+.4,0,RM0+5*RISE+.04);pp(xs(1)+9*TR+.4,1,RM0+9*RISE+.04);pp(...P(23,1.2),RM1+.06);pp(...P(21.6,-2),RM1+.06);pp(-40,7,.14);pp(-14,4.4,.15);pp(-23,-1,.03);pp(3,-.6,.03);pp(...P(-7,1.2),FF2+.03);pp(...P(9.6,-2.6),.15);pp(-29,-17,hf(-29,-17));
 L0.userData.info={t:'Ground room · Level 0',s:`FFL ±0.00 · ${Math.round((X1-X0)*(Z1-Z0))} m² · studio, living, the fold room, kitchen · carved under the roof meadow`};
 L0.userData.fl={name:'Ground room',lv:0,y:0,area:Math.round((X1-X0)*(Z1-Z0)),rooms:[{nm:'Studio',use:'office',ar:83,local:V3(-38,1.4,-2)},{nm:'Bath and cloaks',use:'wc',ar:28,local:V3(-31.5,1.4,-2)},{nm:'Living and fire',use:'home',ar:101,local:V3(-24,1.4,-2)},{nm:'The fold room · dining',use:'home',ar:118,local:V3(-8,1.4,-2)},{nm:'Kitchen',use:'cafe',ar:92,local:V3(4,1.4,-2)},{nm:'Pantry, plant, guest wc',use:'store',ar:28,local:V3(10.5,1.4,-2)}],fg:L0};
 L1.userData.info={t:'Bedroom wing · Level 1',s:`FFL +${FF2} · ${A2} m² · five bedrooms, two baths, library landing · entered at grade from the forest`};
 L1.userData.fl={name:'Bedroom wing',lv:1,y:FF2,area:A2,rooms:[{nm:'Entry from the forest',use:'lobby',ar:40,local:wp(-11.8,0)},{nm:'Bedroom 2',use:'bed',ar:36,local:wp(-7.2,-1)},{nm:'Library landing',use:'read',ar:28,local:wp(-3.2,0)},{nm:'Bath',use:'wc',ar:24,local:wp(0,-1)},{nm:'Bedroom 4',use:'bed',ar:32,local:wp(3.5,-1)},{nm:'Bedroom 3',use:'bed',ar:32,local:wp(7.5,-1)},{nm:'Family room',use:'home',ar:32,local:wp(11.5,0)},{nm:'Master bath',use:'wc',ar:15,local:wp(14.4,0)},{nm:'Around the oculus',use:'home',ar:30,local:wp(OC,-4)},{nm:'Master bedroom at the tip',use:'bed',ar:40,local:wp(24,0)}],fg:L1};
 M.floorList.push(L0,L1,L2);
 const c2=P((T0+T1)/2);M.fps.push({name:'Ground room',x:(X0+X1)/2,z:(Z0+Z1)/2,w:X1-X0,d:Z1-Z0,ry:0,floors:1,top:RM0,lvTop:1,kind:'vol',label:false,use:'res',y0:0},{name:'Bedroom wing',x:c2[0],z:c2[1],w:T1-T0,d:2*HW,ry:ROT,floors:1,top:RM1,lvTop:2,kind:'vol',label:false,use:'res',y0:YB});
 ZQ('Lap pool and oak deck',-46.5,4.6,31,6);ZQ('Under the wing · summer room',...P(9.2),9,8);
 M.R1=50;M.cy=4};
return function(p,R){M=K.M;gen(p,R);};
});
