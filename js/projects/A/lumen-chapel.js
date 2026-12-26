/* Debnath Studio · Lumen Chapel (lumen-chapel) · project model, redesigned from the concept sketches (sketches/lumen-chapel-c1..c4.jpg).
   On the Kåseberga ridge near Ystad, where the 59 stones of Ales Stenar have stood as a ship for 1,400 years, aimed at the sun.
   The chapel is a ship too: 58 white concrete stones in a 56 m hull (7 m tall amidships, 14 m at the prows) under an upturned
   oak hull with a keel of light, standing in a ship-shaped pool. Its axis is Ales Stenar's: the NW prow (the entrance) frames the
   midsummer sunset, the SE prow (the altar) the midwinter sunrise. The 59th stone is a 26 m bell mast on the axis.
   With a day chapel and a columbarium wall along the approach. Same geometry as the sketches (tools/concept-sketch/lumen). */
Studio.register('lumen-chapel',function(K){'use strict';
const {box,mesh,inst,asset,AGEO,T,terrain,people,ZQ,ribbon,curve,pickA}=K;
let M;
/* ---------- geometry (u along the axis NW→SE, v across, +v toward the sea) ---------- */
const A=[0.7071,0.7071],B=[-0.7071,0.7071],L=28,WB=10,KEEL=3.2,PL=44,PW=22,MAST=-52,MASTH=26,NS=29,FL=.9;
const w=u=>Math.abs(u)>=L?0:WB*Math.pow(1-(u/L)**2,.75),h=u=>7+7*(u/L)**2,Y=(u,v)=>{const ww=w(u);return h(u)+(ww>0?KEEL*(1-Math.min(1,(v/ww)**2)):0)};
const pw=u=>Math.abs(u)>=PL?0:PW*Math.pow(1-(u/PL)**2,.75);
const P=(u,v=0)=>[u*A[0]+v*B[0],u*A[1]+v*B[1]];
const UV=(x,z)=>[x*A[0]+z*A[1],x*B[0]+z*B[1]];
const ROT=Math.atan2(-B[1],B[0]); /* a group with this rotation.y has local x = v (across) and local z = −u */
const inPool=(x,z)=>{const [u,v]=UV(x,z);return Math.abs(v)<pw(u)};
const CLIFF=62,base=(x,z)=>{let y=.6-z*.012;if(z>CLIFF)y-=Math.min(17.5,(z-CLIFF)*2.4);return y};
const hf=(x,z)=>{const [u,v]=UV(x,z),r=Math.hypot(u/1.3,v);let y=base(x,z);if(r<70)y=.6+(y-.6)*Math.max(0,(r-52)/18);if(inPool(x,z))y=-.25;return y};
const stones=(()=>{const out=[];for(const s of[-1,1]){const pts=[];let len=0,prev=null;for(let u=-25.8;u<=25.8;u+=.05){const p=[u,s*w(u)];if(prev)len+=Math.hypot(p[0]-prev[0],p[1]-prev[1]);pts.push([...p,len]);prev=p}
 for(let i=0;i<NS;i++){const Ls=len*i/(NS-1);const q=pts.find(p=>p[2]>=Ls)||pts[pts.length-1];out.push({u:q[0],v:q[1],side:s,i})}}return out})();
const CW=String(0xffffff);
function lens(fn,ul,n=120,pad=0){const pts=[];for(let i=0;i<=n;i++){const u=-ul+2*ul*i/n;pts.push(P(u,fn(u)+pad))}for(let i=n;i>=0;i--){const u=-ul+2*ul*i/n;pts.push(P(u,-fn(u)-pad))}return pts}
function prism(parent,role,pts,y0,y1,o={}){const sh=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z)));(o.holes||[]).forEach(hp=>sh.holes.push(new T.Path(hp.map(([x,z])=>new T.Vector2(x,-z)))));
 const g=new T.ExtrudeGeometry(sh,{depth:y1-y0,bevelEnabled:false,curveSegments:12});g.rotateX(-Math.PI/2);const m=mesh(parent,g,role,{edge:o.edge!==false,use:o.use});m.position.y=y0;return m}
/* a surface over (u, f) where v = f·w(u): used for both faces of the upturned hull */
function hullSurf(parent,role,off,f0,f1,flip=false,nu=112,nf=12){const pos=[],idx=[];for(let i=0;i<=nu;i++){const u=-L+2*L*i/nu;for(let j=0;j<=nf;j++){const f=f0+(f1-f0)*j/nf,v=f*w(u),[x,z]=P(u,v);pos.push(x,Y(u,v)+off,z)}}
 for(let i=0;i<nu;i++)for(let j=0;j<nf;j++){const a=i*(nf+1)+j,b=a+nf+1;if(flip)idx.push(a,a+1,b,a+1,b+1,b);else idx.push(a,b,a+1,a+1,b,b+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const m=mesh(parent,g,role,{edge:false});m.material=m.material.clone();m.material.side=T.DoubleSide;return m}
const gen=(p,R)=>{M.hf=hf;M.tc=[0x4a5a3a,0x3f5235,0x55603e];
 /* ================= LAND: heath on the ridge, the cliff, the Baltic ================= */
 const lerp=(a,b,t)=>{t=Math.max(0,Math.min(1,t));const c=s=>Math.round(((a>>s)&255)*(1-t)+((b>>s)&255)*t);return(c(16)<<16)|(c(8)<<8)|c(0)};
 terrain(280,300,280,300,hf,(x,y,z)=>{if(z>CLIFF+8)return y<-17.6?0x8a8066:0xcbb98e;if(z>CLIFF)return 0x8f8778;if(inPool(x,z))return 0x2e2d2a;const n=.5+.16*Math.sin(x*.31+z*.23)*Math.cos(z*.27-x*.19)+.12*Math.sin(x*1.3+z*.9)*Math.sin(z*1.1-x*.4)+.14*Math.sin(x*.05-z*.08);return n>.68?lerp(0x6a6450,0x76665e,(n-.68)*4):lerp(0x606b40,0x83805a,n)});
 box(M.L.water,'water',0,-19,320,700,.06,320,{edge:false,shadow:false});
 /* the reflecting pool: a ship of water, 88 m, with a limestone coping */
 const poolP=lens(pw,PL);prism(M.L.ground,'stone',lens(pw,PL+1.2,120,1.2),.35,.62,{holes:[poolP.slice().reverse()],edge:false});
 prism(M.L.ground,'roofdark',poolP,-.25,-.2,{edge:false});const wm=prism(M.L.water,'water',poolP,.3,.34,{edge:false});wm.userData.unit={t:'The pool',s:'A ship of rainwater, 88 × 44 m, 300 mm deep · it doubles the chapel'};
 /* ================= NAVE · level 0 ================= */
 const L0=new T.Group();L0.userData.level=0;M.L.building.add(L0);M.floors.push(L0);const fur=new T.Group();L0.add(fur);
 L0.userData.unit={t:'The nave',s:'240 seats · a ship of 58 white concrete stones · altar at the midwinter-sunrise prow'};
 prism(L0,'stone',lens(w,L,120,.6),-.2,FL,{edge:true});prism(fur,'stone',lens(w,L,120,-.2),FL,FL+.02,{edge:false});
 /* the 58 stones: hand-set, each a little different */
 RS0=7;stones.forEach((s,k)=>{const du=.05,v1=s.side*w(s.u+du),v0=s.side*w(s.u-du),[x1,z1]=P(s.u+du,v1),[x0,z0]=P(s.u-du,v0),ry=Math.atan2(-(z1-z0),x1-x0)+(R()-.5)*.05,[x,z]=P(s.u,s.v+s.side*.12),hh=h(s.u)+.05;
  const m=box(L0,'concrete',x,.3+hh/2,z,1.7,hh,.7,{ry,use:CW});m.userData.skin=1;s.hh=hh;s.ry=ry;
  if(k===NS+12)m.userData.unit={t:'The stones',s:'58 stones of white concrete, cast in sand moulds · 7 m amidships rising to 14 m at the prows, as at Ales Stenar'}});
 /* glass slits between the stones */
 for(const side of[-1,1]){const ss=stones.filter(s=>s.side===side);for(let i=0;i<ss.length-1;i++){const a=ss[i],b=ss[i+1],um=(a.u+b.u)/2,[xa,za]=P(a.u,a.v),[xb,zb]=P(b.u,b.v),hh=Math.min(a.hh,b.hh)-.1;
  box(L0,'glass',(xa+xb)/2,FL+(hh-FL+.3)/2,(za+zb)/2,Math.hypot(xb-xa,zb-za),hh-FL+.3,.04,{ry:Math.atan2(-(zb-za),xb-xa),edge:false})}}
 /* the prows: glass, with a cross of light at the altar end; glass doors at the sunset end */
 for(const e of[-1,1]){for(const side of[-1,1]){let pu=e*25.8;for(let u=e*25.8;Math.abs(u)<L;u+=e*.7){const u2=Math.abs(u+e*.7)>L?e*L:u+e*.7,[xa,za]=P(u,side*w(u)),[xb,zb]=P(u2,side*w(u2)),hh=h(u2);
   box(L0,'glass',(xa+xb)/2,FL+(hh-FL)/2,(za+zb)/2,Math.hypot(xb-xa,zb-za)+.02,hh-FL,.05,{ry:Math.atan2(-(zb-za),xb-xa),edge:false});inst(L0,'frame',xb,FL+(hh-FL)/2,zb,.08,hh-FL,.08)}}}
 {const [x,z]=P(L-.15);inst(L0,'frame',x,FL+(h(L)-FL)/2,z,.16,h(L)-FL,.16);const [xa,za]=P(L-1.3,-1.6),[xb,zb]=P(L-1.3,1.6);inst(L0,'frame',(xa+xb)/2,8.6,(za+zb)/2,3.2,.16,.16,ROT)}
 /* ================= the upturned oak hull · level 1 ================= */
 const L1=new T.Group();L1.userData.level=1;M.L.building.add(L1);M.floors.push(L1);
 const ro=hullSurf(L1,'roofdark',.42,-1.09,-.06,true);hullSurf(L1,'roofdark',.42,.06,1.09,true);ro.userData.unit={t:'The upturned hull',s:'Oak ribs, one for each pair of stones, under tarred oak shingles · rises 3.2 m to the keel'};
 const ri=hullSurf(L1,'shell',0,-1.09,-.06);hullSurf(L1,'shell',0,.06,1.09);
 /* keel skylight: one line of sky, 48 m */
 {const pos=[],idx=[];const n=96;for(let i=0;i<=n;i++){const u=-24+48*i/n;for(const f of[-1,1]){const v=f*.06*w(u),[x,z]=P(u,v);pos.push(x,Y(u,0)+.45,z)}}for(let i=0;i<n;i++){const a=i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3,a,a+1,a+2,a+1,a+3,a+2)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const m=mesh(L1,g,'glass',{edge:false});m.userData.unit={t:'The keel of light',s:'A 48 m skylight along the keel · at noon it draws one bright line down the aisle'}}
 /* edge fascia where the hull meets the stones */
 for(const side of[-1,1]){const pos=[],idx=[];const n=112;for(let i=0;i<=n;i++){const u=-L+2*L*i/n,v=side*w(u)*1.09,[x,z]=P(u,v);pos.push(x,Y(u,v)-.1,z,x,Y(u,v)+.5,z)}for(let i=0;i<n;i++){const a=i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3,a,a+1,a+2,a+1,a+3,a+2)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const m=mesh(L1,g,'roofdark',{edge:false});m.material=m.material.clone();m.material.side=T.DoubleSide}
 /* oak ribs: one per pair of stones, 700 mm deep */
 {const us=[...new Set(stones.filter(s=>s.side>0).map(s=>+s.u.toFixed(3)))];us.forEach(u=>{const ww=w(u);if(ww<.5)return;const sh=new T.Shape();const n=24;for(let i=0;i<=n;i++){const v=-ww+2*ww*i/n;i?sh.lineTo(v,Y(u,v)):sh.moveTo(v,Y(u,v))}for(let i=n;i>=0;i--){const v=-ww+2*ww*i/n;sh.lineTo(v,Y(u,v)-.7)}
  const g=new T.ExtrudeGeometry(sh,{depth:.28,bevelEnabled:false,curveSegments:4});const gr=new T.Group();gr.rotation.y=ROT;const [x,z]=P(u);gr.position.set(x,0,z);L1.add(gr);const m=mesh(gr,g,'shell',{edge:false});m.position.z=-.14})}
 /* ================= interior ================= */
 {let seats=0;const ry=ROT+Math.PI;/* pews face the altar (+u) */
  for(let u=-14.4;u<=10.6;u+=1.05){const half=Math.min(w(u)-2.2,.95+3.3);if(half<2)continue;for(const sd of[-1,1]){const v0=sd*.95,v1=sd*half,vm=(v0+v1)/2,len=Math.abs(v1-v0),[x,z]=P(u,vm),[xb,zb]=P(u-.32,vm);
    inst(fur,'timber',x,FL+.45,z,len,.06,.42,ROT);inst(fur,'timber',xb,FL+.75,zb,len,.5,.05,ROT);for(const t of[-.5,.5]){const [xl,zl]=P(u,vm+t*len);inst(fur,'timber',xl,FL+.22,zl,.06,.44,.42,ROT)}seats+=Math.floor(len/.55)}}
  M.seats=seats;
  /* the congregation, seated */
  const sit=['woman_sit','man_sit'];for(let i=0;i<70;i++){const u=-14.4+Math.floor(R()*24)*1.05,half=Math.min(w(u)-2.2,4.25);if(half<2)continue;const sd=R()<.5?-1:1,v=sd*(1.25+Math.floor(R()*((half-1.3)/.55))*.55),[x,z]=P(u,v);if(AGEO.woman_sit)asset(pickA(R,sit),x,FL+.05,z,ry,1,pickA(R,[0x2b2f3a,0x7a3626,0x3d5a6e,0x5d6a5a,0xb7aa96]),fur)}
  /* altar, ambo, candles; the font by the door; the organ */
  {const [x,z]=P(22.5);box(fur,'stone',x,FL+.55,z,1.1,1.1,2.6,{ry:ROT});const [xa,za]=P(20.6,-3.2);box(fur,'timber',xa,FL+.6,za,.7,1.2,.6,{ry:ROT});
   for(const v of[-1.6,1.6]){const [xc,zc]=P(22.5,v);inst(fur,'steel',xc,FL+.8,zc,.08,1.6,.08);inst(fur,'lamp',xc,FL+1.68,zc,.12,.18,.12)}
   box(fur,'stone',...P(21.2).slice(0,1),FL+.12,P(21.2)[1],5,.24,7,{ry:ROT,edge:false});people(1,...P(21.4,.5),0,0,{y:FL+.24})}
  {const [x,z]=P(-22,-2.2);const g=new T.CylinderGeometry(.7,.55,1,24);const m=mesh(fur,g,'stone',{edge:true});m.position.set(x,FL+.5,z);const wg=new T.CylinderGeometry(.6,.6,.04,24);const wm2=mesh(fur,wg,'water',{edge:false});wm2.position.set(x,FL+.98,z);m.userData.unit={t:'The font',s:'One block of Gotland limestone, filled from the pool'}}
  {const [x,z]=P(-20,-6.2);box(fur,'timber',x,FL+3.2,z,3.6,6.4,1.4,{ry:ROT});for(let i=0;i<14;i++){const [px,pz]=P(-20.2-.8+.13*i,-6.2+.75);inst(fur,'steel',px,FL+5.6+(i%4)*.25,pz,.11,2.2+(i%4)*.5,.11)}
   const og=fur.children[fur.children.length-1];og.userData.unit={t:'The organ',s:'An oak case at the sunset end · 14 speaking pipes in front'}}
  for(let u=-16;u<=16;u+=4){const [x,z]=P(u);inst(fur,'paint',x,Y(u,0)-2.3,z,.012,2.4,.012,0,0x222222);inst(fur,'lamp',x,Y(u,0)-3.5,z,.5,.14,.5)}
 }
 /* ================= the approach: mast, causeway, columbarium, day chapel ================= */
 {const g=M.L.building;
  /* causeway along the axis, from the mast to the sunset prow */
  const c0=P(-PL-3),c1=P(-L-.2);const cl=Math.hypot(c1[0]-c0[0],c1[1]-c0[1]),[cx,cz]=[(c0[0]+c1[0])/2,(c0[1]+c1[1])/2];
  const cw=box(g,'stone',cx,.5,cz,cl,.2,3.6,{ry:Math.atan2(-A[1],A[0])});cw.userData.unit={t:'The causeway',s:'Limestone, 16 m across the water to the doors in the sunset prow'};
  for(let t=0;t<cl;t+=2.4){const px=c0[0]+A[0]*t,pz=c0[1]+A[1]*t;for(const v of[-1.6,1.6])inst(g,'lamp',px+B[0]*v,.75,pz+B[1]*v,.12,.3,.12)}
  /* bell mast: the 59th stone */
  {const [x,z]=P(MAST),sh=new T.Shape();sh.moveTo(-1.8,0);sh.lineTo(1.8,0);sh.lineTo(1.1,MASTH);sh.lineTo(-1.1,MASTH);sh.lineTo(-1.8,0);const hole=new T.Path();hole.moveTo(-.6,MASTH-6.5);hole.lineTo(.6,MASTH-6.5);hole.lineTo(.6,MASTH-2.2);hole.lineTo(-.6,MASTH-2.2);hole.lineTo(-.6,MASTH-6.5);sh.holes.push(hole);
   const gm=new T.ExtrudeGeometry(sh,{depth:.9,bevelEnabled:false});gm.translate(0,0,-.45);const gr=new T.Group();gr.position.set(x,hf(x,z)-.2,z);gr.rotation.y=ROT;g.add(gr);const m=mesh(gr,gm,'concrete',{edge:true,use:CW});
   m.userData.unit={t:'Bell mast',s:`The 59th stone · ${MASTH} m · one bronze bell rung at sunrise and sunset`};const bg=new T.CylinderGeometry(.35,.62,.9,24);const bm=mesh(gr,bg,'paint',{edge:false,use:String(0x8a6a3a)});bm.position.set(0,MASTH-4.2,0)}
  /* columbarium wall: 52 m along the path, niches facing the morning */
  {const a=[10,-70],b=[3,-28],len=Math.hypot(b[0]-a[0],b[1]-a[1]),ry=Math.atan2(-(b[1]-a[1]),b[0]-a[0]),mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;
   const cm=box(g,'stone',mx,hf(mx,mz)+1.4,mz,len,2.8,.9,{ry});cm.userData.unit={t:'Columbarium wall',s:'52 m of Gotland limestone · 480 niches facing the morning sun · benches along the path'};
   const dx=(b[0]-a[0])/len,dz=(b[1]-a[1])/len,nx=dz,nz=-dx;for(let i=0;i<60;i++)for(let r=0;r<4;r++){const t=1+i*(len-2)/60,px=a[0]+dx*t+nx*.46,pz=a[1]+dz*t+nz*.46;inst(g,'roofdark',px,hf(px,pz)+.55+r*.55,pz,.5,.42,.04,ry)}
   for(let t=6;t<len;t+=9){const px=a[0]+dx*t+nx*3,pz=a[1]+dz*t+nz*3;if(AGEO.bench_timber)asset('bench_timber',px,hf(px,pz),pz,ry+Math.PI,1,0x8a6a4a)}}
  /* day chapel: a limestone cube with one slot of light */
  {const x=31,z=-71,y=hf(x,z);const dc=box(g,'stone',x,y+4,z,10,8,10);dc.userData.unit={t:'Day chapel',s:'30 seats · a 10 m limestone cube lit by one vertical slot facing the sunrise'};box(g,'glass',x+5.02,y+3.8,z+2,.04,7,.5,{edge:false});box(g,'roofdark',x-5.02,y+1.3,z,.06,2.6,1.6,{edge:false})}
  /* roads, parking, path */
  box(M.L.ground,'road',0,base(0,-96)+.08,-96,278,.14,7,{edge:false,plain:true});for(let x=-138;x<138;x+=6)inst(M.L.ground,'paint',x,base(0,-96)+.16,-96,2.6,.01,.12,0,0xe8e4d8);
  const yp=hf(35,-83);box(M.L.ground,'site',35,yp+.06,-83,30,.12,14,{edge:false,plain:true});for(let i=0;i<7;i++)asset(pickA(R,['car_estate','car_compact_ev','car_hatchback','car_sedan']),24+i*3.4,yp+.15,-80,Math.PI/2,1,pickA(R,[0x2a3440,0xc9c2b4,0x7a3626,0x3d5a6e,0xd8d4cc]));
  const mp=P(MAST-3);ribbon(M.L.ground,curve([[26,-77],[16,-64],[11,-48],[9,-34],[mp[0]+6,mp[1]-6],[mp[0],mp[1]],[c0[0],c0[1]]],70),2.6,(x,z)=>hf(x,z)+.07,'path')}
 /* ================= heath, a few wind-bent pines and junipers, grazing sheep ================= */
 {const ok=(x,z)=>{const [u,v]=UV(x,z);if(Math.abs(v)<pw(u)+4&&Math.abs(u)<PL+4)return false;if(z>CLIFF-2||z<-120)return false;if(z>-100&&z<-92)return false;if(x>18&&x<52&&z>-92&&z<-62)return false;return true};
  let k=0;for(let i=0;i<500&&k<46;i++){const x=-130+R()*260,z=-120+R()*178;if(!ok(x,z))continue;const r=Math.hypot(x,z);if(r<62)continue;k++;asset(R()<.55?'tree_pine':'tree_cypress',x,hf(x,z),z,R()*6.3,R()<.55?.5+R()*.25:.28+R()*.1,pickA(R,M.tc))}
  for(let i=0;i<340;i++){const x=-120+R()*240,z=-110+R()*168;if(!ok(x,z))continue;const r=R();asset(r<.45?'shrub_round':r<.8?'grass_tuft':'wildflowers',x,hf(x,z),z,R()*6,r<.45?.28+R()*.22:r<.8?1.3:.8,r<.45?pickA(R,[0x6e5466,0x7a6070,0x5c6a3e]):0x8a8a58)}
  for(let i=0;i<22;i++){const x=-70+R()*50,z=10+R()*40;if(!ok(x,z))continue;const y=hf(x,z),ry=R()*6.3;inst(M.L.land,'fabric',x,y+.62,z,1.1,.62,.62,ry,0xeae4d6);inst(M.L.land,'paint',x+Math.cos(ry)*.62,y+.75,z-Math.sin(ry)*.62,.3,.3,.26,ry,0x2a2624);for(const [a,b] of[[.35,.2],[.35,-.2],[-.35,.2],[-.35,-.2]])inst(M.L.land,'paint',x+Math.cos(ry)*a+Math.sin(ry)*b,y+.16,z-Math.sin(ry)*a+Math.cos(ry)*b,.08,.32,.08,ry,0x2a2624)}}
 /* visitors */
 people(5,...P(-40),3,2,{y:.6});people(6,22,-50,8,26);people(3,30,-62,6,4);people(4,-30,30,30,10);
 /* ================= floors, footprints ================= */
 const V3=(x,y,z)=>new T.Vector3(x,y,z),wp=(u,v,y)=>{const [x,z]=P(u,v);return V3(x,y,z)};
 L0.userData.info={t:'The nave · Level 0',s:`FFL +${FL} · ${M.seats} seats · 58 stones, 57 glass slits, glass prows`};
 L0.userData.fl={name:'The nave',lv:0,y:FL,area:Math.round(Math.PI*L*WB*.82),rooms:[{nm:'Nave · 240 seats',use:'event',ar:620,local:wp(-2,0,FL+1.4)},{nm:'Altar and the sunrise prow',use:'event',ar:60,local:wp(22,0,FL+1.4)},{nm:'Sunset prow · doors, font, organ',use:'lobby',ar:70,local:wp(-22,0,FL+1.4)}],fg:L0};
 L1.userData.info={t:'The upturned hull · Level 1',s:`Oak ribs and tarred shingles · keel +${(Y(0,0)+.42).toFixed(1)} m amidships, ${(h(L)).toFixed(0)} m at the prows · 48 m keel skylight`};
 L1.userData.fl={name:'Upturned hull',lv:1,y:h(0),area:Math.round(Math.PI*L*WB*.9),rooms:[{nm:'Keel of light',use:'event',ar:46,local:wp(0,0,Y(0,0)+1)}],fg:L1};
 M.floorList.push(L0,L1);
 M.fps.push({name:'The nave',x:0,z:0,w:2*L,d:2*WB,ry:Math.atan2(-A[1],A[0]),floors:1,top:Y(L,0)+.5,lvTop:1,kind:'vol',label:false,use:'culture',y0:0},{name:'Day chapel',x:31,z:-71,w:10,d:10,ry:0,floors:1,top:8.6,lvTop:1,kind:'vol',label:false,use:'culture',y0:0});
 ZQ('Heath grazed by sheep',-45,30,40,20);ZQ('Parking among junipers',35,-83,30,14);
 M.R1=58;M.cy=5};
let RS0=0;
return function(p,R){M=K.M;gen(p,R);};
});
