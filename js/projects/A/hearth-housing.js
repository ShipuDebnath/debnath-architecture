/* Debnath Studio · Hearth Housing (hearth-housing) · project model, from the approved draft (sketches/hearth-housing-c1..c8, option B: the twisting lattice).
   A ring of Copenhagen yellow brick round a quiet court between the S-train and the ring road; in the court three towers of 24, 19 and 15 storeys
   whose 20 m floors turn 2.6° every storey inside a glulam-and-cast-steel diagrid round a straight concrete core; in the middle the hearth hall,
   a round glass room under a timber gridshell dome with a fire and a chimney; the kindergarten, a roofed sports court, allotments, bike halls.
   x east, z south (the ring road), y up, metres. The sketches use z north: z here = −zN (tools/concept-sketch/hearth-housing-B/geo.js). */
Studio.register('hearth-housing',function(K){'use strict';
const {box,mesh,inst,asset,T,ZQ,ground}=K;
let M,R;
const V=(x,y,z)=>new T.Vector3(x,y,z),D2R=Math.PI/180,PI=Math.PI;
/* ---------- design geometry (identical to the sketches, z flipped) ---------- */
const FH=3.1,GF=4.2,TS=20,TW=2.6*D2R,CORE=7;
const N={x0:-118,x1:118,z0:-44,z1:-32,f:5,gates:[-50,40]},W={x0:-118,x1:-106,z0:-32,z1:22,f:4};
const S=[{x0:-118,x1:-46,z0:22,z1:34,f:4},{x0:-28,x1:30,z0:22,z1:34,f:4},{x0:48,x1:88,z0:22,z1:34,f:4}];
const TOW=[{n:'West tower',x:-62,z:-8,f:24},{n:'Middle tower',x:2,z:-2,f:19},{n:'East tower',x:64,z:-10,f:15}];
const HALL={x:36,z:6,r:12,h:7,dome:6.6},KG={x0:-40,x1:-18,z0:4,z1:14},SPORT={x0:-96,x1:-70,z0:0,z1:14},ALLOT={x0:-30,x1:20,z0:-28,z1:-16};
const BIKE=[[-50,-28],[60,-28]],SCHOOL={x0:96,x1:122,z0:12,z1:30},RAIL=[-54,-58],ROAD={z0:38,z1:46};
const hB=b=>GF+(b.f-1)*FH;                                         /* top of a block */
/* a tower's floor i, its square of side s turned by i·2.6° (engine coords; matches the sketch's corners with z flipped) */
const corners=(t,i,s=TS)=>{const a=i*TW,h=s/2;return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>{const xN=(u*Math.cos(a)-v*Math.sin(a))*h,zN=(u*Math.sin(a)+v*Math.cos(a))*h;return[t.x+xN,t.z-zN]})};
const loc=(t,i,u,v)=>{const a=i*TW,xN=u*Math.cos(a)-v*Math.sin(a),zN=u*Math.sin(a)+v*Math.cos(a);return[t.x+xN,t.z-zN]};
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
const C={ybrick:0xd9c08a,brick:0xa65a3f,oak:0xc89a62,glulam:0xc08a52,steel:0x5a5e63,dark:0x2b2f36,linen:0xf3efe6,conc:0xcfc9bd,pv:0x1d2b44,leaf:0x4f7e40,red:0xc4532f,yel:0xe9c25a,blue:0x3d5a6e,sofa:[0x5b6b78,0x8a3a2a,0x3f5e3c,0xc9a46a,0x6d655a,0x2f5f8d]};
/* ---------- the sun over Copenhagen ---------- */
const LAT=55.7;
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
 /* floors for the exploded view: the ground, then the towers in three bands of eight storeys, with the block's upper floors in the first */
 const L0=mk(0),L1=mk(1),L2=mk(2),L3=mk(3);const band=i=>i<1?L0:i<8?L1:i<16?L2:L3;
 M.sunFn=h=>{const d=SDIR(h);return d};
 ground();
 site();block();towers();hall();kindergarten();sport();court();rail();street();context();refine();
 flushGB();meta();

 /* ---------------------------------------------------------------- the site: court, pavements, paths */
 function site(){
  const gP=gb(G0,'site',null,false),gL=gb(G0,'lawn',null,false),gK=gb(G0,'kerb',null,false);
  bx(gP,-125,125,0,.1,-46,37);                                               /* pavement round the ring and in the gates */
  bx(gL,-106,94,.1,.14,-32,22);                                              /* the court's lawn */
  /* paths in pale granite over the lawn */
  const gW=gb(G0,'stone','0xd9d2c4',false),path=(pts,w)=>{for(let i=0;i<pts.length-1;i++){const [xa,za]=pts[i],[xb,zb]=pts[i+1];beam(gW,V(xa,.16,za),V(xb,.16,zb),V(0,1,0),w,.05)}};
  path([[-37,22],[-37,14],[-10,0],[24,2],[39,22]],3.2);path([[-50,-32],[-50,-20],[-20,-6],[2,6]],3.2);path([[40,-32],[50,-20],[42,-6]],3.2);path([[-100,-22],[-100,20]],2.4);path([[-106,-26],[94,-26]],2);path([[94,-30],[94,20],[92,22]],2.4);
  /* kerbs along the ring road and the S-train fence */
  bx(gK,-125,125,0,.18,36.6,37);bx(gK,-125,125,0,.18,-46.4,-46);
  for(let x=-124;x<125;x+=2.5){inst(G0,'steel',x,1,-47,.05,2,.05,0,0x5a5e63)}bx(gb(G0,'steel','0x7a7f85',false),-125,125,.1,2,-47.02,-46.98);
 }
 /* ---------------------------------------------------------------- the brick ring */
 function block(){
  const gB=gb(L0,'ybrick',null,true),gBu=gb(L1,'ybrick',null,true),gR=gb(L1,'roof',null,true),gS=gb(L1,'stone','0xe4ddd0',true),gWn=gb(L1,'win',null,false),gWg=gb(L0,'win',null,false),gF=gb(L1,'frame','0x3a3f45',false),gF0=gb(L0,'frame','0x3a3f45',false);
  const gBal=gb(L1,'concrete',null,true),gBg=gb(L1,'balu',null,false),gRail=gb(L1,'steel','0x3a3f45',false),gWG=gb(L1,'glass',null,false,true),gPV=gb(L1,'pv',null,false);
  /* the north bar: its ground floor is cut by two gates into the court */
  {let xs=N.x0;for(const g of N.gates){bx(gB,xs,g-3,0,GF,N.z0,N.z1);xs=g+3}bx(gB,xs,N.x1,0,GF,N.z0,N.z1);
   for(const g of N.gates){bx(gb(L0,'concrete',null,true),g-3,g+3,GF-.3,GF,N.z0,N.z1);for(let k=0;k<4;k++)inst(L0,'lamp',g,GF-.35,N.z0+1.5+k*3,.3,.06,.3,0)}}
  barFaces(N,[[N.z1,1,'court'],[N.z0,-1,'rail']]);barFaces(W,[[W.x1,1,'court'],[W.x0,-1,'road']]);S.forEach(b=>barFaces(b,[[b.z0,-1,'court'],[b.z1,1,'shop']]));
  /* corners where the bars meet are filled by the mass; the end walls of the south bars get a window column */
  S.forEach(b=>{for(const xe of[b.x0,b.x1])for(let f=1;f<b.f;f++){const y=GF+(f-1)*FH;bx(gWn,xe-(xe===b.x0?.03:-.0),xe+(xe===b.x0?0:.03),y+.75,y+2.4,27,29)}});
  function barFaces(b,list){const along=b.x1-b.x0>b.z1-b.z0;barMass(b,b===N);for(const [fz,dir,kind] of list)facadeImpl(b,fz,dir,kind,along)}
  function barMass(b,noGF){const top=hB(b);if(!noGF)bx(gB,b.x0,b.x1,0,GF,b.z0,b.z1);bx(gBu,b.x0,b.x1,GF,top,b.z0,b.z1);bx(gR,b.x0+.3,b.x1-.3,top,top+.15,b.z0+.3,b.z1-.3);
   for(const [x0,x1,z0,z1] of[[b.x0,b.x1,b.z0,b.z0+.3],[b.x0,b.x1,b.z1-.3,b.z1],[b.x0,b.x0+.3,b.z0,b.z1],[b.x1-.3,b.x1,b.z0,b.z1]]){bx(gBu,x0,x1,top,top+.7,z0,z1);bx(gS,x0-.04,x1+.04,top+.7,top+.78,z0-.04,z1+.04)}
   const along=b.x1-b.x0>b.z1-b.z0;if(along){for(let x=b.x0+3;x<b.x1-4;x+=2.4)for(let r=0;r<3;r++)cube(gPV,V(x+1,top+.65,(b.z0+b.z1)/2-3+r*3),2.1,.05,1.7)}else{for(let z=b.z0+3;z<b.z1-4;z+=2.4)for(let r=0;r<3;r++)cube(gPV,V((b.x0+b.x1)/2-3+r*3,top+.65,z+1),1.7,.05,2.1)}}
  function facadeImpl(b,fz,dir,kind,along){const top=hB(b);const a0=along?b.x0:b.z0,a1=along?b.x1:b.z1,pt=(s,y,off=0)=>along?V(s,y,fz+dir*off):V(fz+dir*off,y,s),bxF=(g,s0,s1,y0,y1,o0,o1)=>{const A=pt(s0,y0,o0),B=pt(s1,y1,o1);bx(g,Math.min(A.x,B.x),Math.max(A.x,B.x),y0,y1,Math.min(A.z,B.z),Math.max(A.z,B.z))};
   const gRv=gb(L1,'ybrick','0xb89c66',true),gRv0=gb(L0,'ybrick','0xb89c66',true);
   /* a window: the pane set back, brick reveals and a soldier-course head, a slim frame and a centre mullion if it is wide */
   const W2=(s0,s1,y0,y1,g=gWn,gr=gRv,gf=gF)=>{bxF(g,s0,s1,y0,y1,-.02,.03);bxF(gr,s0-.12,s0,y0,y1,0,.16);bxF(gr,s1,s1+.12,y0,y1,0,.16);bxF(gr,s0-.12,s1+.12,y1,y1+.22,0,.18);
    bxF(gf,s0,s1,y0,y0+.06,0,.07);bxF(gf,s0,s1,y1-.06,y1,0,.07);bxF(gf,s0,s0+.06,y0,y1,0,.07);bxF(gf,s1-.06,s1,y0,y1,0,.07);if(s1-s0>1.5)bxF(gf,(s0+s1)/2-.03,(s0+s1)/2+.03,y0,y1,0,.07);if(y1-y0>2)bxF(gf,s0,s1,y1-.6,y1-.55,0,.07)};
   const bay=8.3,nb=Math.floor((a1-a0)/bay),b0=a0+((a1-a0)-nb*bay)/2;
   for(let k=0;k<nb;k++){const s=b0+k*bay;if(b===N&&N.gates.some(g=>Math.abs(g-(s+bay/2))<5))continue;
    if(kind==='shop'){bxF(gWg,s+.4,s+bay-.4,.3,3.4,-.02,.04);for(let q=0;q<=3;q++)bxF(gF0,s+.4+q*(bay-.8)/3-.04,s+.4+q*(bay-.8)/3+.04,.3,3.4,0,.08);bxF(gF0,s+.4,s+bay-.4,3.36,3.44,0,.08);
     const ac=pick([0x8a3a2a,0x3d5a6e,0x3f5e3c,0xc4532f,0x2b2f36]);const P0=pt(s+bay/2,3.75,.85);inst(L0,'container',P0.x,P0.y,P0.z,bay-.6,.05,1.7,0,ac,dir*.3);
     const P1=pt(s+bay/2,3.9,.06);inst(L0,'paint',P1.x,P1.y,P1.z,3.2,.36,.04,0,0xf3ebd9);
     for(let q=0;q<2;q++){const P2=pt(s+1.6+q*4.5,0,2.3);if(R()<.55){asset('cafe_set',P2.x,.1,P2.z,R()*6,1,0x2b2f36,LD);if(R()<.6)person(P2.x+.6,P2.z,.1,LD,{sit:true})}}}
    else if(kind==='rail'){bxF(gWg,s+1,s+bay-1,.4,3.6,-.02,.04);for(let q=0;q<=4;q++)bxF(gF0,s+1+q*(bay-2)/4-.03,s+1+q*(bay-2)/4+.03,.4,3.6,0,.06)}
    else{W2(s+.8,s+2,0,2.4,gWg,gRv0,gF0);W2(s+3,s+7.4,.9,3.2,gWg,gRv0,gF0);bxF(gF0,s+2.9,s+7.5,.8,.92,0,.16);const hn=pt(s+.4,2.2,.05);inst(L0,'paint',hn.x,hn.y,hn.z,along?.3:.02,.22,along?.02:.3,0,0x2b2f36);
     if(k%3===1){bxF(gb(L0,'concrete',null,true),s-.2,s+2.6,2.7,2.86,0,1.6);const P3=pt(s+1.4,2.62,1.3);inst(L0,'lamp',P3.x,P3.y,P3.z,.18,.08,.18,0);const P4=pt(s+4.2,0,1.4);asset('bike_rack',P4.x,.1,P4.z,along?0:PI/2,1,0x8b95a0,LD);if(R()<.7)asset('bicycle',P4.x,.1,P4.z,along?0:PI/2,1,pick([0x2b2f36,0x3d5a6e,0x8a3a2a,0xe8b24a]),LD)}}}
   for(let f=1;f<b.f;f++){const y=GF+(f-1)*FH;bxF(gS,a0,a1,y-.05,y+.05,0,.06);
    for(let k=0;k<nb;k++){const s=b0+k*bay;
     if(kind==='rail'){bxF(gWG,s+.15,s+bay-.15,y+.25,y+FH-.05,1.55,1.6);bxF(gBal,s,s+bay,y,y+.25,0,1.62);for(let q=0;q<=5;q++)bxF(gF,s+.15+q*(bay-.3)/5-.03,s+.15+q*(bay-.3)/5+.03,y+.25,y+FH-.05,1.55,1.63);bxF(gF,s+.15,s+bay-.15,y+1.05,y+1.1,1.55,1.63);
      W2(s+1,s+3.6,y+.4,y+2.6);W2(s+4.6,s+7.4,y+.4,y+2.6);if(R()<.35){const P=pt(s+2+R()*4,y+.25,1);inst(L1,'canopy',P.x,P.y+.55,P.z,.5,.7,.5,0,C.leaf);inst(L1,'body',P.x,P.y+.15,P.z,.35,.3,.35,0,0xb4583a)}}
     else{W2(s+.9,s+2.1,y,y+2.4);W2(s+3,s+5.2,y+.75,y+2.4);bxF(gS,s+2.86,s+5.34,y+.63,y+.75,0,.16);W2(s+6.1,s+7.5,y+.75,y+2.4);bxF(gS,s+5.96,s+7.64,y+.63,y+.75,0,.16);
      if(kind==='court'||(kind!=='court'&&k%2)){bxF(gBal,s+.5,s+5.5,y-.12,y+.06,0,1.5);bxF(gBg,s+.5,s+5.5,y+.06,y+1.05,1.46,1.5);bxF(gBg,s+.5,s+.54,y+.06,y+1.05,0,1.5);bxF(gBg,s+5.46,s+5.5,y+.06,y+1.05,0,1.5);bxF(gRail,s+.5,s+5.5,y+1.05,y+1.1,1.44,1.52);
       const P=pt(s+1.1,y+.06,.95);if(R()<.55){inst(L1,'body',P.x,P.y+.2,P.z,.4,.4,.4,0,0xb4583a);inst(L1,'canopy',P.x,P.y+.65,P.z,.5,.6,.5,0,pick([C.leaf,0x6f9a4a,0xd94a5a]))}
       const Q=pt(s+3.6,y+.06,.75);if(R()<.4){inst(L1,'container',Q.x,Q.y+.45,Q.z,.5,.05,.5,0,0x2b2f36);inst(L1,'body',Q.x,Q.y+.36,Q.z,.5,.04,.5,0,0xf2f2ee)}
       if(R()<.12){const Lr=pt(s+3,y+1.7,1.3);for(let c=0;c<4;c++)inst(L1,'container',Lr.x+(along?c*.45-.7:0),Lr.y,Lr.z+(along?0:c*.45-.7),along?.35:.02,.5,along?.02:.35,0,pick([0xf2f2ee,0xd94a5a,0x3d5a6e,0xe8b24a]))}
       if(R()<.07)person(P.x,P.z,P.y,L1,{stand:true})}}}}
   for(let s=a0+.4;s<a1;s+=16.6){const P=pt(s,top/2,.12);inst(L1,'steel',P.x,P.y,P.z,.12,top,.12,0,0x6a6d71)}}
 }
 /* ---------------------------------------------------------------- the three towers */
 function towers(){
  for(const t of TOW){const top=t.f*FH;
   /* the straight concrete core, lifts and stair inside, in bands for the exploded view */
   for(let i=0;i<t.f;i++){const Lb=band(i),y=i*FH;bx(gb(Lb,'concrete',null,true),t.x-CORE/2,t.x+CORE/2,y,y+FH,t.z-CORE/2,t.z+CORE/2)}
   bx(gb(L3,'concrete',null,true),t.x-CORE/2,t.x+CORE/2,top,top+2.6,t.z-CORE/2,t.z+CORE/2);
   for(let i=0;i<=t.f;i++){const Lb=band(Math.min(i,t.f-1)),y=i*FH,c=corners(t,i),a=i*TW;
    /* the floor: a 350 mm slab (CLT + concrete), its edge, the oak floor */
    cube(gb(Lb,'slab',null,true),V(t.x,y+(i?-.18:.05),t.z),TS+.3,i?.36:.1,TS+.3,a);
    if(i===t.f)break;
    const y0=y+.18,y1=y+FH-.18,gG=gb(Lb,'glass',null,false,true),gMu=gb(Lb,'frame','0x2d3137',false);
    /* the glass skin, mullions every 1.65 m, a transom at 1.1 m */
    for(let k=0;k<4;k++){const A=c[k],B=c[(k+1)%4],out=V((A[0]+B[0])/2-t.x,0,(A[1]+B[1])/2-t.z);wallQ(gG,A,B,y0,y1,out);
     for(let q=0;q<=12;q++){const s=q/12,px=A[0]+(B[0]-A[0])*s,pz=A[1]+(B[1]-A[1])*s;cube(gMu,V(px,(y0+y1)/2,pz),.07,y1-y0,.07,a)}
     beam(gMu,V(A[0],y+1.1,A[1]),V(B[0],y+1.1,B[1]),V(0,1,0),.06,.05)}
    if(i===0){/* the lobby: glass doors, mailboxes, bikes, a bench */const D=loc(t,0,0,-10.05);inst(L0,'frame',D[0],1.2,D[1],2.4,2.4,.08,a,0x2d3137);for(let k=0;k<6;k++){const Mb=loc(t,0,-2+k*.6,-4.2);inst(L0,'steel',Mb[0],1.3,Mb[1],.5,.9,.3,a,0x8b95a0)}
     const B2=loc(t,0,6,-6);asset('bench_backless',B2[0],.15,B2[1],a,1,0xb37b4a,L0);for(let k=0;k<4;k++){const Bk=loc(t,0,-8+k*1.1,6);asset('bicycle',Bk[0],.15,Bk[1],a+PI/2,1,pick([0x2b2f36,0x3d5a6e,0x8a3a2a]),L0)}person(...loc(t,0,2,-7),.15,L0,{stand:true});continue}
    /* the four flats: partitions core to façade, and a home in each */
    const gP=gb(Lb,'partition',null,true);
    for(let q=0;q<4;q++){const ang=q*PI/2,cu=Math.cos(ang),cv=Math.sin(ang),A=loc(t,i,cu*CORE/2,cv*CORE/2),B=loc(t,i,cu*(TS/2-.1),cv*(TS/2-.1));beamWall(gP,A,B,y+.18,y+FH-.2)}
    for(let q=0;q<4;q++){const su=q===0||q===3?-1:1,sv=q<2?-1:1,P=(u,v)=>loc(t,i,su*u,sv*v),ry=a+(q*PI/2),lit=R()<.45;
     const sofa=P(7.6,5),tab=P(5,8),bed=P(8.2,8.4),kit=P(4.6,4.4);
     inst(Lb,'container',sofa[0],y+.62,sofa[1],2.2,.45,.85,ry,pick(C.sofa));inst(Lb,'container',sofa[0],y+.9,sofa[1],2.2,.5,.2,ry,pick(C.sofa));
     inst(Lb,'container',tab[0],y+.93,tab[1],1.6,.05,.9,ry,C.oak);for(const [du,dv] of[[-.45,-.6],[.45,-.6],[-.45,.6],[.45,.6]]){const ch=P(5+du,8+dv);inst(Lb,'container',ch[0],y+.62,ch[1],.42,.05,.42,ry,0x2b2f36)}
     inst(Lb,'container',bed[0],y+.6,bed[1],1.6,.4,2,ry,C.linen);inst(Lb,'container',kit[0],y+.63,kit[1],2.4,.9,.6,ry,0xe9e4da);
     inst(Lb,'body',P(9,6.5)[0],y+.6,P(9,6.5)[1],.4,.6,.4,0,0xb4583a);inst(Lb,'canopy',P(9,6.5)[0],y+1.3,P(9,6.5)[1],.6,.9,.6,0,C.leaf);
     if(lit)inst(Lb,'lamp',tab[0],y+2.2,tab[1],.4,.18,.4,0);if(R()<.18)person(tab[0],tab[1],y+.18,Lb,{stand:true})}}
   /* the diagrid: glulam diagonals three storeys long, cast-steel nodes, a steel ring at every node level; 0.7 m outside the glass */
   const DG=TS+1.4,dia=(i)=>corners(t,i,DG);
   for(let j=0;j<t.f;j+=3){const j1=Math.min(t.f,j+3),Lb=band(j),gD=gb(Lb,'timber',String(C.glulam),true),gN=gb(Lb,'steel','0x4a4e53',true),ca=dia(j),cb=dia(j1),y0=j*FH+.3,y1=j1*FH+.3;
    for(let k=0;k<4;k++){const n=(k+1)%4,ma=[(ca[k][0]+ca[n][0])/2,(ca[k][1]+ca[n][1])/2],mb=[(cb[k][0]+cb[n][0])/2,(cb[k][1]+cb[n][1])/2],out=V(ma[0]-t.x,0,ma[1]-t.z).normalize();
     for(const [A,Bp] of[[ca[k],mb],[ma,cb[n]],[ca[n],mb],[ma,cb[k]]])beam(gD,V(A[0],y0,A[1]),V(Bp[0],y1,Bp[1]),out,.42,.42);
     for(const P of[ca[k],ma])cube(gN,V(P[0],y0,P[1]),.9,.9,.9,j*TW);
     /* the ring beam at the node level, and its arms back to the slab */
     beam(gN,V(ca[k][0],y0,ca[k][1]),V(ca[n][0],y0,ca[n][1]),V(0,1,0),.3,.5);
     for(let i=j;i<j1;i++){const ci=dia(i),cn=corners(t,i,TS+.3);if(i===j)continue;/* slab-edge brackets to the lattice */const mm=[(ci[k][0]+ci[n][0])/2,(ci[k][1]+ci[n][1])/2],mi=[(cn[k][0]+cn[n][0])/2,(cn[k][1]+cn[n][1])/2];beam(gN,V(mm[0],i*FH,mm[1]),V(mi[0],i*FH,mi[1]),V(0,1,0),.18,.18)}}
    if(j1===t.f){const ct=dia(j1);for(let k=0;k<4;k++){const n=(k+1)%4;beam(gN,V(ct[k][0],y1,ct[k][1]),V(ct[n][0],y1,ct[n][1]),V(0,1,0),.3,.6);cube(gN,V(ct[k][0],y1,ct[k][1]),.9,.9,.9,j1*TW);const m2=[(ct[k][0]+ct[n][0])/2,(ct[k][1]+ct[n][1])/2];cube(gN,V(m2[0],y1,m2[1]),.9,.9,.9,j1*TW)}}}
   /* the roof garden: planting, a timber pergola, a glass balustrade, the people up there */
   {const a=t.f*TW,y=top+.18,gR=gb(L3,'lawn',null,false);cube(gR,V(t.x,y+.1,t.z),TS-1,.2,TS-1,a);const cr=corners(t,t.f,TS-.2);
    for(let k=0;k<4;k++)wallQ(gb(L3,'balu',null,false),cr[k],cr[(k+1)%4],y,y+1.1,V((cr[k][0]+cr[(k+1)%4][0])/2-t.x,0,(cr[k][1]+cr[(k+1)%4][1])/2-t.z));
    for(let k=0;k<6;k++){const P=loc(t,t.f,-6+k*2.4,6);inst(L3,'timber',P[0],y+1.4,P[1],.12,2.8,.12,0,null)}const P0=loc(t,t.f,0,6),P1=loc(t,t.f,0,7.4);inst(L3,'timber',P0[0],y+2.8,P0[1],14,.12,.12,-a,null);for(let k=0;k<12;k++){const Q=loc(t,t.f,-6.5+k*1.2,6.6);inst(L3,'timber',Q[0],y+2.86,Q[1],.08,.08,2.4,-a,null)}
    for(let k=0;k<8;k++){const P=loc(t,t.f,(R()-.5)*14,(R()-.5)*10);asset(pick(['shrub_round','shrub_flowering','grass_tuft']),P[0],y+.2,P[1],R()*6,1,0x5d7a3c,L3)}
    for(let k=0;k<4;k++){const P=loc(t,t.f,(R()-.5)*12,-4+(R()-.5)*6);person(P[0],P[1],y+.2,L3,{stand:true})}
    const Lt=loc(t,t.f,0,0);inst(L3,'steel',Lt[0]+2,top+3.4,Lt[1],.2,1.6,.2,0,0x8b95a0)}}
 }
 function beamWall(g,A,B,y0,y1){const dx=B[0]-A[0],dz=B[1]-A[1],l=Math.hypot(dx,dz),nx=-dz/l*.06,nz=dx/l*.06;quad(g,V(A[0]+nx,y0,A[1]+nz),V(B[0]+nx,y0,B[1]+nz),V(B[0]+nx,y1,B[1]+nz),V(A[0]+nx,y1,A[1]+nz),V(nx,0,nz));quad(g,V(A[0]-nx,y0,A[1]-nz),V(B[0]-nx,y0,B[1]-nz),V(B[0]-nx,y1,B[1]-nz),V(A[0]-nx,y1,A[1]-nz),V(-nx,0,-nz))}
 /* ---------------------------------------------------------------- the hearth hall */
 function hall(){const H=HALL,gG=gb(L0,'glass',null,false,true),gM=gb(L0,'frame','0x2d3137',false),gT=gb(L0,'timber',String(C.glulam),true),gSh=gb(L0,'shell',null,true,true),n=36;
  const P=(a,r,y)=>V(H.x+Math.cos(a)*r,y,H.z+Math.sin(a)*r);
  /* the floor, the glass drum on slim steel posts, a ring beam */
  {const g=gb(L0,'timber',String(C.oak),false);for(let i=0;i<n;i++){const a0=i/n*2*PI,a1=(i+1)/n*2*PI;quad(g,V(H.x,.16,H.z),P(a0,H.r,.16),P(a1,H.r,.16),V(H.x,.16,H.z),V(0,1,0));quad(g,V(H.x,.16,H.z),P(a1,H.r,.16),P(a0,H.r,.16),V(H.x,.16,H.z),V(0,1,0))}
   const gp=gb(L0,'stone','0xbdb6a8',true);for(let i=0;i<n;i++){const a0=i/n*2*PI,a1=(i+1)/n*2*PI;quad(gp,P(a0,H.r+.3,.16),P(a1,H.r+.3,.16),P(a1,H.r+.3,0),P(a0,H.r+.3,0),P((a0+a1)/2,1,0).sub(V(H.x,0,H.z)))}}
  for(let i=0;i<n;i++){const a0=i/n*2*PI,a1=(i+1)/n*2*PI;quad(gG,P(a0,H.r,.16),P(a1,H.r,.16),P(a1,H.r,H.h),P(a0,H.r,H.h),P((a0+a1)/2,1,0).sub(V(H.x,0,H.z)));cube(gM,P(a0,H.r,(H.h+.16)/2),.12,H.h-.16,.12,-a0);beam(gM,P(a0,H.r,2.6),P(a1,H.r,2.6),V(0,1,0),.06,.06)}
  for(let i=0;i<n;i++){const a0=i/n*2*PI,a1=(i+1)/n*2*PI;beam(gT,P(a0,H.r,H.h+.2),P(a1,H.r,H.h+.2),V(0,1,0),.45,.5)}
  /* two pairs of glass doors, south and north-west, under little timber canopies */for(const a of[PI/2,-PI*.75]){const p=P(a,H.r+.06,1.25),q=P(a,H.r+1.2,2.7);for(const s of[-1,1]){const e=P(a+s*.1,H.r+.06,1.25);inst(L0,'frame',e.x,1.25,e.z,.08,2.5,.08,0,0x2d3137)}inst(L0,'frame',p.x,2.5,p.z,.1,.08,2.4,-a,0x2d3137);inst(L0,'steel',p.x,1.1,p.z,.06,.04,1.2,-a,0xc9a24a);inst(L0,'timber',q.x,2.8,q.z,2.4,.12,3.2,-a,null)}
  /* the gridshell dome: rings and meridians of glulam, a diagonal layer, the shingled skin, a glass oculus */
  const NR=8,NM=36,dp=(j,i)=>{const t=j/NR,rr=H.r*1.08*Math.cos(t*PI/2*.92),yy=H.h+.45+H.dome*Math.sin(t*PI/2*.92);const a=i/NM*2*PI;return V(H.x+Math.cos(a)*rr,yy,H.z+Math.sin(a)*rr)};
  for(let j=0;j<=NR;j++)for(let i=0;i<NM;i++)beam(gT,dp(j,i),dp(j,i+1),V(0,1,0),.18,.26);
  for(let j=0;j<NR;j++)for(let i=0;i<NM;i++){beam(gT,dp(j,i),dp(j+1,i),V(0,1,0),.18,.26);beam(gT,dp(j,i),dp(j+1,i+1),V(0,1,0),.1,.16)}
  for(let j=0;j<NR-1;j++)for(let i=0;i<NM;i++){const a=dp(j,i),b=dp(j,i+1),c=dp(j+1,i+1),d=dp(j+1,i),o=V().addVectors(a,c).multiplyScalar(.5).sub(V(H.x,H.h-4,H.z)),lift=v=>V().copy(v).addScaledVector(V().copy(v).sub(V(H.x,H.h-4,H.z)).normalize(),.22);quad(gSh,lift(a),lift(b),lift(c),lift(d),o)}
  {const j=NR-1;for(let i=0;i<NM;i++){const a=dp(j,i),b=dp(j,i+1),c=dp(j+1,i+1),d=dp(j+1,i);quad(gb(L0,'glass',null,false,false),a,b,c,d,V(0,1,0))}}
  /* the hearth: a round brick base, embers, a steel hood on twelve ribs, the flue and the brick chimney through the dome */
  {const gBr=gb(L0,'brick',null,true);for(let i=0;i<16;i++){const a0=i/16*2*PI,a1=(i+1)/16*2*PI;quad(gBr,P(a0,1.7,.16),P(a1,1.7,.16),P(a1,1.7,.7),P(a0,1.7,.7),P((a0+a1)/2,1,0).sub(V(H.x,0,H.z)));quad(gBr,P(a0,1.7,.7),P(a1,1.7,.7),P(a1,1.2,.7),P(a0,1.2,.7),V(0,1,0))}
   inst(L0,'lamp',H.x,.78,H.z,1.8,.16,1.8,0);inst(L0,'slit',H.x,.95,H.z,1.2,.3,1.2,0);for(let k=0;k<6;k++)inst(L0,'trunk',H.x+(R()-.5)*1.2,.82,H.z+(R()-.5)*1.2,.9,.14,.14,R()*3,null,PI/2,'YXZ');
   const gH=gb(L0,'steel','0x3a3f45',true);for(let i=0;i<12;i++){const a=i/12*2*PI;beam(gH,P(a,1.6,2.4),P(a,.22,3.6),V(0,1,0),.06,.06);beam(gH,P(a,1.6,2.4),P(a+2*PI/12,1.6,2.4),V(0,1,0),.05,.05)}
   bx(gH,H.x-.22,H.x+.22,3.6,H.h+H.dome+.4,H.z-.22,H.z+.22);bx(gBr,H.x-.9,H.x+.9,H.h+H.dome+.2,H.h+H.dome+5,H.z-.9,H.z+.9);bx(gb(L0,'stone','0xe4ddd0',true),H.x-1,H.x+1,H.h+H.dome+5,H.h+H.dome+5.2,H.z-1,H.z+1)}
  /* eight long tables round the fire, benches, people at soup night; pendant lamps; the kitchen on the north side */
  for(let i=0;i<8;i++){const a=i/8*2*PI+.2,ca=Math.cos(a),sa=Math.sin(a),cx=H.x+ca*6.8,cz=H.z+sa*6.8;inst(L0,'container',cx,.92,cz,4.4,.06,.9,-a,C.oak);for(const s of[-1,1]){inst(L0,'container',cx-sa*s*.75,.6,cz+ca*s*.75,4.4,.05,.35,-a,C.oak);for(let k=-1;k<=1;k++)if(R()<.8)person(cx+ca*k*1.4-sa*s*.8,cz+sa*k*1.4+ca*s*.8,.16,L0,{sit:true,ry:-a+(s>0?PI:0)-PI/2})}
   for(let k=-1;k<=1;k++){inst(L0,'body',cx+ca*k*1.3,.99,cz+sa*k*1.3,.3,.08,.3,0,0xe8eef0);inst(L0,'head',cx+ca*k*1.3+.2,1.02,cz+sa*k*1.3,.18,.1,.18,0,0xc08a4a)}}
  for(let i=0;i<12;i++){const a=i/12*2*PI,p=P(a,9.8,0);inst(L0,'frame',p.x,(3.4+H.h+3)/2,p.z,.012,H.h+3-3.4,.012,0);inst(L0,'lamp',p.x,3.3,p.z,.4,.25,.4,0)}
  {const kz=H.z-9.6;inst(L0,'container',H.x,1.05,kz,7,.9,.8,0,0xe9e4da);inst(L0,'steel',H.x,1.52,kz,7.1,.04,.84,0,0xc9ced2);inst(L0,'steel',H.x-2,1.62,kz,.6,.16,.6,0,0x3a3f45);for(let k=0;k<5;k++)inst(L0,'body',H.x-1.6+k*.8,1.7,kz,.32,.24,.32,0,0x8b95a0);for(let k=0;k<2;k++)person(H.x-1.5+k*3,kz-.9,.16,L0,{stand:true,col:0xf2f2ee,ry:0})}
  /* outside: bike racks, benches round the drum, a few people coming */
  for(let i=0;i<10;i++){const a=i/10*2*PI+.1;if(Math.abs(a-PI/2)<.4)continue;const p=P(a,H.r+2.2,0);asset('bench_timber',p.x,.15,p.z,-a+PI/2,1,0xb37b4a,LD)}
 }
 /* ---------------------------------------------------------------- the kindergarten and its garden */
 function kindergarten(){const k=KG,h=4,gK=gb(L0,'stucco',String(C.yel),true),gT=gb(L0,'tile',null,true),gW=gb(L0,'win',null,false);
  bx(gK,k.x0,k.x1,.15,h,k.z0,k.z1);const zc=(k.z0+k.z1)/2;quad(gT,V(k.x0-.5,h,k.z0-.5),V(k.x1+.5,h,k.z0-.5),V(k.x1+.5,h+2.4,zc),V(k.x0-.5,h+2.4,zc),V(0,1,-1));quad(gT,V(k.x1+.5,h,k.z1+.5),V(k.x0-.5,h,k.z1+.5),V(k.x0-.5,h+2.4,zc),V(k.x1+.5,h+2.4,zc),V(0,1,1));
  for(const xe of[k.x0,k.x1])quad(gK,V(xe,h,k.z0),V(xe,h,k.z1),V(xe,h+2.4,zc),V(xe,h+2.4,zc),V(xe===k.x0?-1:1,0,0));
  for(let x=k.x0+1.2;x<k.x1-1;x+=2.6){bx(gW,x,x+1.6,.8,3,k.z1-.02,k.z1+.04);bx(gW,x,x+1.6,1.2,3,k.z0-.04,k.z0+.02)}inst(L0,'paint',k.x0+3,1.2,k.z1+.06,1.4,2.4,.04,0,0xc4532f);
  /* the garden: sandpit, swings, slide, a wooden climbing frame, bike paths, little ones */
  const gS=gb(L0,'sand',null,false);bx(gS,k.x0+1,k.x0+7,.15,.22,k.z1+2,k.z1+7);bx(gb(L0,'timber',null,true),k.x0+.8,k.x0+7.2,.15,.45,k.z1+1.8,k.z1+2);bx(gb(L0,'timber',null,true),k.x0+.8,k.x0+7.2,.15,.45,k.z1+7,k.z1+7.2);
  asset('play_swing',k.x0+11,.15,k.z1+5,0,1,0xc4532f,L0);asset('play_slide',k.x0+17,.15,k.z1+4,PI/2,1,0x3d5a6e,L0);
  {const gC=gb(L0,'timber',null,true),x0=k.x1-4,z0=k.z1+5;for(const [dx,dz] of[[0,0],[3,0],[0,3],[3,3]])bx(gC,x0+dx-.08,x0+dx+.08,.15,3,z0+dz-.08,z0+dz+.08);for(let y=.8;y<3;y+=.7){bx(gC,x0,x0+3,y,y+.06,z0-.05,z0+.05);bx(gC,x0,x0+3,y,y+.06,z0+2.95,z0+3.05)}bx(gC,x0,x0+3,1.8,1.9,z0,z0+3)}
  for(let i=0;i<10;i++)person(k.x0+2+R()*18,k.z1+2+R()*8,.15,L0,{kid:true});for(let i=0;i<2;i++)person(k.x0+6+i*8,k.z1+3,.15,L0,{stand:true});
  /* a low fence round the garden */for(let x=k.x0;x<=k.x1;x+=1.2)inst(L0,'timber',x,.6,k.z1+10,.06,.9,.06,0,null);inst(L0,'timber',(k.x0+k.x1)/2,1,k.z1+10,k.x1-k.x0,.06,.06,0,null)}
 /* ---------------------------------------------------------------- the roofed sports court */
 function sport(){const s=SPORT,gC=gb(L0,'play',null,false),gL=gb(L0,'paint','0xf3f3f0',false),gS=gb(L0,'steel','0x6d655a',true);
  bx(gC,s.x0,s.x1,.14,.18,s.z0,s.z1);for(const [x0,x1,z0,z1] of[[s.x0+.5,s.x1-.5,s.z0+.5,s.z0+.6],[s.x0+.5,s.x1-.5,s.z1-.6,s.z1-.5],[s.x0+.5,s.x0+.6,s.z0+.5,s.z1-.5],[s.x1-.6,s.x1-.5,s.z0+.5,s.z1-.5],[(s.x0+s.x1)/2-.05,(s.x0+s.x1)/2+.05,s.z0+.5,s.z1-.5]])bx(gL,x0,x1,.18,.19,z0,z1);
  for(let x=s.x0;x<=s.x1+.1;x+=6.5)for(const z of[s.z0,s.z1])bx(gS,x-.12,x+.12,.18,6,z-.12,z+.12);
  for(let x=s.x0;x<=s.x1+.1;x+=6.5)beam(gS,V(x,6,s.z0-.6),V(x,6.3,s.z1+.6),V(0,1,0),.15,.45);bx(gb(L0,'roof',null,true),s.x0-1,s.x1+1,6.4,6.55,s.z0-1,s.z1+1);
  for(const x of[s.x0+1.2,s.x1-1.2]){inst(L0,'steel',x,1.6,(s.z0+s.z1)/2,.1,3,.1,0,0x3a3f45);inst(L0,'paint',x+(x<0&&x<s.x0+2?.15:-.15),3.2,(s.z0+s.z1)/2,.04,1,1.6,0,0xf3f3f0)}
  for(let i=0;i<8;i++)person(s.x0+2+R()*22,s.z0+2+R()*10,.18,L0,{kid:R()<.5})}
 /* ---------------------------------------------------------------- the court: allotments, bike halls, trees, benches, lamps, people */
 function court(){const a=ALLOT;
  for(let x=a.x0;x<a.x1-1;x+=5){bx(gb(L0,'timber',null,true),x,x+4,.14,.55,a.z0,a.z1);bx(gb(L0,'field','0x5a4a3a',false),x+.1,x+3.9,.55,.6,a.z0+.1,a.z1-.1);for(let k=0;k<18;k++)inst(L0,'canopy',x+.5+R()*3,.75,a.z0+.6+R()*10.8,.4,.35,.4,0,pick([C.leaf,0x6f9a4a,0x8fbf4a,0xd94a5a,0xe88a2a]))}
  bx(gb(L0,'timber','0x6d4a33',true),a.x1+1,a.x1+4,.14,2.6,a.z0,a.z0+2.4);inst(L0,'container',a.x1+2.5,2.7,a.z0+1.2,3.4,.1,2.8,0,0x3a3f45);inst(L0,'body',a.x1+.6,.6,a.z0+3,.6,.9,.6,0,0x3f5e3c);
  for(let i=0;i<5;i++)person(a.x0+3+R()*40,a.z0+R()*12,.14,L0,{stand:true});
  for(const [x,z] of BIKE){const gB=gb(L0,'timber','0x8a6a4a',true);for(let k=0;k<=4;k++)bx(gB,x+k*3.5-.08,x+k*3.5+.08,.14,2.6,z-.08,z+.08);bx(gb(L0,'roof',null,true),x-.5,x+14.5,2.6,2.75,z-4.5,z+.5);for(let k=0;k<11;k++)asset('bicycle',x+.6+k*1.25,.14,z-2,PI/2,1,pick([0x2b2f36,0x3d5a6e,0x8a3a2a,0xe8b24a,0xf2f2ee]),L0)}
  for(const [x,z] of[[-88,-20],[-20,8],[90,-24],[-84,18],[14,16],[-104,-6],[80,14],[-60,16],[60,18],[12,-30]])asset(pick(['tree_lime','tree_birch','tree_cherry','tree_plane']),x,.14,z,R()*6,1,0x5d7a3c,LD);
  for(const [x,z,ry] of[[-30,0,0],[-10,-6,.6],[10,10,1.4],[50,-14,2],[-80,-10,1.6],[80,-20,0],[-50,10,.3]])asset('bench_timber',x,.16,z,ry,1,0xb37b4a,LD);
  for(let x=-96;x<=88;x+=16)for(const z of[-26,18])asset('lamp_park',x,.14,z,0,1,0x2b2f36,LD);
  for(let i=0;i<70;i++){const x=-100+R()*190,z=-30+R()*50;if(TOW.some(t=>Math.hypot(t.x-x,t.z-z)<12)||Math.hypot(x-HALL.x,z-HALL.z)<14)continue;person(x,z,.15,LD)}
  for(let i=0;i<40;i++)person(-120+R()*240,36+R()*1.2,.1,LD);for(let i=0;i<12;i++)person(-120+R()*240,-45.5+R()*1,.1,LD)}
 /* ---------------------------------------------------------------- the S-train */
 function rail(){const gB=gb(CX,'stone','0x8f897e',false),gR=gb(CX,'rail',null,false),gS=gb(CX,'timber','0x4a3a2a',false);bx(gB,-200,200,0,.4,-62,-50);
  for(const z of RAIL){for(const dz of[-.72,.72])bx(gR,-200,200,.5,.66,z+dz-.04,z+dz+.04);for(let x=-200;x<200;x+=.65)bx(gS,x-.12,x+.12,.4,.5,z-1.3,z+1.3)}
  for(let x=-190;x<200;x+=50){inst(CX,'steel',x,3.6,-50.5,.25,7,.25,0,0x6a6d71);inst(CX,'steel',x,6.8,-56,.18,.18,11.5,0,0x6a6d71)}for(const z of RAIL)bx(gb(CX,'steel','0x3a3f45',false),-200,200,6.2,6.24,z-.02,z+.02);
  /* an S-train, red, four cars */{const g=gb(CX,'paint','0xc4532f',true),gw=gb(CX,'win',null,false),z=RAIL[1];for(let k=0;k<4;k++){const x0=-80+k*21;bx(g,x0,x0+20.4,.8,4.2,z-1.5,z+1.5);bx(gw,x0+1,x0+19.4,2.4,3.4,z+1.49,z+1.52);bx(gw,x0+1,x0+19.4,2.4,3.4,z-1.52,z-1.49);bx(gb(CX,'paint','0xd9d4cb',true),x0,x0+20.4,4.2,4.5,z-1.2,z+1.2)}}}
 /* ---------------------------------------------------------------- the ring road */
 function street(){box(CX,'road',0,.06,42,420,.1,8,{edge:false,plain:true,ry:1e-6});for(let x=-200;x<200;x+=10)inst(CX,'paint',x,.12,42,4,.01,.15,0,0xf3ebd9);
  bx(gb(CX,'paint','0x9a4a3a',false),-210,210,.08,.13,37,38.4);bx(gb(CX,'paint','0x9a4a3a',false),-210,210,.08,.13,45.6,47);bx(gb(CX,'site',null,false),-210,210,0,.12,47,52);
  for(let k=0;k<16;k++){const x=-190+k*25+R()*8;asset(pick(['car_hatchback','car_sedan','car_taxi','car_compact_ev','car_estate','car_suv']),x,.1,k%2?40:44,k%2?PI/2:-PI/2,1,pick([0xd9d4cb,0x2b2f36,0x8a3a2a,0x3d5a6e,0xf2f2ee]))}
  asset('bus_city',-20,.1,44,-PI/2,1,0xe8b24a);asset('bus_shelter',-22,.12,36.4,PI,1,0x3a3f45,LD);for(let k=0;k<8;k++)asset('cyclist',-150+k*40+R()*10,.1,k%2?38:46,k%2?PI/2:-PI/2,1,pick(PCOL),LD);
  for(let x=-190;x<200;x+=14)asset('tree_street_young',x,.1,49.5,R()*6,1,0x5d7a3c,LD);for(let x=-200;x<200;x+=28)asset('lamp_street_double',x,.1,42,0,1,0x2b2f36,LD);
  for(const x of[-37,39])asset('traffic_light',x+3,.1,37,PI,1,0x2b2f36,LD)}
 /* ---------------------------------------------------------------- the neighbours and the old school */
 function context(){if(M.noCtx)return;const gH=new Map(),hg=c=>{const k=String(c);if(!gH.has(k))gH.set(k,Geo());return gH.get(k)},gW=Geo(),gRf=Geo();
  const PAL=[0xd9c08a,0xa65a3f,0xc9a46a,0x8c5a44,0xe2d6be,0xb5764f];
  const row=(z0,z1,fmin,fv)=>{for(let x=-200;x<200;){const w=24+R()*20,f=fmin+((R()*fv)|0),h=f*3.1+.6,col=pick(PAL);bx(hg(col),x,x+w-2,0,h,z0,z1);{const zc=(z0+z1)/2,i1=1.4;quad(gRf,V(x,h,z0),V(x+w-2,h,z0),V(x+w-2,h+2.6,z0+i1),V(x,h+2.6,z0+i1),V(0,1,-1));quad(gRf,V(x+w-2,h,z1),V(x,h,z1),V(x,h+2.6,z1-i1),V(x+w-2,h+2.6,z1-i1),V(0,1,1));quad(gRf,V(x,h+2.6,z0+i1),V(x+w-2,h+2.6,z0+i1),V(x+w-2,h+3.2,zc),V(x,h+3.2,zc),V(0,1,-.3));quad(gRf,V(x+w-2,h+2.6,z1-i1),V(x,h+2.6,z1-i1),V(x,h+3.2,zc),V(x+w-2,h+3.2,zc),V(0,1,.3));for(const xe of[x,x+w-2])quad(hg(col),V(xe,h,z0),V(xe,h,z1),V(xe,h+2.6,z1-i1),V(xe,h+2.6,z0+i1),V(xe===x?-1:1,0,0));for(let xx=x+2;xx<x+w-3;xx+=3.4)for(const fz of[z0+i1*.5,z1-i1*.5])bx(gW,xx,xx+1.1,h+.8,h+2,fz-.25,fz+.25);bx(hg(col),x+w*.3,x+w*.3+.8,h+2,h+4.4,zc-.4,zc+.4)}for(let fl=0;fl<f;fl++)for(let xx=x+1.4;xx<x+w-3;xx+=2.8)for(const fz of[z0,z1])bx(gW,xx,xx+1.3,fl*3.1+1,fl*3.1+2.6,fz-.03,fz+.03);x+=w}bx(gb(CX,'site',null,false),-210,210,0,.1,z0-4,z1+4)};
  row(-84,-70,4,3);row(58,70,3,2);
  /* the old school, kept: red brick, three tall storeys, a slate roof, a café and guest rooms now */
  {const s=SCHOOL,h=10.8,g=hg(0xa65a3f),zc=(s.z0+s.z1)/2;bx(g,s.x0,s.x1,0,h,s.z0,s.z1);quad(gRf,V(s.x0-.4,h,s.z0-.4),V(s.x1+.4,h,s.z0-.4),V(s.x1+.4,h+4,zc),V(s.x0-.4,h+4,zc),V(0,1,-1));quad(gRf,V(s.x1+.4,h,s.z1+.4),V(s.x0-.4,h,s.z1+.4),V(s.x0-.4,h+4,zc),V(s.x1+.4,h+4,zc),V(0,1,1));
   for(const xe of[s.x0,s.x1])quad(g,V(xe,h,s.z0),V(xe,h,s.z1),V(xe,h+4,zc),V(xe,h+4,zc),V(xe===s.x0?-1:1,0,0));for(let f=0;f<3;f++)for(let x=s.x0+1.4;x<s.x1-1;x+=2.6){bx(gW,x,x+1.2,f*3.6+.9,f*3.6+3,s.z1-.02,s.z1+.04);bx(gW,x,x+1.2,f*3.6+.9,f*3.6+3,s.z0-.04,s.z0+.02)}
   for(let k=0;k<4;k++){asset('cafe_set',s.x0+3+k*5,.12,s.z0-2.5,R()*6,1,0x2b2f36,LD);if(R()<.7)person(s.x0+3.6+k*5,s.z0-2.5,.12,LD,{sit:true})}}
  gH.forEach((g,k)=>emit(CX,g,'brick',{use:'c:'+k,edge:true}));emit(CX,gW,'win');emit(CX,gRf,'roofdark',{edge:true})}

 /* ---------------------------------------------------------------- the second pass: the small things */
 function refine(){
  /* towers: blinds and curtains behind some panes, ceiling lights, an entrance canopy with the house name, a window-cleaning rail and a screened plant room on the roof */
  for(const t of TOW){for(let i=1;i<t.f;i++){const Lb=band(i),c=corners(t,i,TS-.4),y=i*FH,a=i*TW;
    for(let k=0;k<4;k++){const A=c[k],B=c[(k+1)%4];for(let q=0;q<12;q++){const r=R();if(r>.34)continue;const s0=(q+.1)/12,s1=(q+.9)/12,P0=[A[0]+(B[0]-A[0])*s0,A[1]+(B[1]-A[1])*s0],P1=[A[0]+(B[0]-A[0])*s1,A[1]+(B[1]-A[1])*s1],hh=r<.12?FH-.5:r<.24?1.3:.7;
     wallQ(gb(Lb,'paint',pick(['0xf3efe6','0xe8e2d4','0xd9cfbf','0xc9bfae','0x9aa3aa']),false),P0,P1,y+FH-.25-hh,y+FH-.25,V((A[0]+B[0])/2-t.x,0,(A[1]+B[1])/2-t.z))}}
    for(let q=0;q<4;q++){const su=q===0||q===3?-1:1,sv=q<2?-1:1,P=loc(t,i,su*6,sv*6);inst(Lb,'lamp',P[0],y+FH-.22,P[1],.5,.04,.5,0)}}
   {const D=loc(t,0,0,-11.2),a=0;inst(L0,'steel',D[0],3.05,D[1],5,.18,2.6,0,0x2d3137);const Sg=loc(t,0,0,-10.3);inst(L0,'paint',Sg[0],2.8,Sg[1],3.2,.3,.04,0,0xf3ebd9);for(const s of[-1,1]){const Pp=loc(t,0,s*2.3,-12.2);inst(L0,'steel',Pp[0],1.5,Pp[1],.1,3,.1,0,0x2d3137)}
    for(let k=0;k<3;k++){const Pl=loc(t,0,-3+k*3,-13.5);inst(L0,'body',Pl[0],.4,Pl[1],.8,.6,.8,0,0x6d655a);asset('shrub_round',Pl[0],.7,Pl[1],R()*6,.8,0x4f7e40,L0)}}
   {const top=t.f*FH+.2,cr=corners(t,t.f,TS-1.2);for(let k=0;k<4;k++)beam(gb(L3,'steel','0x8b95a0',false),V(cr[k][0],top+1.25,cr[k][1]),V(cr[(k+1)%4][0],top+1.25,cr[(k+1)%4][1]),V(0,1,0),.08,.08);
    const gS=gb(L3,'timber','0x8a6a4a',true),hs=CORE/2+1.2;for(let x=-hs;x<=hs;x+=.3)for(const zz of[-hs,hs])bx(gS,t.x+x-.04,t.x+x+.04,top+2.4,top+4.4,t.z+zz-.04,t.z+zz+.04)}}
  /* the hearth hall: a curved bench round the fire, firewood stacked, a long sideboard, plants, a children's corner */
  {const H=HALL,P=(a,r,y)=>V(H.x+Math.cos(a)*r,y,H.z+Math.sin(a)*r),gB=gb(L0,'timber',String(C.oak),true);for(let i=0;i<24;i++){const a0=i/24*2*PI,a1=(i+1)/24*2*PI;beam(gB,P(a0,2.7,.62),P(a1,2.7,.62),V(0,1,0),.5,.08);if(i%3===0)inst(L0,'container',P(a0,2.7,0).x,.4,P(a0,2.7,0).z,.08,.45,.08,0,0x3a3f45)}
   for(let k=0;k<5;k++)for(let j=0;j<4;j++){const p=P(-PI/2+.5,10.6,0);inst(L0,'trunk',p.x+(j-1.5)*.4,.3+k*.16,p.z,.14,.14,1.1,0,null,0,'YXZ')}
   for(const a of[.9,2.2,3.9,5.4]){const p=P(a,11.2,0);inst(L0,'body',p.x,.5,p.z,.7,.7,.7,0,0x6d655a);inst(L0,'canopy',p.x,1.5,p.z,.8,1.3,.8,0,C.leaf)}
   {const p=P(2.8,10.4,0);inst(L0,'field',p.x,.18,p.z,2.6,.04,2.6,0,0xe9c25a);for(let k=0;k<3;k++)person(p.x+(R()-.5)*2,p.z+(R()-.5)*2,.2,L0,{kid:true})}}
  /* the court: the cloudburst channel in granite with rain gardens, clipped hedges, wildflower beds, tree grates, bins, drinking fountain, picnic tables */
  {const gC=gb(L0,'stone','0x9d978c',true),gWt=gb(L0,'water',null,false);const runs=[[-100,-42],[-16,22],[50,92]];
   for(const [x0,x1] of runs){bx(gC,x0,x1,.1,.2,16.2,16.5);bx(gC,x0,x1,.1,.2,17.5,17.8);bx(gWt,x0,x1,.08,.12,16.5,17.5)}
   for(const [x,z] of[[-72,17],[2,17],[72,17]]){bx(gb(L0,'field','0x5a4a3a',false),x-4,x+4,.05,.08,z-2.5,z+2.5);for(let k=0;k<14;k++)asset(k%2?'reeds_clump':'wildflowers',x-3.5+R()*7,.08,z-2+R()*4,R()*6,.9,0x5d7a3c,L0);for(const dz of[-2.7,2.7])bx(gC,x-4.2,x+4.2,.05,.3,z+dz-.15,z+dz+.15)}
   for(const [x0,x1,z] of[[-104,-60,-29],[-14,20,-14],[52,92,-29],[-104,-44,20.6],[52,92,20.6]])for(let x=x0;x<x1;x+=1.6)asset('hedge_unit',x,.14,z,0,1,0x4f7e40,L0);
   for(const [x,z] of[[-88,-20],[-20,8],[90,-24],[-84,18],[14,16],[-104,-6],[80,14],[-60,16],[60,18],[12,-30]])asset('tree_grate',x,.15,z,0,1,0x3a3f45,L0);
   for(const [x,z] of[[-44,-6],[10,-14],[56,6],[-96,-26],[86,-2]])asset('bin_litter',x,.15,z,0,1,0x3a3f45,L0);asset('drinking_fountain',-8,.15,-10,0,1,0x8b95a0,L0);
   for(const [x,z,ry] of[[-64,-24,.3],[-8,-30,1.2],[84,-16,2]]){asset('picnic_table',x,.15,z,ry,1,0xb37b4a,L0);for(let k=0;k<3;k++)if(R()<.7)person(x+(R()-.5)*1.6,z+(R()-.5)*1.2,.15,L0,{sit:true})}
   for(let i=0;i<10;i++)asset('cyclist',-90+R()*170,.15,-26+R()*40,R()*6,1,pick(PCOL),LD)}
  /* the sports court: a fence, nets, a bench for the waiting team */
  {const s=SPORT,gF=gb(L0,'steel','0x6d655a',false);for(const z of[s.z0-.8,s.z1+.8])bx(gF,s.x0-1,s.x1+1,.18,1.2,z-.02,z+.02);for(let x=s.x0-1;x<=s.x1+1;x+=2.5)for(const z of[s.z0-.8,s.z1+.8])bx(gF,x-.03,x+.03,.18,1.2,z-.03,z+.03);asset('bench_backless',(s.x0+s.x1)/2,.18,s.z1+2,0,1,0xb37b4a,L0)}
  /* the roofs of the south blocks: a shared roof terrace with planters, a pergola, a sedum field */
  for(const b of S){const top=hB(b)+.15,x0=b.x0+4,x1=Math.min(b.x1-4,b.x0+22);bx(gb(L1,'timber',String(C.oak),false),x0,x1,top,top+.12,b.z0+2,b.z1-2);for(let x=x0;x<x1;x+=3){inst(L1,'timber',x,top+1.4,b.z0+2.3,.12,2.6,.12,0,null);inst(L1,'timber',x,top+1.4,b.z1-2.3,.12,2.6,.12,0,null);inst(L1,'timber',x,top+2.72,(b.z0+b.z1)/2,.1,.1,b.z1-b.z0-4,0,null)}
   for(let x=x0;x<x1;x+=2.4){inst(L1,'body',x,top+.45,b.z0+2.6,1,.6,.5,0,0x8a6a4a);asset('shrub_flowering',x,top+.75,b.z0+2.6,R()*6,.7,0x5d7a3c,L1)}bx(gb(L1,'lawn','0x7a8a4a',false),x1+1,b.x1-1,top,top+.06,b.z0+1,b.z1-1);for(let k=0;k<3;k++)person(x0+2+R()*(x1-x0-4),(b.z0+b.z1)/2,top+.12,L1,{stand:true})}
  /* the street: zebra crossings, blue bike crossings, rows of parked bikes, a cargo bike, bollards at the gates */
  {const gZ=gb(CX,'paint','0xf3f3f0',false),gBl=gb(CX,'paint','0x3d6fb8',false);for(const xc of[-37,39]){for(let k=0;k<8;k++)bx(gZ,xc-3+k*.8,xc-3+k*.8+.45,.12,.13,38.6,45.4);bx(gBl,xc-6,xc-4,.12,.13,37,38.4);bx(gBl,xc-6,xc-4,.12,.13,45.6,47)}
   for(let x=-118;x<88;x+=2.2){if(R()<.45)continue;if(x>-46&&x<-28||x>30&&x<48)continue;asset('bicycle',x,.1,36,PI/2+(R()-.5)*.3,1,pick([0x2b2f36,0x3d5a6e,0x8a3a2a,0xe8b24a,0xf2f2ee,0x3f5e3c]),LD)}
   for(const g of N.gates)for(const s2 of[-2,0,2])asset('bollard',g+s2,.1,-46.6,0,1,0x2b2f36,LD);for(const x of[-37,39])for(const s2 of[-2,0,2])asset('lamp_bollard',x+s2,.1,36.6,0,1,0x2b2f36,LD)}
  /* the railway: a second train, the catenary wires, an embankment of grass */
  {const g=gb(CX,'paint','0xc4532f',true),gw=gb(CX,'win',null,false),z=RAIL[0];for(let k=0;k<4;k++){const x0=40+k*21;bx(g,x0,x0+20.4,.8,4.2,z-1.5,z+1.5);bx(gw,x0+1,x0+19.4,2.4,3.4,z+1.49,z+1.52);bx(gw,x0+1,x0+19.4,2.4,3.4,z-1.52,z-1.49);bx(gb(CX,'paint','0xd9d4cb',true),x0,x0+20.4,4.2,4.5,z-1.2,z+1.2);for(const xx of[x0+3,x0+17])inst(CX,'body',xx,.62,z,1.2,.4,2.8,0,0x2b2f36)}
   bx(gb(CX,'lawn',null,false),-200,200,0,.2,-50,-47.2);bx(gb(CX,'lawn',null,false),-200,200,0,.2,-66,-62)}
  /* the neighbours: mansard roofs in zinc, chimneys */
 }
 /* ---------------------------------------------------------------- floors, footprints, labels */
 function meta(){
  L0.userData.info={t:'The ground · the court, the hall, the kindergarten',s:'±0.0 · shops on the road, bike halls on the tracks, three tower lobbies'};
  L0.userData.fl={name:'Ground floor',lv:0,y:.15,area:9800,fg:L0,rooms:[{nm:'Hearth hall',use:'civic',ar:450,local:V(HALL.x,2,HALL.z)},{nm:'Kindergarten',use:'civic',ar:220,local:V(-29,2,9)},{nm:'Sports court',use:'green',ar:364,local:V(-83,2,7)},{nm:'Allotments',use:'green',ar:600,local:V(-5,1.5,-22)},{nm:'Shops and cafés',use:'retail',ar:1900,local:V(-20,2,30)},{nm:'Bike halls and workshops',use:'work',ar:1400,local:V(-80,2,-38)},...TOW.map(t=>({nm:t.n+' lobby',use:'transport',ar:350,local:V(t.x,1.6,t.z)}))]};
  L1.userData.info={t:'The block and the towers to the 8th storey',s:'196 through-flats in the brick ring; tower floors 1–7'};
  L1.userData.fl={name:'Block and towers 1–7',lv:1,y:GF,area:22000,fg:L1,rooms:[{nm:'Flats, north block',use:'res',ar:9400,local:V(0,8,-38)},{nm:'Flats, south blocks',use:'res',ar:5100,local:V(0,8,28)},{nm:'Flats, west wing',use:'res',ar:1900,local:V(-112,8,-5)}]};
  L2.userData.info={t:'Towers, storeys 8 to 15',s:'four corner flats a floor round the core'};L2.userData.fl={name:'Towers 8–15',lv:2,y:8*FH,area:7800,fg:L2,rooms:TOW.map(t=>({nm:t.n,use:'res',ar:2600,local:V(t.x,10*FH,t.z)}))};
  L3.userData.info={t:'Towers, storeys 16 to 24, and the roof gardens',s:'the west tower to 74.4 m'};L3.userData.fl={name:'Towers 16–24',lv:3,y:16*FH,area:4000,fg:L3,rooms:[{nm:'West tower roof garden',use:'green',ar:360,local:V(TOW[0].x,24*FH+1,TOW[0].z)}]};
  M.floorList.push(L0,L1,L2,L3);
  const blk=(b,name)=>({name,x:(b.x0+b.x1)/2,z:(b.z0+b.z1)/2,w:b.x1-b.x0,d:b.z1-b.z0,ry:0,floors:b.f,top:hB(b),lvTop:1,kind:'vol',label:false,use:'res',y0:0,area:Math.round((b.x1-b.x0)*(b.z1-b.z0)*b.f)});
  M.fps.push(blk(N,'North block'),blk(W,'West wing'),...S.map((b,i)=>blk(b,'South block '+(i+1))),...TOW.map(t=>({name:t.n,x:t.x,z:t.z,w:TS,d:TS,ry:t.f*TW/2,floors:t.f,top:t.f*FH,lvTop:3,kind:'vol',label:false,use:'res',y0:0,area:Math.round(TS*TS*t.f)})),
   {name:'Hearth hall',x:HALL.x,z:HALL.z,w:24,d:24,ry:0,floors:1,top:HALL.h+HALL.dome,lvTop:0,kind:'vol',label:false,use:'civic',y0:0,area:450},{name:'Kindergarten',x:-29,z:9,w:22,d:10,ry:0,floors:1,top:6.4,lvTop:0,kind:'vol',label:false,use:'civic',y0:0,area:220});
  M.R1=120;M.cy=16;M.hk=1.1}
};
return function(p,Rr){M=K.M;R=Rr||M.R;gen();};
});
