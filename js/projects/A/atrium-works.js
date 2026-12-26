/* Debnath Studio · Atrium Works (atrium-works) · project model, redesigned from the concept sketches (sketches/atrium-works-c1..c4.jpg).
   Spoorzone, Utrecht. A listed 1912 railway workshop (140 × 36 m, sawtooth roof) is kept, its north light re-glazed and two new
   floors set inside as free-standing steel tables. Beside it the lost roundhouse returns: a six-storey ring of mass timber around the
   restored turntable, whose pit becomes a sunken town square under a glass dome; the 24 m turntable bridge still turns, as a stage.
   Seven old tracks run from the turntable through arched doors and across the hall to Utrecht Centraal: they are the public streets.
   Geometry is shared with the sketches (tools/concept-sketch/atrium-works). x east, z south (station), y up, metres. */
Studio.register('atrium-works',function(K){'use strict';
const {box,mesh,inst,asset,AGEO,T,ground,context,people,ZQ,ribbon,curve,pickA,bikes}=K;
let M;
const H={x0:-70,x1:70,z0:-18,z1:18,eave:12,ridge:16.5,teeth:6,th:.7};
const C=[0,-56],RI=30,RO=44,NF=6,FH=4,A0=40,A1=140,TT=12,AM=18,STEP=1.2;
const DOME={r:30,y0:24.4,y1:29.5,oc:4};
const DOORS=[-27,-18,-9,0,9,18,27],TABLES=[[-68,-32],[32,68]],TY=[4.5,8.5];
const YARD={z0:40,z1:84},PLAZA={z0:18,z1:40};
const RAD=Math.PI/180,rp=(deg,r)=>[C[0]+r*Math.cos(deg*RAD),C[1]+r*Math.sin(deg*RAD)];
const BRICK=String(0xffffff);
/* ---------- helpers ---------- */
function prism(parent,role,pts,y0,y1,o={}){const sh=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z)));(o.holes||[]).forEach(hp=>sh.holes.push(new T.Path(hp.map(([x,z])=>new T.Vector2(x,-z)))));
 const g=new T.ExtrudeGeometry(sh,{depth:y1-y0,bevelEnabled:false,curveSegments:12});g.rotateX(-Math.PI/2);const m=mesh(parent,g,role,{edge:o.edge!==false,use:o.use});m.position.y=y0;return m}
const arc=(r,a0,a1,n)=>{const p=[];for(let i=0;i<=n;i++)p.push(rp(a0+(a1-a0)*i/n,r));return p};
const sector=(parent,role,r0,r1,a0,a1,y0,y1,o={})=>prism(parent,role,[...arc(r1,a0,a1,Math.max(2,Math.ceil((a1-a0)/3))),...arc(r0,a1,a0,Math.max(2,Math.ceil((a1-a0)/3)))],y0,y1,o);
const annulus=(parent,role,r0,r1,y0,y1,o={})=>prism(parent,role,arc(r1,0,360,72).slice(0,-1),y0,y1,{...o,holes:[arc(r0,360,0,72).slice(0,-1)]});
function archWall(parent,len,ht,th,openings,place){/* brick wall in its own (u,y) plane with arched openings; place(mesh) positions it */
 const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(len,0);sh.lineTo(len,ht);sh.lineTo(0,ht);sh.lineTo(0,0);
 openings.forEach(([u,w,y0,ys])=>{const p=new T.Path();p.moveTo(u-w/2,y0);p.lineTo(u+w/2,y0);p.lineTo(u+w/2,ys);p.absarc(u,ys,w/2,0,Math.PI,false);p.lineTo(u-w/2,y0);sh.holes.push(p)});
 const g=new T.ExtrudeGeometry(sh,{depth:th,bevelEnabled:false,curveSegments:10});const m=mesh(parent,g,'brick',{edge:true,use:BRICK});place(m);m.userData.skin=1;M.skins.push(m);return m}
const gen=(p,R)=>{
 ground();
 /* ================= city, station, plaza ================= */
 context(150,380,46,12,30,(x,z)=>!(z>YARD.z0-6&&z<YARD.z1+30)&&Math.hypot(x,z+30)>140);
 box(M.L.ground,'road',0,.06,-108,320,.1,12,{edge:false});box(M.L.ground,'road',-96,.06,-20,12,.1,164,{edge:false});box(M.L.ground,'road',96,.06,-20,12,.1,164,{edge:false});
 box(M.L.ground,'site',0,.03,(PLAZA.z0+PLAZA.z1)/2,180,.06,PLAZA.z1-PLAZA.z0,{edge:false,plain:true});
 box(M.L.ground,'stone',0,.025,-60,180,.05,84,{edge:false});
 {const g=M.L.ground;box(g,'kerb',0,.08,(YARD.z0+YARD.z1)/2,320,.16,YARD.z1-YARD.z0,{edge:false,plain:true});
  for(const tz of[3,7,13.8,18.4,25.6,32.4,37]){const z=YARD.z0+tz;for(const s of[-.72,.72])inst(g,'steel',0,.24,z+s,320,.12,.08);for(let x=-158;x<160;x+=1.2)inst(g,'timber',x,.18,z,.24,.08,2.4)}
  for(const z of[YARD.z0+10.4,YARD.z0+29])box(g,'stone',0,.55,z,240,1,3.6,{edge:false});
  for(const z of[YARD.z0+10.4,YARD.z0+29]){for(let x=-110;x<=110;x+=12)inst(M.L.land,'steel',x,3.05,z,.25,4.0,.25);box(M.L.land,'roof',0,5.2,z,232,.25,6,{edge:false})}
  const train=(x0,z,n,dir=1)=>{for(let i=0;i<n;i++){const x=x0+dir*i*27;inst(M.L.land,'paint',x,2.75,z,26.4,4.2,3.0,0,0xf2c200);inst(M.L.land,'win',x,3.2,z,25,1.0,3.16);inst(M.L.land,'win',x,1.6,z,25,.8,3.16);inst(M.L.land,'paint',x,.9,z,26.6,.3,3.12,0,0x1c3f8c);inst(M.L.land,'paint',x,4.97,z,26,.2,2.6,0,0x8a9099);for(const e of[-13.28,13.28])inst(M.L.land,'win',x+e,3.2,z,.06,1.3,1.6)}};
  train(-104,YARD.z0+3,5);train(20,YARD.z0+13.8,4);train(-60,YARD.z0+25.6,5)}
 for(let i=0;i<9;i++){const x=-70+i*17.5;asset('tree_lime',x,.1,30.5,R()*6,.85,0x5f7f3e)}
 for(let i=0;i<12;i++){asset('bench_timber',-66+i*12,.1,27,0,1,0x8a6a4a)}
 bikes(80,58,24,30);bikes(60,-58,24,26);
 /* the tracks as streets: from the turntable through the hall and across the plaza */
 {const g=M.L.ground,rail=(a,b,y=.08)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),ry=Math.atan2(-dz,dx),nx=-dz/l,nz=dx/l,mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;for(const s of[-.72,.72])inst(g,'steel',mx+nx*s,y+.1,mz+nz*s,l,.08,.1,ry);inst(g,'stone',mx,y+.025,mz,l,.05,3.2,ry,0x77726c);for(let t=-l/2+.4;t<l/2;t+=.9)inst(g,'timber',mx+dx/l*t,y+.055,mz+dz/l*t,.22,.03,2.5,ry)};
  DOORS.forEach(xd=>{const a=Math.atan2(H.z0-C[1],xd-C[0]),p0=[C[0]+Math.cos(a)*(AM+.3),C[1]+Math.sin(a)*(AM+.3)],t=(H.z0-2.3-p0[1])/(H.z0-p0[1]),p1=[p0[0]+(xd-p0[0])*t,H.z0-2.3];rail(p0,p1,STEP);rail([xd,H.z0+.8],[xd,H.z1],.08);rail([xd,H.z1],[xd,PLAZA.z1-1],.06)});
  for(let a=A1+5;a<=A0+360-5;a+=10)rail(rp(a,AM+.3),rp(a,RI-.4),STEP)}
 /* ================= THE 1912 HALL ================= */
 const L=[];for(let i=0;i<=NF;i++){const g=new T.Group();g.userData.level=i;M.L.building.add(g);M.floors.push(g);L.push(g)}
 const hall=new T.Group();L[0].add(hall);const stl=(x,y,z,sx,sy,sz,ry=0,col,rx)=>inst(hall,'paint',x,y,z,sx,sy,sz,ry,0x3f4a46,rx);hall.userData.unit={t:'The 1912 workshop',s:'140 × 36 m of brick and riveted steel · 92% kept · sawtooth re-glazed to the north'};
 {const len=H.x1-H.x0,wd=H.z1-H.z0,ops=[];for(let x=H.x0+4.5;x<H.x1-2;x+=4.5){if(DOORS.some(d=>Math.abs(d-x)<4.6))continue;ops.push([x-H.x0,2.2,3,8.8])}DOORS.forEach(d=>ops.push([d-H.x0,6,0,6.5]));
  const ends=[];for(let z=4.5;z<wd-2;z+=4.5)if(Math.abs(z-wd/2)>4)ends.push([z,2.2,3,8.8]);ends.push([wd/2,5,0,5]);
  const WALLS=[[len,ops,m=>{m.position.set(H.x0,0,H.z0)},0],[len,ops,m=>{m.position.set(H.x0,0,H.z1-H.th)},1],
   [wd,ends,m=>{m.rotation.y=-Math.PI/2;m.position.set(H.x0+H.th,0,H.z0)},1],[wd,ends,m=>{m.rotation.y=-Math.PI/2;m.position.set(H.x1,0,H.z0)},0]];
  WALLS.forEach(([ln,op,place,outer])=>{archWall(hall,ln,H.eave,H.th,op,place);
   /* dressing on the street face: cream brick arch rings, keystones, stone sills, a blue-brick plinth, a band course and a corbel table */
   const d=new T.Group();place(d);hall.add(d);d.userData.skin=1;M.skins.push(d);const zo=outer?H.th:0,sg=outer?1:-1,Z=t=>zo+sg*t,CR=0xe2d6bf;
   op.forEach(([u,w,y0,ys])=>{const sh=new T.Shape();sh.absarc(u,ys,w/2+.42,0,Math.PI,false);sh.lineTo(u-w/2,ys);sh.absarc(u,ys,w/2,Math.PI,0,true);sh.lineTo(u+w/2+.42,ys);
    const ag=new T.ExtrudeGeometry(sh,{depth:.09,bevelEnabled:false,curveSegments:14});const am=mesh(d,ag,'stone',{edge:false});am.position.z=outer?H.th:-.09;
    inst(d,'stone',u,ys+w/2+.2,Z(.08),.62,.95,.16,0,CR);for(const sx of[-1,1])inst(d,'stone',u+sx*(w/2+.21),ys-.12,Z(.06),.5,.24,.12,0,CR);
    if(y0>0)inst(d,'stone',u,y0-.03,Z(.06),w+.44,.16,.32,0,CR)});
   const gaps=op.filter(o=>o[2]===0).map(([u,w])=>[u-w/2,u+w/2]).sort((a,b)=>a[0]-b[0]);let u0=0;
   for(const [a,b] of[...gaps,[ln,ln]]){if(a-u0>.2)inst(d,'brick',(u0+a)/2,.55,Z(.04),a-u0,1.1,.08,0,0x6a3b31);u0=b}
   inst(d,'stone',ln/2,10.5,Z(.05),ln,.26,.1,0,CR);for(let u=.4;u<ln-.2;u+=.6)inst(d,'brick',u,11.42,Z(.09),.3,.26,.18,0,0x8e4a37)});
  /* piers, cornice, window glass */
  {const so=ops.map(([u,w])=>[H.x0+u,w]).sort((a,b)=>a[0]-b[0]),px=[H.x0+.55,H.x1-.55];for(let i=1;i<so.length;i++){const [a,wa]=so[i-1],[b,wb]=so[i];if(b-wb/2-(a+wa/2)>1.5)px.push((a+wa/2+b-wb/2)/2)}
   px.forEach(x=>{for(const z of[H.z0-.25,H.z1+.25])inst(hall,'brick',x,H.eave/2-.1,z,1.1,H.eave-.2,.5,0,null)})}
  for(const z of[H.z0-.2,H.z1+.2])box(hall,'stone',0,H.eave-.1,z,len+1.5,.42,1.1,{edge:false});
  for(const x of[H.x0-.2,H.x1+.2])box(hall,'stone',x,H.eave-.1,0,1.1,.42,wd-.7,{edge:false});
  /* the 1912 station clock above the east and west doors */
  for(const sx of[-1,1]){const x=sx>0?H.x1:H.x0,cg=new T.CylinderGeometry(1.05,1.05,.14,40);cg.rotateZ(Math.PI/2);const ring=mesh(hall,cg,'paint',{edge:false});ring.position.set(x+sx*.07,9.75,0);
   const fg=new T.CylinderGeometry(.9,.9,.06,40);fg.rotateZ(Math.PI/2);const face=mesh(hall,fg,'stone',{edge:false});face.position.set(x+sx*.17,9.75,0);
   for(let k=0;k<12;k++){const a=k/12*Math.PI*2;inst(hall,'paint',x+sx*.22,9.75+Math.cos(a)*.72,Math.sin(a)*.72,.03,k%3?.1:.22,.06,0,0x1d2321)}
   inst(hall,'paint',x+sx*.24,9.75+.28,.12,.03,.56,.07,0,0x1d2321,-.4);inst(hall,'paint',x+sx*.25,9.75-.05,-.3,.03,.08,.62,0,0x1d2321,-.2)}
  for(const zf of[H.z0+.35,H.z1-.35]){box(hall,'glass',0,6,zf,len-1,11,.04,{edge:false})}
  for(const xf of[H.x0+.35,H.x1-.35])box(hall,'glass',xf,6,0,.04,11,wd-1,{edge:false});
  /* gables follow the sawtooth */
  const tw=wd/H.teeth;for(const xf of[H.x0,H.x1-H.th]){const sh=new T.Shape();sh.moveTo(0,H.eave-.05);for(let i=0;i<H.teeth;i++){const z0=i*tw;sh.lineTo(z0+.9,H.ridge-.34);sh.lineTo(z0+tw-.1,H.eave-.05)}sh.lineTo(0,H.eave-.05);
   const g=new T.ExtrudeGeometry(sh,{depth:H.th,bevelEnabled:false});g.applyMatrix4(new T.Matrix4().set(0,0,-1,xf+H.th,0,1,0,0,1,0,0,H.z0,0,0,0,1));g.computeVertexNormals();mesh(L[NF],g,'brick',{edge:true,use:BRICK})}
  /* sawtooth roof: slate slopes, north glass, riveted steel trusses every 9 m */
  for(let i=0;i<H.teeth;i++){const z0=H.z0+i*tw,mk=(pts,role,y)=>{const sh=new T.Shape(pts.map(([u,v])=>new T.Vector2(u,v)));const g=new T.ExtrudeGeometry(sh,{depth:len,bevelEnabled:false});g.applyMatrix4(new T.Matrix4().set(0,0,-1,H.x1,0,1,0,0,1,0,0,0,0,0,0,1));g.computeVertexNormals();return mesh(L[NF],g,role,{edge:role!=='glass'})};
   mk([[z0+.9,H.ridge],[z0+tw,H.eave],[z0+tw,H.eave-.25],[z0+.9,H.ridge-.25]],'roofdark');mk([[z0+.9,H.ridge-.26],[z0+tw,H.eave-.26],[z0+tw,H.eave-.32],[z0+.9,H.ridge-.32]],'shell');mk([[z0,H.eave],[z0+.9,H.ridge],[z0+.86,H.ridge],[z0-.04,H.eave]],'glass');
   for(let x=H.x0+1.5;x<H.x1;x+=1.5)inst(L[NF],'frame',x,(H.eave+H.ridge)/2,z0+.45,.06,4.6,.08,0,null,-.2);
   {const dz=tw-.9,dh=H.ridge-H.eave,ln=Math.hypot(dz,dh),an=Math.atan2(dh,dz),ny=Math.cos(an),nz=Math.sin(an),yc=(H.ridge+H.eave)/2+ny*.035,zc=z0+.9+dz/2+nz*.035;
    for(let x=H.x0+.6;x<H.x1-.3;x+=.9)inst(L[NF],'paint',x,yc,zc,.045,.05,ln-.1,0,0x3b4044,an);
    inst(L[NF],'paint',0,H.ridge+.06,z0+.96,len+.3,.16,.36,0,0x3f4a46);inst(L[NF],'paint',0,H.eave+.03,z0+tw-.12,len+.3,.12,.3,0,0x3f4a46)}
   box(L[NF],'paint',0,H.eave-.15,z0+tw,len,.3,.5,{edge:false,use:String(0x3f4a46)});
   for(let x=H.x0+9;x<H.x1;x+=9){const ln=Math.hypot(tw-.9,H.ridge-H.eave),an=Math.atan2(H.ridge-H.eave,tw-.9);stl(x,(H.eave+H.ridge)/2-.4,z0+.9+(tw-.9)/2,.25,.25,ln,0,null,an);stl(x,H.eave-.5,z0+tw/2,.25,.3,tw);for(let k=1;k<4;k++)stl(x,H.eave-.5+(H.ridge-H.eave)*(1-k/4)/2,z0+.9+(tw-.9)*k/4,.12,(H.ridge-H.eave)*(1-k/4),.12)}}
  /* riveted columns and the two old gantry cranes */
  for(let x=H.x0+9;x<H.x1;x+=9)for(const z of[-6,6])stl(x,H.eave/2,z,.45,H.eave,.45);
  for(const z of[-6.3,6.3])box(hall,'paint',0,10.4,z,len-2,.6,.5,{edge:false,use:String(0x3f4a46)});
  for(const x of[-48,46]){box(hall,'paint',x,10.9,0,1.4,1.1,13,{use:String(0x3d6b4a)});box(hall,'paint',x,10.2,2,1.6,.9,1.2,{use:String(0xd4a23a)});stl(x,6.5,2,.04,7,.04)}
  box(hall,'stone',0,.04,0,len-1.4,.08,wd-1.4,{edge:false});
 }
 /* steel tables: new floors standing inside the hall */
 TABLES.forEach(([x0,x1],ti)=>{TY.forEach((y,li)=>{const g=L[li+1],xc=(x0+x1)/2,w=x1-x0;const deck=box(g,'timber',xc,y,0,w,.25,30);deck.userData.unit={t:`Steel table ${ti?'east':'west'} · level ${li+1}`,s:`+${y} m · a free-standing floor of steel and oak · desks for 140 · touches none of the 1912 walls`};
   box(g,'steel',xc,y-.3,0,w,.35,30.2,{edge:false});for(let x=x0+1;x<=x1-1;x+=6)for(const z of[-14,-7,0,7,14])inst(g,'steel',x,(y-.4)/2,z,.22,y-.4,.22);
   for(const z of[-15,15])inst(g,'balu',xc,y+.65,z,w,1.05,.03);inst(g,'balu',ti?x0:x1,y+.65,0,.03,1.05,30);
   for(let x=x0+3;x<x1-2;x+=3.6)for(let z=-12;z<=12;z+=4){inst(g,'timber',x,y+.86,z,1.6,.04,.8);inst(g,'paint',x,y+1.12,z-.25,.55,.34,.03,0,0x22252b);for(const s of[-.5,.5])inst(g,'paint',x+s*.8,y+.58,z+.65,.45,.5,.45,0,pickA(R,[0xb2523a,0x3d5a6e,0x2f4a3a,0xd8cfbf]))}
   people(16,xc,0,w-6,24,{y:y+.13})})
  const sx=ti?x0+3:x1-3;for(let i=0;i<24;i++)inst(L[1],'timber',sx,i*TY[0]/24+.1,-10+i*.3,1.4,.06,.32)});
 /* the ground floor of the hall: maker hall, food hall on the tracks, bicycle hall */
 {const g=L[0];for(let x=-64;x<=-36;x+=5)for(const z of[-10,-3,4,11]){inst(g,'timber',x,.9,z,3,.08,1.2);inst(g,'steel',x,.45,z,2.8,.9,1.0)}
  for(let i=0;i<14;i++){const x=-28+i*4.2;if(DOORS.some(d=>Math.abs(d-x)<1.8))continue;asset('kiosk',x,.06,-13,Math.PI,1,pickA(R,[0x2f4a3a,0x7a3626,0x3d5a6e]),g)}
  for(let x=-26;x<=26;x+=4.5){if(DOORS.some(d=>Math.abs(d-x)<2))continue;for(const z of[-3,4,11]){F_table(g,x,z)}}
  for(let x=36;x<=66;x+=1.0)for(const z of[-14,-9,-4,1,6,11]){asset('bicycle',x,.06,z,Math.PI/2,1,pickA(R,[0x1d1d1d,0x7a3626,0x3d5a6e,0xd8cfbf,0x2f4a3a]),g)}
  people(70,0,0,120,30)}
 function F_table(g,x,z){inst(g,'timber',x,.74,z,3.2,.05,.9);for(const s of[-1.2,1.2])inst(g,'steel',x+s,.36,z,.06,.7,.7);for(let k=-1;k<=1;k++)for(const sd of[-.7,.7])inst(g,'timber',x+k*1.05,.45,z+sd,.42,.05,.42)}
 /* ================= THE TURNTABLE SQUARE ================= */
 {const g=L[0];
  annulus(g,'stone',AM,RI,0,STEP,{edge:true});{const zc=x=>C[1]+Math.sqrt(RI**2-x*x),pts=[[-23,H.z0-2.2],[23,H.z0-2.2],[23,zc(23)]];for(let i=1;i<40;i++){const x=23-46*i/40;pts.push([x,zc(x)])}pts.push([-23,zc(-23)]);prism(g,'stone',pts,0,STEP,{edge:false})}
  for(let i=0;i<5;i++)annulus(g,i%2?'timber':'stone',TT+1.2*i,AM,0,(i+1)*STEP/5,{edge:true});
  for(let i=0;i<5;i++){const top=STEP*(5-i)/5;box(g,'stone',0,top/2,H.z0-2.2+i*.4+.2,46,top,.4,{edge:false})}
  prism(g,'stone',arc(TT,0,360,64).slice(0,-1),0,.1,{edge:false});
  {const rg=new T.TorusGeometry(TT-.3,.08,6,96);rg.rotateX(Math.PI/2);const r=mesh(g,rg,'steel',{edge:false});r.position.set(C[0],.16,C[1]);const rg2=new T.TorusGeometry(TT-1.0,.08,6,96);rg2.rotateX(Math.PI/2);const r2=mesh(g,rg2,'steel',{edge:false});r2.position.set(C[0],.16,C[1])}
  const br=new T.Group();br.position.set(C[0],0,C[1]);br.rotation.y=.35;g.add(br);br.userData.unit={t:'The 1912 turntable',s:'Restored · a 24 m bridge that still turns · now a stage for markets, concerts and the Spoorzone choir'};
  box(br,'paint',0,.55,0,24,.9,3.2,{use:String(0x3d4650)});box(br,'timber',0,1.03,0,23.6,.06,3.0,{edge:false});for(const s of[-1.55,1.55])inst(br,'steel',0,1.6,s,24,.06,.06);for(let x=-11.5;x<=11.5;x+=1.5)for(const s of[-1.55,1.55])inst(br,'steel',x,1.32,s,.05,.6,.05);
  {const cg=new T.CylinderGeometry(.9,1.1,.6,24);const c=mesh(br,cg,'steel',{edge:false});c.position.y=.3}
  people(10,C[0],C[1],14,2.4,{y:1.07});
  for(let i=0;i<60;i++){const a=R()*6.283,rr=TT+.6+Math.floor(R()*5)*1.2,[x,z]=[C[0]+Math.cos(a)*rr,C[1]+Math.sin(a)*rr];const y=Math.min(5,Math.floor((rr-TT)/1.2)+1)*STEP/5;if(AGEO.woman_sit)asset(R()<.5?'woman_sit':'man_sit',x,y,z,-a-Math.PI/2,1,pickA(R,[0x2b2f3a,0x7a3626,0x3d5a6e,0xb7aa96]),g)}
  people(40,C[0],C[1]+10,40,30,{y:STEP});for(let i=0;i<10;i++){const a=(200+i*16)*RAD;asset('tree_maple',C[0]+Math.cos(a)*24,STEP,C[1]+Math.sin(a)*24,R()*6,.5,0x6f8f4a,g)}
 }
 /* ================= THE ROUNDHOUSE ================= */
 {const ring=new T.Group();ring.userData.unit={t:'The roundhouse',s:`${NF} storeys of cross-laminated timber around the turntable · ${Math.round(Math.PI*(RO*RO-RI*RI)*(360-(A1-A0))/360)} m² a floor · offices, studios, a school of applied arts`};
  M.L.building.add(ring);const a0=A1,a1=A0+360;
  for(let f=0;f<NF;f++){const g=L[f],y=f*FH;const fl=new T.Group();g.add(fl);
   const sl=sector(fl,'slab',RI,RO,a0,a1,f?y:0,f?y+.35:STEP,{edge:true});if(f===2)sl.userData.unit=ring.userData.unit;
   /* facades: outer glass behind glulam fins, inner glass to the square */
   for(const [r,role] of[[RO-.3,'glass'],[RI+.25,'glass']]){const hh=f?FH-.35:FH-STEP,cg=new T.CylinderGeometry(r,r,hh,96,1,true,(90-a1)*RAD,(a1-a0)*RAD);const m=mesh(fl,cg,role,{edge:false});m.position.set(C[0],(f?y+.35:STEP)+hh/2,C[1]);m.userData.skin=1;M.skins.push(m)}
   for(let a=a0;a<=a1+.01;a+=2.5){const [x,z]=rp(a,RO+.35);const s=Math.sin(a*RAD);inst(fl,'timber',x,y+FH/2,z,.22,FH,1.0+(s<0?0:.6),-a*RAD)}
   for(let a=a0;a<=a1+.01;a+=10){for(const r of[RI+.6,RO-.7]){const [x,z]=rp(a,r);inst(fl,'timber',x,y+FH/2,z,.5,FH,.5)}}
   /* desks in the sectors */
   if(f>0)for(let a=a0+4;a<a1-3;a+=7.5)for(const r of[RI+4,RI+7.5,RO-4]){const [x,z]=rp(a,r);inst(fl,'timber',x,y+.86,z,1.8,.04,.8,-a*RAD+Math.PI/2);inst(fl,'paint',x,y+1.12,z,.55,.34,.03,-a*RAD+Math.PI/2,0x22252b)}
   if(f===0)for(let a=a0+5;a<a1;a+=10){const [x,z]=rp(a,RI+1);inst(fl,'timber',x,STEP+2,z,.2,3.6,3.6,-a*RAD)}
   if(f>0)people(8,...rp((a0+a1)/2+((f*47)%160-80),(RI+RO)/2),6,6,{y:y+.36})}
  /* end walls, roof garden, solar */
  for(const a of[a0,a1]){const p0=rp(a,RI),p1=rp(a,RO),cx=(p0[0]+p1[0])/2,cz=(p0[1]+p1[1])/2;const m=box(L[0],'timber',cx,NF*FH/2,cz,RO-RI,NF*FH,.6,{ry:-a*RAD});m.userData.skin=1;M.skins.push(m)}
  sector(L[NF],'slab',RI-.6,RO+1.4,a0,a1,NF*FH,NF*FH+.4);const gr=sector(L[NF],'lawn',RI+.6,RO-.6,a0,a1,NF*FH+.4,NF*FH+.7,{edge:false});gr.userData.unit={t:'Roof garden',s:'A 270° ring of meadow and 220 kWp of solar, 24 m above the tracks'};
  for(let a=a0+3;a<a1;a+=4)for(const r of[RI+3,RI+6,RI+9]){const [x,z]=rp(a,r);inst(L[NF],'pv',x,NF*FH+.9,z,1.1,.04,2.4,-a*RAD)}
 }
 /* ================= THE GLASS DOME AND THE LINK ================= */
 {const g=L[NF],yd=r=>DOME.y0+(DOME.y1-DOME.y0)*(1-(r/DOME.r)**2);
  const pos=[],idx=[],NA=104,NR=10;for(let i=0;i<=NA;i++){const a=i/NA*360;for(let j=0;j<=NR;j++){const r=DOME.oc+(DOME.r-DOME.oc)*j/NR,[x,z]=rp(a,r);pos.push(x,yd(r),z)}}
  for(let i=0;i<NA;i++)for(let j=0;j<NR;j++){const a=i*(NR+1)+j,b=a+NR+1;idx.push(a,b,a+1,a+1,b,b+1,a,a+1,b,a+1,b+1,b)}
  const dg=new T.BufferGeometry();dg.setAttribute('position',new T.Float32BufferAttribute(pos,3));dg.setIndex(idx);dg.computeVertexNormals();const dm=mesh(g,dg,'glass',{edge:false});dm.userData.unit={t:'The glass dome',s:'60 m across on 26 glulam ribs · the oculus opens in summer · the town square of Spoorzone'};
  for(let k=0;k<26;k++){const a=k/26*360,sh=new T.Shape();const n=16;for(let i=0;i<=n;i++){const r=DOME.oc+(DOME.r-DOME.oc)*i/n;i?sh.lineTo(r,yd(r)):sh.moveTo(r,yd(r))}for(let i=n;i>=0;i--){const r=DOME.oc+(DOME.r-DOME.oc)*i/n;sh.lineTo(r,yd(r)-.9-(r/DOME.r)*.5)}
   const eg=new T.ExtrudeGeometry(sh,{depth:.4,bevelEnabled:false});eg.translate(0,0,-.2);const gr=new T.Group();gr.position.set(C[0],0,C[1]);gr.rotation.y=-a*RAD;g.add(gr);mesh(gr,eg,'timber',{edge:false})}
  for(const [r,y] of[[DOME.oc,yd(DOME.oc)],[DOME.r,DOME.y0]]){const tg=new T.TorusGeometry(r,.35,8,96);tg.rotateX(Math.PI/2);const t=mesh(g,tg,'timber',{edge:false});t.position.set(C[0],y-.3,C[1])}
  /* the link: a sloping glass roof from the dome's edge down to the 1912 eaves, glass walls each side */
  const zl=z=>21+(z+34)/16*(H.eave+1.2-21);const lr=new T.BufferGeometry();const lp=[-23,zl(-36.6),-36.6, 23,zl(-36.6),-36.6, 23,H.eave+1.2,H.z0-.1, -23,H.eave+1.2,H.z0-.1];lr.setAttribute('position',new T.Float32BufferAttribute(lp,3));lr.setIndex([0,1,2,0,2,3,0,2,1,0,3,2]);lr.computeVertexNormals();mesh(g,lr,'glass',{edge:false});
  for(let x=-23;x<=23;x+=2.3)inst(g,'frame',x,(zl(-36.6)+H.eave+1.2)/2,(-36.6+H.z0)/2,.12,.12,Math.hypot(18.6,zl(-36.6)-H.eave-1.2),0,null,Math.atan2(zl(-36.6)-H.eave-1.2,18.6));
  for(let a=A0;a<A1;a+=4){const [xa,za]=rp(a,DOME.r),[xb,zb]=rp(a+4,DOME.r);const ya=Math.max(STEP,Math.min(DOME.y0,zl(Math.max(-36.6,za)))),yb=Math.max(STEP,Math.min(DOME.y0,zl(Math.max(-36.6,zb))));
   const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute([xa,ya,za, xb,yb,zb, xb,DOME.y0,zb, xa,DOME.y0,za],3));q.setIndex([0,1,2,0,2,3,0,2,1,0,3,2]);q.computeVertexNormals();mesh(g,q,'glass',{edge:false})}
  for(const x of[-23,23]){const wg=box(L[0],'glass',x,(STEP+zl(-27))/2,(-36.6+H.z0)/2,.05,zl(-27)-STEP,18.6,{edge:false});wg.userData.skin=1;M.skins.push(wg)}
 }
 /* ================= floors and footprints ================= */
 const V3=(x,y,z)=>new T.Vector3(x,y,z),ringA=Math.round(Math.PI*(RO*RO-RI*RI)*(360-(A1-A0))/360);
 const names=['Ground · streets, food hall, bicycle hall, the turntable square','Level 1 · steel tables and roundhouse studios','Level 2 · steel tables and roundhouse offices','Level 3 · roundhouse','Level 4 · roundhouse','Level 5 · roundhouse','Roof · sawtooth, glass dome, roof garden'];
 L.forEach((g,i)=>{const y=i<NF?i*FH:NF*FH,hallA=i===0?5040:(i<=2?2*36*30:0);g.userData.info={t:names[i],s:`+${i<NF?(i?(i<=2?TY[i-1]:y):0):H.ridge} m · ${(i<NF?ringA:0)+hallA} m²`};
  g.userData.fl={name:names[i].split(' · ')[0],lv:i,y,area:(i<NF?ringA:0)+hallA,rooms:i===0?[{nm:'Food hall on the old tracks',use:'cafe',ar:1800,local:V3(0,1.4,0)},{nm:'Maker hall',use:'office',ar:1000,local:V3(-50,1.4,0)},{nm:'Bicycle hall · 650 spaces',use:'store',ar:1000,local:V3(50,1.4,0)},{nm:'The turntable square',use:'event',ar:2800,local:V3(C[0],2.6,C[1])}]:i<NF?[{nm:'Roundhouse studios',use:'office',ar:ringA,local:V3(...[rp(270,(RI+RO)/2)].flat().slice(0,1),y+1.4,rp(270,(RI+RO)/2)[1])},...(i<=2?[{nm:'Steel table west',use:'office',ar:1080,local:V3(-50,TY[i-1]+1.4,0)},{nm:'Steel table east',use:'office',ar:1080,local:V3(50,TY[i-1]+1.4,0)}]:[])]:[{nm:'Roof garden',use:'event',ar:ringA,local:V3(...[rp(270,(RI+RO)/2)].flat().slice(0,1),NF*FH+1.6,rp(270,(RI+RO)/2)[1])}],fg:g}});
 M.floorList.push(...L);
 M.fps.push({name:'1912 workshop',x:0,z:0,w:140,d:36,ry:0,floors:3,top:H.ridge,lvTop:NF,kind:'vol',label:false,use:'office',y0:0},{name:'Roundhouse',x:C[0],z:C[1]-8,w:2*RO,d:2*RO-16,ry:0,floors:NF,top:NF*FH+.7,lvTop:NF,kind:'vol',label:false,use:'office',y0:0});
 ZQ('Station plaza',0,29,160,20);ZQ('Utrecht Centraal · platforms 18–21',0,62,240,40);
 M.R1=120;M.cy=8};
return function(p,R){M=K.M;gen(p,R);};
});
