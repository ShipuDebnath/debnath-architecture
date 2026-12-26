/* Debnath Studio · Kestrel Tower (kestrel-tower) · project model, redesigned.
   112 m on the Maas embankment in Rotterdam. Three stacked volumes — 18, 8 and 6 storeys — each a stack of soft-cornered
   precast plates that turn a little on every floor, like a kestrel holding itself in the wind. Each plate steps out to make
   a deep outdoor room for every home. Between the volumes, two sky gardens. At the foot, the podium lifts its canopy over the
   tram stop: a thin roof pierced by seven daylight oculi on tapered columns, with the lobby, café and a glass bicycle hall below. */
Studio.register('kestrel-tower',function(K){'use strict';
const {ZQ,bikes,boat,box,cars,context,ground,lampAt,people,site,tree,volume,mesh,rrShape,rrPath,tracks,train,asset,AGEO,pickA,T}=K;
let M;
const gen=(p,R)=>{ground({water:58});site(170,100,0,-4);M.tc=[0x3f6a35,0x4c7a3e,0x5a8546];
 /* river promenade with sitting steps down to the Maas */
 box(M.L.ground,'stone',0,.1,47,240,.1,22,{edge:false});
 for(let k=0;k<5;k++)box(M.L.ground,'stone',-30,-.15-k*.25,55.6+k*.6,90,.3,.6,{edge:false});
 for(let x=-110;x<=110;x+=11)tree(x,41,.95,'tree_plane',.15);for(let x=-105;x<=105;x+=22)lampAt(x,.15,52,0,'lamp_park');
 if(AGEO.bench_timber)for(let x=-100;x<=100;x+=25)asset('bench_timber',x,.15,45,0);people(60,0,48,220,12,{y:.15});
 boat(30,86,.3,12);boat(-50,104,-.4,9.5);boat(80,120,1.2,18);
 /* tram street */
 box(M.L.ground,'road',0,.07,-62,700,.12,18,{edge:false});tracks(-58,2,700,.05);train(-180,-60.25,5,0xe9e6df);cars(10,-300,300,-66,0,{lane:1.6});
 /* podium: lobby, café and shops, three storeys, soft corners */
 const PH=3,PF=4.6;volume({name:'Podium · lobby, café and shops',x:0,z:2,w:48,d:34,floors:PH,fh:PF,skin:'glass',skinRole:'win',fin:3,round:6,over:.5,pv:false,parapet:false,roof:false,use:'mixed'});
 const PT=PH*PF;{const g=new T.ExtrudeGeometry(rrShape(50,36,7),{depth:.5,bevelEnabled:false,curveSegments:12});g.rotateX(-Math.PI/2);const m=mesh(M.L.building,g,'slab',{edge:true});m.position.set(0,PT,2);
  box(M.L.building,'lawn',0,PT+.62,2,44,.22,30,{edge:false});for(let i=0;i<16;i++)tree(-19+R()*38,2+(R()-.5)*26,.75,pickA(R,['tree_cherry','tree_birch','tree_maple']),PT+.7);
  people(26,0,2,40,26,{y:PT+.7});ZQ('Residents’ roof garden · 620 m²',0,2,44,30,null,PT+2)}
 /* the tram canopy: a thin roof with seven daylight oculi on tapered columns */
 {const cs=rrShape(58,26,9);[[-20,-4,3.2],[-8,5,2.4],[4,-3,3.8],[16,4,2.6],[-14,7.5,1.6],[22,-6,1.8],[-1,8,1.4]].forEach(([x,y,r])=>{const h=new T.Path();h.absarc(x,y,r,0,Math.PI*2,true);cs.holes.push(h)});
  const g=new T.ExtrudeGeometry(cs,{depth:.45,bevelEnabled:true,bevelThickness:.12,bevelSize:.12,bevelSegments:2,curveSegments:24});g.rotateX(-Math.PI/2);const m=mesh(M.L.building,g,'concrete',{edge:true});m.position.set(-4,8.4,-30);
  m.userData.unit={t:'Tram canopy',s:'1,150 m² covered plaza · seven daylight oculi · 8.4 m clear'};
  for(const [x,z] of[[-26,-36],[-10,-24],[6,-38],[20,-26],[-20,-22],[14,-34]]){const cg=new T.CylinderGeometry(.55,.28,8.4,16);const c=mesh(M.L.building,cg,'concrete',{edge:false});c.position.set(x,4.2,z)}
  box(M.L.ground,'stone',-4,.12,-30,60,.08,28,{edge:false});box(M.L.building,'concrete',-4,.4,-49,52,.8,3.2);
  if(AGEO.bus_shelter)for(const x of[-22,4])asset('bus_shelter',x,.8,-49,Math.PI);if(AGEO.cafe_set)for(let k=0;k<8;k++)asset('cafe_set',-24+k*5.6,.15,-18,0,1,pickA(R,[0x2f4a3a,0x8a3a2a,0xd8cfbf]));
  people(70,-4,-30,54,22,{y:.15});ZQ('Covered plaza to the tram',-4,-30,58,26,null,10)}
 /* three volumes, each plate turning a little; sky gardens between them */
 let y=PT+.5,lv=PH;const VOL=[['Lower tower',18,28,22,-4,0,.010,4.5],['Middle tower',8,22,19,-6,3,-.016,4],['Crown',6,15,15,-3,1,.028,4]];
 let rot=0;VOL.forEach(([nm,n,w,d,x,z,tw,r],i)=>{const r0=rot;
  volume({name:`${nm} · ${n} floors`,x,z,w,d,y0:y,floors:n,fh:3.2,skin:'glass',skinRole:'win',fin:2.4,balc:1.8,over:.6,level0:lv,round:r,twist:f=>r0+f*tw,shift:f=>(((f*7)%5)-2)*.35,roof:i===2,pv:false,use:'res'});
  rot=r0+n*tw;y+=n*3.2;lv+=n;
  if(i<2){/* sky garden on the plate where the next volume begins */const gy=y;const g=new T.ExtrudeGeometry(rrShape(w+2,d+2,r+1),{depth:.4,bevelEnabled:false,curveSegments:10});g.rotateX(-Math.PI/2);const m=mesh(M.L.building,g,'slab',{edge:true});m.position.set(x,gy,z);m.rotation.y=rot;
   const bs=rrShape(w+2,d+2,r+1);bs.holes.push(rrPath(w+1.86,d+1.86,r+.94));const bg=new T.ExtrudeGeometry(bs,{depth:1.2,bevelEnabled:false,curveSegments:10});bg.rotateX(-Math.PI/2);const bm=mesh(M.L.building,bg,'balu',{edge:false});bm.position.set(x,gy+.4,z);bm.rotation.y=rot;
   for(let k=0;k<9;k++){const a=k/9*Math.PI*2;tree(x+Math.cos(a)*(w/2-1),z+Math.sin(a)*(d/2-1),.6,pickA(R,['tree_birch','tree_cherry']),gy+.4)}
   ZQ(i?'Upper sky garden':'Lower sky garden',x,z,w,d,null,gy+3);y+=.6}});
 /* crown lantern and mast */
 {const g=new T.CylinderGeometry(4.2,5.2,6,24,1,true);const m=mesh(M.L.building,g,'glass',{edge:false});m.position.set(-3,y+3.6,1);for(let k=0;k<24;k++){const a=k/24*Math.PI*2;box(M.L.building,'steel',-3+Math.cos(a)*4.9,y+3.6,1+Math.sin(a)*4.9,.18,6,.18,{edge:false})}
  box(M.L.building,'roof',-3,y+6.8,1,9,.4,9);box(M.L.building,'steel',-3,y+13,1,.35,12,.35)}
 /* bicycle hall: a long glass pavilion with a planted roof */
 volume({name:'Bicycle hall · 900 spaces',x:44,z:-6,w:14,d:32,floors:1,fh:3.8,skin:'glass',fin:2.2,round:3,roofRole:'lawn',pv:false,use:'transport'});for(let k=0;k<6;k++)bikes(10,44,-19+k*5,11);
 context(130,380,48,12,44,(x,z)=>z<36&&!(Math.abs(x)<100&&z>-80));
 M.R1=Math.max(70,y*.72);M.cy=y*.42;M.hk=1.35};
return function(p,R){M=K.M;gen(p,R);};
});
