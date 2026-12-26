/* Debnath Studio · Saltwater Baths (saltwater-baths) · project model, redesigned from the concept sketches (sketches/saltwater-baths-c1..c4.jpg).
   Western Harbour, Malmö. A 170 m pier runs from the Sundspromenaden into the Öresund, and over it one roof shaped like the swell:
   a gridshell of crossing glulam laths under larch shingles, crests every 56 m over the pools, low troughs over the saunas, a glass
   seam in every trough, and a lift at the tip where the roof breaks like a wave. Twelve timber trees with six arms carry it on two lines.
   Under it: changing rooms and a café, a glass hall for the 25 m pool, a warm saltwater pool, six wood-fired saunas, the sea pool cut
   open to the sound, and sea steps at the tip. Behind, the Western Harbour: perimeter blocks round courtyards, a park, parking.
   Geometry is shared with the sketches (tools/concept-sketch/saltwater-baths). x east, z south, y up, metres; u = distance out to sea. */
Studio.register('saltwater-baths',function(K){'use strict';
const {box,mesh,inst,asset,T,people,ZQ}=K;
let M;
const DECK=1.6,PIER={u0:0,u1:170,v0:-22,v1:22},ROOF={u0:-4,u1:188,v0:-25,v1:25},PROM=1.0;
const X=u=>-6-u,sm=(a,b,t)=>{const k=Math.max(0,Math.min(1,(t-a)/(b-a)));return k*k*(3-2*k)};
const AMP=u=>4.3-1.1*sm(100,132,u);
const H=(u,v)=>DECK+9+AMP(u)*Math.sin(2*Math.PI*(u-.45*v)/56+1.2)-1.2*(v/25)**2-2.6*(1-sm(0,26,u))+7*sm(140,186,u)*(1+.25*v/25);
const VE=(q,s)=>s>0?25+3.2*Math.cos(2*Math.PI*(q-3.3)/56):-(25+3.2*Math.cos(2*Math.PI*(q-3.3)/56+.55));
const vEdge=(u,s)=>{let v=s*25;for(let k=0;k<8;k++)v=VE(u-.45*v,s);return v};
/* thirteen timber trees, placed where the programme leaves room: never in a pool, never in a sauna */
const TREES=[[16,-11],[16,11],[35,-15],[35,15],[70,-15],[70,15],[78,-9],[95,8],[118,-12],[140,-16],[140,16],[160,-16],[160,16]];
const POOLS={indoor:{u0:40,u1:65,v0:-12,v1:4},learner:{u0:44,u1:60,v0:8,v1:15},warm:{u0:82,u1:107,v0:-17,v1:-6},sea:{u0:128,u1:158,v0:-11,v1:11}};
const SAUNAS=[];for(let i=0;i<6;i++)SAUNAS.push([82+i*6.2,16]);
const TROUGH=[31.3,87.3,143.3],SHELL=.42,LAT=.3;
const V=(x,y,z)=>new T.Vector3(x,y,z);
const P3=(u,v,dy=0)=>V(X(u),H(u,v)+dy,v);
const nrm=(u,v)=>{const e=.5,du=(H(u+e,v)-H(u-e,v))/(2*e),dv=(H(u,v+e)-H(u,v-e))/(2*e);return V(du,1,-dv).normalize()};/* dH/dx = -dH/du */
/* ---------- merged-geometry builders ---------- */
function Geo(){return{p:[],u:[],i:[]}}
function quad(g,a,b,c,d,out){/* a b c d around, normal toward out (or as wound) */const n=g.p.length/3;for(const q of[a,b,c,d]){g.p.push(q.x,q.y,q.z)}g.u.push(0,0,1,0,1,1,0,1);
 const e1=V().subVectors(b,a),e2=V().subVectors(d,a),nn=V().crossVectors(e1,e2);if(out&&nn.dot(out)<0)g.i.push(n,n+3,n+2,n,n+2,n+1);else g.i.push(n,n+1,n+2,n,n+2,n+3)}
function beam(g,A,B,up,w,h){const t=V().subVectors(B,A),L=t.length();if(L<1e-3)return;t.normalize();const n=V().copy(up).addScaledVector(t,-up.dot(t)).normalize(),b=V().crossVectors(t,n).normalize();
 const c=(P,sb,sn)=>V().copy(P).addScaledVector(b,sb*w/2).addScaledVector(n,sn*h/2);const a00=c(A,-1,-1),a10=c(A,1,-1),a11=c(A,1,1),a01=c(A,-1,1),b00=c(B,-1,-1),b10=c(B,1,-1),b11=c(B,1,1),b01=c(B,-1,1);
 const nb=V().copy(b).negate(),nn=V().copy(n).negate(),nt=V().copy(t).negate();
 quad(g,a10,b10,b11,a11,b);quad(g,a00,a01,b01,b00,nb);quad(g,a01,a11,b11,b01,n);quad(g,a00,b00,b10,a10,nn);quad(g,a00,a10,a11,a01,nt);quad(g,b00,b01,b11,b10,t)}
function emit(parent,g,role,o={}){if(!g.i.length)return null;const G2=new T.BufferGeometry();G2.setAttribute('position',new T.Float32BufferAttribute(g.p,3));G2.setAttribute('uv',new T.Float32BufferAttribute(g.u,2));G2.setIndex(g.i);G2.computeVertexNormals();return mesh(parent,G2,role,{edge:false,...o})}
function surf(parent,role,f,u0,u1,v0,v1,du,dv,keep,up,uvs=.25){/* height field surface over (u,v), faces up (or down) */const pos=[],uv=[],idx=[],nu=Math.ceil((u1-u0)/du),nv=Math.ceil((v1-v0)/dv);
 for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const u=u0+(u1-u0)*i/nu,v=v0+(v1-v0)*j/nv;pos.push(X(u),f(u,v),v);uv.push(u*uvs,v*uvs)}
 for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const uc=u0+(u1-u0)*(i+.5)/nu,vc=v0+(v1-v0)*(j+.5)/nv;if(keep&&!keep(uc,vc))continue;const a=i*(nv+1)+j,b=a+nv+1;
  /* x = -6-u flips handedness: an upward face is a, b, a+1 */ if(up)idx.push(a,b,a+1,a+1,b,b+1);else idx.push(a,a+1,b,a+1,b+1,b)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return mesh(parent,g,role,{edge:false})}
function shear(parent,role,f,dv,keep,up,uvs=.25,eg=false){/* the roof surface on a grid sheared along the troughs (u' = u - .45 v), clamped to the roof edge, so the glass seams have straight edges */
 const S=1.6,q0=-15.1,q1=200.1,nq=Math.round((q1-q0)/S),nv=Math.ceil(56/dv),pos=[],uv=[],idx=[],cl=u=>Math.max(ROOF.u0,Math.min(ROOF.u1,u)),vq=(q,t)=>VE(q,-1)+(VE(q,1)-VE(q,-1))*t;
 for(let i=0;i<=nq;i++)for(let j=0;j<=nv;j++){const q=q0+i*S,v=vq(q,j/nv),u=cl(q+.45*v);pos.push(X(u),f(u,v),v);uv.push(u*uvs,v*uvs)}
 for(let i=0;i<nq;i++)for(let j=0;j<nv;j++){const qc=q0+(i+.5)*S,vc=vq(qc,(j+.5)/nv),uc=qc+.45*vc;if(uc<ROOF.u0-.8||uc>ROOF.u1+.8)continue;if(keep&&!keep(qc,vc))continue;const a=i*(nv+1)+j,b=a+nv+1;
  if(up)idx.push(a,b,a+1,a+1,b,b+1);else idx.push(a,a+1,b,a+1,b+1,b)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return mesh(parent,g,role,{edge:eg})}
function prism(parent,role,pts,y0,y1,o={}){const sh=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z)));(o.holes||[]).forEach(hp=>sh.holes.push(new T.Path(hp.map(([x,z])=>new T.Vector2(x,-z)))));
 const g=new T.ExtrudeGeometry(sh,{depth:y1-y0,bevelEnabled:false,curveSegments:12});g.rotateX(-Math.PI/2);const m=mesh(parent,g,role,{edge:o.edge!==false,use:o.use});m.position.y=y0;return m}
const rectUV=(r,pad=0)=>[[X(r.u0)+pad,r.v0-pad],[X(r.u1)-pad,r.v0-pad],[X(r.u1)-pad,r.v1+pad],[X(r.u0)+pad,r.v1+pad]];
const ubox=(parent,role,u0,u1,v0,v1,y0,y1,o)=>box(parent,role,X((u0+u1)/2),(y0+y1)/2,(v0+v1)/2,u1-u0,y1-y0,v1-v0,o);
const skin=m=>{if(m){m.userData.skin=1;M.skins.push(m)}return m};
const minH=(u0,u1,v0,v1)=>{let m=1e9;for(let u=u0;u<=u1;u+=1)for(let v=v0;v<=v1;v+=1)m=Math.min(m,H(u,v));return m};
const person=(x,y,z)=>people(1,x,z,.05,.05,{y});
const gen=(p,R)=>{
 /* ================= sea, shore, promenade ================= */
 {const w=new T.PlaneGeometry(3000,3000);w.rotateX(-Math.PI/2);const wm=mesh(M.L.water,w,'water',{shadow:false});wm.position.set(-1500+1,-1.2,0);
  const g=new T.PlaneGeometry(3000,3000);g.rotateX(-Math.PI/2);const gm=mesh(M.L.ground,g,'ground',{shadow:false});gm.position.set(1500+1.5,0,0)}
 const G0=M.L.ground;
 box(G0,'kerb',-.2,(PROM-3.6)/2,0,1.2,PROM+3.6,640,{edge:false,plain:true});                         /* granite sea wall */
 box(G0,'timber',5.8,PROM-.15,0,10.8,.3,640,{edge:false});                                             /* the boardwalk */
 for(let z=-300;z<300;z+=40){if(Math.abs(z)<40)continue;for(let k=0;k<4;k++)box(G0,'timber',-1.6-k*.9,PROM-.45-k*.42,z+12,.9,.3,16,{edge:false})}  /* sea steps off the promenade */
 box(G0,'lawn',21,.15,0,18,.3,640,{edge:false});box(G0,'path',12.3,PROM/2,0,2.2,PROM,640,{edge:false,plain:true});
 for(let z=-290;z<300;z+=24)asset('bench_timber',10.6,PROM,z+8,-Math.PI/2,1);for(let z=-296;z<300;z+=18)asset('lamp_park',11.6,PROM,z,0,1);
 for(let z=-280;z<290;z+=22){if(Math.abs(z)<30)continue;asset(R()<.5?'tree_lime':'tree_birch',22+(R()-.5)*8,.3,z+(R()-.5)*6,R()*6,.9,0x6f8a46)}
 people(70,6,0,10,560,{y:PROM});people(30,21,0,14,500,{y:.3});
 /* the beach to the south, with bathing huts */
 box(G0,'sand',-9,.02,250,22,.04,140,{edge:false});for(let i=0;i<8;i++){const z=196+i*7;box(M.L.building,'stucco',-14,1.3,z,3,2.6,2.6,{use:String([0xf2efe8,0x5b86a8,0xc8442e,0xf2efe8][i%4])})}
 /* ================= the pier ================= */
 const L0=new T.Group();L0.userData.level=0;M.L.building.add(L0);M.floors.push(L0);const L1=new T.Group();L1.userData.level=1;M.L.building.add(L1);M.floors.push(L1);
 {const holes=[POOLS.sea,POOLS.indoor,POOLS.learner,POOLS.warm].map(p=>rectUV(p).reverse());
  const dk=prism(L0,'timber',[[X(0),PIER.v0],[X(162),PIER.v0],[X(162),PIER.v1],[X(0),PIER.v1]],DECK-.55,DECK,{holes});dk.userData.unit={t:'The pier',s:'170 m into the Öresund · larch deck at +1.6 on concrete piles'};
  prism(L0,'timber',[[X(170),PIER.v0+4],[X(176),PIER.v0+8],[X(176),PIER.v1-8],[X(170),PIER.v1-4]],DECK-.55,DECK);
  for(let k=0;k<6;k++)box(L0,'timber',X(162.7+k*1.4),DECK-.3-k*.48,0,1.4,.6,44-k*.6,{edge:false});          /* the sea steps */
  box(L0,'timber',-2.8,DECK-.275,0,6.4,.55,12,{edge:false});for(let k=0;k<3;k++){const top=DECK-.15*(k+1);box(L0,'timber',.4+.65*k+.325,(PROM+top)/2,0,.65,top-PROM,12,{edge:false})}
  for(let u=3;u<162;u+=7)for(let v=-19;v<=19;v+=7.6){if(u>POOLS.sea.u0-1&&u<POOLS.sea.u1+1&&Math.abs(v)<12)continue;const c=new T.CylinderGeometry(.34,.38,DECK+5.6,12);const cm=mesh(L0,c,'concrete',{edge:false});cm.position.set(X(u),(DECK-.55-6.2)/2,v)}
  for(const s of[-1,1]){for(let u=0;u<162;u+=1.6)inst(L0,'steel',X(u),DECK+.55,s*21.9,.04,1.1,.04,0,0x3a3f44);box(L0,'steel',X(81),DECK+1.1,s*21.9,162,.06,.08,{edge:false})}
  /* pools: basins, water, edges */
  const basin=(p,d,water,col)=>{const [a,b,c,e]=[X(p.u0),X(p.u1),p.v0,p.v1];box(L0,'concrete',(a+b)/2,DECK-d-.2,(c+e)/2,p.u1-p.u0+.4,.4,p.v1-p.v0+.4,{edge:false,use:String(0xe8eef0)});
   for(const [x0,x1,z0,z1] of[[a,b,c-.2,c],[a,b,e,e+.2],[a,a+.2,c,e],[b-.2,b,c,e]])box(L0,'concrete',(x0+x1)/2,DECK-d/2-.05,(z0+z1)/2,Math.abs(x1-x0)||.2,d+.1,Math.abs(z1-z0)||.2,{edge:false,use:String(0xe8eef0)});
   if(water){const w=prism(M.L.water,'pool',rectUV(p,.0),DECK-.3,DECK-.18,{edge:false});w.userData.unit={t:p.name,s:p.note}}
   for(const [x0,x1,z0,z1] of[[a,b,c-.6,c],[a,b,e,e+.6],[a-.0,a+.6,c,e],[b-.6,b,c,e]])box(L0,'stone',(x0+x1)/2,DECK+.04,(z0+z1)/2,Math.abs(x1-x0)||.6,.08,Math.abs(z1-z0)||.6,{edge:false})};
  POOLS.indoor.name='The 25 m pool';POOLS.indoor.note='six lanes, 28 °C, heated by waste heat from the data centre';POOLS.learner.name='Learner pool';POOLS.learner.note='0.9 m deep, 32 °C';POOLS.warm.name='Warm saltwater pool';POOLS.warm.note='filtered sea water at 34 °C, open to the sky under the crest';
  basin(POOLS.indoor,2,true);basin(POOLS.learner,1,true);basin(POOLS.warm,1.3,true);
  for(let k=1;k<6;k++){const v=POOLS.indoor.v0+k*16/6;for(let u=POOLS.indoor.u0+.5;u<POOLS.indoor.u1;u+=.6)inst(L0,'paint',X(u),DECK-.17,v,.3,.04,.08,0,(Math.floor(u)%2)?0xd8452e:0xf2efe8)}
  for(const s of[-1,1])for(let k=0;k<6;k++)box(L0,'stone',X(POOLS.indoor.u0-.6),DECK+.3,POOLS.indoor.v0+(k+.5)*16/6,.8,.6,.8,{edge:false});
  /* the sea pool: open to the sound, timber edges, ladders, a floating rope */
  {const p=POOLS.sea;for(const [z,w] of[[p.v0,1],[p.v1,1]])for(let u=p.u0+3;u<p.u1-1;u+=6){inst(L0,'steel',X(u),DECK-.9,z+(z<0?.12:-.12),.06,1.8,.06,0,0x9aa2a8);inst(L0,'steel',X(u),DECK+.4,z+(z<0?.12:-.12),.5,.06,.06,0,0x9aa2a8)}
   for(let u=p.u0+1;u<p.u1;u+=1.2)inst(M.L.water,'paint',X(u),-1.12,0,.35,.14,.35,0,u%2.4<1.2?0xd8452e:0xf2efe8);
   for(let k=0;k<7;k++)person(X(p.u0+3+R()*(p.u1-p.u0-6)),-1.55,(R()-.5)*(p.v1-p.v0-4))
   /* a diving tower at the sea pool's far end: 1, 3 and 5 m */
   {const u=158.6;for(const [dv,dy] of[[-3,0],[3,0]])for(const du of[0,2.6])inst(L0,'steel',X(u+du),DECK+2.9,dv,.16,5.8,.16,0,0xe9e6df);
    for(const [hgt,len] of[[1,4],[3,4.6],[5,5.4]]){inst(L0,'timber',X(u-len/2+1.3),DECK+hgt,0,len,.12,1.4,0);inst(L0,'steel',X(u+1.3),DECK+hgt+.5,-.72,2.6,.04,.04,0,0xe9e6df);inst(L0,'steel',X(u+1.3),DECK+hgt+.5,.72,2.6,.04,.04,0,0xe9e6df)}
    for(let k=0;k<10;k++)inst(L0,'steel',X(u+2.9),DECK+.25+k*.5,2.2,.5,.04,.5,0,0xe9e6df);person(X(u-2.2),DECK+5.06,0)}}
 }
 /* ================= under the wave: rooms ================= */
 {/* entrance and changing rooms: a closed larch box below the roof */
  const ch={u0:1,u1:28,v0:-20,v1:7},ht=Math.min(4,minH(ch.u0,ch.u1,ch.v0,ch.v1)-DECK-1.1);const cb=ubox(L0,'ftimber',ch.u0,ch.u1,ch.v0,ch.v1,DECK,DECK+ht);cb.userData.unit={t:'Entrance and changing rooms',s:'larch-clad, heated · lockers for 400, family rooms, the ticket desk'};skin(cb);
  ubox(L0,'timber',ch.u0-.2,ch.u1+.2,ch.v0-.2,ch.v1+.2,DECK+ht,DECK+ht+.18,{edge:false});
  for(let v=ch.v0+2;v<ch.v1-1;v+=3)inst(L0,'win',X(ch.u0-.06),DECK+1.6,v,.1,2.2,1.6,0);
  for(let u=ch.u0+2;u<ch.u1-1;u+=2.2)inst(L0,'win',X(u),DECK+ht-.7,ch.v1+.06,1.4,.5,.1,0);
  /* the café: glass under the low roof, a terrace to the south */
  const cf={u0:2,u1:24,v0:10,v1:19},hc=Math.min(3.6,minH(cf.u0,cf.u1,cf.v0,cf.v1)-DECK-.9);const cg=ubox(L0,'glass',cf.u0,cf.u1,cf.v0,cf.v1,DECK,DECK+hc,{edge:false});skin(cg);cg.userData.unit={t:'The café',s:'90 seats looking down the sound · open 7–22, all year'};
  ubox(L0,'timber',cf.u0-.15,cf.u1+.15,cf.v0-.15,cf.v1+.15,DECK+hc,DECK+hc+.22,{edge:false});for(let u=cf.u0;u<=cf.u1;u+=2.2)for(const v of[cf.v0,cf.v1])inst(L0,'frame',X(u),DECK+hc/2,v,.08,hc,.08,0,0x2d3137);
  for(let k=0;k<10;k++){const [x,z]=[X(cf.u0+2+(k%5)*4.3),cf.v0+2.5+Math.floor(k/5)*3.6];asset('cafe_set',x,DECK,z,R()*6,1)}for(let k=0;k<6;k++)asset('cafe_set',X(4+k*3.5),DECK,20.8,R()*6,1);
  /* the glass hall of the 25 m pool: its walls rise to meet the lattice */
  const gh={u0:32,u1:74,v0:-19,v1:19},gtop=(u,v)=>H(u,v)-SHELL-2*LAT-.12,gw=Geo(),mul=[];const edges=[[gh.u0,gh.v0,gh.u1,gh.v0],[gh.u1,gh.v0,gh.u1,gh.v1],[gh.u1,gh.v1,gh.u0,gh.v1],[gh.u0,gh.v1,gh.u0,gh.v0]];
  for(const [ua,va,ub,vb] of edges){const L=Math.hypot(ub-ua,vb-va),n=Math.ceil(L/1.5);for(let k=0;k<n;k++){const u1=ua+(ub-ua)*k/n,v1=va+(vb-va)*k/n,u2=ua+(ub-ua)*(k+1)/n,v2=va+(vb-va)*(k+1)/n;
    const a=V(X(u1),DECK,v1),b=V(X(u2),DECK,v2),c=V(X(u2),gtop(u2,v2),v2),d=V(X(u1),gtop(u1,v1),v1);quad(gw,a,b,c,d);quad(gw,a,d,c,b);mul.push([u1,v1])}}
  skin(emit(L0,gw,'glass')).userData.unit={t:'The pool hall',s:'glass walls that rise to the lattice, 13 m under the crest'};
  mul.forEach(([u,v])=>{const h=gtop(u,v)-DECK;inst(L0,'frame',X(u),DECK+h/2,v,.12,h,.12,0,0x2d3137)});for(const y of[DECK+2.6])for(const [ua,va,ub,vb] of edges){const um=(ua+ub)/2,vm=(va+vb)/2;inst(L0,'frame',X(um),y,vm,Math.abs(ub-ua)||.1,.1,Math.abs(vb-va)||.1,0,0x2d3137)}
  for(let k=0;k<12;k++)asset(R()<.5?'woman_sit':'man_sit',X(36+R()*34),DECK,(R()<.5?-17:17)+(R()-.5)*2,R()*6,1);for(let k=0;k<10;k++)person(X(POOLS.indoor.u0+2+R()*21),DECK-1.75,POOLS.indoor.v0+1+R()*14);
  /* six wood-fired saunas under the trough, a plunge ladder for each */
  /* three kinds of sauna under the trough: charred-timber cubes, barrels, and a panoramic sauna facing the sound */
  const ladder=u=>{for(let k=0;k<6;k++)inst(L0,'steel',X(u),DECK-.4-k*.38,22.15,.6,.04,.06,0,0x9aa2a8);for(const d of[-.3,.3])inst(L0,'steel',X(u+d),DECK-.6,22.2,.05,2.6,.05,0,0x9aa2a8)};
  SAUNAS.forEach(([u,v],i)=>{const kind=i===5?'pano':i%2?'barrel':'cube';
   if(kind==='cube'){const sb=ubox(L0,'roofdark',u,u+4.2,v-2.2,v+2.2,DECK,DECK+3);sb.userData.unit={t:`Sauna ${i+1} · charred larch`,s:'wood-fired, 12 seats, shou-sugi-ban cladding, a window on the sound'};ubox(L0,'timber',u-.15,u+4.35,v-2.35,v+2.35,DECK+3,DECK+3.12,{edge:false});
    for(let k=0;k<14;k++)inst(L0,'roofdark',X(u+.15+k*.3),DECK+1.5,v-2.26,.12,3,.08,0,0x2b2724);inst(L0,'win',X(u+2.1),DECK+1.7,v+2.26,2.4,.8,.1,0);inst(L0,'timber',X(u+.9),DECK+1.1,v-2.28,.9,2.1,.08,0)}
   else if(kind==='barrel'){const g=new T.CylinderGeometry(1.75,1.75,4.4,28,1,false);g.rotateZ(Math.PI/2);const bm=mesh(L0,g,'timber',{edge:true});bm.position.set(X(u+2.1),DECK+1.85,v);bm.userData.unit={t:`Sauna ${i+1} · barrel`,s:'a spruce barrel, 8 seats, glass end to the sea'};
    for(const d of[-2.25,2.25]){const rg=new T.TorusGeometry(1.78,.06,6,32);rg.rotateY(Math.PI/2);const r2=mesh(L0,rg,'steel',{edge:false});r2.position.set(X(u+2.1)+d*.8,DECK+1.85,v)}
    const eg=new T.CircleGeometry(1.6,28);const em=mesh(L0,eg,'glass',{edge:false});em.rotation.y=Math.PI/2;em.position.set(X(u+4.32),DECK+1.85,v);ubox(L0,'timber',u+.2,u+4,v-1.4,v+1.4,DECK,DECK+.15,{edge:false})}
   else{const sb=ubox(L0,'ftimber',u-1.2,u+5.2,v-2.6,v+2.4,DECK,DECK+3.2);sb.userData.unit={t:'The panoramic sauna',s:'30 seats on three benches behind one sheet of glass facing the sound'};ubox(L0,'glass',u-1,u+5,v+2.42,v+2.5,DECK+.3,DECK+3,{edge:false});
    for(let k=0;k<3;k++)ubox(L0,'timber',u-1,u+5,v+1.6-k*1,v+2.4-k*1,DECK,DECK+.45+k*.5,{edge:false});ubox(L0,'timber',u-1.35,u+5.35,v-2.75,v+2.75,DECK+3.2,DECK+3.32,{edge:false});
    for(let k=0;k<5;k++)asset(R()<.5?'man_sit':'woman_sit',X(u+k*1.2),DECK+.45+(k%3)*.5,v+2-(k%3),Math.PI/2,1,0xd8b48a)}
   ubox(L0,'steel',u+3.2,u+3.55,v-.8,v-.45,DECK+(kind==='barrel'?3.5:3.12),DECK+3.7,{edge:false});ladder(u+1.6);person(X(u+2),DECK,v-3.6)});
  /* cold plunge tubs between the saunas, wood-fired hot tubs before the sea pool */
  const tub=(u,v,r,hot)=>{const g=new T.CylinderGeometry(r,r,1.1,32,1,true);const t=mesh(L0,g,'timber',{edge:true});t.position.set(X(u),DECK+.55,v);const tg=new T.CircleGeometry(r-.08,32);tg.rotateX(-Math.PI/2);const w=mesh(M.L.water,tg,'pool',{edge:false});w.position.set(X(u),DECK+.92,v);
   const fl=new T.CircleGeometry(r,32);fl.rotateX(-Math.PI/2);const f=mesh(L0,fl,'timber',{edge:false});f.position.set(X(u),DECK+.02,v);for(const y of[.25,.85]){const rg=new T.TorusGeometry(r+.01,.035,6,40);rg.rotateX(Math.PI/2);const rr=mesh(L0,rg,'steel',{edge:false});rr.position.set(X(u),DECK+y,v)}
   if(hot){ubox(L0,'roofdark',u+r-.2,u+r+.4,v-.3,v+.3,DECK,DECK+1.2,{edge:false});ubox(L0,'steel',u+r,u+r+.2,v-.1,v+.1,DECK+1.2,DECK+3.2,{edge:false})}person(X(u),DECK+.15,v)};
  for(const u of[88.6,100.9])tub(u,10.4,1.1,false);for(const [u,v] of[[118,12],[121.5,17.5],[124.5,12.5]])tub(u,v,1.35,true);
  /* a sauna that floats: a raft moored off the south side, a gangway down to it */
  {const ru=96,rv=31;box(M.L.building,'timber',X(ru),-.75,rv,10,.45,7,{edge:false});for(const [du,dv] of[[-4,-3],[4,-3],[-4,3],[4,3]]){const c=new T.CylinderGeometry(.45,.45,.9,12);const cm=mesh(M.L.building,c,'paint',{edge:false,use:String(0x2b2f33)});cm.position.set(X(ru+du),-1.15,rv+dv)}
   const fs2=ubox(M.L.building,'roofdark',ru-3.5,ru+.5,rv-1.5,rv+2.5,-.52,2.5);fs2.userData.unit={t:'The floating sauna',s:'a raft moored off the pier · 8 seats · step straight off into the sound'};ubox(M.L.building,'timber',ru-3.7,ru+.7,rv-1.7,rv+2.7,2.5,2.62,{edge:false});inst(M.L.building,'win',X(ru-1.5),1.2,rv-1.56,2.2,.8,.1,0);
   const gw=Geo();beam(gw,V(X(ru+3),DECK-.1,22.2),V(X(ru+3),-.42,28.2),V(0,1,0),1.4,.12);emit(M.L.building,gw,'timber',{edge:true});for(const d of[-.65,.65]){const gr=Geo();beam(gr,V(X(ru+3)+d,DECK+.9,22.2),V(X(ru+3)+d,.5,28.2),V(0,1,0),.05,.05);emit(M.L.building,gr,'steel')}
   person(X(ru+2),-.52,rv+1);person(X(ru+3.4),-.52,rv-2)}
  /* seating steps down into the sea pool along its north side */
  {const p=POOLS.sea;for(let k=0;k<4;k++){const top=DECK-.65*(k+1)+.05;ubox(L0,'timber',p.u0+.2,p.u1-.2,p.v0+k*.9,p.v0+(k+1)*.9,-3,top,{edge:true})}
   for(let k=0;k<12;k++){const st=(k%3);asset(R()<.5?'man_sit':'woman_sit',X(p.u0+2+k*2.2),DECK-.65*(st+1)+.05,p.v0+st*.9+.45,Math.PI,1,[0x2b2f3a,0xd8452e,0x3d5a6e,0xe9e2d6][k%4])}}
  /* timber battens on the changing block, fins on the café */
  for(let u=ch.u0+.2;u<ch.u1;u+=.32){inst(L0,'timber',X(u),DECK+ht/2,ch.v0-.08,.06,ht,.12,0);inst(L0,'timber',X(u),DECK+ht/2,ch.v1+.08,.06,ht,.12,0)}for(let v=ch.v0+.2;v<ch.v1;v+=.32){if(v>-3&&v<3)continue;inst(L0,'timber',X(ch.u0-.08),DECK+ht/2,v,.12,ht,.06,0)}
  for(let u=cf.u0+.5;u<cf.u1;u+=1.1)inst(L0,'timber',X(u),DECK+hc/2,cf.v1+.25,.08,hc,.5,0);
  /* terrazzo round the indoor pools, grass in planters along the south rail */
  prism(L0,'concrete',[[X(33),-18.6],[X(73),-18.6],[X(73),18.6],[X(33),18.6]],DECK,DECK+.04,{edge:false,use:String(0xd9d4c8),holes:[POOLS.indoor,POOLS.learner].map(q=>rectUV(q).reverse())});
  for(let u=78;u<126;u+=6.2){if(SAUNAS.some(([su])=>Math.abs(su+1.6-u)<1.2))continue;ubox(L0,'timber',u,u+2.4,19.9,21.1,DECK,DECK+.55,{edge:false});for(let k=0;k<3;k++)asset(k%2?'reeds_clump':'grass_tuft',X(u+.4+k*.8),DECK+.55,20.5,R()*6,1,0x9aa46a)}
  /* the canopy walk: up through the wave to a platform under the crest, a stair back down */
  {const cw=Geo(),hang=Geo(),y1=DECK+6.2,vw=-20.5;beam(cw,V(X(74),DECK+.12,vw),V(X(100),y1,vw),V(0,1,0),2.4,.24);for(const d of[-1.18,1.18])beam(cw,V(X(74),DECK+1.15,vw+d),V(X(100),y1+1.05,vw+d),V(0,1,0),.06,.08);
   for(let k=0;k<=8;k++){const u=74+k*3.25,y=DECK+.12+(y1-DECK-.12)*k/8;for(const d of[-1.18,1.18])beam(cw,V(X(u),y,vw+d),V(X(u),y+1.05,vw+d),V(0,0,1),.05,.05);if(k>1)beam(hang,V(X(u),y,vw),V(X(u),H(u,vw)-SHELL-2*LAT-.1,vw),V(0,0,1),.035,.035)}
   const pl=prism(L0,'timber',[[X(100),-23],[X(112),-23],[X(112),-14.5],[X(100),-14.5]],y1-.25,y1,{edge:true});pl.userData.unit={t:'The canopy walk',s:'a timber climb into the lattice: a platform 6 m up, under the crest, looking down the sound'};
   for(let u=100;u<=112;u+=.6)for(const v of[-23,-14.5])beam(cw,V(X(u),y1,v),V(X(u),y1+1.05,v),V(0,0,1),.04,.04);for(const v of[-23,-14.5])beam(cw,V(X(100),y1+1.05,v),V(X(112),y1+1.05,v),V(0,1,0),.06,.08);
   for(const [u,v] of[[100,-23],[112,-23],[100,-14.5],[112,-14.5],[106,-23],[106,-14.5]])beam(hang,V(X(u),y1,v),V(X(u),H(u,v)-SHELL-2*LAT-.1,v),V(0,0,1),.04,.04);
   for(let k=0;k<38;k++){const top=y1-(k+1)*(y1-DECK)/39;beam(cw,V(X(112+k*.24),top,-20.2),V(X(112+(k+1)*.24),top,-20.2),V(0,1,0),2.2,.06)}for(const d of[-1.1,1.1])beam(cw,V(X(112),y1+1.05,-20.2+d),V(X(121.4),DECK+1.05,-20.2+d),V(0,1,0),.06,.08);
   emit(L0,cw,'timber',{edge:true});emit(L0,hang,'steel');for(let k=0;k<6;k++)person(X(101+k*2),y1,-21+((k%2)?3.5:0));for(let k=0;k<3;k++)person(X(80+k*7),DECK+.12+(y1-DECK)*(k*7+6)/26,vw)}
  for(let k=0;k<14;k++){const [x,z]=[X(83+R()*24),-4.2+R()*.8];asset('bench_backless',x,DECK,z+(k%2?1.4:0),Math.PI/2,1)}for(let k=0;k<8;k++)person(X(POOLS.warm.u0+2+R()*21),DECK-1.05,POOLS.warm.v0+1+R()*9);
  for(let k=0;k<12;k++){const u=84+k*2,v=-3.6;inst(L0,'timber',X(u),DECK+.3,v,.7,.12,1.9,0);inst(L0,'fabric',X(u),DECK+.38,v,.62,.04,1.6,0,[0xf2efe8,0x2f63a8,0xd8452e][k%3])}
  const [lx,lz]=[X(79.6),-11.5];inst(L0,'timber',lx,DECK+1.1,lz,.12,2.2,.12,0);inst(L0,'timber',lx,DECK+2.2,lz,.9,.12,.9,0);person(lx,DECK+2.26,lz);
  for(let k=0;k<8;k++)inst(M.L.water,'paint',X(172+k*.4),-1.0,-24-k*1.2,.6,.3,4.2,.3,[0xe2a93a,0xd8452e,0x2f63a8,0x5d9a5b][k%4]);
  box(M.L.building,'timber',X(173),-.6,-31,8,.5,3,{edge:false});
  for(const dz of[-2.5,2.5]){inst(M.L.building,'steel',8.8,PROM+4,dz,.08,8,.08,0,0xe9e6df);inst(M.L.building,'fabric',8.8+.7,PROM+7.3,dz,1.4,.9,.02,0,dz<0?0x2f63a8:0xf2c200)}
  for(let k=0;k<10;k++)asset('bicycle',10.4,PROM,9+k*.9,Math.PI/2,1,[0x2f63a8,0xc8442e,0x3a3f44][k%3]);
  {const inPool=(u,v)=>Object.values(POOLS).some(q=>u>q.u0-1&&u<q.u1+1&&v>q.v0-1&&v<q.v1+1)||(u>31&&u<75&&Math.abs(v)<20)||(u<29&&v<8)||SAUNAS.some(([su,sv])=>u>su-1&&u<su+5&&Math.abs(v-sv)<3);let n=0,t=0;
   while(n<44&&t<600){t++;const u=76+R()*92,v=-20+R()*40;if(inPool(u,v))continue;person(X(u),DECK,v);n++}}}
 /* ================= the wave: shingle shell, glass seams, glulam lattice, edge beam ================= */
 {const nearT=(q,v)=>TROUGH.some(t=>Math.abs(q-t)<1.6);
  const top=shear(L1,'ftimber',(u,v)=>H(u,v),1.25,(q,v)=>!nearT(q,v),true,.35,true);top.userData.unit={t:'The wave',s:'one roof, 190 m · larch shingles on a gridshell of crossing glulam laths · crests 13 m, troughs 5 m, 20 m at the tip'};
  shear(L1,'shell',(u,v)=>H(u,v)-SHELL,1.25,(q,v)=>!nearT(q,v),false,.5);
  const gl=shear(L1,'glass',(u,v)=>H(u,v)-.05,1.25,(q,v)=>nearT(q,v),true);gl.userData.unit={t:'Glass seam',s:'a strip of glass in every trough lights the deck below'};
  /* fascia round the edge */
  const fs=Geo(),edge=[];for(let u=ROOF.u0;u<ROOF.u1;u+=1.5)edge.push([u,vEdge(u,-1)]);{const a=vEdge(ROOF.u1,-1),b=vEdge(ROOF.u1,1);for(let k=0;k<40;k++)edge.push([ROOF.u1,a+(b-a)*k/40])}for(let u=ROOF.u1;u>ROOF.u0;u-=1.5)edge.push([u,vEdge(u,1)]);{const a=vEdge(ROOF.u0,1),b=vEdge(ROOF.u0,-1);for(let k=0;k<40;k++)edge.push([ROOF.u0,a+(b-a)*k/40])}
  for(let i=0;i<edge.length;i++){const [u1,v1]=edge[i],[u2,v2]=edge[(i+1)%edge.length];const a=V(X(u1),H(u1,v1)+.03,v1),b=V(X(u2),H(u2,v2)+.03,v2),c=V(X(u2),H(u2,v2)-SHELL-.06,v2),d=V(X(u1),H(u1,v1)-SHELL-.06,v1);quad(fs,a,b,c,d);quad(fs,a,d,c,b)}
  emit(L1,fs,'timber',{edge:true});
  {const cap=Geo();for(let i=0;i<edge.length;i++){const [u1,v1]=edge[i],[u2,v2]=edge[(i+1)%edge.length];const a=V(X(u1),H(u1,v1)+.15,v1),b=V(X(u2),H(u2,v2)+.15,v2),c=V(X(u2),H(u2,v2)+.03,v2),d=V(X(u1),H(u1,v1)+.03,v1);quad(cap,a,b,c,d);quad(cap,a,d,c,b)}emit(L1,cap,'paint',{use:String(0x5f8f80)})}
  /* pendant lamps from the lattice over the open deck */
  for(let u=80;u<162;u+=7)for(const v of[-15,-2,4]){if(u>126&&u<160&&Math.abs(v)<12)continue;const y=H(u,v)-SHELL-2*LAT-.05,yl=DECK+3.6;inst(L1,'steel',X(u),(y+yl)/2,v,.02,y-yl,.02,0,0x2d3137);inst(L1,'lamp',X(u),yl-.15,v,.55,.32,.55,0,0xfff1d0)}
  /* the lattice: two families of glulam laths 2 m apart, crossing at 90°, hung under the shell */
  const lat=Geo(),inR=(u,v)=>{const q=u-.45*v;return u>=ROOF.u0+.3&&u<=ROOF.u1-.3&&v>=VE(q,-1)+.35&&v<=VE(q,1)-.35};
  for(const fam of[1,-1]){const dy=-SHELL-LAT/2-.01-(fam<0?LAT:0);for(let c=-62.26;c<230;c+=2.83){let prev=null;for(let s=-39.62;s<=40;s+=1.415){const u=c+s,v=fam*s;if(!inR(u,v)){prev=null;continue}const P=V(X(u),H(u,v)+dy,v);if(prev)beam(lat,prev.P,P,nrm((prev.u+u)/2,(prev.v+v)/2),.13,LAT);prev={P,u,v}}}}
  /* edge beam and two crest beams that tie the shell */
  for(let i=0;i<edge.length;i++){const [u1,v1]=edge[i],[u2,v2]=edge[(i+1)%edge.length];beam(lat,V(X(u1),H(u1,v1)-SHELL-.45,v1),V(X(u2),H(u2,v2)-SHELL-.45,v2),nrm(u1,v1),.42,.9)}
  const lm=emit(L1,lat,'timber',{edge:true});lm.userData.unit={t:'Glulam lattice',s:'≈4,000 spruce laths 130 × 300 mm, two layers bolted at every crossing'};
  /* twelve timber trees: four bundled posts, a steel collar, six arms to the lattice */
  const tg=Geo();TREES.forEach(([u,v])=>{const base=V(X(u),DECK,v),top=V(X(u),DECK+4.4,v);for(const [a,b] of[[-1,-1],[1,-1],[1,1],[-1,1]]){beam(tg,V(base.x+a*.28,DECK,base.z+b*.28),V(top.x+a*.2,top.y,top.z+b*.2),V(0,0,1),.32,.32)}
   for(const [du,dv] of[[-6,-5],[6,-5],[-6,5],[6,5],[-8,0],[8,0]]){const tu=u+du,tv=v+dv;beam(tg,V(top.x,top.y-.1,top.z),V(X(tu),H(tu,tv)-SHELL-2*LAT-.1,tv),V(0,1,0),.34,.34)}});
  const tm=emit(L0,tg,'timber',{edge:true});tm.userData.unit={t:'Timber tree',s:'four glulam posts, a steel collar at 4.4 m, six arms to the lattice · 13 of them, placed where the pools and saunas leave room'};
  TREES.forEach(([u,v])=>{box(L0,'steel',X(u),DECK+4.3,v,.95,.5,.95,{edge:false});box(L0,'concrete',X(u),DECK+.15,v,1.4,.3,1.4,{edge:false})})}
 /* ================= the Western Harbour: streets, perimeter blocks round courtyards, parking ================= */
 {const ctx=M.L.context,G1=M.L.ground,STX=[34,84,134,184],STZ=[];for(let z=-270;z<=270;z+=62)STZ.push(z);
  for(const x of STX)box(G1,'road',x,.05,0,9,.1,560,{edge:false});for(const z of STZ)box(G1,'road',(STX[0]+STX[STX.length-1])/2,.065,z,STX[STX.length-1]-STX[0]+9,.1,9,{edge:false});
  for(const x of STX)for(const s of[-1,1])box(G1,'path',x+s*6.3,.08,0,3.6,.16,560,{edge:false,plain:true});
  const CARS=['car_compact_ev','car_hatchback','car_sedan','car_estate','car_suv','van'],CC=[0xe9e6df,0x2b2f36,0x9aa2a8,0x7a2e2a,0x31476b,0xd8d2c2];
  for(const x of STX.slice(1))for(let z=-268;z<268;z+=5.8){if(STZ.some(q=>Math.abs(q-z)<8)||R()<.4)continue;asset(CARS[(R()*CARS.length)|0],x+3.2,.12,z,R()<.5?0:Math.PI,1,CC[(R()*CC.length)|0])}
  const MAT=[['fbrick',null],['facade',null],['ftimber',null],['stucco',0xd9d4cb],['stucco',0x9aa3a8],['fbrick',null],['stucco',0xe7e2d6],['stucco',0x4f7fb0],['stucco',0x7f9f6a],['stucco',0xd9a441],['stucco',0xb8503f],['stucco',0x3c4a52]];
  for(let a=0;a<STX.length-1;a++)for(let b=0;b<STZ.length-1;b++){const x0=STX[a]+4.5+2,x1=STX[a+1]-4.5-2,z0=STZ[b]+4.5+2,z1=STZ[b+1]-4.5-2,D=12;
   if(a===0&&Math.abs((z0+z1)/2)<40){box(G1,'lawn',(x0+x1)/2,.12,(z0+z1)/2,x1-x0,.24,z1-z0,{edge:false});for(let k=0;k<6;k++)asset('tree_lime',x0+4+R()*(x1-x0-8),.24,z0+4+R()*(z1-z0-8),R()*6,.9,0x6f8a46);ZQ('Bath park',(x0+x1)/2,(z0+z1)/2,x1-x0,z1-z0);continue}
   box(G1,'lawn',(x0+x1)/2,.1,(z0+z1)/2,x1-x0-2*D,.2,z1-z0-2*D,{edge:false});for(let k=0;k<3;k++)asset(R()<.5?'tree_birch':'tree_maple',x0+D+3+R()*(x1-x0-2*D-6),.2,z0+D+3+R()*(z1-z0-2*D-6),R()*6,.85,0x6f8a46);
   const segs=[];const side=(xa,za,xb,zb,nx,nz)=>{const L=Math.hypot(xb-xa,zb-za);let s=0;while(s<L-4){const w=Math.min(L-s,10+R()*12);segs.push([xa+(xb-xa)*(s+w/2)/L,za+(zb-za)*(s+w/2)/L,w,nx,nz,(xb-xa)/L,(zb-za)/L]);s+=w}};
   side(x0+D,z0,x1-D,z0,0,-1);side(x0+D,z1,x1-D,z1,0,1);side(x0,z0,x0,z1,-1,0);side(x1,z0,x1,z1,1,0);
   if(R()<.45){const cxT=R()<.5?x0+8.5:x1-8.5,czT=R()<.5?z0+8.5:z1-8.5,flT=10+((R()*6)|0),hT=flT*3.1;inst(ctx,'facade',cxT,hT/2,czT,15,hT,15,0,null);for(let f=1;f<flT;f++){inst(ctx,'concrete',cxT,f*3.1-.05,czT,16.6,.18,16.6,0,0xe2ded6);for(const [dx,dz,sx,sz] of[[0,8.3,15,.04],[0,-8.3,15,.04],[8.3,0,.04,15],[-8.3,0,.04,15]])inst(ctx,'balu',cxT+dx,f*3.1+.45,czT+dz,sx,.9,sz,0)}
    for(let f=0;f<flT;f++)for(const [dx,dz,sx,sz] of[[0,7.55,13,.1],[0,-7.55,13,.1],[7.55,0,.1,13],[-7.55,0,.1,13]])inst(ctx,'win',cxT+dx,f*3.1+1.6,czT+dz,sx,2,sz,0);inst(ctx,'pv',cxT,hT+.1,czT,12,.1,12,0)}
   segs.forEach(([cx,cz,w,nx,nz,tx,tz])=>{const px=cx-nx*D/2,pz=cz-nz*D/2,town=a===0&&R()<.55,fl=town?3:4+((R()*4)|0)+(a===0?1:0),h=fl*3.1+.6,[role,col]=MAT[(R()*MAT.length)|0],ry=-Math.atan2(tz,tx),ww=w-.06;
    if(town){const nU=Math.max(2,Math.round(w/5.5)),uw=w/nU;for(let k=0;k<nU;k++){const u=-w/2+uw*(k+.5),qx=px+tx*u,qz=pz+tz*u,[r2,c2]=MAT[(R()*MAT.length)|0],hh=3*3.1+(R()<.5?.6:1.8);inst(ctx,r2,qx,hh/2,qz,uw-.05,hh,D,ry,c2);
      const gr=new T.Group();gr.position.set(qx,hh,qz);gr.rotation.y=ry;ctx.add(gr);for(const sd of[-1,1]){const rb=box(gr,'roofdark',0,.74,sd*D/4,uw-.04,.14,D/2/Math.cos(.45)+.3,{edge:false});rb.rotation.x=sd*.45}
      for(let f=0;f<3;f++)for(const sv of[1,-1])inst(ctx,'win',qx+nx*sv*(D/2+.05),f*3.1+(f?1.7:1.3),qz+nz*sv*(D/2+.05),uw*.55,f?1.8:2.4,.12,ry)}return}
    inst(ctx,role,px,h/2,pz,ww,h,D,ry,col);
    const rt=R();if(rt<.3)inst(ctx,'lawn',px,h+.06,pz,ww-.6,.12,D-.6,ry,0x7d9a5e);else if(rt<.55){const sh=new T.Group();sh.position.set(px,h,pz);sh.rotation.y=ry;ctx.add(sh);const pb=box(sh,'roofdark',0,.9,0,ww,.14,D+.4,{edge:false});pb.rotation.x=Math.atan2(1.8,D)}else if(rt<.75){inst(ctx,'roofdark',px,h+1.1,pz,ww-.04,.14,D*.55,ry);inst(ctx,role,px,h+.55,pz,ww-.04,1.1,D*.5,ry,col)}else inst(ctx,'pv',px,h+.15,pz,ww-1,.1,D-2,ry);
    const nb=Math.max(2,Math.floor(w/2.6));for(let f=0;f<fl;f++)for(let k=0;k<nb;k++){const u=-w/2+w*(k+.5)/nb;for(const sv of[1,-1]){const x=px+tx*u+nx*sv*(D/2+.05),z=pz+tz*u+nz*sv*(D/2+.05),y=f*3.1+(f?1.7:1.5);
      inst(ctx,'win',x,y,z,f?1.5:2.2,f?1.8:2.6,.12,ry);if(f&&role==='facade'&&k%2===0)inst(ctx,'timber',x+tx*.95,y,z,.14,3.1,.5,ry);if(f&&sv>0&&(k+f)%2===0){inst(ctx,'concrete',px+tx*u+nx*(D/2+.8),y-.92,pz+tz*u+nz*(D/2+.8),2.2,.16,1.5,ry,0xd8d4cc);inst(ctx,'balu',px+tx*u+nx*(D/2+1.5),y-.4,pz+tz*u+nz*(D/2+1.5),2.2,.9,.04,ry)}}}})}
  /* a tall twisting tower to the north, the harbour's landmark */
  for(let k=0;k<9;k++){const g=new T.Group();g.position.set(150,k*20,-330);g.rotation.y=k*.11;ctx.add(g);box(g,'facade',0,10,0,22,19.4,22);for(let f=0;f<6;f++)box(g,'win',0,2+f*3.1,11.05,20,1.6,.1,{edge:false});box(g,'concrete',0,19.7,0,22.4,.6,22.4,{edge:false})}
  people(80,110,0,160,500,{y:.16})}
 /* ================= floors, footprints ================= */
 const vv=(x,y,z)=>new T.Vector3(x,y,z);
 L0.userData.info={t:'Deck · pools, saunas, the sea',s:'+1.6 m · 7,480 m²'};L0.userData.fl={name:'Deck',lv:0,y:DECK,area:7480,fg:L0,rooms:[
  {nm:'Entrance and changing rooms',use:'service',ar:700,local:vv(X(14),DECK+1.4,-7)},{nm:'Café',use:'cafe',ar:200,local:vv(X(13),DECK+1.4,14)},{nm:'The 25 m pool hall',use:'sport',ar:1600,local:vv(X(53),DECK+1.4,0)},
  {nm:'Warm saltwater pool',use:'sport',ar:280,local:vv(X(95),DECK+1.4,-11)},{nm:'Six saunas',use:'sport',ar:110,local:vv(X(100),DECK+1.4,16)},{nm:'The sea pool',use:'sport',ar:660,local:vv(X(143),DECK+1.4,0)},{nm:'Sea steps',use:'event',ar:350,local:vv(X(166),DECK+1.4,0)}]};
 L1.userData.info={t:'The wave · roof',s:'+5 to +20 m · 9,600 m²'};L1.userData.fl={name:'Roof',lv:1,y:13,area:9600,fg:L1,rooms:[{nm:'The wave · glulam gridshell',use:'event',ar:9600,local:vv(X(92),16,0)}]};
 M.floorList.push(L0,L1);
 M.fps.push({name:'The pier',x:X(85),z:0,w:170,d:44,ry:0,floors:1,top:DECK+.2,lvTop:0,kind:'vol',label:false,use:'culture',y0:DECK,poly:[[X(0),-22],[X(170),-22],[X(170),22],[X(0),22]],area:7480},
  {name:'The wave · roof',x:X(92),z:0,w:0,d:0,ry:0,floors:0,top:22,kind:'zone',label:false,area:9600});
 ZQ('Sundspromenaden',6,-120,12,80);ZQ('Öresund',-260,0,100,300);
 /* centre the baths on the model origin: everything moves 91 m east */
 const SX=91;['ground','context','water','land','building'].forEach(k=>{M.L[k].position.x+=SX});M.fps.forEach(f=>{f.x+=SX;if(f.poly)f.poly=f.poly.map(([x,z])=>[x+SX,z])});
 M.R1=104;M.cy=7;M.walkStart={x:-14,y:1.6,z:0,yaw:Math.PI/2}};
return function(p,R){M=K.M;gen(p,R);};
});
