/* Debnath Studio · Terrace Market (terrace-market) · project model, redesigned from the concept sketches (sketches/terrace-market-c1..c4.jpg).
   Santa Apolónia, Lisbon. The hill above the river held a street market under tarpaulins for forty years. Five terraces are cut into it
   as a hemicycle open to the Tagus (like Trajan's market): each terrace is a hall of thin-tile Catalan vaults on 9 m bays behind an
   arcade of lioz limestone, its back wall in blue azulejo against the hill, and every roof is a public terrace (a miradouro) 6 m above
   the last. A stair runs straight from the river to the top, an elevador climbs the eastern flank, escadinhas the western one, and the
   praça at the bottom keeps the Saturday feira under jacarandas. Geometry is shared with the sketches (tools/concept-sketch/terrace-market).
   x east, z south (river), y up, metres. */
Studio.register('terrace-market',function(K){'use strict';
const {box,mesh,inst,asset,T,people,ZQ}=K;
let M;
const C=[0,40],A0=212,A1=328,N=5,STEP=6,D=18,R0=26,TOP=116,RIM=128,SPR=4.2,CRN=5.4,ST=6,B=.15;
const RAD=Math.PI/180,Rn=n=>R0+n*D,Yn=n=>B+n*STEP;
const rp=(deg,r)=>[C[0]+r*Math.cos(deg*RAD),C[1]+r*Math.sin(deg*RAD)],tn=deg=>[-Math.sin(deg*RAD),Math.cos(deg*RAD)];
const aS=r=>270-Math.asin(ST/r)/RAD,aE=r=>270+Math.asin(ST/r)/RAD,ang=(b,r)=>typeof b==='function'?b(r):b;
const zF=r=>C[1]-Math.sqrt(r*r-ST*ST);                       /* z where radius r meets the stair edge x = ±6 */
const USES=['Fish market','Fruit & vegetables','Butchers, cheese & bread','Flowers & crafts','Food hall'];
const LIOZ=String(0xf1e8d6),AZ=String(0x2f63a8),TERR=String(0xcfc4b1);
/* ---------- the ground: a polar mesh whose rings and spokes fall exactly on the walls, so no slope ever crosses a hall ---------- */
const hill=(x,z)=>{const r=Math.hypot(x-C[0],z-C[1]);return Math.max(0,Math.min(30,(r-R0)/D*STEP,(62-z)/3))};
const inPlaza=(x,z)=>(Math.hypot(x-C[0],z-C[1])<R0+.3&&z>C[1]-R0-.3)||(Math.abs(x)<R0+.3&&z>C[1]-1&&z<64);
function ground(r,a,x,z){if(z>92.4)return -3;if(inPlaza(x,z))return 0;
 if(r>R0-.01&&r<=TOP+3.6&&a>=A0-.001&&a<=A1+.001){let n=0;for(let k=1;k<N;k++)if(r>Rn(k)+.01)n=k;if(r>TOP+.01)n=N-1;return Yn(n)-1.1}
 return hill(x,z)}
function polarTerrain(){const rings=[0,2,4];for(let r=6;r<430;r+=r<150?2.5:6)rings.push(r);for(let n=0;n<=N;n++)rings.push(Rn(n),Rn(n)+.25);rings.push(TOP+3.6,TOP+3.85,RIM);
 const RG=[...new Set(rings.map(v=>+v.toFixed(3)))].sort((a,b)=>a-b),AG=[];for(let a=0;a<360;a+=1.2)AG.push(a);AG.push(A0,A0-.3,A1,A1+.3);const AA=[...new Set(AG.map(v=>+v.toFixed(4)))].sort((a,b)=>a-b);
 const pos=[],col=[],lev=[],idx=[],c=new T.Color(),na=AA.length;let mn=1e9,mx=-1e9;
 RG.forEach((r,i)=>AA.forEach((a,j)=>{const [x,z]=rp(a,r);let y=ground(r,a,x,z);if(r>380)y*=Math.max(0,(430-r)/50);pos.push(x,y,z);mn=Math.min(mn,y);mx=Math.max(mx,y);
  const n=(Math.sin(x*.21)*Math.cos(z*.17)+Math.sin((x+z)*.05))*.5;c.setHex(y<-.5?0x6b6250:y<.6&&z>40?0xb5ab98:0x878a5c).offsetHSL(.0,n*.05,n*.04).convertSRGBToLinear();col.push(c.r,c.g,c.b);
  const t=(y+1)/32,h=new T.Color().setHSL(.33-.28*Math.max(0,Math.min(1,t)),.45,.32+.28*Math.max(0,Math.min(1,t)));if(Math.floor(y/2)%2)h.multiplyScalar(.86);h.convertSRGBToLinear();lev.push(h.r,h.g,h.b)}));
 for(let i=0;i<RG.length-1;i++)for(let j=0;j<na;j++){const a=i*na+j,b=i*na+(j+1)%na,cc=(i+1)*na+j,d=(i+1)*na+(j+1)%na;idx.push(a,b,cc,b,d,cc)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();
 const m=mesh(M.L.ground,g,'terrain',{shadow:false});m.receiveShadow=true;M.terr={g,real:new Float32Array(col),lev:new Float32Array(lev),mn,mx};
 M.hf=(x,z)=>{const r=Math.hypot(x-C[0],z-C[1]),a=((Math.atan2(z-C[1],x-C[0])/RAD)+360)%360;return ground(r,a,x,z)}}
/* ---------- helpers ---------- */
function prism(parent,role,pts,y0,y1,o={}){const sh=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z)));(o.holes||[]).forEach(hp=>sh.holes.push(new T.Path(hp.map(([x,z])=>new T.Vector2(x,-z)))));
 const g=new T.ExtrudeGeometry(sh,{depth:y1-y0,bevelEnabled:false,curveSegments:12});g.rotateX(-Math.PI/2);const m=mesh(parent,g,role,{edge:o.edge!==false,use:o.use});m.position.y=y0;return m}
const arc=(r,a0,a1,n)=>{n=n||Math.max(2,Math.ceil(Math.abs(a1-a0)/1.5));const p=[];for(let i=0;i<=n;i++)p.push(rp(a0+(a1-a0)*i/n,r));return p};
const circ=(x,z,r,n=20)=>{const p=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2;p.push([x+Math.cos(a)*r,z+Math.sin(a)*r])}return p};
function wingPoly(side,r0,r1){return side<0?[...arc(r1,A0,aS(r1)),...arc(r0,aS(r0),A0)]:[...arc(r1,aE(r1),A1),...arc(r0,A1,aE(r0))]}
function bays(n,side){const rm=Rn(n)+D/2,nb=Math.round(((A1-A0)/2*RAD*rm-ST)/9.5),lo=side<0?A0:aE(rm),hi=side<0?aS(rm):A1,b=[];for(let i=0;i<=nb;i++)b.push(i===nb?hi:lo+(hi-lo)*i/nb);
 if(side<0)b[nb]=aS;else b[0]=aE;return b}
const skin=m=>{m.userData.skin=1;M.skins.push(m);return m};
/* a wall bent onto an arc: front face at radius rF (facing the centre), th thick, from angle a0 to a1; holes = arched openings [u0,u1,sill,spring,crown] in metres along the arc */
function cwall(parent,role,rF,th,a0,a1,y0,y1,holes=[],o={}){const Lu=(a1-a0)*RAD*rF,k=Math.max(2,Math.ceil(Lu/.5)),sh=new T.Shape();
 sh.moveTo(0,y0);for(let i=1;i<=k;i++)sh.lineTo(Lu*i/k,y0);sh.lineTo(Lu,y1);for(let i=k-1;i>=0;i--)sh.lineTo(Lu*i/k,y1);sh.lineTo(0,y0);
 holes.forEach(([u0,u1,ys0,yS,yC])=>{const p=new T.Path(),c=(u1-u0)/2,f=yC-yS,rho=(c*c+f*f)/(2*f),um=(u0+u1)/2,cy=yC-rho,t0=Math.atan2(yS-cy,c);p.moveTo(u0,ys0);p.lineTo(u1,ys0);p.lineTo(u1,yS);p.absarc(um,cy,rho,t0,Math.PI-t0,false);p.lineTo(u0,ys0);sh.holes.push(p)});
 const g=new T.ExtrudeGeometry(sh,{depth:th,bevelEnabled:false,curveSegments:18}),P=g.attributes.position;
 for(let i=0;i<P.count;i++){const u=P.getX(i),y=P.getY(i),d=P.getZ(i),a=(a0+u/rF/RAD)*RAD,r=rF+th-d;P.setXYZ(i,C[0]+r*Math.cos(a),y,C[1]+r*Math.sin(a))}
 g.computeVertexNormals();const m=mesh(parent,g,role,{edge:o.edge!==false,use:o.use});return m}
function bshape(parent,role,sh,rF,th,a0,rRef,o={}){const g=new T.ExtrudeGeometry(sh,{depth:th,bevelEnabled:false,curveSegments:18}),P=g.attributes.position;
 for(let i=0;i<P.count;i++){const u=P.getX(i),y=P.getY(i),d=P.getZ(i),a=(a0+u/rRef/RAD)*RAD,r=rF+th-d;P.setXYZ(i,C[0]+r*Math.cos(a),y,C[1]+r*Math.sin(a))}g.computeVertexNormals();return mesh(parent,g,role,{edge:o.edge!==false,use:o.use})}
const arcInst=(parent,kind,a0,rRef,u,r,y,sx,sy,sz,col)=>{const a=a0+u/rRef/RAD,[x,z]=rp(a,r);inst(parent,kind,x,y,z,sx,sy,sz,-(a+90)*RAD,col)};
/* a flat wall in a vertical plane: u runs along dir from origin o, d runs along the right-hand normal; holes = round-arched openings [u,w,sill,spring] */
function pwall(parent,role,o,dir,len,th,y0,y1,holes=[],op={}){const sh=new T.Shape();sh.moveTo(0,y0);sh.lineTo(len,y0);sh.lineTo(len,y1);sh.lineTo(0,y1);sh.lineTo(0,y0);
 holes.forEach(([u,w,ys0,yS])=>{const p=new T.Path();p.moveTo(u-w/2,ys0);p.lineTo(u+w/2,ys0);p.lineTo(u+w/2,yS);p.absarc(u,yS,w/2,0,Math.PI,false);p.lineTo(u-w/2,ys0);sh.holes.push(p)});
 const g=new T.ExtrudeGeometry(sh,{depth:th,bevelEnabled:false,curveSegments:12}),[dx,dz]=dir;g.applyMatrix4(new T.Matrix4().set(dx,0,-dz,o[0],0,1,0,0,dz,0,dx,o[1],0,0,0,1));g.computeVertexNormals();return mesh(parent,g,role,{edge:op.edge!==false,use:op.use})}
function flip(g){const ix=g.index.array;for(let i=0;i<ix.length;i+=3){const t=ix[i+1];ix[i+1]=ix[i+2];ix[i+2]=t}const nm=g.attributes.normal;for(let i=0;i<nm.array.length;i++)nm.array[i]*=-1;return g}
const radialGroup=(parent,deg)=>{const g=new T.Group();g.rotation.y=Math.atan2(Math.cos(deg*RAD),Math.sin(deg*RAD));parent.add(g);return g};/* local z points outward along bearing deg */
const person=(x,y,z)=>people(1,x,z,.05,.05,{y});
const gen=(p,R)=>{
 /* ================= ground, river, streets ================= */
 {const g=new T.PlaneGeometry(3000,1592);g.rotateX(-Math.PI/2);const gm=mesh(M.L.ground,g,'ground',{shadow:false});gm.position.set(0,-.3,(92-1500)/2);
  const w=new T.PlaneGeometry(3000,1408);w.rotateX(-Math.PI/2);const wm=mesh(M.L.water,w,'water',{shadow:false});wm.position.set(0,-1.2,(92+1500)/2)}
 polarTerrain();
 const G0=M.L.ground;
 box(G0,'stone',0,-1.42,92.6,520,3.1,1.2,{edge:false,plain:true});
 box(G0,'path',0,.06,86,520,.12,11.8,{edge:false,plain:true});                     /* the riverside walk */
 box(G0,'road',0,.05,72,520,.1,15.6,{edge:false});                                 /* Av. Infante D. Henrique */
 box(G0,'kerb',0,.08,64.4,520,.16,.8,{edge:false,plain:true});box(G0,'kerb',0,.08,79.6,520,.16,.8,{edge:false,plain:true});
 for(const z of[68.5,75.5])for(const s of[-.72,.72])inst(G0,'steel',0,.12,z+s,520,.04,.08);
 asset('tram',-60,.15,68.5,0,1,0xf2c200);asset('tram',70,.15,75.5,Math.PI,1,0xf2c200);
 for(let x=-240;x<=240;x+=16){asset('tree_palm',x,.12,88.6,R()*6,.9,0x6f8a46);if((x/16)%2)asset('bench_timber',x+8,.12,90.6,Math.PI,1);asset('lamp_street',x+4,.12,81.2,0,1)}
 asset('boat_ferry',-40,-1.2,128,.08,1.3,0xe8742a);asset('boat_sail',90,-1.2,150,1.2,1.1,0xf4f1ea);asset('boat_motor',30,-1.2,108,.4,1,0xf4f1ea);
 people(24,0,86,300,8,{y:.12});
 /* ================= the praça ================= */
 const plz=[...arc(R0,aE(R0),360,60),[R0,64],[-R0,64],...arc(R0,180,aS(R0),60),[-ST,C[1]-R0],[ST,C[1]-R0]];
 prism(G0,'path',plz,-.2,B,{edge:false});
 for(let i=-6;i<=6;i++){for(let x=-25;x<25;x+=.9){const z=C[1]+2+i*3.6+Math.sin(x/3.2)*1.3,z2=C[1]+2+i*3.6+Math.sin((x+.9)/3.2)*1.3;if(z<C[1]-R0+1||z>63)continue;if(z<C[1]&&Math.hypot(x,z-C[1])>R0-1.2)continue;
  inst(G0,'paint',x+.45,B+.01,(z+z2)/2,.98,.02,.42,-Math.atan2(z2-z,.9),0x2c2a28)}}
 {const f=M.L.building;const bs=prism(f,'stone',circ(0,C[1]+10,4.4,36),B,B+.62,{holes:[circ(0,C[1]+10,3.8,36).reverse()]});bs.userData.unit={t:'The chafariz',s:'A fountain from the 1860s, moved here stone by stone'};
  prism(f,'water',circ(0,C[1]+10,3.8,36),B,B+.45,{edge:false});prism(f,'stone',circ(0,C[1]+10,.5,16),B+.45,B+2.6);prism(f,'stone',circ(0,C[1]+10,1.3,24),B+2.6,B+2.9);prism(f,'water',circ(0,C[1]+10,1.15,24),B+2.9,B+2.95,{edge:false})}
 for(const a of[150,165,180,375,390,360]){const [x,z]=rp(a,R0-3.5);if(z>C[1]-6)asset('tree_cherry',x,B,z,R()*6,1.0,0xa08fc8)}
 for(const x of[-21,21])for(let z=48;z<62;z+=5)asset('tree_cherry',x,B,z,R()*6,.95,0xa08fc8);
 /* the Saturday feira: stalls with striped awnings */
 for(let i=0;i<12;i++){const x=-15+(i%6)*6,z=50+Math.floor(i/6)*7,c=[0xc8442e,0x2f63a8,0xe2a93a,0x4f8a55][i%4];
  inst(M.L.building,'timber',x,B+.45,z,4.2,.9,1.6);inst(M.L.building,'post',x-2,B+1.2,z-.8,.08,2.1,.08);inst(M.L.building,'post',x+2,B+1.2,z-.8,.08,2.1,.08);
  for(let k=0;k<7;k++)inst(M.L.building,'fabric',x-1.8+k*.6,B+2.32,z-.3,.6,.06,2.4,0,k%2?0xf4efe6:c,.18);for(let k=0;k<6;k++)inst(M.L.building,'paint',x-1.6+k*.64,B+.98,z+.1,.45,.16,.4,0,[0xe86a2a,0x7da35a,0xd9c23a,0xb5452e,0x9b4f8a,0xe8b04a][(k+i)%6])}
 people(60,0,48,48,26,{y:B});for(let a=0;a<360;a+=30){const [lx,lz]=[Math.cos(a*RAD)*7.5,C[1]+10+Math.sin(a*RAD)*7.5];if(a%60===0)asset('lamp_park',lx,B,lz,0,1);else asset('bench_backless',lx,B,lz,-a*RAD,1)}asset('kiosk',-17,B,30,.4,1.1);asset('bus_shelter',30,.1,65.3,Math.PI,1);people(18,0,C[1]-8,30,12,{y:B});
 /* ================= the five terraces ================= */
 const L=[];for(let i=0;i<=N;i++){const g=new T.Group();g.userData.level=i;M.L.building.add(g);M.floors.push(g);L.push(g)}
 const rooms=[];
 for(let n=0;n<N;n++){const g=L[n],r0=Rn(n),r1=Rn(n+1),y0=Yn(n),y1=Yn(n+1),yc=y0+CRN;rooms[n]=[];
  const fd=new T.Group();g.add(fd);skin(fd);
  for(const side of[-1,1]){const bl=bays(n,side),nb=bl.length-1;
   /* floor (terrazzo) and roof terrace (lioz paving) with an oculus over every bay */
   prism(g,'concrete',wingPoly(side,r0,r1),y0-.3,y0,{edge:false,use:TERR});
   const oc=[];for(let i=0;i<nb;i++){const rm=(r0+r1)/2,am=(ang(bl[i],rm)+ang(bl[i+1],rm))/2;oc.push(rp(am,rm+.6))}
   const dk=prism(g,'lioz',wingPoly(side,r0,r1),yc+.05,y1,{edge:true,holes:oc.map(([x,z])=>circ(x,z,1.25,24))});skin(dk);dk.userData.unit={t:`Terrace ${n+1} · roof`,s:`a public miradouro at +${(y1-B).toFixed(0)} m over the ${USES[n].toLowerCase()}`};
   for(let i=0;i<nb;i++){const bL=bl[i],bR=bl[i+1],rm=(r0+r1)/2,am=(ang(bL,rm)+ang(bR,rm))/2,[ox,oz]=oc[i];
    /* the thin-tile vault: a shallow segmental barrel running down the hill, open round its oculus */
    const v0=r0+.55,v1=r1-.5,NR=Math.ceil((v1-v0)/1.1),NJ=16,pos=[],uv=[],idx=[],oL=typeof bL==='function'||bL===A0?0:.3,oR=typeof bR==='function'||bR===A1?0:.3;
    for(let a=0;a<=NR;a++){const r=v0+(v1-v0)*a/NR,aL=ang(bL,r)+oL/r/RAD,aR=ang(bR,r)-oR/r/RAD;for(let j=0;j<=NJ;j++){const t=j/NJ,aa=aL+(aR-aL)*t,[x,z]=rp(aa,r);pos.push(x,y0+SPR+(CRN-SPR)*(1-(2*t-1)**2),z);uv.push(aa*RAD*r*.7,r*.7)}}
    for(let a=0;a<NR;a++)for(let j=0;j<NJ;j++){const q=a*(NJ+1)+j,qb=q+NJ+1,cx=(pos[q*3]+pos[(qb+1)*3])/2,cz=(pos[q*3+2]+pos[(qb+1)*3+2])/2;if(Math.hypot(cx-ox,cz-oz)<1.32)continue;idx.push(q,qb,q+1,q+1,qb,qb+1)}
    const vg=new T.BufferGeometry();vg.setAttribute('position',new T.Float32BufferAttribute(pos,3));vg.setAttribute('uv',new T.Float32BufferAttribute(uv,2));vg.setIndex(idx);vg.computeVertexNormals();
    const vm=mesh(g,vg,'brick',{edge:false});skin(vm);vm.userData.unit={t:'Thin-tile vault',s:'three courses of Alentejo terracotta laid without centring · 1.2 m rise over the bay'};
    /* oculus: a tiled light well and a glass lantern on the terrace */
    {const tg=new T.CylinderGeometry(1.25,1.25,y1-yc+.75,24,1,true);flip(tg);const tw=mesh(g,tg,'stone',{edge:false});tw.position.set(ox,(y1+yc-.75)/2,oz);skin(tw);
     const cu=prism(g,'stone',circ(ox,oz,1.62,24),y1,y1+.42,{holes:[circ(ox,oz,1.25,24).reverse()]});skin(cu);const gl=prism(g,'glass',circ(ox,oz,1.5,24),y1+.42,y1+.47,{edge:false});skin(gl)}
    /* the arcade: one lioz arch per bay — pilasters, archivolt, keystone, iron fanlight, cornice and a balustrade over it */
    {const rF=r0-.05,a0=ang(bL,rF),a1=ang(bR,rF),Lu=(a1-a0)*RAD*rF,pw=Math.min(.75,Lu*.085),u0=pw,u1=Lu-pw,sl=y0+.12,yS=y0+SPR-.3,yC=y0+CRN-.32;
     const w=cwall(g,'lioz',rF,.6,a0,a1,y0,y1+.25,[[u0,u1,sl,yS,yC]],{use:LIOZ});skin(w);w.userData.unit={t:`${USES[n]} · arcade`,s:`lioz limestone · ${Lu.toFixed(1)} m bay · thin-tile vault, crown +${(CRN).toFixed(1)} m`};
     const c=(u1-u0)/2,f=yC-yS,rho=(c*c+f*f)/(2*f),um=(u0+u1)/2,cy=yC-rho,t0=Math.atan2(yS-cy,c),K=28,ay=u=>cy+Math.sqrt(Math.max(0,rho*rho-(u-um)**2));
     {const sh=new T.Shape();for(let k=0;k<=K;k++){const t=t0+(Math.PI-2*t0)*k/K,x=um+Math.cos(t)*(rho+.4),y=cy+Math.sin(t)*(rho+.4);k?sh.lineTo(x,y):sh.moveTo(x,y)}for(let k=K;k>=0;k--){const t=t0+(Math.PI-2*t0)*k/K;sh.lineTo(um+Math.cos(t)*rho,cy+Math.sin(t)*rho)}skin(bshape(g,'lioz',sh,rF-.09,.09,a0,rF,{edge:false}))}
     arcInst(fd,'lioz',a0,rF,um,rF-.09,yC+.22,.56,.86,.18);for(const uu of[u0-.12,u1+.12])arcInst(fd,'lioz',a0,rF,uu,rF-.1,yS-.1,.62,.26,.2);
     {const sh=new T.Shape();sh.moveTo(u0+.02,yS);sh.lineTo(u1-.02,yS);for(let k=K;k>=0;k--){const t=t0+(Math.PI-2*t0)*k/K;if(k===K||k===0)continue;sh.lineTo(um+Math.cos(t)*(rho-.02),cy+Math.sin(t)*(rho-.02))}sh.lineTo(u0+.02,yS);skin(bshape(g,'glass',sh,rF+.27,.03,a0,rF,{edge:false}))}
     {const tb=new T.Shape([[u0,yS-.07],[u1,yS-.07],[u1,yS],[u0,yS]].map(([u,v])=>new T.Vector2(u,v)));skin(bshape(g,'frame',tb,rF+.24,.09,a0,rF,{edge:false}));
      for(const fr of[-.66,-.33,0,.33,.66]){const uu=um+fr*c,h=ay(uu)-yS;arcInst(fd,'frame',a0,rF,uu,rF+.285,yS+h/2,.05,h,.05,0x2d3137)}
      for(const fr of[-.5,0,.5]){const uu=um+fr*c;arcInst(fd,'frame',a0,rF,uu,rF+.285,(sl+yS)/2+.9,.04,.04,.04,0x2d3137)}}
     /* pilaster on the left boundary of each bay (and the right of the last) */
     for(const ub of(i===nb-1?[0,Lu]:[0])){arcInst(fd,'lioz',a0,rF,ub,rF-.16,(y0+y1-.6)/2,1.0,y1-.6-y0,.32);arcInst(fd,'lioz',a0,rF,ub,rF-.21,y0+.3,1.24,.6,.42);arcInst(fd,'lioz',a0,rF,ub,rF-.21,y1-.48,1.2,.26,.42);
      arcInst(fd,'lioz',a0,rF,ub,rF+.3,y1+.68,.56,.86,.7)}
     skin(cwall(g,'lioz',rF-.24,.24,a0,a1,y1-.4,y1-.04,[],{edge:false}));skin(cwall(g,'lioz',rF-.32,.08,a0,a1,y1-.12,y1-.02,[],{edge:false}));
     /* the balustrade */
     for(let u=.55;u<Lu-.4;u+=.27)arcInst(fd,'lioz',a0,rF,u,rF+.3,y1+.54,.13,.58,.13);
     skin(cwall(g,'lioz',rF-.04,.68,a0,a1,y1+.83,y1+1.03,[],{edge:false}));
     /* striped awnings over the fruit stalls and the food hall */
     if(n===1||n===4){const rg=new T.Group();rg.position.set(C[0],0,C[1]);rg.rotation.y=Math.atan2(Math.cos(((a0+a1)/2)*RAD),Math.sin(((a0+a1)/2)*RAD));fd.add(rg);
      const wa=(u1-u0)*.92,ns=9,sw=wa/ns,L=2.5,ph=22*RAD,cols=n===1?[0xc8442e,0xf4efe6]:[0x2f63a8,0xf4efe6];
      for(let k=0;k<ns;k++){const x=-wa/2+sw*(k+.5);inst(rg,'fabric',x,yC+.32-L/2*Math.sin(ph),rF-.25-L/2*Math.cos(ph),sw+.005,.04,L,0,cols[k%2],-ph);inst(rg,'fabric',x,yC+.32-L*Math.sin(ph)-.15,rF-.25-L*Math.cos(ph),sw+.005,.3,.03,0,cols[k%2])}
      for(const x of[-wa/2+.1,wa/2-.1])inst(rg,'steel',x,yC+.32-L/2*Math.sin(ph)-.04,rF-.25-L/2*Math.cos(ph),.04,.04,L,0,0x2d3137,-ph)}}
    /* azulejo back wall with a white dado and a frieze */
    {const rB=r1-.5,a0=ang(bL,rB),a1=ang(bR,rB);const bw=cwall(g,'stucco',rB,.5,a0,a1,y0,yc+.05,[],{use:AZ,edge:false});bw.userData.unit={t:'Azulejo wall',s:'blue and white tiles from the Viúva Lamego works, against the hill'};
     cwall(g,'lioz',rB-.06,.06,a0+.02,a1-.02,y0,y0+1.2,[],{edge:false,use:LIOZ});cwall(g,'lioz',rB-.05,.05,a0+.02,a1-.02,y0+3.1,y0+3.32,[],{edge:false,use:LIOZ});
     {const Lb=(a1-a0)*RAD*rB;for(let u=.35;u<Lb-.3;u+=.5)for(let yy=y0+1.45;yy<y0+3.0;yy+=.5){const aa=a0+u/rB/RAD,[x,z]=rp(aa,rB-.015);inst(g,'paint',x,yy,z,.3,.3,.03,-(aa+90)*RAD,0xf4f1ea);}
      for(let u=.6;u<Lb-.3;u+=1.0){const aa=a0+u/rB/RAD,[x,z]=rp(aa,rB-.02);inst(g,'paint',x,y0+3.75,z,.62,.62,.04,-(aa+90)*RAD,0xf4f1ea)}}}
    /* ribs between bays: three piers and a spandrel beam carrying both vaults */
    if(typeof bR!=='function'&&!(side>0&&i===nb-1)){const a=bR;for(const s of[4.5,9,13.5])inst(g,'lioz',...[rp(a,r0+s)].map(([x,z])=>[x,y0+SPR/2,z]).flat(),.7,SPR,.7,-a*RAD,0xf1e8d6);
     const rc=(r0+.55+r1-.5)/2,[bx,bz]=rp(a,rc);inst(g,'lioz',bx,y0+(SPR-.05+CRN+.05)/2,bz,r1-r0-1.05,CRN-SPR+.1,.64,-a*RAD,0xf1e8d6)}
    /* the stalls */
    const P=(r,q)=>{const [x,z]=rp(am,r),[tx,tz]=tn(am);return[x+tx*q,z+tz*q]},wb=(ang(bR,rm)-ang(bL,rm))*RAD*rm,ry=-am*RAD,Q=wb/2-1.6;
    if(n===0){for(const q of[-Q,Q]){const [x,z]=P(rm,q);inst(g,'stone',x,y0+.45,z,11,.9,1.4,ry,0xf4f4f0);for(let k=0;k<12;k++){const [fx,fz]=P(rm-5+k*.85,q);inst(g,'steel',fx,y0+.95,fz,.55,.1,.22,ry+(k%3-1)*.4,0xb8c2c8)}}
     const [x,z]=P(rm,0);inst(g,'stone',x,y0+.45,z,5,.9,1.8,ry,0xf4f4f0);for(let k=0;k<6;k++){const [fx,fz]=P(rm-2+k*.8,0);inst(g,'paint',fx,y0+.96,fz,.5,.12,.3,ry,[0xc0663e,0xb8c2c8,0x8a96a0][k%3])}}
    else if(n===1){for(const q of[-Q,0,Q]){for(let s=-2;s<=2;s++){const [x,z]=P(rm+s*2.2,q);inst(g,'timber',x,y0+.5,z,1.9,1,1.3,ry);for(let k=0;k<3;k++){const [cx2,cz2]=P(rm+s*2.2-.6+k*.6,q);inst(g,'paint',cx2,y0+1.12,cz2,.5,.22,1.1,ry,[0xe86a2a,0x7da35a,0xd9c23a,0xb5452e,0x6f9a3a,0xe8b04a][(s+k+i+6)%6])}}}}
    else if(n===2){for(const q of[-Q,Q]){const [x,z]=P(rm,q);inst(g,'stone',x,y0+.5,z,10,1,1.1,ry,0xe9e2d6);{const [gx,gz]=P(rm,q*.94);inst(g,'glass',gx,y0+1.25,gz,10,.5,.8,ry)}for(let k=0;k<8;k++){const [cx2,cz2]=P(rm-4.2+k*1.2,q);inst(g,'paint',cx2,y0+1.08,cz2,.6,.16,.5,ry,[0xd4a860,0xa84a3a,0xe9d8a0,0x8a3a2a][k%4])}}
     const [x,z]=P(rm,0);inst(g,'timber',x,y0+1,z,4,2,.6,ry);for(let k=0;k<4;k++)for(let h=0;h<3;h++){const [cx2,cz2]=P(rm-1.5+k,0);inst(g,'paint',cx2,y0+.5+h*.6,cz2,.7,.12,.4,ry,0xc8954f)}}
    else if(n===3){for(const q of[-Q,Q])for(let s=-3;s<=3;s++)for(let k=0;k<2;k++){const [x,z]=P(rm+s*1.6,q+(k?-.6:.6)*Math.sign(q));inst(g,'steel',x,y0+.3,z,.5,.6,.5,ry,0x9aa3a8);inst(g,'canopy',x,y0+.85,z,.75,.6,.75,s,[0xd8436a,0xf2c230,0xffffff,0xe86a2a,0x9b4f8a,0x7da35a][(s+k+i+9)%6])}
     const [x,z]=P(rm,0);inst(g,'timber',x,y0+.45,z,6,.9,1.6,ry);for(let k=0;k<6;k++){const [cx2,cz2]=P(rm-2.5+k,0);inst(g,'paint',cx2,y0+1.0,cz2,.5,.2,.5,ry,[0x3d6fb4,0xc4704f,0xf1e8d6][k%3])}}
    else{for(const q of[-Q*.6,Q*.6]){const [x,z]=P(rm-1,q);inst(g,'timber',x,y0+.75,z,9,.08,1.1,ry);inst(g,'timber',x,y0+.38,z,8.6,.7,.12,ry);for(const b of[-.85,.85]){const [bx,bz]=P(rm-1,q+b);inst(g,'timber',bx,y0+.45,bz,9,.06,.4,ry);inst(g,'timber',bx,y0+.22,bz,8.6,.44,.1,ry)}}
     const [x,z]=P(r1-1.6,0);inst(g,'stone',x,y0+.55,z,1.4,1.1,wb-2.2,ry,0xe9e2d6);inst(g,'steel',x+0,y0+1.8,z,.5,1.4,wb-3,ry,0x8b95a0)}
    for(let k=0;k<(n===4?4:2);k++){const [x,z]=P(r0+3+R()*(D-5),(R()-.5)*wb*.6);person(x,y0,z)}
    if(typeof bR!=='function'&&!(side>0&&i===nb-1)){const rc=(r0+r1)/2,[jx,jz]=rp(bR,rc);inst(g,'paint',jx,y1+.006,jz,r1-r0-.8,.012,.16,-bR*RAD,0xb9ae98)}
    {const mid=(t,r)=>ang(bL,r)+(ang(bR,r)-ang(bL,r))*t;for(const t of[.25,.75]){const am2=mid(t,(r0+r1)/2),[jx,jz]=rp(am2,(r0+r1)/2);inst(g,'paint',jx,y1+.006,jz,r1-r0-1.4,.012,.06,-am2*RAD,0xbfb39c)}
     for(const dr of[3,6,13,16]){const r=r0+dr,aA=mid(0,r)+.15/r/RAD,aB=mid(1,r)-.15/r/RAD,ns=Math.max(1,Math.ceil((aB-aA)*RAD*r/2.4));for(let k=0;k<ns;k++){const p1=rp(aA+(aB-aA)*k/ns,r),p2=rp(aA+(aB-aA)*(k+1)/ns,r);inst(g,'paint',(p1[0]+p2[0])/2,y1+.006,(p1[1]+p2[1])/2,Math.hypot(p2[0]-p1[0],p2[1]-p1[1])+.02,.012,.06,-Math.atan2(p2[1]-p1[1],p2[0]-p1[0]),0xbfb39c)}}
     for(const dr of[4.5,13.5]){const [lx,lz]=rp(am,r0+dr);inst(g,'lamp',lx,y0+3.45,lz,.6,.34,.6,0,0xfff1d0);inst(g,'steel',lx,(y0+3.6+yc-.02)/2,lz,.025,yc-.02-y0-3.6,.025,0,0x2d3137)}
     if(i%2===0){const [lx,lz]=rp(am,r0+1.15);asset('lamp_park',lx,y1,lz,0,1)}}
    /* life on the terrace above */
    if((i+n)%3===0){const [x,z]=P(r0+4.5,(R()-.5)*wb*.4);asset('cafe_set',x,y1,z,R()*6,1);const ug=new T.ConeGeometry(1.6,.6,8);const um=mesh(g,ug,'stucco',{edge:false,use:String([0xc8442e,0xf2c230,0x2f63a8][(i+n)%3])});um.position.set(x,y1+2.4,z);inst(g,'post',x,y1+1.05,z,.06,2.1,.06);{const [px,pz]=P(r0+3,1.2);person(px,y1,pz)}}
    else if((i+n)%3===1){const [bx,bz]=P(r0+1.5,0);inst(g,'stone',bx,y1+.22,bz,.5,.45,wb*.5,ry,0xf1e8d6);const fr=Math.atan2(-Math.cos(am*RAD),-Math.sin(am*RAD));for(let k=0;k<2;k++){const [x,z]=P(r0+1.65,(k-.5)*wb*.22);asset(R()<.5?'woman_sit':'man_sit',x,y1,z,fr,1,[0x2b2f3a,0x7a3626,0x3d5a6e,0xb7aa96][(i+k)%4])}}
    else{const [x,z]=P(r1-2.6,0);inst(g,'stone',x,y1+.4,z,1.4,.8,3.4,ry,0xf1e8d6);asset('shrub_flowering',x,y1+.8,z,R()*6,1.1,0xc23b7a);const [px2,pz2]=P(r0+3.2,(R()-.5)*wb*.4);person(px2,y1,pz2)}
   }
   /* the wing's end wall, against the hill */
   {const ea=side<0?A0:A1,[tx,tz]=tn(ea),off=(side<0?-1:1)*(.85/2-.05),rm=(r0-.05+r1-.05)/2,[cx,cz]=rp(ea,rm),len=r1-r0;const ew=box(g,'lioz',cx+tx*off,(y0-.8+y1+1.1)/2,cz+tz*off,len,y1+1.1-(y0-.8),.85,{use:LIOZ});ew.rotation.y=-ea*RAD;skin(ew);
    const cp=box(g,'lioz',cx+tx*off,y1+1.17,cz+tz*off,len,.14,1.0,{edge:false});cp.rotation.y=-ea*RAD;skin(cp)}
   /* the stair's flank wall, with an arched door from the landing into the hall */
   {const zf=zF(r0),zb=zF(r1),len=zf-zb,x0=side<0?-ST-.55:ST+.55;const o=side<0?[x0,zf]:[x0,zb],dir=side<0?[0,-1]:[0,1],uD=side<0?1.8:len-1.8;
    const fw=pwall(g,'lioz',o,dir,len,.6,y0-.8,y1,[[uD,2.2,y0+.12,y0+2.5]],{use:LIOZ});skin(fw);
    const pl=len-4.2,po=side<0?o:[x0,zb+4.2];skin(pwall(g,'lioz',po,dir,pl,.6,y1,y1+1.1,[],{use:LIOZ}));
    const cp=box(g,'lioz',side<0?x0+.3:x0-.3,y1+1.17,(side<0?zf+(zb+4.2):zb+4.2+zf)/2,.75,.14,pl,{edge:false});skin(cp)}
   rooms[n].push({nm:`${USES[n]} · ${side<0?'west':'east'} wing`,use:n===4?'cafe':'retail',ar:Math.round((A1-aE(Rn(n)+9))*RAD*(r1*r1-r0*r0)/2),local:new T.Vector3(...[rp(side<0?240:300,(r0+r1)/2)].map(([x,z])=>[x,y0+1.4,z]).flat())})}
  /* the stair through this terrace: landing, forty steps, landing */
  {const zA=C[1]-r0,zs=zA-3,y=Yn(n);if(n===0)box(g,'stone',0,(y-.9+y)/2,zA-1.5,11.9,.9,3,{edge:false});
   for(let k=1;k<=40;k++){const top=y+k*.15,zz=zs-(k-.5)*.3;inst(g,'stone',0,(top+y-.9)/2,zz,11.9,top-y+.9,.3,0,0xf1e8d6)}
   const zL0=zs-12,zL1=n<N-1?C[1]-Rn(n+1)-3:zF(TOP);box(g,'stone',0,(y1-.9+y1)/2,(zL0+zL1)/2,11.9,.9,zL0-zL1,{edge:false});
   for(const s of[-1,0,1]){inst(g,'steel',s*5.4,y+3.9,zs-6,.06,.06,12.6,0,0x2f3438,-Math.atan2(6,12));for(let k=0;k<=5;k++)inst(g,'steel',s*5.4,y+k*1.2+.45,zs-k*2.4,.05,.9,.05,0,0x2f3438)}
   for(const s of[-1,1])asset('lamp_street',s*5.3,y1,zs-13.5,s>0?Math.PI:0,1);
   for(let k=0;k<5;k++)person((R()-.5)*9,y+ (k+.5)*1.2,zs-(k+.5)*2.4)}}
 /* the top promenade (+30) and the miradouro */
 {const g=L[N],y=Yn(N);const pp=[...arc(TOP,A0,aS(TOP)),...arc(TOP,aE(TOP),A1),...arc(RIM-.6,A1,A0,80)];const pm=prism(g,'lioz',pp,y-4.5,y,{edge:false});pm.userData.unit={t:'The miradouro',s:'the top promenade, +30 m · the Tagus, Alfama and the Panteão in one view'};
  skin(cwall(g,'lioz',TOP-.05,.6,A0,aS(TOP),y,y+1.1,[],{use:LIOZ}));skin(cwall(g,'lioz',TOP-.05,.6,aE(TOP),A1,y,y+1.1,[],{use:LIOZ}));
  for(let a=A0+3;a<A1-2;a+=4.2){if(Math.abs(a-270)<5)continue;const [x,z]=rp(a,TOP+5.5);if(Math.round(a)%3===0)asset('tree_stonepine',x,y,z,R()*6,1.05,0x4f6b3a);else{asset('bench_timber',x,y,z,-a*RAD+Math.PI/2,1);const [qx,qz]=rp(a+1.3,TOP+3);person(qx,y,qz)}}
  people(30,0,C[1]-TOP-6,150,6,{y});for(const a of[246,294])asset('kiosk',...rp(a,RIM-3).flatMap((v,k)=>k?[y,v]:[v]),-a*RAD,1.2);rooms[N]=[{nm:'The miradouro · top promenade',use:'event',ar:Math.round((A1-A0)*RAD*(RIM*RIM-TOP*TOP)/2),local:new T.Vector3(0,y+1.6,C[1]-TOP-6)}];
 }
 /* the escadinhas up the western flank, the elevador up the eastern one */
 {const g=M.L.building,[tx,tz]=tn(A0);for(let i=0;i<167;i++){const r=R0+i*.54,top=B+(i+1)*.18,[x,z]=rp(A0,r+.27);inst(g,'stone',x-tx*2.52,(top-1)/2,z-tz*2.52,.54,top+1,3.34,-A0*RAD,0xe6ddcb)}
  const c=Math.cos(A0*RAD),s=Math.sin(A0*RAD),[ox,oz]=rp(A0,R0);const sh=new T.Shape([[0,-1],[TOP-R0,-1],[TOP-R0,Yn(N)+.95],[0,B+.95]].map(([u,v])=>new T.Vector2(u,v)));const kg=new T.ExtrudeGeometry(sh,{depth:.35,bevelEnabled:false});
  kg.applyMatrix4(new T.Matrix4().set(c,0,-s,ox-tx*4.2,0,1,0,0,s,0,c,oz-tz*4.2,0,0,0,1));kg.computeVertexNormals();mesh(g,kg,'lioz');
  for(let i=0;i<10;i++){const [x,z]=rp(A0,R0+6+i*9);person(x-tx*2.5,B+(6+i*9)/3,z-tz*2.5)}
  /* elevador */
  const [ex,ez]=tn(A1),bed=new T.Shape([[R0-6,-1],[TOP+9,-1],[TOP+9,Yn(N)+.3],[TOP,Yn(N)+.3],[R0,B+.3],[R0-6,B+.3]].map(([u,v])=>new T.Vector2(u,v)));const bg=new T.ExtrudeGeometry(bed,{depth:3.8,bevelEnabled:false});
  const c1=Math.cos(A1*RAD),s1=Math.sin(A1*RAD);bg.applyMatrix4(new T.Matrix4().set(c1,0,-s1,C[0]+ex*.85,0,1,0,0,s1,0,c1,C[1]+ez*.85,0,0,0,1));bg.computeVertexNormals();const bm=mesh(g,bg,'stone',{use:String(0xd9cfbd)});bm.userData.unit={t:'Elevador do Mercado',s:'two counterweighted cars, 90 m of track, the praça to the miradouro in four minutes'};
  const rg=radialGroup(g,A1);const [gx,gz]=rp(A1,0);rg.position.set(gx+ex*2.75,0,gz+ez*2.75);const sl=Math.atan2(STEP,D),Ls=(TOP-R0)/Math.cos(sl);
  for(const q of[-.8,.8]){inst(rg,'steel',q,B+.36,R0-3,.08,.08,6,0,0x3a3f44);inst(rg,'steel',q,(B+Yn(N))/2+.36,(R0+TOP)/2,.08,.08,Ls,0,0x3a3f44,-sl);inst(rg,'steel',q,Yn(N)+.36,TOP+4.5,.08,.08,9,0,0x3a3f44)}
  for(const t of[.28,.7]){const r=R0+(TOP-R0)*t,y=B+.3+STEP*(r-R0)/D;const cg=new T.Group();cg.position.set(0,y,r);cg.rotation.x=-sl;rg.add(cg);
   box(cg,'stucco',0,1.75,0,2.4,2.9,8,{use:String(0xf2c200)});box(cg,'roof',0,3.3,0,2.5,.2,8.1,{edge:false});for(const q of[-1.22,1.22])for(let k=0;k<4;k++)box(cg,'win',q,2.15,-2.9+k*1.95,.04,1,1.3,{edge:false});box(cg,'paint',0,.55,0,2.3,.5,7.6,{edge:false})}
  const [ux,uz]=rp(A1,TOP+5);const st=box(g,'stucco',ux+ex*2.75,Yn(N)+2.1,uz+ez*2.75,8,4,5.2,{use:String(0xf2d7a6)});st.rotation.y=-A1*RAD;const sr=box(g,'tile',ux+ex*2.75,Yn(N)+4.25,uz+ez*2.75,8.6,.3,6.2,{edge:false});sr.rotation.y=-A1*RAD}
 /* ================= the city on the hill: a connected street network, perimeter blocks with setbacks, parking ================= */
 {const ctx=M.L.context,G1=M.L.ground,roof=[],ruv=[],slate=[],suv=[],gab=[],guv=[];
  /* ---- streets: every street joins another, and the network reaches the riverside avenue at both flanks ---- */
  const ROADS=[];const arcP=(r,a0,a1)=>{const n=Math.max(2,Math.ceil(Math.abs(a1-a0)*RAD*r/2.5)),p=[];for(let i=0;i<=n;i++)p.push(rp(a0+(a1-a0)*i/n,r));return p};
  const lineP=(A,B)=>{const n=Math.max(2,Math.ceil(Math.hypot(B[0]-A[0],B[1]-A[1])/2.5)),p=[];for(let i=0;i<=n;i++)p.push([A[0]+(B[0]-A[0])*i/n,A[1]+(B[1]-A[1])*i/n]);return p};
  function drape(parent,role,pts,w,yo){const pos=[],uv=[],idx=[];let acc=0;
   for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[Math.min(i+1,pts.length-1)],pp=pts[Math.max(i-1,0)];let tx=q[0]-pp[0],tz=q[1]-pp[1];const l=Math.hypot(tx,tz)||1;tx/=l;tz/=l;if(i)acc+=Math.hypot(p[0]-pts[i-1][0],p[1]-pts[i-1][1]);
    for(const sd of[-1,1]){const x=p[0]-tz*w/2*sd,z=p[1]+tx*w/2*sd;pos.push(x,M.hf(x,z)+yo,z);uv.push(acc/6,(sd+1)/2*w/6)}}
   for(let i=0;i<pts.length-1;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return mesh(parent,g,role,{edge:false})}
  const KERB=[];const street=(pts,w,name,o={})=>{const R2={pts,w,name};ROADS.push(R2);const lift=o.minor?.016:0;drape(G1,'path',pts,w+3.6,.12+lift);drape(G1,o.ped?'lioz':'road',pts,w,.19+lift);if(!o.ped)for(const sd of[-1,1]){const p2=pts.map((p,i)=>{const q=pts[Math.min(i+1,pts.length-1)],pp=pts[Math.max(i-1,0)];let tx=q[0]-pp[0],tz=q[1]-pp[1];const l=Math.hypot(tx,tz)||1;return[p[0]-tz/l*(w/2+.12)*sd,p[1]+tx/l*(w/2+.12)*sd]});KERB.push([p2,R2])}};
  const TOPR=134,RINGS=[176,218,260],RADS=[200,225,248,292,315,340],AX=270;
  street(arcP(TOPR,182,358),9,'Calçada de Santo André');                                   /* the top street, tram 28 */
  for(const sx of[-1,1]){const e=rp(sx<0?182:358,TOPR);street(lineP(e,[e[0],63.6]),8,'Rua da Bica do Mercado',{minor:1})}  /* down the flanks to the avenue */
  RINGS.forEach(r=>street(arcP(r,RADS[0],RADS[RADS.length-1]),7,'Rua'));
  RADS.forEach(a=>street(lineP(rp(a,TOPR+4.5),rp(a,RINGS[2]+18)),7,'Travessa',{minor:1}));
  street(lineP(rp(AX,TOPR+4.5),rp(AX,RINGS[2]+18)),9,'Passeio do Miradouro',{ped:true,minor:1});    /* the market's axis runs on, for people only */
  for(const sx of[-1,1]){const a0=sx<0?160.5:19.5,a1=sx<0?203:337;street(sx<0?arcP(72,a0,a1):arcP(72,a1,a0+360),7,'Rua da Encosta');street(sx<0?arcP(104,166.9,a1):arcP(104,a1,373.1),7,'Rua da Encosta');street(lineP(rp(a1,72+3.5),rp(a1,TOPR-4.5)),7,'Calçadinha',{minor:1})}
  const dSeg=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t)};
  const clearOf=(x,z,m,skip)=>ROADS.every(R2=>{if(R2===skip)return true;for(let i=0;i<R2.pts.length-1;i++)if(dSeg(x,z,R2.pts[i],R2.pts[i+1])<R2.w/2+m)return false;return true});
  KERB.forEach(([p2,R2])=>{let run=[];const flush=()=>{if(run.length>1)drape(G1,'kerb',run,.24,.25);run=[]};p2.forEach(p=>{if(clearOf(p[0],p[1],.4,R2))run.push(p);else flush()});flush()});
  /* ---- tram 28 on the top street, parked cars, a car park ---- */
  for(const r of[TOPR-1.2,TOPR+1.2]){const pts=arcP(r,206,334);for(let i=0;i<pts.length-1;i++){const [xa,za]=pts[i],[xb,zb]=pts[i+1];inst(G1,'steel',(xa+xb)/2,30.24,(za+zb)/2,Math.hypot(xb-xa,zb-za)+.03,.04,.08,-Math.atan2(zb-za,xb-xa))}}
  for(const [a,f] of[[238,0],[302,1]]){const [x,z]=rp(a,TOPR+(f?1.2:-1.2));asset('tram',x,30.27,z,-(a+90)*RAD+(f?Math.PI:0),.85,0xf2c200)}
  const CARS=['car_compact_ev','car_hatchback','car_sedan','car_estate','car_suv','car_taxi','van'],CC=[0xe9e6df,0x2b2f36,0x9aa2a8,0x7a2e2a,0x31476b,0xd8d2c2,0x56604c];
  const park=(r,a0,a1,off)=>{for(let a=a0;a<a1;a+=5.6/r/RAD){if(R()<.35)continue;const [x,z]=rp(a,r+off);if(!clearOf(x,z,.5,ROADS[0]))continue;asset(CARS[(R()*CARS.length)|0],x,M.hf(x,z)+.215,z,-(a+90)*RAD+(R()<.5?Math.PI:0),1,CC[(R()*CC.length)|0])}};
  park(TOPR,206,334,3.3);RINGS.slice(0,2).forEach(r=>park(r,204,336,2.4));
  for(let x=-200;x<=200;x+=5.8){if(Math.abs(x)<42||R()<.3)continue;asset(CARS[(R()*CARS.length)|0],x,.12,65.9,R()<.5?0:Math.PI,1,CC[(R()*CC.length)|0])}   /* parking lane on the avenue */
  for(let x=-200;x<=200;x+=5.8)if(Math.abs(x)>=42)inst(G1,'paint',x+2.9,.105,65.9,.12,.01,2.2,0,0xf4f1ea);
  {const a0=295.2,a1=311.8,r0=TOPR+7,r1=RINGS[0]-6;prism(G1,'road',[...arc(r1,a0,a1,16),...arc(r0,a1,a0,16)],29.9,30.17,{edge:false});
   for(const [ra,rb] of[[r0+1,r0+6],[r1-6,r1-1]])for(let a=a0+.6;a<a1-.3;a+=2.6/((ra+rb)/2)/RAD){const [x1,z1]=rp(a,ra),[x2,z2]=rp(a,rb);inst(G1,'paint',(x1+x2)/2,30.175,(z1+z2)/2,Math.hypot(x2-x1,z2-z1),.01,.12,-Math.atan2(z2-z1,x2-x1),0xf4f1ea);
    if(R()<.7){const [cx,cz]=rp(a+1.3/((ra+rb)/2)/RAD,(ra+rb)/2);asset(CARS[(R()*CARS.length)|0],cx,30.19,cz,-a*RAD+(R()<.5?Math.PI:0)-Math.PI/2,1,CC[(R()*CC.length)|0])}}
   for(const a of[297,303.5,310]){const [x,z]=rp(a,(r0+r1)/2);asset('tree_stonepine',x,30.17,z,R()*6,.9,0x4f6b3a)}
   const [kx,kz]=rp(a0+1,r0+1);asset('kiosk',kx,30.17,kz,-a0*RAD,.9);
   ZQ('Parque do Mercado · 48 spaces',...rp((a0+a1)/2,(r0+r1)/2),20,20)}
  /* ---- houses: rows behind a 1.8 m pavement, back to back round courtyards ---- */
  const PAL=[0xe8d6b2,0xd9b376,0xcf9a7c,0xdcb0a0,0xece6da,0xc9b996,0xd5bf84,0xbfc8bf,0xe3c7a6,0xb88a6e,0xd8cbb4,0xa9b5b8],AZT=[0x6f98a6,0x5b86a8,0x7d9e86,0x9a7a5a],SHUT=[0x4a6a4c,0x5c3b2a,0x41566e,0x6e7350];
  const shade=(c,k)=>{const cc=new T.Color(c);cc.offsetHSL((R()-.5)*.02,(R()-.5)*.06,k);return cc.getHex()};
  const tri=(A,p,q,s,U)=>{A.push(...p,...q,...s);U.push(p[0]*.4,p[2]*.4+p[1]*.3,q[0]*.4,q[2]*.4+q[1]*.3,s[0]*.4,s[2]*.4+s[1]*.3)};
  function house(cx,cz,t,nr,w,d,fl,far){const cs=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(([u,v])=>[cx+t[0]*u+nr[0]*v,cz+t[1]*u+nr[1]*v]);
   const hs=cs.map(([x,z])=>M.hf(x,z)),b0=Math.min(...hs)-1.2,f0=Math.max(...hs)+.25,GF=3.7,FH=3.2,top=f0+GF+(fl-1)*FH,ry=-Math.atan2(t[1],t[0]);
   const azul=!far&&R()<.15,base=azul?AZT[(R()*AZT.length)|0]:PAL[(R()*PAL.length)|0],col=shade(base,(R()-.5)*.06);
   const P=(u,v,y)=>[cx+t[0]*u+nr[0]*v,y,cz+t[1]*u+nr[1]*v],I=(kind,u,v,y,sx,sy,sz,c)=>{const [x,yy,z]=P(u,v,y);inst(ctx,kind,x,yy,z,sx,sy,sz,ry,c)};
   const rt=R(),type=rt<.38?'hip':rt<.58?'gable':rt<.7?'gableX':rt<.86?'flat':'mansard';
   I('stucco',0,0,(b0+top)/2,w,top-b0,d,col);I('lioz',0,0,(b0+f0+.75)/2,w-.03,f0+.75-b0,d+.1,0xd9d2c4);I('lioz',0,0,f0+GF-.05,w-.03,.2,d+.16,0xeae4d8);
   if(type!=='flat')I('lioz',0,0,top-.2,w-.02,.4,d+.5,0xf0ebe0);
   if(!far)for(const su of[-1,1])I('lioz',su*(w/2-.18),0,(f0+.75+top-.4)/2,.3,top-.4-f0-.75,d+.08,0xece6da);
   const nb=Math.max(2,Math.floor(w/2.25)),doorK=(R()*nb)|0,shop=R()<.4,shut=R()<.45,sc=SHUT[(R()*SHUT.length)|0],balc=R()<.7;
   for(const sv of(far?[1]:[1,-1])){const fr=sv>0,o=x=>sv*(d/2+x);
    for(let k=0;k<nb;k++){const u=-w/2+w*(k+.5)/nb;
     if(fr&&k===doorK){I('paint',u,o(.02),f0+1.35,1.15,2.7,.1,sc);I('lioz',u,o(.04),f0+2.8,1.5,.22,.1,0xf2ede2);for(const su of[-1,1])I('lioz',u+su*.66,o(.04),f0+1.4,.16,2.8,.1,0xf2ede2)}
     else if(fr&&shop){I('win',u,o(.02),f0+1.5,1.7,2.4,.1);I('paint',u,o(.03),f0+2.85,1.9,.3,.08,0x2b2f33)}
     else{I('win',u,o(.02),f0+1.9,.95,1.4,.1);if(!far)for(let b=0;b<2;b++)I('frame',u-.16+b*.32,o(.04),f0+1.9,.03,1.4,.03,0x2b2f33)}
     for(let f=1;f<fl;f++){const yl=f0+GF+(f-1)*FH,yw=yl+1.35;I('win',u,o(.03),yw,1.0,2.1,.1);if(far)continue;I('lioz',u,o(0),yw,1.38,2.42,.08,0xf2ede2);
      if(shut)for(const su of[-1,1])I('paint',u+su*.93,o(.04),yw,.46,2.0,.05,sc);
      if(fr&&balc&&(f===1||(f===2&&R()<.3))){I('lioz',u,o(.3),yl+.32,1.6,.1,.6,0xe9e3d6);I('steel',u,o(.58),yl+1.3,1.6,.05,.05,0x24282c);I('steel',u,o(.58),yl+.5,1.6,.04,.04,0x24282c);for(let b=0;b<4;b++)I('steel',u-.6+b*.4,o(.58),yl+.9,.025,.8,.025,0x24282c)}}}
    if(azul&&fr){const tc=shade(0xf2efe6,0);for(let u=-w/2+.45;u<w/2-.35;u+=.5){let nearW=false;for(let k=0;k<nb;k++)if(Math.abs(u-(-w/2+w*(k+.5)/nb))<.82)nearW=true;if(nearW)continue;for(let y=f0+GF+.3;y<top-.5;y+=.5)I('paint',u,o(.02),y,.27,.27,.04,tc)}}}
   /* five kinds of roof, as on any Lisbon street */
   const E=(u,v,y)=>[cx+t[0]*u+nr[0]*v,y,cz+t[1]*u+nr[1]*v],ew=w/2-.01,ed=d/2+.38,rh=2.0+d*.05;
   if(type==='hip'){const rl=Math.max(0,(w-d)/2),e0=E(-ew,-ed,top),e1=E(ew,-ed,top),e2=E(ew,ed,top),e3=E(-ew,ed,top),r1=E(-rl,0,top+rh),r2=E(rl,0,top+rh);
    tri(roof,e1,e0,r1,ruv);tri(roof,e2,e1,r2,ruv);tri(roof,e1,r1,r2,ruv);tri(roof,e3,e2,r2,ruv);tri(roof,e0,e3,r1,ruv);tri(roof,e3,r2,r1,ruv)}
   else if(type==='gable'){const e0=E(-w/2+.01,-ed,top),e1=E(w/2-.01,-ed,top),e2=E(w/2-.01,ed,top),e3=E(-w/2+.01,ed,top),r1=E(-w/2+.01,0,top+rh),r2=E(w/2-.01,0,top+rh);
    tri(roof,e1,e0,r1,ruv);tri(roof,e1,r1,r2,ruv);tri(roof,e3,e2,r2,ruv);tri(roof,e3,r2,r1,ruv);const g0=E(-w/2,-d/2,top),g1=E(-w/2,d/2,top),gr=E(-w/2,0,top+rh-.05),h0=E(w/2,-d/2,top),h1=E(w/2,d/2,top),hr=E(w/2,0,top+rh-.05);tri(gab,g0,g1,gr,guv);tri(gab,h1,h0,hr,guv)}
   else if(type==='gableX'){const rh2=1.6+w*.12,e0=E(-ew,-d/2-.02,top),e1=E(ew,-d/2-.02,top),e2=E(ew,d/2+.02,top),e3=E(-ew,d/2+.02,top),r1=E(0,-d/2-.02,top+rh2),r2=E(0,d/2+.02,top+rh2);
    tri(roof,e0,e3,r2,ruv);tri(roof,e0,r2,r1,ruv);tri(roof,e2,e1,r1,ruv);tri(roof,e2,r1,r2,ruv);const g0=E(-w/2,d/2,top),g1=E(w/2,d/2,top),gr=E(0,d/2,top+rh2-.06),h0=E(w/2,-d/2,top),h1=E(-w/2,-d/2,top),hr=E(0,-d/2,top+rh2-.06);tri(gab,g0,g1,gr,guv);tri(gab,h0,h1,hr,guv);
    if(!far){const [x,yy,z]=P(0,d/2+.05,top+rh2*.42);inst(ctx,'win',x,yy,z,.7,.7,.08,ry)}}
   else if(type==='flat'){I('lioz',0,0,top+.5,w,1.0,d,0xeae4d8);I('concrete',0,0,top+.05,w-.6,.1,d-.6,0xc9c2b4);
    if(!far){I('stucco',(R()-.5)*w*.3,(R()-.5)*d*.2,top+1.3,2.4,2.4,2.6,col);I('steel',w*.25,-d*.22,top+.95,1.0,1.6,1.0,0x9aa2a8);if(R()<.5)for(let k=0;k<3;k++)I('steel',-w*.15,-d*.3+k*.5,top+1.5,w*.4,.015,.015,0xdedad2)}}
   else{const mh=2.6,ins=.9,b0r=[E(-w/2+.01,-d/2-.05,top),E(w/2-.01,-d/2-.05,top),E(w/2-.01,d/2+.05,top),E(-w/2+.01,d/2+.05,top)],b1r=[E(-w/2+ins,-d/2+ins,top+mh),E(w/2-ins,-d/2+ins,top+mh),E(w/2-ins,d/2-ins,top+mh),E(-w/2+ins,d/2-ins,top+mh)];
    for(let k=0;k<4;k++){const a=b0r[k],b=b0r[(k+1)%4],c=b1r[(k+1)%4],e=b1r[k];tri(slate,b,a,e,suv);tri(slate,b,e,c,suv)}
    const pk=E(0,0,top+mh+1.1);for(let k=0;k<4;k++)tri(slate,b1r[(k+1)%4],b1r[k],pk,suv);
    if(!far)for(let k=0;k<nb;k++){const u=-w/2+w*(k+.5)/nb;for(const sv of[1,-1]){const [x,yy,z]=P(u,sv*(d/2-.25),top+1.25);inst(ctx,'lioz',x,yy,z,1.1,1.6,.9,ry,0xf0ebe0);const [x2,y2,z2]=P(u,sv*(d/2+.21),top+1.2);inst(ctx,'win',x2,y2,z2,.7,1.0,.04,ry)}}}
   if(!far&&type!=='flat'){const nc=1+(R()<.4);for(let c=0;c<nc;c++)I('stucco',(c?.25:-.25)*w,(R()-.5)*d*.3,top+rh*.6+.5,.55,1.5,.55,col)}}
  /* rows along a street: frontage w after w, 1.8 m pavement, a gap at every crossing street */
  const placed=[];function row(pts,R2,side,dd,flmin,flvar,far){const off=R2.w/2+1.8+dd/2,cum=[0];for(let i=1;i<pts.length;i++)cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const L=cum[cum.length-1];
   const at=sc=>{let i=1;while(i<cum.length-1&&cum[i]<sc)i++;const [xa,za]=pts[i-1],[xb,zb]=pts[i],sl=cum[i]-cum[i-1]||1,f=(sc-cum[i-1])/sl,tx=(xb-xa)/sl,tz=(zb-za)/sl;return[xa+(xb-xa)*f,za+(zb-za)*f,tx,tz]};
   let s0=2;while(s0<L-4){const w=5.8+R()*3.2;if(s0+w>L-1)break;const [px,pz,tx,tz]=at(s0+w/2),nx=-tz*side,nz=tx*side,x=px+nx*off,z=pz+nz*off;s0+=w;
    const cs=[[-w/2,-dd/2],[w/2,-dd/2],[w/2,dd/2],[-w/2,dd/2]].map(([a,b])=>[x+tx*a-nx*b,z+tz*a-nz*b]);if(!cs.every(([qx,qz])=>clearOf(qx,qz,1.6,R2))||!okLand(x,z,w,dd))continue;
    const rr=Math.min(w,dd)/2;if(placed.some(([qx,qz,qr])=>Math.hypot(qx-x,qz-z)<(qr+rr)*.92))continue;placed.push([x,z,rr]);house(x,z,[tx,tz],[-nx,-nz],w,dd,flmin+((R()*(flvar+1))|0),far)}}
  const okLand=(x,z,w,d)=>{if(Math.abs(x)>215||z>58)return false;const r=Math.hypot(x-C[0],z-C[1]),a=((Math.atan2(z-C[1],x-C[0])/RAD)+360)%360;
   if(r<RIM+5+d/2&&a>A0-7&&a<A1+7&&z<C[1]+4)return false;if(a>290&&a<317&&r>TOPR+4&&r<RINGS[1]-2)return false;if(Math.abs(x)<R0+10&&z>C[1]-R0-8)return false;return true};
  row(ROADS[0].pts,ROADS[0],-1,11,3,2,false);
  RINGS.forEach((r,k)=>{const Rr=ROADS[3+k];row(Rr.pts,Rr,1,11,3,2,r>200);row(Rr.pts,Rr,-1,11,3,2,r>200)});
  ROADS.filter(q=>q.name==='Rua da Encosta').forEach(q=>{row(q.pts,q,1,10.5,3,1,false);row(q.pts,q,-1,10.5,3,1,false)});
  ROADS.filter(q=>q.name==='Rua da Bica do Mercado').forEach(q=>{row(q.pts,q,1,11,4,1,false);row(q.pts,q,-1,11,4,1,false)});
  ROADS.filter(q=>q.name==='Calçadinha').forEach(q=>{const west=q.pts[0][0]<0;row(q.pts,q,west?-1:1,10.5,3,1,false)});
  /* the riverfront row, set back 3 m behind the avenue's pavement */
  for(const sx of[-1,1]){let x=sx*46;while(Math.abs(x)<205){const w=6.2+R()*3.4,xc=x+sx*w/2;x+=sx*w;if(!clearOf(xc,52,7)||placed.some(([qx,qz,qr])=>Math.hypot(qx-xc,qz-52.6)<(qr+3)*.92))continue;placed.push([xc,52.6,3]);house(xc,52.6,[1,0],[0,1],w,12,4+((R()*3)|0),false)}}
  const dbl=(A,U)=>{const n=A.length/9;for(let i=0;i<n;i++){const b=i*9;A.push(A[b+6],A[b+7],A[b+8],A[b+3],A[b+4],A[b+5],A[b],A[b+1],A[b+2]);const c=i*6;U.push(U[c+4],U[c+5],U[c+2],U[c+3],U[c],U[c+1])}};dbl(roof,ruv);dbl(slate,suv);dbl(gab,guv);
  const rg=new T.BufferGeometry();rg.setAttribute('position',new T.Float32BufferAttribute(roof,3));rg.setAttribute('uv',new T.Float32BufferAttribute(ruv,2));rg.computeVertexNormals();mesh(ctx,rg,'tile',{edge:false});
  const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(slate,3));sg.setAttribute('uv',new T.Float32BufferAttribute(suv,2));sg.computeVertexNormals();mesh(ctx,sg,'roof',{edge:false});
  const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(gab,3));gg.setAttribute('uv',new T.Float32BufferAttribute(guv,2));gg.computeVertexNormals();mesh(ctx,gg,'stucco',{edge:false,use:String(0xe2d6bf)});
  /* trees only where there is room: the church square, the miradouro avenue, courtyards */
  for(let r=TOPR+10;r<RINGS[2]+14;r+=14){for(const s2 of[-1,1]){const [x,z]=rp(AX,r);asset('tree_stonepine',x+s2*3.4,30.2,z,R()*6,.85,0x4f6b3a)}}
  RINGS.slice(0,2).forEach((r,k)=>{for(let a=RADS[0]+4;a<RADS[RADS.length-1];a+=7){const rc=r+21;const [x,z]=rp(a,rc);if(R()<.5&&clearOf(x,z,4)&&okLand(x,z,2,2))asset(R()<.5?'tree_cypress':'tree_lime',x,M.hf(x,z),z,R()*6,.9,0x5f7f3e)}});
  prism(G1,'lioz',[...arc(211.5,294.2,312.8,20),...arc(182.5,312.8,294.2,20)],29.9,30.1,{edge:false});ZQ('Largo da Igreja',...rp(304,184),16,8);
  /* a white domed church on the plateau, east */
  const [cx,cz]=rp(304,196),y=M.hf(cx,cz);box(ctx,'lioz',cx,y+7,cz,26,16,26);box(ctx,'lioz',cx,y+15.4,cz,27,.8,27,{edge:false});
  for(const [dx,dz] of[[-11,-11],[11,-11],[-11,11],[11,11]]){box(ctx,'lioz',cx+dx,y+19,cz+dz,5,7,5);box(ctx,'lioz',cx+dx,y+22.8,cz+dz,5.6,.6,5.6,{edge:false})}
  for(let k=0;k<4;k++)for(let j2=0;j2<3;j2++){const ox=[0,13.05,0,-13.05][k],oz=[13.05,0,-13.05,0][k],u=(j2-1)*6;inst(ctx,'win',cx+ox+(oz?u:0),y+9.5,cz+oz+(ox?u:0),oz?1.6:.1,4.2,ox?1.6:.1,0)}
  const dr=new T.CylinderGeometry(8,8,7,40);const d1=mesh(ctx,dr,'lioz');d1.position.set(cx,y+19.3,cz);for(let k=0;k<16;k++){const a=k/16*Math.PI*2;inst(ctx,'win',cx+Math.cos(a)*8.05,y+19.6,cz+Math.sin(a)*8.05,.1,3,1.1,-a)}
  const dm=new T.SphereGeometry(8.3,40,18,0,Math.PI*2,0,Math.PI/2);const d2=mesh(ctx,dm,'lioz',{edge:false});d2.position.set(cx,y+22.8,cz);
  const ln=new T.CylinderGeometry(1.4,1.4,3,16);const d3=mesh(ctx,ln,'lioz');d3.position.set(cx,y+32.4,cz);const lc=new T.ConeGeometry(1.7,1.6,16);const d4=mesh(ctx,lc,'lioz',{edge:false});d4.position.set(cx,y+34.7,cz);box(ctx,'steel',cx,y+36.2,cz,.15,1.6,.15,{edge:false});box(ctx,'steel',cx,y+36.4,cz,.8,.12,.12,{edge:false});
 }
 /* ================= floors and footprints ================= */
 const names=USES.map((u,n)=>`Terrace ${n} · ${u}`).concat(['Top · the miradouro']);
 L.forEach((g,i)=>{const y=Yn(i),area=rooms[i].reduce((s,r)=>s+r.ar,0);g.userData.info={t:names[i],s:`+${(y-B).toFixed(0)} m · ${area} m²`};
  g.userData.fl={name:names[i].split(' · ')[0],lv:i,y:y-B,area,rooms:rooms[i],fg:g}});M.floorList.push(...L);
 for(let n=0;n<N;n++){const poly=[...arc(Rn(n+1),A0,A1,40),...arc(Rn(n),A1,A0,40)],ar=rooms[n].reduce((s,r)=>s+r.ar,0),[x,z]=rp(250,Rn(n)+9);
  M.fps.push({name:`Terrace ${n} · ${USES[n].toLowerCase()}`,x,z,w:18,d:18,ry:0,floors:1,top:Yn(n+1),lvTop:n,kind:'vol',label:false,use:'retail',y0:Yn(n),poly,area:ar})}
 ZQ('The praça · Saturday feira',0,52,52,22);ZQ('Av. Infante D. Henrique · tram 15',0,72,240,15);ZQ('Rio Tejo',0,130,300,60);
 M.R1=124;M.cy=10};
return function(p,R){M=K.M;gen(p,R);};
});
