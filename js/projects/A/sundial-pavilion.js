/* Debnath Studio · Sundial Pavilion (sundial-pavilion) · project model, redesigned from the concept sketches (sketches/sundial-pavilion-c1..c4.jpg).
   Fælledparken, Copenhagen, 55.7° N. Three sundials at the corners of a triangle on the great lawn, 100 m a side, joined by three
   covered walks: B · the oculus ring (north), a 32 m reciprocal timber roof whose one hole of light walks a floor of hour lines and date
   curves; A · the slit roof (east), the café, whose ridge slit draws a line of sun across brass hour bars; C · the hour gates (south),
   thirteen deep timber gates round a stone disc, each aimed at the sun at its hour with roof louvres set to its height.
   Each walk has a slit on its centre line and lights its brass line once a day: the morning walk at 09:16, the meridian walk at 12:00,
   the afternoon walk at 14:44 (midsummer, solar time). The model's sun is the true sun for Copenhagen on 21 June.
   Everything is bolted and demountable. Geometry is shared with the sketches (tools/concept-sketch/sundial-pavilion). x east, z south, y up. */
Studio.register('sundial-pavilion',function(K){'use strict';
const {box,mesh,inst,asset,T,ZQ}=K;
let M,R;
const D2R=Math.PI/180,V=(x,y,z)=>new T.Vector3(x,y,z),PA=(r,a)=>[r*Math.cos(a*D2R),r*Math.sin(a*D2R)];
const LAT=55.7;
const SUN=(h,dec=23.44)=>{const r=D2R,H=(h-12)*15*r,L=LAT*r,D=dec*r;const alt=Math.asin(Math.sin(L)*Math.sin(D)+Math.cos(L)*Math.cos(D)*Math.cos(H));
 const az=Math.atan2(Math.sin(H),Math.cos(H)*Math.sin(L)-Math.tan(D)*Math.cos(L));return{alt:alt/r,az:az/r}};
const SDIR=(h,dec)=>{const s=SUN(h,dec),a=s.az*D2R,e=s.alt*D2R;return[-Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e),s]};   /* toward the sun */
const RING={x:0,z:-50,R:15,DR:16.2,H:4.4,ri:4.6,n:24,oc:[2.5,-1.5],YT:6.25},BOX={x:86.6,z:0,W:10,D:6,H:4.6,SL:.15},GATES={x:0,z:50,r0:9,r1:15,disc:5},WK={w:3.6,H:3.4,SL:.15};
const WALKS=[{n:'The meridian walk',t:'12:00',a:[0,-34],b:[0,45]},{n:'The morning walk',t:'09:16',a:[14,-41.9],b:[74.5,-7]},{n:'The afternoon walk',t:'14:44',a:[74.5,7],b:[4.33,47.5]}];
const CEN=[28.87,0],DECK=.45,BRASS=0xc9a45a;
const TRY=a=>Math.atan2(-Math.cos(a*D2R),-Math.sin(a*D2R));
/* ---------- merged-geometry builders (shared with the other models) ---------- */
function Geo(){return{p:[],u:[],i:[]}}
function quad(g,a,b,c,d,out){const n=g.p.length/3;for(const q of[a,b,c,d]){g.p.push(q.x,q.y,q.z)}g.u.push(0,0,1,0,1,1,0,1);
 const e1=V().subVectors(b,a),e2=V().subVectors(d,a),nn=V().crossVectors(e1,e2);if(out&&nn.dot(out)<0)g.i.push(n,n+3,n+2,n,n+2,n+1);else g.i.push(n,n+1,n+2,n,n+2,n+3)}
function beam(g,A,B,up,w,h){const t=V().subVectors(B,A),L=t.length();if(L<1e-3)return;t.normalize();const n=V().copy(up).addScaledVector(t,-up.dot(t)).normalize(),b=V().crossVectors(t,n).normalize();
 const c=(P,sb,sn)=>V().copy(P).addScaledVector(b,sb*w/2).addScaledVector(n,sn*h/2);const a00=c(A,-1,-1),a10=c(A,1,-1),a11=c(A,1,1),a01=c(A,-1,1),b00=c(B,-1,-1),b10=c(B,1,-1),b11=c(B,1,1),b01=c(B,-1,1);
 const nb=V().copy(b).negate(),nn=V().copy(n).negate(),nt=V().copy(t).negate();
 quad(g,a10,b10,b11,a11,b);quad(g,a00,a01,b01,b00,nb);quad(g,a01,a11,b11,b01,n);quad(g,a00,b00,b10,a10,nn);quad(g,a00,a10,a11,a01,nt);quad(g,b00,b01,b11,b10,t)}
function emit(parent,g,role,o={}){if(!g.i.length)return null;const G2=new T.BufferGeometry();G2.setAttribute('position',new T.Float32BufferAttribute(g.p,3));G2.setAttribute('uv',new T.Float32BufferAttribute(g.u,2));G2.setIndex(g.i);G2.computeVertexNormals();return mesh(parent,G2,role,{edge:false,...o})}
function tri(g,a,b,c,o){const P=g.p,ax=P[3*a],ay=P[3*a+1],az=P[3*a+2],e1x=P[3*b]-ax,e1y=P[3*b+1]-ay,e1z=P[3*b+2]-az,e2x=P[3*c]-ax,e2y=P[3*c+1]-ay,e2z=P[3*c+2]-az;
 const nx=e1y*e2z-e1z*e2y,ny=e1z*e2x-e1x*e2z,nz=e1x*e2y-e1y*e2x;if(nx*o[0]+ny*o[1]+nz*o[2]<0)g.i.push(a,c,b);else g.i.push(a,b,c)}
function zlist(za,zb,radii){const s=new Set(),n=Math.max(1,Math.ceil((zb-za)/.4));for(let i=0;i<=n;i++)s.add(+(za+(zb-za)*i/n).toFixed(4));
 for(const r of radii)for(let d=-90;d<=90;d+=1){const z=r*Math.sin(d*D2R);if(z>za&&z<zb)s.add(+z.toFixed(4))}return[...s].sort((a,b)=>a-b)}
/* one band of the roof over the annulus r0..r1, between za and zb; height yf(z); both halves, faces toward orient */
function band(g,za,zb,r0,r1,yf,orient,nc=4){za=Math.max(za,-r1+1e-4);zb=Math.min(zb,r1-1e-4);if(zb-za<1e-4)return;const zs=zlist(za,zb,[r0,r1]),nr=zs.length-1;
 for(const s of[-1,1]){const base=g.p.length/3;for(const z of zs){const a=Math.sqrt(Math.max(0,r0*r0-z*z)),b=Math.sqrt(Math.max(0,r1*r1-z*z)),y=yf(z);for(let j=0;j<=nc;j++){g.p.push(s*(a+(b-a)*j/nc),y,z);g.u.push(0,0)}}
  for(let i=0;i<nr;i++)for(let j=0;j<nc;j++){const A=base+i*(nc+1)+j,B=A+nc+1;tri(g,A,B,B+1,orient);tri(g,A,B+1,A+1,orient)}}}
/* a vertical band round the circle r from y0 up to the roof line (+dy), sampled at every tooth break */
function fascia(g,r,y0,dy,outward,yb){const as=[];for(let a=0;a<360;a+=1)as.push(a);for(let k=0;k<=NT;k++)for(const zb of[tz(k),tz(k)+GL]){if(Math.abs(zb)>=r)continue;const f=Math.asin(zb/r)/D2R;as.push(nA(f),nA(180-f))}
 const L=[...new Set(as.map(a=>+a.toFixed(5)))].sort((a,b)=>a-b);L.push(L[0]+360);
 for(let i=0;i<L.length-1;i++){const [xa,za]=PA(r,L[i]),[xb,zb]=PA(r,L[i+1]),am=(L[i]+L[i+1])/2,[ox,oz]=PA(outward?1:-1,am);
  const ya=yb?roofY(za)+yb:y0,ybb=yb?roofY(zb)+yb:y0;quad(g,V(xa,ya,za),V(xb,ybb,zb),V(xb,roofY(zb)+dy,zb),V(xa,roofY(za)+dy,za),V(ox,0,oz))}}
function prism(parent,role,pts,y0,y1,o={}){const sh=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z)));(o.holes||[]).forEach(hp=>sh.holes.push(new T.Path(hp.map(([x,z])=>new T.Vector2(x,-z)))));
 const g=new T.ExtrudeGeometry(sh,{depth:y1-y0,bevelEnabled:false,curveSegments:12});g.rotateX(-Math.PI/2);const m=mesh(parent,g,role,{edge:o.edge!==false,use:o.use});m.position.y=y0;return m}
function secPts(r0,r1,a0,a1,cx=0,cz=0,st=1){const n=Math.max(2,Math.ceil((a1-a0)/st)),o=[],q=[];for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*D2R;o.push([cx+r1*Math.cos(a),cz+r1*Math.sin(a)]);if(r0>0)q.push([cx+r0*Math.cos(a),cz+r0*Math.sin(a)])}return r0>0?[...o,...q.reverse()]:[...o,[cx,cz]]}
function ring(parent,role,r0,r1,a0,a1,y0,y1,o={}){const out=[];let a=a0;while(a<a1-1e-6){const b=Math.min(a1,a+120);out.push(prism(parent,role,secPts(r0,r1,a,b,o.cx||0,o.cz||0,o.st||1),y0,y1,o));a=b}return out}
/* a closed strip along a polyline [x,z], width w, from y0 to y1 */
function strip(parent,role,pts,w,y0,y1,o={}){const g=Geo(),n=pts.length,L=[],Rr=[];for(let i=0;i<n;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)],tx=b[0]-a[0],tz2=b[1]-a[1],l=Math.hypot(tx,tz2)||1,nx=-tz2/l,nz=tx/l;
  L.push([pts[i][0]+nx*w/2,pts[i][1]+nz*w/2]);Rr.push([pts[i][0]-nx*w/2,pts[i][1]-nz*w/2])}
 for(let i=0;i<n-1;i++){const l0=L[i],l1=L[i+1],r0=Rr[i],r1=Rr[i+1];quad(g,V(l0[0],y1,l0[1]),V(l1[0],y1,l1[1]),V(r1[0],y1,r1[1]),V(r0[0],y1,r0[1]),V(0,1,0));
  const ol=V(l0[0]-r0[0],0,l0[1]-r0[1]);quad(g,V(l0[0],y0,l0[1]),V(l1[0],y0,l1[1]),V(l1[0],y1,l1[1]),V(l0[0],y1,l0[1]),ol);quad(g,V(r0[0],y0,r0[1]),V(r1[0],y0,r1[1]),V(r1[0],y1,r1[1]),V(r0[0],y1,r0[1]),ol.clone().negate())}
 for(const [i,j] of[[0,1],[n-1,n-2]]){const d=V(pts[i][0]-pts[j][0],0,pts[i][1]-pts[j][1]);quad(g,V(L[i][0],y0,L[i][1]),V(Rr[i][0],y0,Rr[i][1]),V(Rr[i][0],y1,Rr[i][1]),V(L[i][0],y1,L[i][1]),d)}
 return emit(parent,g,role,o)}
const skin=m=>{if(m){if(Array.isArray(m)){m.forEach(skin);return m}m.userData.skin=1;M.skins.push(m)}return m};
const DIG={'0':['111','101','101','101','111'],'1':['010','110','010','010','111'],'2':['111','001','111','100','111'],'3':['111','001','111','001','111'],'4':['101','101','111','001','001'],'5':['111','100','111','001','111'],'6':['111','100','111','101','111'],'7':['111','001','010','010','010'],'8':['111','101','111','101','111'],'9':['111','101','111','001','111'],':':['0','1','0','1','0']};
/* brass numerals on a horizontal floor (ry turns them) or upright on a face (up=true) */
function numerals(parent,str,x,y,z,ry,px,up,col=BRASS){let W=0;for(const ch of str)W+=(DIG[ch][0].length+1)*px;let u=-W/2;const c=Math.cos(ry),s=Math.sin(ry);
 for(const ch of str){const g=DIG[ch];for(let r=0;r<5;r++)for(let k=0;k<g[r].length;k++)if(g[r][k]==='1'){const lx=u+k*px,lz=up?0:(r-2)*px,ly=up?(2-r)*px:0;inst(parent,up?'stucco':'paint',x+lx*c+lz*s,y+ly,z-lx*s+lz*c,px*.9,up?px*.9:.02,up?.05:px*.9,ry,col)}u+=(g[0].length+1)*px}}
const people=(n,x,z,w,d,y=0,ok,kinds)=>{const N=kinds||['man_walk','woman_walk','man_stand','woman_stand','woman_walk_bag','man_walk_backpack','man_phone','woman_phone','child_walk','child_stand','woman_walk_2','man_walk_2'],C=[0x2b2f36,0x5b6b78,0x8a3a2a,0xd9d4cb,0x3f5e3c,0x6d655a,0xc4532f,0x2f5f8d,0xe8b24a];let k=0,t=0;
 while(k<n&&t<n*12){t++;const px=x+(R()-.5)*w,pz=z+(R()-.5)*d;if(ok&&!ok(px,pz))continue;asset(N[(R()*N.length)|0],px,y,pz,R()*6.283,1,C[(R()*C.length)|0]);k++}};
const gen=()=>{
 K.ground();
 const G0=M.L.ground,LD=M.L.land,CX=M.L.context;
 const L0=new T.Group();L0.userData.level=0;M.L.building.add(L0);M.floors.push(L0);
 const L1=new T.Group();L1.userData.level=1;M.L.building.add(L1);M.floors.push(L1);
 M.sunFn=h=>{const d=SDIR(h);return d};
 /* =================== B · the oculus ring =================== */
 {const B=RING,cx=B.x,cz=B.z,yR=r=>B.H+(B.YT-.2-B.H)*(B.R+.6-r)/(B.R+.6-B.ri);
  /* deck on adjustable pedestals, a step all round */
  ring(L0,'timber',0,B.DR,0,360,.12,DECK,{cx,cz});ring(L0,'timber',B.DR,B.DR+.9,0,360,.06,.22,{cx,cz,edge:false});
  for(let a=0;a<360;a+=7.5)for(const r of[3,7,11,15]){const [x,z]=PA(r,a+r*3);inst(L0,'concrete',cx+x,.06,cz+z,.36,.12,.36,0,0x9a958c)}
  /* the floor: hour lines and date curves in brass, projected from the oculus for 55.7° N */
  {const ox=cx+B.oc[0],oz=cz+B.oc[1],hh=B.YT-DECK,spot=(h,dec)=>{const d=SDIR(h,dec);if(d[1]<.1)return null;return[ox-d[0]/d[1]*hh,oz-d[2]/d[1]*hh]};
   const lineTo=(pts,w)=>{for(let i=0;i<pts.length-1;i++){const [x0,z0]=pts[i],[x1,z1]=pts[i+1],L=Math.hypot(x1-x0,z1-z0);if(L<.01)continue;inst(L0,'paint',(x0+x1)/2,DECK+.015,(z0+z1)/2,w,.02,L+.02,Math.atan2(x1-x0,z1-z0),BRASS)}};
   const inR=p=>p&&Math.hypot(p[0]-cx,p[1]-cz)<B.R-.8;
   for(let h=7;h<=18;h++){const pts=[];for(let d=-23.44;d<=23.45;d+=2.13){const q=spot(h,d);if(inR(q))pts.push(q)}if(pts.length>1){lineTo(pts,.05);const e=pts[pts.length-1];numerals(L0,String(h),e[0],DECK+.02,e[1]+(e[1]>oz?.6:-.6),0,.09,false)}}
   for(const d of[-23.44,-11.47,0,11.47,20.15,23.44]){const pts=[];for(let h=6;h<=19;h+=.1){const q=spot(h,d);if(inR(q))pts.push(q)}if(pts.length>1)lineTo(pts,d===0||Math.abs(d)>23?.07:.035)}
   const n0=spot(12,23.44);inst(L0,'paint',cx+B.oc[0],DECK+.016,cz,.1,.02,2*B.R-2,0,BRASS);                   /* the meridian across the floor */
   ring(L0,'stone',0,1.1,0,360,DECK,DECK+.02,{cx:ox,cz:oz,edge:false});ring(L0,'paint',.9,1,0,360,DECK+.02,DECK+.03,{cx:ox,cz:oz,use:BRASS,edge:false});   /* a bronze drain under the open oculus */
   ZQ('The floor · hour lines and the year',cx+2,cz+4,16,14,'07–18 h',1)}
  /* 24 glulam columns; between some of them, curtains for concerts */
  for(let i=0;i<B.n;i++){const a=i/B.n*360,[x,z]=PA(B.R,a);box(L0,'timber',cx+x,(DECK+B.H)/2,cz+z,.32,B.H-DECK,.32,{ry:-a*D2R});inst(L0,'steel',cx+x,DECK+.06,cz+z,.5,.12,.5,-a*D2R);inst(L0,'steel',cx+x,B.H-.08,cz+z,.42,.16,.42,-a*D2R)}
  for(const i of[16,17,18,19,20]){const a=(i+.5)/B.n*360,[x,z]=PA(B.R-.1,a);box(L0,'fabric',cx+x,(DECK+B.H)/2-.1,cz+z,2*B.R*Math.sin(Math.PI/B.n)-.4,B.H-DECK-.4,.06,{ry:TRY(a),edge:false})}
  /* the reciprocal frame: each beam runs from a column head to rest on the next beam */
  {const g=Geo(),up=V(0,1,0),O=i=>{const a=i/B.n*360,[x,z]=PA(B.R+.1,a);return V(cx+x,yR(B.R)-.42,cz+z)},I=i=>{const a=i/B.n*360+78,[x,z]=PA(B.ri,a);return V(cx+x,yR(B.ri)-.42,cz+z)};
   for(let i=0;i<B.n;i++){beam(g,O(i),I(i),up,.24,.62)}
   for(let i=0;i<B.n;i++){const a0=i/B.n*360,a1=(i+1)/B.n*360,[x0,z0]=PA(B.R+.1,a0),[x1,z1]=PA(B.R+.1,a1);beam(g,V(cx+x0,B.H+.02,cz+z0),V(cx+x1,B.H+.02,cz+z1),up,.3,.3)}   /* ring beam */
   for(let r=6;r<B.R;r+=1.6)for(let i=0;i<96;i++){const a0=i/96*360,a1=(i+1)/96*360,[x0,z0]=PA(r,a0),[x1,z1]=PA(r,a1);beam(g,V(cx+x0,yR(r)-.32,cz+z0),V(cx+x1,yR(r)-.32,cz+z1),up,.07,.14)}   /* purlins */
   emit(L1,g,'timber',{edge:true})}
  /* the roof: a shallow cone of timber cassettes under pre-weathered zinc, a timber disc in the middle with the oculus */
  {const top=Geo(),und=Geo(),nA=120,nR=8;const P=(r,a,dy)=>{const [x,z]=PA(r,a);return V(cx+x,yR(r)+dy,cz+z)};
   for(let i=0;i<nA;i++)for(let j=0;j<nR;j++){const a0=i/nA*360,a1=(i+1)/nA*360,r0=B.ri+(B.R+.6-B.ri)*j/nR,r1=B.ri+(B.R+.6-B.ri)*(j+1)/nR;
    quad(top,P(r0,a0,0),P(r1,a0,0),P(r1,a1,0),P(r0,a1,0),V(0,1,0));quad(und,P(r0,a0,-.22),P(r1,a0,-.22),P(r1,a1,-.22),P(r0,a1,-.22),V(0,-1,0))}
   emit(L1,top,'ftimber',{edge:true});emit(L1,und,'timber');
   {const cs=Geo();for(let i=0;i<B.n;i++){const a0=i/B.n*360,a1=a0+78,N=12;for(let k=0;k<N;k++){const t0=k/N,t1=(k+1)/N,pA=PA(B.R+.4,a0),pB=PA(B.ri+.2,a1),q=t=>[pA[0]+(pB[0]-pA[0])*t,pA[1]+(pB[1]-pA[1])*t],[x0,z0]=q(t0),[x1,z1]=q(t1);
    beam(cs,V(cx+x0,yR(Math.hypot(x0,z0))+.06,cz+z0),V(cx+x1,yR(Math.hypot(x1,z1))+.06,cz+z1),V(0,1,0),.34,.1)}}emit(L1,cs,'zinc',{edge:false})}
   const fas=Geo();for(let i=0;i<nA;i++){const a0=i/nA*360,a1=(i+1)/nA*360;quad(fas,P(B.R+.6,a0,-.26),P(B.R+.6,a1,-.26),P(B.R+.6,a1,.06),P(B.R+.6,a0,.06),V(Math.cos((a0+a1)/2*D2R),0,Math.sin((a0+a1)/2*D2R)))}emit(L1,fas,'timber',{edge:true});
   const hole=[];for(let i=0;i<24;i++){const a=i/24*6.283;hole.push([cx+B.oc[0]+.6*Math.cos(a),cz+B.oc[1]+.6*Math.sin(a)])}
   prism(L1,'timber',secPts(0,B.ri+.25,0,360,cx,cz,4).slice(0,-1),yR(B.ri)-.3,B.YT,{holes:[hole.reverse()]});prism(L1,'ftimber',secPts(0,B.ri+.3,0,360,cx,cz,4).slice(0,-1),B.YT,B.YT+.06,{holes:[hole.slice().reverse()]});
   ring(L1,'paint',.6,.72,0,360,B.YT+.06,B.YT+.1,{cx:cx+B.oc[0],cz:cz+B.oc[1],use:BRASS,edge:false})}
  /* a stage to the north, rows of chairs, a light bar */
  box(L0,'timber',cx,DECK+.3,cz-10.2,9,.6,4,{});for(let k=0;k<4;k++)box(L0,'timber',cx-3+k*2,DECK+.15,cz-7.95,1.6,.3,.5,{edge:false});
  box(L0,'core',cx-3.6,DECK+1.6,cz-11.5,.8,1.4,.7);box(L0,'core',cx+3.6,DECK+1.6,cz-11.5,.8,1.4,.7);
  for(let row=0;row<9;row++)for(let k=-8;k<=8;k++){const x=cx+k*.62,z=cz-5.4+row*1.0;if(Math.hypot(x-cx,z-cz)>B.R-1.2||Math.abs(k)<1)continue;inst(L0,'timber',x,DECK+.45,z,.46,.05,.44,0,0x6d4a2e);inst(L0,'timber',x,DECK+.72,z+.21,.46,.5,.04,0,0x6d4a2e);inst(L0,'steel',x,DECK+.22,z,.04,.44,.04)}
  box(L1,'steel',cx,yR(9)-.9,cz-8,10,.12,.12,{edge:false});for(let k=0;k<8;k++)inst(L1,'lamp',cx-4.2+k*1.2,yR(9)-1.05,cz-8,.2,.25,.2);
  people(60,cx,cz-1,22,10,DECK,(x,z)=>Math.hypot(x-cx,z-cz)<B.R-1.5,['man_sit','woman_sit','man_sit','woman_sit','child_stand']);people(30,cx,cz,30,30,DECK,(x,z)=>{const r=Math.hypot(x-cx,z-cz);return r<B.R-.8&&r>9});
  ZQ('B · The oculus ring · events, 300',cx,cz,2*B.R,2*B.R)}
 /* =================== A · the slit roof · café and workshop =================== */
 {const A=BOX,cx=A.x,cz=A.z,W=A.W,D=A.D,H=A.H,SL=A.SL,yRoof=x=>H+.32*(1-(Math.abs(x)-SL)/(W+.6-SL));
  box(L0,'timber',cx,(.12+DECK)/2,cz,2*W+2,DECK-.12,2*D+2);for(let x=-W;x<=W;x+=2)for(const z of[-D,0,D])inst(L0,'concrete',cx+x,.06,cz+z,.36,.12,.36,0,0x9a958c);
  /* 9 portal frames each side of the slit; ridge beams by the slit; tie rods across it */
  {const g=Geo(),up=V(0,1,0);
   for(let i=0;i<=8;i++){const x=-W+i*2.5;for(const z of[-D,D])box(L0,'timber',cx+x,(DECK+H)/2,cz+z,.24,H-DECK,.24,{edge:true});
}
   for(const sd of[-1,1]){beam(g,V(cx+sd*(SL+.12),yRoof(SL+.12)-.3,cz-D-.6),V(cx+sd*(SL+.12),yRoof(SL+.12)-.3,cz+D+.6),up,.2,.42);
    for(const z of[-D,D])beam(g,V(cx+sd*(W+.6),yRoof(W+.6)-.3,cz+z),V(cx+sd*(SL+.12),yRoof(SL+.12)-.3,cz+z),up,.24,.42);
    for(let z=-D+1.5;z<D;z+=1.5)beam(g,V(cx+sd*(W+.5),yRoof(W+.5)-.25,cz+z),V(cx+sd*(SL+.2),yRoof(SL+.2)-.25,cz+z),up,.1,.26);
    beam(g,V(cx+sd*W,H-.3,cz-D-.6),V(cx+sd*W,H-.3,cz+D+.6),up,.24,.42)}
   for(const z of[-D,D])beam(g,V(cx-W-.6,H-.3,cz+z),V(cx+W+.6,H-.3,cz+z),up,.24,.42);
   for(let z=-D;z<=D;z+=3)beam(g,V(cx-SL-.2,yRoof(SL)+.02,cz+z),V(cx+SL+.2,yRoof(SL)+.02,cz+z),up,.03,.03);
   emit(L1,g,'timber',{edge:true})}
  for(const sd of[-1,1]){const xa=sd*SL,xb=sd*(W+.6),w=Math.abs(xb-xa),ang=Math.atan2(yRoof(SL)-yRoof(W+.6),w);const rb=box(L1,'timber',cx+(xa+xb)/2,(yRoof(SL)+yRoof(W+.6))/2,cz,w,.12,2*D+1.2,{});rb.rotation.z=-sd*ang;
   const zb=box(L1,'ftimber',cx+(xa+xb)/2,(yRoof(SL)+yRoof(W+.6))/2+.08,cz,w,.04,2*D+1.24,{edge:false});zb.rotation.z=-sd*ang}
  /* the kiosk: a glass box with a timber counter; the workshop at the east end */
  {const kx=cx-5.5,kz=cz-1,kw=7,kd=4.4;box(L0,'timber',kx,DECK+1.05,kz+kd/2-.3,kw,1.05,.6);box(L0,'stucco',kx,DECK+1.6,kz+kd/2-.3,kw+.1,.06,.7,{use:0x3f5e3c});
   for(const [x,z,w,d] of[[0,-kd/2,kw,.06],[-kw/2,0,.06,kd],[kw/2,0,.06,kd]])skin(box(L0,'glass',kx+x,DECK+1.5,kz+z,w,3,d,{edge:false}));for(let x=-kw/2;x<=kw/2;x+=1.2)inst(L0,'timber',kx+x,DECK+1.5,kz-kd/2,.08,3,.12);
   box(L0,'timber',kx,DECK+3.05,kz,kw+.2,.12,kd+.2);box(L0,'core',kx-2.2,DECK+1.25,kz-1.5,1.2,.5,.6);box(L0,'steel',kx+1,DECK+1.9,kz+kd/2-.3,.6,.45,.45);box(L0,'stucco',kx,DECK+2.45,kz-kd/2+.06,3,.8,.04,{use:0x2b2f36});
   for(let i=0;i<6;i++)asset('cafe_set',cx-8+i*2.8+(i>2?4:0),DECK,cz+3.8+(i%2)*.8,R()*3,1,0xb37b4a,L0);for(let i=0;i<3;i++)asset('cafe_set',cx+2+i*2.6,DECK,cz-3.4,R()*3,1,0xb37b4a,L0);
   for(let i=0;i<3;i++){box(L0,'timber',cx+7.6,DECK+.85,cz-4+i*2.4,1.6,.08,2,{});box(L0,'steel',cx+7.6,DECK+.42,cz-4+i*2.4,1.4,.84,.06,{edge:false})}box(L0,'timber',cx+W-.2,DECK+1.8,cz,.08,2.2,6,{});for(let k=0;k<20;k++)inst(L0,'steel',cx+W-.3,DECK+1+R()*1.6,cz-2.8+R()*5.6,.04,.3+R()*.4,.04);
   people(16,cx-3,cz+3.6,14,2.4,DECK,null,['man_sit','woman_sit']);people(14,cx,cz,18,10,DECK)}
  /* brass hour bars: the slit's line of sun lands on them on midsummer; numerals at the south end */
  for(let h=7;h<=17;h++){const d=SDIR(h);const x=-d[0]/d[1]*(yRoof(SL)-DECK);if(Math.abs(x)>W-.3)continue;inst(L0,'paint',cx+x,DECK+.015,cz,.06,.02,2*D-.6,0,BRASS);numerals(L0,String(h),cx+x,DECK+.02,cz+D-.1,0,.07,false)}
  ZQ('A · The slit roof · café and workshop',cx,cz,2*W,2*D)}
 /* =================== C · the hour gates =================== */
 {const C=GATES,cx=C.x,cz=C.z;
  ring(G0,'sand',C.disc,C.r1+2,0,360,-.03,.06,{cx,cz,edge:false});
  ring(L0,'stone',0,C.disc,0,360,0,.3,{cx,cz});ring(L0,'lioz',C.disc-.5,C.disc,0,360,.3,.32,{cx,cz,edge:false});for(let r=1.2;r<C.disc-.5;r+=1.2)ring(L0,'paint',r-.02,r+.02,0,360,.3,.305,{cx,cz,use:0x8a8378,edge:false});
  inst(L0,'paint',cx,.306,cz-2.2,.08,.012,4.4,0,BRASS);box(L0,'steel',cx,.6,cz,.5,.6,.5);box(L0,'paint',cx,.905,cz,.36,.01,.36,{use:BRASS});
  for(let h=7;h<=19;h++){const s=SUN(h),d=SDIR(h),dir=[d[0]/Math.hypot(d[0],d[2]),d[2]/Math.hypot(d[0],d[2])],ry=Math.atan2(dir[0],dir[1]),gH=3.4+s.alt*.07,rm=(C.r0+C.r1)/2,len=C.r1-C.r0,hw=1.6;
   const g=new T.Group();g.position.set(cx+dir[0]*rm,0,cz+dir[1]*rm);g.rotation.y=ry;L0.add(g);
   box(g,'sand',0,.07,0,2*hw-.2,.04,len,{edge:false});
   for(const sx of[-1,1]){box(g,'timber',sx*(hw+.09),gH/2,0,.18,gH,len);for(let z=-len/2+.2;z<len/2;z+=.4)inst(g,'timber',sx*(hw+.19),gH/2,z,.03,gH-.2,.06,0,0x8a6a4a);inst(g,'concrete',sx*(hw+.09),.04,0,.5,.08,len+.2,0,0x9a958c)}
   box(g,'timber',0,gH+.1,-len/2+.15,2*hw+.4,.2,.3);box(g,'timber',0,gH+.1,len/2-.15,2*hw+.4,.2,.3);for(const sx of[-1,1])box(g,'timber',sx*(hw+.09),gH+.1,0,.3,.2,len,{edge:false});
   const al=s.alt*D2R;for(let z=-len/2+.4;z<len/2-.2;z+=.45)inst(g,'timber',0,gH-.12,z,2*hw,.035,.42,0,null,-al);                                     /* louvres set to the sun's height at this hour */
   box(g,'timber',hw-.3,.45,1,.4,.06,3.4,{});box(g,'steel',hw-.3,.22,-.4,.3,.44,.05,{edge:false});box(g,'steel',hw-.3,.22,2.4,.3,.44,.05,{edge:false});
   numerals(g,String(h),0,gH-.45,-len/2-.02,Math.PI,.12,true);numerals(L0,String(h),cx+dir[0]*(C.disc-.9),.306,cz+dir[1]*(C.disc-.9),ry+Math.PI,.09,false)}
  people(26,cx,cz,30,30,.06,(x,z)=>{const r=Math.hypot(x-cx,z-cz);return r<C.disc-.6||(r>C.r0+.4&&r<C.r1-.4&&z>cz-6)});
  ZQ('C · The hour gates · 13 gates round a stone disc',cx,cz+6,30,22)}
 /* =================== the three walks =================== */
 for(const wk of WALKS){const [ax,az]=wk.a,[bx,bz]=wk.b,Lw=Math.hypot(bx-ax,bz-az),ry=Math.atan2(bx-ax,bz-az),hw=WK.w/2,yR=v=>WK.H+.22*(1-(Math.abs(v)-WK.SL)/(hw+.6-WK.SL));
  const g=new T.Group();g.position.set(ax,0,az);g.rotation.y=ry;L0.add(g);const r1=new T.Group();r1.position.set(ax,0,az);r1.rotation.y=ry;L1.add(r1);
  box(g,'timber',0,.2,Lw/2,WK.w+.6,.2,Lw);inst(g,'paint',0,.315,Lw/2,.08,.02,Lw-.4,0,BRASS);
  for(let z=1.5;z<Lw;z+=3)for(const sx of[-1,1]){box(g,'timber',sx*hw,(.3+WK.H)/2,z,.2,WK.H-.3,.2,{edge:true});inst(g,'steel',sx*hw,.34,z,.34,.08,.34)}
  {const gg=Geo(),up=V(0,1,0);for(const sx of[-1,1]){beam(gg,V(sx*hw,WK.H-.14,0),V(sx*hw,WK.H-.14,Lw),up,.2,.3);beam(gg,V(sx*(WK.SL+.1),yR(WK.SL+.1)-.18,0),V(sx*(WK.SL+.1),yR(WK.SL+.1)-.18,Lw),up,.16,.3)}
   for(let z=1.5;z<Lw;z+=3)for(const sx of[-1,1])beam(gg,V(sx*hw,WK.H-.14,z),V(sx*(WK.SL+.1),yR(WK.SL+.1)-.18,z),up,.14,.24);emit(r1,gg,'timber',{edge:true})}
  for(const sx of[-1,1]){const xa=sx*WK.SL,xb=sx*(hw+.6),w=Math.abs(xb-xa),ang=Math.atan2(yR(WK.SL)-yR(hw+.6),w);const rb=box(r1,'timber',(xa+xb)/2,(yR(WK.SL)+yR(hw+.6))/2,Lw/2,w,.1,Lw,{});rb.rotation.z=-sx*ang;const zb=box(r1,'ftimber',(xa+xb)/2,(yR(WK.SL)+yR(hw+.6))/2+.07,Lw/2,w,.03,Lw+.04,{edge:false});zb.rotation.z=-sx*ang}
  for(let z=6;z<Lw-3;z+=9){const sx=((z/9)|0)%2?1:-1;box(g,'timber',sx*(hw-.45),.75,z,.5,.08,2.4,{});inst(g,'steel',sx*(hw-.45),.52,z-1,.42,.42,.06);inst(g,'steel',sx*(hw-.45),.52,z+1,.42,.42,.06)}
  for(let z=4.5;z<Lw;z+=12)inst(r1,'lamp',0,WK.H-.32,z,.18,.12,.9);
  numerals(g,wk.t,hw-.9,.32,2.2,Math.PI,.08,false);
  {let k=0;while(k<Math.round(Lw/6)){const z=1+R()*(Lw-2),x=(R()-.5)*(WK.w-.8),c=Math.cos(ry),s=Math.sin(ry);asset(['man_walk','woman_walk','child_walk','woman_walk_bag','man_walk_backpack'][(R()*5)|0],ax+x*c+z*s,.3,az-x*s+z*c,ry+(R()<.5?0:Math.PI),1,[0x2b2f36,0x5b6b78,0x8a3a2a,0xd9d4cb,0x3f5e3c][(R()*5)|0]);k++}}
}
 /* =================== the meadow, the compass stone, the park =================== */
 {const tri=[[8.5,-30],[66,0],[8.5,30]];prism(G0,'field',tri,-.03,.05,{edge:false,use:0x9aad62});
  for(let i=0;i<90;i++){const u=R(),v=R()*(1-u),x=8.5+(66-8.5)*v*1+0*u,z=-30+60*u+(v*30-30*v*0);const px=tri[0][0]*(1-u-v)+tri[1][0]*v+tri[2][0]*u,pz=tri[0][1]*(1-u-v)+tri[1][1]*v+tri[2][1]*u;asset(R()<.5?'wildflowers':'grass_tuft',px,.05,pz,R()*6,.9,R()<.5?0xc9b0d0:0xe8d27a)}
  ring(G0,'stone',0,3,0,360,0,.2,{cx:CEN[0],cz:CEN[1]});for(const [w,d] of[[.08,5.6],[5.6,.08]])box(G0,'paint',CEN[0],.205,CEN[1],w,.012,d,{use:BRASS});ring(G0,'paint',2.4,2.5,0,360,.2,.21,{cx:CEN[0],cz:CEN[1],use:BRASS,edge:false});
  strip(G0,'path',[[CEN[0]-3,0],[2.2,0]],2.2,-.03,.055);strip(G0,'path',[[CEN[0]+2.5,-1.5],[60,-17]],2.2,-.03,.055);strip(G0,'path',[[CEN[0]+2.5,1.5],[60,17]],2.2,-.03,.055);
  for(let i=0;i<14;i++){const u=R()*.7+.1,v=R()*(1-u)*.8;const px=tri[0][0]*(1-u-v)+tri[1][0]*v+tri[2][0]*u,pz=tri[0][1]*(1-u-v)+tri[1][1]*v+tri[2][1]*u;if(Math.hypot(px-CEN[0],pz-CEN[1])<5)continue;box(G0,'fabric',px,.07,pz,1.6,.02,1.2,{use:0xffffff,edge:false,ry:R()*3});people(2,px,pz,1,1,.06,null,['man_sit','woman_sit'])}
  people(40,CEN[0],0,60,60,.05,(x,z)=>{const inT=x>9&&x<65&&Math.abs(z)<30*(1-(x-8.5)/57.5);return inT&&Math.hypot(x-CEN[0],z-CEN[1])>3.2})}
 /* the park: gravel paths, groves of lime and oak at the edges, benches, bins, lamps, many bikes */
 {const path=(pts,w)=>strip(G0,'path',pts,w,-.03,.055);
  path([[-150,-104],[-90,-84],[-40,-70],[-14,-62]],4);path([[-150,40],[-80,46],[-30,48],[-5,49]],4);path([[220,-104],[160,-60],[110,-24],[97,-5]],4);path([[230,110],[160,70],[110,30],[97,5]],4);
  path([[0,64],[10,110],[30,190]],4);path([[-14,-62],[-30,-104]],3);path([[14,-62],[40,-104]],3);
  const groves=[[-110,-60,8],[-120,20,7],[-80,110,6],[150,-40,7],[160,90,8],[60,140,6],[-30,150,5],[110,-80,5]];
  for(const [gx,gz,n] of groves)for(let i=0;i<n;i++)asset(R()<.6?'tree_lime':'tree_oak',gx+(R()-.5)*30,0,gz+(R()-.5)*24,R()*6,.85+R()*.3,0x5f7d3c);
  for(let x=-170;x<240;x+=12)asset('tree_lime',x,0,-100,R()*6,.9,0x5f7d3c);
  for(const [x,z,ry] of[[-12,-66,0],[22,-66,0],[100,-14,1.2],[100,14,-1.2],[12,66,3.1],[-14,62,3.1]]){asset('bench_timber',x,.05,z,ry,1,0xb37b4a);asset('bin_litter',x+1.6,.05,z,0,1,0x3f5e3c);asset('lamp_park',x-1.8,.05,z,0,1)}
  for(const [x,z,ry,n] of[[-14,-70,0,22],[104,-10,1.57,16],[14,68,0,18]])for(let i=0;i<n;i++){const c=Math.cos(ry),s=Math.sin(ry),u=-n*.35+i*.7;asset('bicycle',x+u*c,.05,z-u*s,ry+Math.PI/2+(R()-.5)*.2,1,[0x3d5a6e,0x2b2f36,0x8a3a2a,0xd9d4cb,0x3f7f6b,0xe8b24a][(R()*6)|0])}
  people(90,30,0,320,300,0,(x,z)=>{const nearB=Math.hypot(x-RING.x,z-RING.z)<RING.DR+2,nearC=Math.hypot(x-GATES.x,z-GATES.z)<GATES.r1+2,nearA=Math.abs(x-BOX.x)<13&&Math.abs(z)<9,inT=x>5&&x<68&&Math.abs(z)<32*(1-(x-5)/63);return z>-95&&!nearA&&!nearB&&!nearC&&!inT})}
 /* =================== Østerbro to the north: Blegdamsvej, perimeter blocks, cycle tracks =================== */
 const PAL=[['ybrick',null],['ybrick',null],['brick',null],['fbrick',null],['stucco',0xe6dccb],['stucco',0xd9c49a],['stucco',0xb9a88e],['stucco',0x8f9a92],['stucco',0xc46e4e],['stucco',0x6f7f8c],['stucco',0xe9e4da],['ftimber',null]];
 const FH=3.05;
 function windows(cx,cz,w,D,fl,ry,shopSide,role,street){const tx=Math.cos(ry),tz2=-Math.sin(ry),nx=Math.sin(ry),nz=Math.cos(ry),nb=Math.max(2,Math.floor(w/2.7));
  for(let f=0;f<fl;f++)for(let k=0;k<nb;k++){const u=-w/2+w*(k+.5)/nb;for(const sv of[1,-1]){const x=cx+tx*u+nx*sv*(D/2),z=cz+tz2*u+nz*sv*(D/2),y=f*FH+(f?1.65:1.5);
   if(f===0&&sv===shopSide){inst(CX,'win',x,1.75,z,w/nb-.5,2.9,.14,ry);if(k%2===0)inst(CX,'stucco',x+nx*sv*.7,3.35,z+nz*sv*.7,w/nb-.3,.08,1.4,ry,[0x8a3a2a,0x3f5e3c,0x2f5f8d,0xd0b04a][(k/2|0)%4]);continue}
   const tall=f>0&&(k+f)%3===0;inst(CX,'win',x,y+(tall?-.25:0),z,1.35,tall?2.3:1.65,.14,ry);
   if(sv===street)inst(CX,'concrete',x+nx*sv*.08,y-(tall?1.45:.92),z+nz*sv*.08,1.6,.08,.16,ry,0xd8d4cc);
   if(sv===-street&&f>0&&k%2===1){inst(CX,'concrete',x+nx*sv*.75,y-1.38,z+nz*sv*.75,2.4,.16,1.5,ry,0xd8d4cc);inst(CX,'balu',x+nx*sv*1.48,y-.82,z+nz*sv*1.48,2.4,1,.04,ry)}}}}
 const GB=new Map();
 function gable(role,col,cx,cy,cz,ry,lx,D,hg,th){const k=role+'|'+(col??''),ent=GB.get(k)||(GB.set(k,{role,col,g:Geo()}),GB.get(k)),g=ent.g,c=Math.cos(ry),sn=Math.sin(ry);
  const W=(x,y,z)=>V(cx+x*c+z*sn,cy+y,cz-x*sn+z*c),a0=W(lx,0,-D/2),a1=W(lx,0,D/2),a2=W(lx,hg,0),b0=W(lx+th,0,-D/2),b1=W(lx+th,0,D/2),b2=W(lx+th,hg,0),ox=V(c,0,-sn);
  const t=(p,q,r,o)=>{const n=g.p.length/3;for(const v of[p,q,r])g.p.push(v.x,v.y,v.z);g.u.push(0,0,1,0,.5,1);const nn=V().crossVectors(V().subVectors(q,p),V().subVectors(r,p));if(nn.dot(o)<0)g.i.push(n,n+2,n+1);else g.i.push(n,n+1,n+2)};
  t(a0,a1,a2,ox.clone().negate());t(b0,b1,b2,ox);quad(g,a0,b0,b2,a2,V(-sn,1,-c));quad(g,a1,a2,b2,b1,V(sn,1,c))}
 function roofOn(cx,cz,w,D,h,ry,role,col,t){const W=w-.1,c=Math.cos(ry),sn=Math.sin(ry);
  const gi=(r2,lx,ly,lz,sx,sy,sz,cc,rx)=>inst(CX,r2,cx+lx*c+lz*sn,h+ly,cz-lx*sn+lz*c,sx,sy,sz,ry,cc,rx||0,'YXZ');
  if(t<.22){gi('roofdark',0,.06,0,W-.4,.12,D-.4);gi(role,0,.45,D/2-.15,W,.9,.3,col);gi(role,0,.45,-D/2+.15,W,.9,.3,col);for(let k=0;k<Math.floor(W/14);k++)gi('pv',-W/2+7+k*14,.4,0,8,.1,D*.5,null,-.25);gi('concrete',W*.3,.9,0,2.4,1.8,2.4,0xd8d4cc)}
  else if(t<.4){gi('lawn',0,.08,0,W-.6,.16,D-.6,0x8a9a5c);gi(role,0,.35,D/2-.15,W,.7,.3,col);gi(role,0,.35,-D/2+.15,W,.7,.3,col)}
  else if(t<.72){const a=.62,sl=D/2/Math.cos(a),rr=t<.56?'tile':'roofdark';for(const sd of[-1,1])gi(rr,0,Math.tan(a)*D/4+.02,sd*D/4,W,.16,sl+.35,null,sd*a);
   for(const sx of[-1,1])gable(role,col,cx,h,cz,ry,sx>0?W/2-.2:-W/2,D,Math.tan(a)*D/2,.2);
   for(let k=0;k<Math.floor(W/7);k++){gi('roofdark',-W/2+3.5+k*7,Math.tan(a)*D/4+.6,D/4+.3,1.8,1.2,1.4);gi('win',-W/2+3.5+k*7,Math.tan(a)*D/4+.6,D/4+1.02,1.2,.8,.04)}
   gi('brick',W*.25,Math.tan(a)*D/2,0,.7,1.6,.7)}
  else{const a=1.05,hh=2.6;for(const sd of[-1,1])gi('zinc',0,hh/2,sd*(D/2-hh/Math.tan(a)/2),W,.14,hh/Math.sin(a),null,sd*(Math.PI/2-a));gi('zinc',0,hh+.05,0,W,.1,D-2*hh/Math.tan(a)+.2);
   for(let k=0;k<Math.floor(W/3);k++)for(const sd of[-1,1])gi('win',-W/2+1.5+k*3,hh*.45,sd*(D/2-hh/Math.tan(a)*.45+.05),1.1,1.2,.06)}}
 function perimBlock(x0,z0,x1,z1,o={}){const D=12,sb=o.sb??2.2;x0+=sb;x1-=sb;z0+=sb;z1-=sb;
  box(G0,'lawn',(x0+x1)/2,.03,(z0+z1)/2,x1-x0,.06,z1-z0,{edge:false,plain:true});
  box(G0,'site',(x0+x1)/2,.075,(z0+z1)/2,x1-x0-2*D-4,.03,z1-z0-2*D-4,{edge:false,plain:true});
  const ci=[x0+D+2,z0+D+2,x1-D-2,z1-D-2];box(G0,'lawn',(ci[0]+ci[2])/2,.1,(ci[1]+ci[3])/2,ci[2]-ci[0]-6,.04,ci[3]-ci[1]-6,{edge:false,plain:true});
  for(let k=0;k<3;k++)asset(R()<.5?'tree_birch':'tree_maple',ci[0]+5+R()*(ci[2]-ci[0]-10),.12,ci[1]+5+R()*(ci[3]-ci[1]-10),R()*6,.85,0x6f8a46);asset('play_swing',(ci[0]+ci[2])/2,.12,(ci[1]+ci[3])/2,0,1,0xd8d4cc);
  for(let k=0;k<4;k++)asset('picnic_table',ci[0]+4+R()*(ci[2]-ci[0]-8),.12,ci[1]+4+R()*(ci[3]-ci[1]-8),R()*3,1,0xb37b4a);box(CX,'timber',ci[0]+5,1.1,ci[3]-3,8,2.2,3);box(CX,'heather',ci[0]+5,2.27,ci[3]-3,8.2,.14,3.2,{edge:false});
  const segs=[];const side=(xa,za,xb,zb,nx,nz,shop)=>{const L=Math.hypot(xb-xa,zb-za);let s=0;while(s<L-3){let w=Math.min(L-s,12+R()*14);if(L-s-w<9)w=L-s;segs.push([xa+(xb-xa)*(s+w/2)/L,za+(zb-za)*(s+w/2)/L,w,nx,nz,(xb-xa)/L,(zb-za)/L,shop]);s+=w}};
  side(x0,z0,x1,z0,0,-1,o.shopN);side(x0,z1,x1,z1,0,1,o.shopS);side(x0,z0+D,x0,z1-D,-1,0,o.shopW);side(x1,z0+D,x1,z1-D,1,0,o.shopE);
  segs.forEach(([cx,cz,w,nx,nz,tx,tz2,shop])=>{const px=cx-nx*D/2,pz=cz-nz*D/2,fl=(o.fl||4)+((R()*3)|0),[role,col]=PAL[(R()*PAL.length)|0],ry=-Math.atan2(tz2,tx);const h=fl*FH+(shop?1.2:.3),ww=w-.02;
   inst(CX,role,px,h/2,pz,ww,h,D,ry,col);if(shop)inst(CX,'concrete',px,.6,pz,ww-.04,1.2,D+.04,ry,0x6d655a);
   inst(CX,'concrete',px,h-.2,pz,ww-.04,.3,D+.3,ry,0xd8d4cc);
   const sgn=(nx*Math.sin(ry)+nz*Math.cos(ry))>0?1:-1;windows(px,pz,ww,D,fl,ry,shop?sgn:0,role,sgn);
   for(let k=0;k<Math.max(1,Math.floor(w/14));k++){const u=-w/2+7+k*14;if(u>w/2-2)break;const ex=px+Math.cos(ry)*u+nx*(D/2+.5),ez=pz-Math.sin(ry)*u+nz*(D/2+.5);if(!shop){inst(CX,'win',ex-nx*.45,1.3,ez-nz*.45,1.6,2.5,.16,ry,0x3a2a20);inst(CX,'concrete',ex,2.75,ez,2.4,.14,1.1,ry,0xd8d4cc)}}
   roofOn(px,pz,ww,D,h,ry,role,col,R())});
  if(o.cars)for(let x=x0+D+5;x<x1-D-5;x+=2.6)if(R()<.6)asset(['car_hatchback','car_sedan','car_estate','car_compact_ev'][(R()*4)|0],x,.08,ci[1]+1.5,Math.PI/2,1,[0xe9e6df,0x2b2f36,0x9aa2a8,0x7a2e2a,0x31476b][(R()*5)|0])}

 {const z0=-112,W2=12;box(G0,'road',35,.04,z0,700,.12,W2,{edge:false,plain:true});for(let x=-310;x<380;x+=9)inst(G0,'paint',x,.106,z0,3,.01,.14,0,0xf3ebd9);
  for(const s of[-1,1]){box(G0,'stucco',35,.07,z0+s*(W2/2+1.15),700,.14,2.3,{use:0x4e5256,edge:false});box(G0,'kerb',35,.09,z0+s*(W2/2+.07),700,.18,.14,{edge:false,plain:true});box(G0,'kerb',35,.12,z0+s*(W2/2+2.37),700,.24,.14,{edge:false,plain:true});
   box(G0,'site',35,.1,z0+s*(W2/2+2.44+1.6),700,.2,3.2,{edge:false,plain:true});for(let x=-300;x<370;x+=30)inst(G0,'paint',x,.142,z0+s*(W2/2+1.15),1.4,.01,.8,0,0xf3ebd9)}
  for(let x=-300;x<370;x+=26){asset('cyclist',x+R()*10,.14,z0+(R()<.5?-1:1)*(W2/2+1.15),R()<.5?Math.PI/2:-Math.PI/2,1,[0x2b2f36,0x3d5a6e,0x8a3a2a][(R()*3)|0])}
  for(let x=-300;x<370;x+=34)asset(['car_hatchback','car_sedan','car_estate','van','car_compact_ev'][(R()*5)|0],x+R()*8,.1,z0+(R()<.5?-1.8:1.8),R()<.5?0:Math.PI,1,[0xe9e6df,0x2b2f36,0x9aa2a8,0x7a2e2a,0x31476b][(R()*5)|0]);
  asset('bus_city',-40,.1,z0+2.4,Math.PI,1,0xe8b24a);asset('bus_shelter',-40,.2,z0+W2/2+4,Math.PI,1,0x8b95a0);
  const xs=[-262,-130,10,150,290],zN=-280;for(const x of xs){box(G0,'road',x,.048,(zN+z0)/2,9,.136,z0-zN,{edge:false,plain:true});for(const s of[-1,1])box(G0,'site',x+s*6.3,.08,(zN+z0)/2-4,3.2,.16,z0-zN-16,{edge:false,plain:true})}
  for(let i=0;i<xs.length-1;i++){const xa=xs[i]+8,xb=xs[i+1]-8;perimBlock(xa,-266,xb,z0-W2/2-6.5,{shopS:true,fl:5,cars:R()<.5})}
  for(let x=-300;x<380;x+=40)asset('lamp_street',x,.2,z0-W2/2-4.4,Math.PI/2,1)}
 GB.forEach(({role,col,g})=>emit(CX,g,role,{use:col,edge:true}));
 /* =================== floors, footprints =================== */
 const vv=(x,y,z)=>new T.Vector3(x,y,z);
 L0.userData.info={t:'The decks · three dials and three walks',s:'+0.45 · 1,720 m² under cover'};
 L0.userData.fl={name:'Decks',lv:0,y:DECK,area:1720,fg:L0,rooms:[{nm:'B · The oculus ring · events, 300',use:'event',ar:820,local:vv(RING.x,1.4,RING.z)},{nm:'A · The slit roof · café and workshop',use:'cafe',ar:264,local:vv(BOX.x,1.4,BOX.z)},
  {nm:'C · The hour gates · 13 gates',use:'culture',ar:250,local:vv(GATES.x,1.4,GATES.z+12)},{nm:'The three walks · 237 m',use:'event',ar:385,local:vv(0,1.4,5)}]};
 L1.userData.info={t:'Roofs · reciprocal frame, slit roof, walk roofs',s:'+3.4 to +6.3 m'};L1.userData.fl={name:'Roofs',lv:1,y:4.4,area:1900,fg:L1,rooms:[{nm:'Reciprocal frame · 24 beams',use:'event',ar:820,local:vv(RING.x,6,RING.z)}]};
 M.floorList.push(L0,L1);
 M.fps.push({name:'B · The oculus ring',x:RING.x,z:RING.z,w:24,d:24,ry:0,floors:1,top:RING.YT,lvTop:0,kind:'vol',label:false,use:'culture',y0:0,poly:secPts(0,RING.R+.6,0,360,RING.x,RING.z,6).slice(0,-1),area:820},
  {name:'A · The slit roof',x:BOX.x,z:BOX.z,w:2*BOX.W+1.2,d:2*BOX.D+1.2,ry:0,floors:1,top:BOX.H+.3,lvTop:0,kind:'vol',label:false,use:'culture',y0:0,area:264});
 WALKS.forEach(wk=>{const [ax,az]=wk.a,[bx,bz]=wk.b;M.fps.push({name:wk.n,x:(ax+bx)/2,z:(az+bz)/2,w:WK.w+1.2,d:Math.hypot(bx-ax,bz-az),ry:Math.atan2(bx-ax,bz-az),floors:1,top:WK.H,lvTop:0,kind:'vol',label:false,use:'culture',y0:0,area:Math.round((WK.w+1.2)*Math.hypot(bx-ax,bz-az))})});
 ZQ('The meadow · 2,600 m²',CEN[0]+8,0,30,30);ZQ('Fælledparken',-90,60,80,60);ZQ('Blegdamsvej',35,-112,120,12);
 /* centre the triangle on the model origin */
 const SX=-CEN[0];['ground','context','water','land','building'].forEach(k=>{M.L[k].position.x+=SX});M.fps.forEach(f=>{f.x+=SX;if(f.poly)f.poly=f.poly.map(([x,z])=>[x+SX,z])});
 M.R1=88;M.cy=3};
return function(p,Rr){M=K.M;R=Rr||M.R;gen();};
});
