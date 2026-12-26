/* Debnath Studio · Old Mill Hotel (old-mill-hotel) · project model, from the approved draft (sketches/old-mill-hotel-c1..c8): D, the woven roof.
   On the Este outside Braga, the granite textile mill of 1864 and its weaving shed stand under one new roof: a gridshell of oak laths 80 × 48 m,
   28 m high, woven in two layers like the cloth the mill once made, glazed on top. The chimney goes straight through it. 48 rooms in the mill,
   18 oak cabins on its roof deck, 8 nest suites hung from the shell over a winter garden of olives, lemons and a pool; the lobby and the
   restaurant in the weaving shed among restored looms; the waterwheel turning again in the race, a turbine beside it.
   x east, z south (the river), y up, metres. The sketches use z north: z here = −zN (tools/concept-sketch/old-mill-D/geo.js). */
Studio.register('old-mill-hotel',function(K){'use strict';
const {box,mesh,inst,asset,T,reg}=K;
let M,R;
const V=(x,y,z)=>new T.Vector3(x,y,z),D2R=Math.PI/180,PI=Math.PI;
const FH=4.4,RIV={z0:-62,z1:-40},RACE={z0:-22,z1:-16},ROAD={z0:52,z1:58},WL=-1.2,WR=-.7;
const MILL={x0:-31,x1:31,z0:-9,z1:9,f:3,wt:.9},CHIM={x:-26,z:13,r:1.8,h:32},SHED={x0:8,x1:34,z0:13,z1:29,h:5};
const SH={cx:0,cz:10,ax:40,az:24,H:28,e:4},fq=u=>u>=1?0:Math.sqrt(1-Math.pow(u,4));
const shY=(x,zN)=>{const u=Math.abs((x-SH.cx)/SH.ax),v=Math.abs((zN-SH.cz)/SH.az);return SH.e+(SH.H-SH.e)*fq(u)*fq(v)};
const CABINS=[];for(let i=0;i<9;i++)for(const z of[-4.6,4.6])CABINS.push({x:-27+i*6.75,z});
const NESTS=[[-14,20,12],[-4,24,15],[22,6,17.5],[-35,4,10],[35,4,10],[6,-11.5,11],[-20,-11.5,11],[14,32,9]];
const POOL={x0:-34,x1:-14,z0:16,z1:24},WHEEL={x:33,z:-19,r:4},PARK={x0:-30,x1:10,z0:38,z1:50};
const W=(x,y,zN)=>V(x,y,-zN);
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
const bxN=(g,x0,x1,y0,y1,zN0,zN1)=>bx(g,x0,x1,y0,y1,-zN1,-zN0);
/* a flat outline (local u,v) set in a plane: origin O, u along U, v along up, thickness t towards N */
function slab2(g,pts,O,U,N,t){const tri=T.ShapeUtils.triangulateShape(pts.map(([u,v])=>new T.Vector2(u,v)),[]);const P=(u,v,s)=>V().copy(O).addScaledVector(U,u).add(V(0,v,0)).addScaledVector(N,s*t);
 for(const s of[0,1]){const n0=g.p.length/3;for(const [u,v] of pts){const q=P(u,v,s);g.p.push(q.x,q.y,q.z);g.u.push(u*.2,v*.2)}for(const [a,b,c] of tri){if(s)g.i.push(n0+a,n0+b,n0+c);else g.i.push(n0+a,n0+c,n0+b)}}
 for(let k=0;k<pts.length;k++){const [u0,v0]=pts[k],[u1,v1]=pts[(k+1)%pts.length];quad(g,P(u0,v0,0),P(u1,v1,0),P(u1,v1,1),P(u0,v0,1),null)}}
const C={granite:0xa8a196,granite2:0x8f887d,oak:0xc89a62,glulam:0xc08a52,steel:0x5a5e63,dark:0x2b2f36,linen:0xf3efe6,white:0xf2efe8,tile:0xa65a3f,leaf:0x4f7e40,olive:0x7a8a5a,
 sofa:[0x5b6b78,0x8a3a2a,0x3f5e3c,0xc9a46a,0x6d655a,0x2f5f8d]};
const LAT=41.55;
const SUN=(h,dec=23.44)=>{const r=D2R,Hh=(h-12)*15*r,L=LAT*r,Dd=dec*r;const alt=Math.asin(Math.sin(L)*Math.sin(Dd)+Math.cos(L)*Math.cos(Dd)*Math.cos(Hh));
 const az=Math.atan2(Math.sin(Hh),Math.cos(Hh)*Math.sin(L)-Math.tan(Dd)*Math.cos(L))/r+180;return{alt:alt/r,az}};
const SDIR=h=>{const s=SUN(h),a=s.az*D2R,e=s.alt*D2R;return[-Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)]};
/* ---------- people ---------- */
const WALKERS=['man_walk','woman_walk','woman_walk_bag','man_walk_backpack','man_walk_2','woman_walk_2','man_phone','woman_phone','child_walk'],STAND=['man_stand','woman_stand','man_stand_2','woman_stand_2','child_stand'],PCOL=[0x2b2f36,0x5b6b78,0x8a3a2a,0xd9d4cb,0x3f5e3c,0x6d655a,0xc4532f,0x2f5f8d,0xe8b24a];
const pick=a=>a[(R()*a.length)|0];
const person=(x,z,y,par,o={})=>asset(o.sit?pick(['man_sit','woman_sit']):o.kid?pick(['child_walk','child_stand']):pick(o.stand?STAND:R()<.6?WALKERS:STAND),x,y,z,o.ry!=null?o.ry:R()*6.283,1,o.col!=null?o.col:pick(PCOL),par);

const personN=(x,zN,y,par,o)=>person(x,-zN,y,par,o);
const gen=()=>{
 GBS=new Map();
 const G0=M.L.ground,CX=M.L.context,LD=M.L.land,WA=M.L.water;
 const mk=lv=>{const g=new T.Group();g.userData.level=lv;g.userData.y0=0;M.L.building.add(g);M.floors.push(g);return g};
 const L0=mk(0),L1=mk(1),L2=mk(2),L3=mk(3);const band=k=>k<1?L0:k<2?L1:k<3?L2:L3;
 M.sunFn=h=>{const d=SDIR(h);return d};
 groundRiver();mill();chimney();shed();garden();nests();shell();race();arrival();hill();context();refine();
 flushGB();meta();
 /* ---------------------------------------------------------------- the ground: the far bank, the strip between river and race, the mill's bank; granite walls */
 function plane(zN0,zN1,x0=-1500,x1=1500,y=0,role='ground',par=G0){const g=new T.PlaneGeometry(x1-x0,zN1-zN0);g.rotateX(-PI/2);const m=mesh(par,g,role,{shadow:false});m.position.set((x0+x1)/2,y,-(zN0+zN1)/2);return m}
 function groundRiver(){plane(-1500,RIV.z0);plane(RIV.z1,RACE.z0);plane(RACE.z1,1500);plane(RACE.z0,RACE.z1,38,1500);plane(RIV.z0,RIV.z1,-1500,1500,WL,'water',WA);plane(RACE.z0,RACE.z1,-1500,38,WR,'water',WA);reg(0,-(RIV.z0+RIV.z1)/2,3000,RIV.z1-RIV.z0,1);
  const gS=gb(G0,'stone','0x8f887d',true);for(const [zN,s] of[[RIV.z1,1],[RIV.z0,-1]])bxN(gS,-1500,1500,WL-2,.12,s>0?zN:zN-.8,s>0?zN+.8:zN);for(const [zN,s] of[[RACE.z0,-1],[RACE.z1,1]])bxN(gS,-1500,38,WR-1.6,.15,s>0?zN:zN-.6,s>0?zN+.6:zN);bxN(gS,37.4,38,WR-1.6,.15,RACE.z0,RACE.z1);
  /* the riverside walk */bxN(gb(G0,'path','0xd9c29a',false),-400,400,0,.06,RIV.z1+.8,RIV.z1+4);for(let x=-380;x<400;x+=16)asset('bench_timber',x,.06,-(RIV.z1+2),PI,1,0xb37b4a,LD)}
 /* ---------------------------------------------------------------- the mill of 1864: granite walls with their arched windows, new floors inside */
 function mill(){const Mi=MILL,wt=Mi.wt,gG=k=>gb(band(k),'stone','0x'+C.granite.toString(16),true),gV=k=>gb(band(k),'stone','0xc9c2b4',false),gWn=k=>gb(band(k),'glass',null,false,true),gF=k=>gb(band(k),'frame','0x2f4a3a',false);
  const ops=(lo,hi,sp)=>{const r=[];const n=Math.floor((hi-lo-1)/sp);const st=(hi-lo-(n-1)*sp)/2;for(let q=0;q<n;q++)r.push(lo+st+q*sp);return r};
  for(let k=0;k<Mi.f;k++){const y0=k*FH,y1=y0+FH,o0=y0+1,o1=y0+3.4,ww=.75;
   for(const fc of['n','s','e','w']){const ax=fc==='n'||fc==='s',lo=ax?Mi.x0:Mi.z0,hi=ax?Mi.x1:Mi.z1,cs=ops(lo+(ax?0:wt),hi-(ax?0:wt),3.6),g=gG(k);
    const seg=(a0,a1,yy0,yy1)=>{if(a1-a0<.01||yy1-yy0<.01)return;if(ax){const zz=fc==='n'?Mi.z1:Mi.z0;bxN(g,a0,a1,yy0,yy1,fc==='n'?zz-wt:zz,fc==='n'?zz:zz+wt)}else{const xx=fc==='e'?Mi.x1:Mi.x0;bxN(g,fc==='e'?xx-wt:xx,fc==='e'?xx:xx+wt,yy0,yy1,a0,a1)}};
    let cur=ax?lo:lo+wt;const end=ax?hi:hi-wt,door=k===0&&((fc==='n'&&true)||(fc==='s'));for(const c of cs){const big=door&&Math.abs(c)<2;const a0=c-(big?1.2:ww),a1=c+(big?1.2:ww),b0=big?y0:o0;seg(cur,a0,y0,y1);seg(a0,a1,y0,b0);seg(a0,a1,o1+.45,y1);cur=a1;
     /* the arch: five voussoirs of paler granite, the keystone proud */const N2=6;for(let j=0;j<N2;j++){const t0=PI*j/N2,t1=PI*(j+1)/N2,rr=(a1-a0)/2,cx=(a0+a1)/2,pa=[cx-rr*Math.cos(t0),o1+.45*Math.sin(t0)],pb=[cx-rr*Math.cos(t1),o1+.45*Math.sin(t1)];
      if(ax){const zz=fc==='n'?Mi.z1:Mi.z0,s=fc==='n'?1:-1;beam(gV(k),W(pa[0],pa[1]+.12,zz+s*.04),W(pb[0],pb[1]+.12,zz+s*.04),V(0,0,s),.34,.12)}else{const xx=fc==='e'?Mi.x1:Mi.x0,s=fc==='e'?1:-1;beam(gV(k),W(xx+s*.04,pa[1]+.12,pa[0]),W(xx+s*.04,pb[1]+.12,pb[0]),V(s,0,0),.34,.12)}}
     /* the glass in an iron frame, set back, a grid of small panes */const ins=.35;if(ax){const zz=fc==='n'?Mi.z1-ins:Mi.z0+ins,nn=W(0,0,fc==='n'?1:-1);quad(gWn(k),W(a0,b0,zz),W(a1,b0,zz),W(a1,o1+.4,zz),W(a0,o1+.4,zz),nn);for(let q=1;q<3;q++)bxN(gF(k),a0+(a1-a0)*q/3-.02,a0+(a1-a0)*q/3+.02,b0,o1+.4,zz-.03,zz+.03);for(let q=1;q<5;q++)bxN(gF(k),a0,a1,b0+(o1+.4-b0)*q/5-.02,b0+(o1+.4-b0)*q/5+.02,zz-.03,zz+.03);
       const zs=fc==='n'?Mi.z1:Mi.z0;if(!big)bxN(gV(k),a0-.1,a1+.1,o0-.14,o0,Math.min(zs,zs+(fc==='n'?.16:-.16)),Math.max(zs,zs+(fc==='n'?.16:-.16)))}
     else{const xx=fc==='e'?Mi.x1-ins:Mi.x0+ins,nn=V(fc==='e'?1:-1,0,0);quad(gWn(k),W(xx,b0,a0),W(xx,b0,a1),W(xx,o1+.4,a1),W(xx,o1+.4,a0),nn);for(let q=1;q<3;q++)bxN(gF(k),xx-.03,xx+.03,b0,o1+.4,a0+(a1-a0)*q/3-.02,a0+(a1-a0)*q/3+.02);for(let q=1;q<5;q++)bxN(gF(k),xx-.03,xx+.03,b0+(o1+.4-b0)*q/5-.02,b0+(o1+.4-b0)*q/5+.02,a0,a1)}}
    seg(cur,end,y0,y1)}
   /* a string course of granite at every floor */if(k>0){const g=gV(k);bxN(g,Mi.x0-.12,Mi.x1+.12,y0-.18,y0+.05,Mi.z0-.12,Mi.z0);bxN(g,Mi.x0-.12,Mi.x1+.12,y0-.18,y0+.05,Mi.z1,Mi.z1+.12);bxN(g,Mi.x0-.12,Mi.x0,y0-.18,y0+.05,Mi.z0,Mi.z1);bxN(g,Mi.x1,Mi.x1+.12,y0-.18,y0+.05,Mi.z0,Mi.z1)}
   /* the new floor: CLT on a steel frame, oak boards; steel columns inside the walls */if(k>0){bxN(gb(band(k),'timber','0xc9a46a',false),Mi.x0+wt,Mi.x1-wt,y0-.3,y0,Mi.z0+wt,Mi.z1-wt);bxN(gb(band(k),'timber',String(C.oak),false),Mi.x0+wt,Mi.x1-wt,y0,y0+.03,Mi.z0+wt,Mi.z1-wt);for(let x=Mi.x0+3;x<Mi.x1-2;x+=5)for(const z of[-1.7,1.7])inst(band(k),'steel',x,y0-FH/2,-z,.22,FH,.22,0,0x2b2f36)}else{bxN(gb(L0,'stone','0x6d655a',false),Mi.x0+wt,Mi.x1-wt,0,.05,Mi.z0+wt,Mi.z1-wt)}
   furnishMill(k,y0)}
  /* the parapet and the roof deck on top of the old walls: oak boards, a glass rail, the light well over the spine, 18 cabins */{const y=Mi.f*FH,g=gb(L3,'stone','0xc9c2b4',true);bxN(g,Mi.x0-.15,Mi.x1+.15,y,y+.35,Mi.z0-.15,Mi.z0+wt);bxN(g,Mi.x0-.15,Mi.x1+.15,y,y+.35,Mi.z1-wt,Mi.z1+.15);bxN(g,Mi.x0-.15,Mi.x0+wt,y,y+.35,Mi.z0,Mi.z1);bxN(g,Mi.x1-wt,Mi.x1+.15,y,y+.35,Mi.z0,Mi.z1);
   bxN(gb(L3,'timber','0xc9a46a',false),Mi.x0+wt,Mi.x1-wt,y-.3,y,Mi.z0+wt,Mi.z1-wt);bxN(gb(L3,'timber',String(C.oak),false),Mi.x0+wt,Mi.x1-wt,y,y+.05,Mi.z0+wt,-1.6);bxN(gb(L3,'timber',String(C.oak),false),Mi.x0+wt,Mi.x1-wt,y,y+.05,1.6,Mi.z1-wt);bxN(gb(L3,'glass',null,false,true),Mi.x0+wt,Mi.x1-wt,y-.05,y+.04,-1.6,1.6);
   for(const zz of[Mi.z0+.3,Mi.z1-.3]){const gq=gb(L3,'balu',null,false);quad(gq,W(Mi.x0,y+.35,zz),W(Mi.x1,y+.35,zz),W(Mi.x1,y+1.45,zz),W(Mi.x0,y+1.45,zz),W(0,0,zz>0?1:-1))}
   for(const c of CABINS)cabin(c,y+.05);for(let x=-27;x<=27;x+=6.75){asset(pick(['shrub_round','shrub_flowering']),x+3.4,y+.05,-(c0=>c0)(0)*0+0,R()*6,.8,0x5d7a3c,L3)}
   for(let k=0;k<12;k++)person(-28+R()*56,(R()<.5?-1:1)*(1.8+R()*.6)*-1,y+.05,L3,{stand:R()<.5})}}
 function cabin(c,y){const x0=c.x-2,x1=c.x+2,z0=c.z-1.6,z1=c.z+1.6,h=3,g=gb(L3,'timber',String(C.oak),true),face=c.z<0?-1:1;/* the door and the big window face the spine */
  bxN(g,x0,x1,y,y+.25,z0,z1);bxN(g,x0,x1,y+h-.2,y+h,z0,z1);const zo=face<0?z1:z0;bxN(g,x0,x0+.15,y,y+h,z0,z1);bxN(g,x1-.15,x1,y,y+h,z0,z1);const zb=face<0?z0:z1;bxN(g,x0,x1,y,y+h,Math.min(zb,zb-face*.15),Math.max(zb,zb-face*.15));
  quad(gb(L3,'glass',null,false,true),W(x0+.15,y+.25,zo),W(x1-.15,y+.25,zo),W(x1-.15,y+h-.2,zo),W(x0+.15,y+h-.2,zo),W(0,0,-face));for(let q=1;q<4;q++)bxN(gb(L3,'frame','0x2b2f36',false),x0+q,x0+q+.05,y+.25,y+h-.2,zo-.03,zo+.03);
  /* woven oak laths over the walls, like the roof */for(let q=0;q<14;q++){const xx=x0+.15+q*.27;beam(gb(L3,'timber',String(C.glulam),false),W(xx,y+.3,zb+face*.05),W(xx+.8,y+h-.25,zb+face*.05),V(0,0,face),.05,.03)}
  inst(L3,'container',c.x-.6,y+.5,-(c.z+face*.4),1.6,.45,2,0,C.linen);inst(L3,'container',c.x-.6,y+.8,-(c.z+face*1.1),1.7,.7,.08,0,C.oak);inst(L3,'lamp',c.x+.6,y+h-.6,-c.z,.3,.1,.3,0);inst(L3,'container',c.x+1.2,y+.45,-(c.z-face*1.6),.5,.04,.5,0,0x2b2f36)}
 function furnishMill(k,y0){const Mi=MILL,wt=Mi.wt,Lb=band(k),y=y0+.03;
  if(k===0){/* reception, the library, the lounge in the west half; the spa in the east, a hammam and a long pool under the old floor */
   inst(L0,'container',-4,.55,0,4,1.1,.8,0,0x6d4a33);for(let q=0;q<8;q++){const x=-29+q*1.2;inst(L0,'container',x,1.6,-(Mi.z1-1.2),.9,3.2,.4,0,C.oak);for(let r2=0;r2<6;r2++)inst(L0,'container',x,.4+r2*.5,-(Mi.z1-1.05),.8,.36,.06,0,pick([0x8a3a2a,0x2f5f8d,0xe9c25a,0x3f5e3c,0xf3efe6]))}
   for(let q=0;q<5;q++){const x=-26+q*4.5;inst(L0,'container',x,.42,-(-3),2.2,.42,.85,0,pick(C.sofa));inst(L0,'container',x,.4,-(-1.6),1,.04,.6,0,C.oak);inst(L0,'container',x+1.4,.42,-(-1),.8,.42,.8,0.5,pick(C.sofa));if(R()<.6)person(x,3,.05,L0,{sit:true,ry:PI})}
   bxN(gb(L0,'water',null,false),6,28,.05,.15,-6,-2);bxN(gb(L0,'stone','0xd9d4cb',false),5,29,.05,.12,-7,-1);for(let q=0;q<6;q++){inst(L0,'container',8+q*3.5,.4,-(3.5),.7,.12,1.9,0,0xf3efe6);if(R()<.5)person(8+q*3.5,-3.5,.45,L0,{sit:true})}for(let q=0;q<3;q++)person(10+q*6,4,.05,L0,{stand:true})}
  else{/* 24 rooms a floor, twelve each side, a bed, a desk under the arched window, a bath box, the spine of oak between */const n=12,wd=(Mi.x1-Mi.x0-2*wt)/n;for(const side of[-1,1]){for(let q=0;q<n;q++){const xa=Mi.x0+wt+q*wd,xb=xa+wd,cx=(xa+xb)/2,zw=side>0?Mi.z1-wt:Mi.z0+wt,zc=side>0?1.6:-1.6;
     if(q>0)bxN(gb(Lb,'partition',null,true),xa-.06,xa+.06,y,y+FH-.35,Math.min(zw,zc),Math.max(zw,zc));const zd=zw-side*.3,zb2=zc+side*1.4;
     inst(Lb,'container',cx-.5,y+.3,-((zw+zc)/2+side*.6),1.7,.5,2.1,0,C.linen);inst(Lb,'container',cx-.5,y+.55,-((zw+zc)/2+side*.05),1.75,.06,.75,0,pick([0x5b6b78,0x8a6a5a,0x3f5e3c,0xb4583a]));inst(Lb,'container',cx-.5,y+.95,-((zw+zc)/2+side*1.68),1.8,1.2,.08,0,C.oak);
     inst(Lb,'container',cx+1.4,y+.3,-((zw+zc)/2+side*1.4),.45,.5,.4,0,C.oak);inst(Lb,'lamp',cx+1.4,y+.75,-((zw+zc)/2+side*1.4),.24,.24,.24,0);inst(Lb,'container',cx,y+.74,-(zd-side*.4),1.2,.04,.55,0,C.oak);inst(Lb,'container',cx+.3,y+.45,-(zd-side*.95),.45,.04,.45,0,0x2b2f36);
     inst(Lb,'paint',cx-1.2,y+1.2,-(zc+side*.95),1.6,2.4,1.7,0,0xf2f0ea);inst(Lb,'paint',cx-.5,y+.02,-((zw+zc)/2+side*.5),2.4,.01,2.6,0,pick([0xc9bfae,0x8a6a5a,0x5b6b78]));inst(Lb,'lamp',cx,y+FH-.9,-((zw+zc)/2),.42,.14,.42,0);if(R()<.12)person(cx+.5,(zw+zc)/2,y,Lb,{stand:true})}
    bxN(gb(Lb,'partition',null,true),Mi.x0+wt,Mi.x1-wt,y,y+FH-.35,side>0?1.54:-1.66,side>0?1.66:-1.54)}
   bxN(gb(Lb,'stone','0x6d655a',false),Mi.x0+wt,Mi.x1-wt,y,y+.02,-1.54,1.54);for(let x=Mi.x0+4;x<Mi.x1-2;x+=6)inst(Lb,'paint',x,y+FH-.35,0,.6,.03,.6,0,0xfff3d6);bxN(gb(Lb,'concrete',null,true),-2,2,y,y+FH-.3,-1.4,1.4);if(R()<.7)person(Mi.x0+5+R()*50,R()-.5,y,Lb)}}
 /* ---------------------------------------------------------------- the chimney: granite, tapering, a cornice, a zinc collar where it meets the weave */
 function chimney(){const c=CHIM,n=16,g=gb(L3,'stone','0x'+C.granite2.toString(16),true),r=y=>c.r*(1-.3*y/c.h);for(let k=0;k<n;k++){const a=k/n*2*PI,b=(k+1)/n*2*PI,P=(ang,y)=>W(c.x+r(y)*Math.cos(ang),y,c.z+r(y)*Math.sin(ang));quad(g,P(a,0),P(b,0),P(b,c.h),P(a,c.h),V(Math.cos((a+b)/2),0,-Math.sin((a+b)/2)))}
  for(const [y,dr,h] of[[c.h-1.2,.35,.5],[c.h-3,.2,.3],[1.2,.3,1.2]]){const g2=gb(L3,'stone','0xc9c2b4',true);for(let k=0;k<n;k++){const a=k/n*2*PI,b=(k+1)/n*2*PI,P=(ang,yy)=>W(c.x+(r(yy)+dr)*Math.cos(ang),yy,c.z+(r(yy)+dr)*Math.sin(ang));quad(g2,P(a,y),P(b,y),P(b,y+h),P(a,y+h),V(Math.cos((a+b)/2),0,-Math.sin((a+b)/2)));quad(g2,P(a,y+h),P(b,y+h),W(c.x,y+h,c.z),W(c.x,y+h,c.z),V(0,1,0))}}
  const ys=shY(c.x,c.z);for(let k=0;k<n;k++){const a=k/n*2*PI,b=(k+1)/n*2*PI,P=(ang,yy,rr)=>W(c.x+rr*Math.cos(ang),yy,c.z+rr*Math.sin(ang));quad(gb(L3,'zinc',null,false),P(a,ys-.2,r(ys)+1.4),P(b,ys-.2,r(ys)+1.4),P(b,ys+.6,r(ys)+.05),P(a,ys+.6,r(ys)+.05),V(0,1,0))}}
 /* ---------------------------------------------------------------- the weaving shed: its granite walls and cast-iron columns kept, the lobby, the bar, the restaurant among restored looms */
 function shed(){const S=SHED,g=gb(L0,'stone','0x'+C.granite.toString(16),true),gW=gb(L0,'glass',null,false,true),gF=gb(L0,'frame','0x2f4a3a',false),wt=.7;
  for(const [fc,lo,hi] of[['s',S.x0,S.x1],['n',S.x0,S.x1],['w',S.z0,S.z1],['e',S.z0,S.z1]]){const ax=fc==='n'||fc==='s',seg=(a0,a1,y0,y1)=>{if(a1-a0<.01)return;if(ax){const zz=fc==='n'?S.z1:S.z0;bxN(g,a0,a1,y0,y1,fc==='n'?zz-wt:zz,fc==='n'?zz:zz+wt)}else{const xx=fc==='e'?S.x1:S.x0;bxN(g,fc==='e'?xx-wt:xx,fc==='e'?xx:xx+wt,y0,y1,a0,a1)}};
   let cur=ax?lo:lo+wt;const end=ax?hi:hi-wt;for(let c=lo+2.4;c<hi-1.5;c+=3.2){const big=(fc==='n'&&Math.abs(c-21)<2)||(fc==='s'&&Math.abs(c-14)<2)||(fc==='w'&&Math.abs(c-21)<2);const a0=c-(big?1.4:.9),a1=c+(big?1.4:.9),b0=big?0:.9;seg(cur,a0,0,S.h);seg(a0,a1,0,b0);seg(a0,a1,3.8,S.h);cur=a1;
    if(ax){const zz=fc==='n'?S.z1-.3:S.z0+.3;quad(gW,W(a0,b0,zz),W(a1,b0,zz),W(a1,3.8,zz),W(a0,3.8,zz),W(0,0,fc==='n'?1:-1));bxN(gF,(a0+a1)/2-.03,(a0+a1)/2+.03,b0,3.8,zz-.03,zz+.03)}else{const xx=fc==='e'?S.x1-.3:S.x0+.3;quad(gW,W(xx,b0,a0),W(xx,b0,a1),W(xx,3.8,a1),W(xx,3.8,a0),V(fc==='e'?1:-1,0,0))}}seg(cur,end,0,S.h)}
  bxN(gb(L0,'stone','0xc9c2b4',true),S.x0-.1,S.x1+.1,S.h,S.h+.3,S.z0-.1,S.z0+wt);bxN(gb(L0,'stone','0xc9c2b4',true),S.x0-.1,S.x1+.1,S.h,S.h+.3,S.z1-wt,S.z1+.1);bxN(gb(L0,'timber',String(C.oak),false),S.x0+wt,S.x1-wt,0,.05,S.z0+wt,S.z1-wt);
  /* the old sawtooth trusses, kept bare as a memory of the roof */const gT=gb(L0,'steel','0x3a3f45',false);for(let x=S.x0+4;x<S.x1-1;x+=5.2){for(const z of[S.z0+4,S.z0+8,S.z0+12]){inst(L0,'body',x,S.h/2+1,-z,.25,S.h+2,.25,0,0x2b2f36)}beam(gT,W(x,S.h+2,S.z0+wt),W(x,S.h+2,S.z1-wt),V(0,1,0),.18,.3);beam(gT,W(x,S.h+2,S.z0+wt),W(x+5.2,S.h+4.8,S.z0+wt),V(0,0,1),.12,.2)}
  /* the restored looms: cast-iron frames, oak beams, warp threads in colour */for(let q=0;q<4;q++){const x=S.x0+4+q*5.2,z=S.z0+5.5;for(const dz of[-1,1])inst(L0,'steel',x,.9,-(z+dz*.8),2.6,.12,.12,0,0x2b2f36);for(const dx of[-1.2,1.2])inst(L0,'steel',x+dx,.9,-z,.12,1.8,1.7,0,0x2b2f36);inst(L0,'timber',x,1.75,-z,2.6,.18,.18,0,null);inst(L0,'paint',x,1.2,-z,2.3,.02,1.5,0,pick([0xd94a5a,0x3d6fb8,0xe8b24a,0x7fbf98]))}
  /* the bar, the reception, the restaurant */inst(L0,'container',S.x1-4,.55,-(S.z1-3),6,1.1,.8,0,0x6d4a33);for(let q=0;q<10;q++)inst(L0,'body',S.x1-6.6+q*.55,1.35,-(S.z1-2.4),.08,.34,.08,0,pick([0x2f5e3c,0x6d2a2a,0xc9a24a]));person(S.x1-4,S.z1-2.2,.05,L0,{stand:true,ry:0});
   for(let r2=0;r2<2;r2++)for(let q=0;q<4;q++){const x=S.x0+4+q*5.2,z=S.z0+10+r2*3;inst(L0,'container',x,.76,-z,1.6,.05,.9,0,C.oak);for(const d of[-.95,.95]){inst(L0,'container',x,.45,-(z+d),.45,.05,.45,0,0x2b2f36);if(R()<.55)person(x,z+d,.05,L0,{sit:true,ry:d>0?PI:0})}inst(L0,'lamp',x,3.4,-z,.5,.2,.5,0)}}
 /* ---------------------------------------------------------------- the winter garden under the weave: paving, beds, olives, lemons, the pool, loungers */
 function garden(){const gP=gb(G0,'stone','0xc9bfae',false),gL=gb(G0,'lawn',null,false);bxN(gP,SH.cx-SH.ax,SH.cx+SH.ax,0,.06,SH.cz-SH.az,SH.cz+SH.az);
  for(const [x0,x1,z0,z1] of[[-38,-12,26,33],[-12,6,12,22],[-38,-36,-12,32],[36,38,-12,12],[-38,38,-14,-11],[-8,6,26,33]])bxN(gL,x0,x1,.06,.12,z0,z1);
  for(const [x,z] of[[-8,16],[-2,26],[3,18],[-34,28],[-24,30],[-36,-12],[-12,-12.5],[10,-12.5],[26,-12.5],[36.6,-4],[-37,2],[0,30],[-30,8],[37,8]])asset(pick(['tree_maple','tree_stonepine','tree_cypress']),x,.12,-z,R()*6,.6,C.olive,L0);
  for(let k=0;k<14;k++){const x=-12+k*1.3,z=11.5;inst(L0,'body',x,.35,-z,.5,.6,.5,0,0xb4583a);inst(L0,'canopy',x,1.2,-z,.75,1.1,.75,0,0x4f7e40);for(let q=0;q<3;q++)inst(L0,'head',x+(R()-.5)*.6,1+R()*.6,-(z+(R()-.5)*.6),.1,.1,.1,0,0xe8c23a)}
  /* the pool: stone edge, a timber deck, loungers, umbrellas */{const P=POOL;bxN(gb(G0,'water',null,false),P.x0,P.x1,.02,.1,P.z0,P.z1);for(const [a,b,c,d] of[[P.x0-.5,P.x1+.5,P.z0-.5,P.z0],[P.x0-.5,P.x1+.5,P.z1,P.z1+.5],[P.x0-.5,P.x0,P.z0,P.z1],[P.x1,P.x1+.5,P.z0,P.z1]])bxN(gb(G0,'stone','0xe9e4da',false),a,b,0,.22,c,d);bxN(gb(G0,'timber',String(C.oak),false),P.x0-.5,P.x1+.5,0,.15,P.z0-3.5,P.z0-.5);
   for(let q=0;q<6;q++){const x=P.x0+1.5+q*3.2;inst(L0,'container',x,.35,-(P.z0-2),.7,.12,1.9,0,0xf3efe6);if(R()<.6)person(x,P.z0-2,.4,L0,{sit:true})}for(let q=0;q<3;q++)person(P.x0+3+q*6,P.z0+4,-.6,L0,{stand:true})}
  for(let k=0;k<26;k++)person(-36+R()*72,-11+R()*3,.06,LD);for(let k=0;k<18;k++)person(-10+R()*16,13+R()*16,.06,LD)}
 /* ---------------------------------------------------------------- the nest suites: woven oak pods hung from the shell, a round window, a light bridge */
 function nests(){for(const [x,z,y] of NESTS){const g=gb(L3,'timber',String(C.oak),true),gl=gb(L3,'timber',String(C.glulam),false),rings=[[0,.3],[.5,1.2],[1.1,1.65],[1.8,1.75],[2.5,1.55],[3.1,1.1],[3.5,.4]],n=14;
   for(let r2=0;r2<rings.length-1;r2++){const [ya,ra]=rings[r2],[yb,rb]=rings[r2+1];for(let k=0;k<n;k++){const a=k/n*2*PI,b=(k+1)/n*2*PI;quad(g,W(x+ra*Math.cos(a),y+ya-1,z+ra*Math.sin(a)),W(x+ra*Math.cos(b),y+ya-1,z+ra*Math.sin(b)),W(x+rb*Math.cos(b),y+yb-1,z+rb*Math.sin(b)),W(x+rb*Math.cos(a),y+yb-1,z+rb*Math.sin(a)),V(Math.cos((a+b)/2),0,-Math.sin((a+b)/2)))}}
   for(let k=0;k<n;k++){const a=k/n*2*PI;let prev=null;for(let r2=0;r2<rings.length;r2++){const [yy,rr]=rings[r2],aa=a+r2*.25,P=W(x+(rr+.04)*Math.cos(aa),y+yy-1,z+(rr+.04)*Math.sin(aa));if(prev)beam(gl,prev,P,V(0,1,0),.05,.05);prev=P}}
   {const a=Math.atan2(-(z-SH.cz),-(x-SH.cx)*0+1);bxN(gb(L3,'glass',null,false,true),x-.6,x+.6,y+.3,y+1.4,z+1.66,z+1.72)}
   for(const d of[-1,1])beam(gb(L3,'steel','0x9aa0a6',false),W(x+d*.8,y+2.4,z),W(x+d*.8*1.5,shY(x,z)-.2,z),V(1,0,0),.03,.03);inst(L3,'container',x,y+.1,-z,1.6,.4,2,0,C.linen);
   /* a light bridge from the nearest walkway */const toMill=Math.abs(z)<14&&Math.abs(x)<34;if(toMill){const zt=z<0?MILL.z0:MILL.z1;beam(gb(L3,'steel','0xe9e6df',true),W(x,y-.2,z+(z<0?1.7:-1.7)),W(x,MILL.f*FH,zt),V(0,1,0),.9,.12)}if(R()<.7)person(x,z,y-.3,L3,{stand:true})}}
 /* ---------------------------------------------------------------- the woven roof: a gridshell of oak laths in two layers, glazed above, on a glazed timber skirt */
 function shell(){const NU=44,NV=26,P=(s,t,off=0)=>{const x=SH.cx+SH.ax*s,zN=SH.cz+SH.az*t,y=shY(x,zN);if(!off)return W(x,y,zN);const e=.02,dx=(shY(x+e,zN)-shY(x-e,zN))/(2*e),dz=(shY(x,zN+e)-shY(x,zN-e))/(2*e),n=V(-dx,1,dz).normalize();return W(x,y,zN).addScaledVector(n,off)};
  const cl=v=>Math.max(-.9999,Math.min(.9999,v));
  /* the glass, in panels between the laths; a band of oak shingles on the north side and round the chimney */{const gG=gb(L3,'glass',null,false,true),gS=gb(L3,'timber','0x9a7a50',true);for(let i=0;i<NU;i++)for(let j=0;j<NV;j++){const s0=cl(-1+2*i/NU),s1=cl(-1+2*(i+1)/NU),t0=cl(-1+2*j/NV),t1=cl(-1+2*(j+1)/NV),A=P(s0,t0,.32),B=P(s1,t0,.32),Cc=P(s1,t1,.32),Dd=P(s0,t1,.32);
    const solid=(t0>.45&&((i+j)%4===0||(i+j)%4===1))||(Math.abs(SH.cx+SH.ax*(s0+s1)/2-CHIM.x)<3&&Math.abs(SH.cz+SH.az*(t0+t1)/2-CHIM.z)<3);quad(solid?gS:gG,A,B,Cc,Dd,V(0,1,0))}}
  /* the laths: two families on the diagonals, two layers each, 50 × 120 oak */const gL=gb(L3,'timber',String(C.glulam),true),fam=(sg,off)=>{for(let k=-32;k<=32;k++){const c=k/16;let prev=null;for(let q=0;q<=90;q++){const s=-1+2*q/90,t=sg*(s-c);if(Math.abs(t)>=.999||Math.abs(s)>=.999){prev=null;continue}const p=P(s,t,off);if(prev)beam(gL,prev,p,V(0,1,0),.07,.14);prev=p}}};fam(1,.08);fam(-1,.24);
  /* every fourth crossing, a steel node; the ridge lantern */for(let k=-16;k<=16;k+=2)for(let m=-16;m<=16;m+=2){const s=(k+m)/32,t=(k-m)/32;if(Math.abs(s)>.97||Math.abs(t)>.97)continue;const p=P(s,t,.16);inst(L3,'steel',p.x,p.y,p.z,.22,.22,.22,0,0x3a3f45)}
  {const gR=gb(L3,'glass',null,false,true),gF=gb(L3,'steel','0x3a3f45',false);let prev=null;for(let q=0;q<=40;q++){const s=-.75+1.5*q/40,p=P(s,0,.6);if(prev){quad(gR,V(prev.x,prev.y,prev.z-1.4),V(p.x,p.y,p.z-1.4),V(p.x,p.y+.9,p.z),V(prev.x,prev.y+.9,prev.z),V(0,1,-1));quad(gR,V(prev.x,prev.y,prev.z+1.4),V(p.x,p.y,p.z+1.4),V(p.x,p.y+.9,p.z),V(prev.x,prev.y+.9,prev.z),V(0,1,1));beam(gF,V(prev.x,prev.y+.9,prev.z),V(p.x,p.y+.9,p.z),V(0,1,0),.1,.1)}prev=p}}
  /* the edge: a glulam ring beam on a granite plinth, the glazed skirt with oak posts, doors at the four entrances */{const gE=gb(L0,'timber',String(C.glulam),true),gP=gb(L0,'stone','0xc9c2b4',true),gK=gb(L0,'glass',null,false,true),x0=SH.cx-SH.ax,x1=SH.cx+SH.ax,z0=SH.cz-SH.az,z1=SH.cz+SH.az,e=SH.e;
   bxN(gP,x0-.4,x1+.4,0,.5,z0-.4,z0+.2);bxN(gP,x0-.4,x1+.4,0,.5,z1-.2,z1+.4);bxN(gP,x0-.4,x0+.2,0,.5,z0,z1);bxN(gP,x1-.2,x1+.4,0,.5,z0,z1);
   bxN(gE,x0-.3,x1+.3,e-.4,e+.3,z0-.3,z0+.3);bxN(gE,x0-.3,x1+.3,e-.4,e+.3,z1-.3,z1+.3);bxN(gE,x0-.3,x0+.3,e-.4,e+.3,z0,z1);bxN(gE,x1-.3,x1+.3,e-.4,e+.3,z0,z1);
   for(const [zz,s] of[[z0,-1],[z1,1]]){quad(gK,W(x0,.5,zz),W(x1,.5,zz),W(x1,e-.4,zz),W(x0,e-.4,zz),W(0,0,s));for(let x=x0;x<=x1+.01;x+=2.5)bxN(gb(L0,'timber',String(C.oak),false),x-.08,x+.08,.5,e-.4,zz-.08,zz+.08)}
   for(const [xx,s] of[[x0,-1],[x1,1]]){quad(gK,W(xx,.5,z0),W(xx,.5,z1),W(xx,e-.4,z1),W(xx,e-.4,z0),V(s,0,0));for(let z=z0;z<=z1+.01;z+=2.5)bxN(gb(L0,'timber',String(C.oak),false),xx-.08,xx+.08,.5,e-.4,z-.08,z+.08)}
   /* the porch on the north: a deep timber canopy over the doors, the name */{const gk=gb(L0,'timber',String(C.glulam),true);bxN(gk,14,28,3.6,3.9,z1,z1+5);for(const x of[14.3,27.7])bxN(gk,x-.18,x+.18,0,3.6,z1+4.6,z1+5);bxN(gb(L0,'paint','0x2b2f36',false),16,26,3.95,4.4,z1+4.95,z1+5);for(let x=17;x<26;x+=2.2)inst(L0,'frame',x,1.4,-(z1+.1),2,2.8,.06,0,0x2b2f36)}
   for(const [x,zz] of[[0,z0],[-x1+1,z1]])inst(L0,'frame',x,1.4,-zz,3,2.8,.06,0,0x2b2f36)}}
 /* ---------------------------------------------------------------- details: iron tie plates, the mill's name, lanterns, pendants under the weave, a fountain, bistro tables */
 function refine(){const Mi=MILL;for(let k=1;k<=Mi.f;k++)for(let x=Mi.x0+4;x<Mi.x1-2;x+=7.2)for(const [zz,s] of[[Mi.z0,-1],[Mi.z1,1]]){const P=W(x+1.8,k*FH-.6,zz+s*.04);inst(band(Math.min(k,3)),'steel',P.x,P.y,P.z,.12,.9,.06,0,0x2b2f36);inst(band(Math.min(k,3)),'steel',P.x,P.y,P.z,.6,.12,.06,0,0x2b2f36)}
  for(const [xx,s] of[[Mi.x0,-1],[Mi.x1,1]]){bxN(gb(L2,'paint','0xe9e4da',false),Math.min(xx,xx+s*.05),Math.max(xx,xx+s*.05),2*FH+1.4,2*FH+2.4,-6,6);for(let q=0;q<14;q++)bxN(gb(L2,'paint','0x3a2a20',false),Math.min(xx,xx+s*.06),Math.max(xx,xx+s*.06),2*FH+1.6,2*FH+2.2,-5.2+q*.75,-5.2+q*.75+.5)}
  for(let x=Mi.x0+2.4;x<Mi.x1;x+=7.2)for(const [zz,s] of[[Mi.z0,-1],[Mi.z1,1]]){inst(L0,'steel',x,3.4,-(zz+s*.25),.06,.5,.06,0,0x2b2f36);inst(L0,'lamp',x,3.1,-(zz+s*.35),.22,.3,.22,0)}
  for(const [x,zN] of[[-31,-9],[31,-9],[-31,9],[31,9]])bxN(gb(L3,'zinc',null,false),x-.08,x+.08,0,13.2,zN-.08,zN+.08);
  /* pendants in clusters hung from the weave over the garden, and a line of lights along the ridge */for(const [x,z] of[[-8,16],[-22,26],[2,22],[-30,12],[24,-12],[-6,-12],[12,30]]){const y0=shY(x,z);for(let q=0;q<5;q++){const dx=(R()-.5)*3,dz=(R()-.5)*3,yy=y0-4-R()*6;inst(L3,'steel',x+dx,(yy+y0)/2,-(z+dz),.015,y0-yy,.015,0,0x2b2f36);inst(L3,'lamp',x+dx,yy,-(z+dz),.5,.4,.5,0)}}
  for(let s=-.74;s<=.74;s+=.06){const x=SH.cx+SH.ax*s;inst(L3,'lamp',x,shY(x,SH.cz)-.3,-SH.cz,.18,.18,.18,0)}
  /* the fountain in the garden: a granite basin from the old dye works */{const x=-6,z=17,g=gb(G0,'stone','0xc9c2b4',true);for(let k=0;k<12;k++){const a=k/12*2*PI,b=(k+1)/12*2*PI;beam(g,W(x+1.8*Math.cos(a),.35,z+1.8*Math.sin(a)),W(x+1.8*Math.cos(b),.35,z+1.8*Math.sin(b)),V(0,1,0),.35,.6)}bxN(gb(G0,'water',null,false),x-1.5,x+1.5,.06,.5,z-1.5,z+1.5);inst(L0,'body',x,1.1,-z,.4,1.4,.4,0,0xc9c2b4);inst(L0,'head',x,1.9,-z,.7,.3,.7,0,0xc9c2b4)}
  /* bistro tables under the olives, the breakfast terrace on the south side of the mill */for(const [x,z] of[[-20,14],[-16,15],[-28,14],[0,14.5],[4,14.5],[-26,-11.5],[-14,-11.5],[-2,-11.5],[14,-11.5],[20,-11.5]]){asset('cafe_set',x,.06,-z,R()*6,1,0x2b2f36,L0);if(R()<.6)person(x+.5,z,.06,L0,{sit:true})}
  for(let k=0;k<10;k++){inst(L0,'body',-30+k*6,.35,-(-12.6),.6,.6,.6,0,0x8a6a4a);inst(L0,'canopy',-30+k*6,1.1,-(-12.6),.8,.9,.8,0,pick([0x4f7e40,0x6f9a4a,0xd94a5a]))}}
 /* ---------------------------------------------------------------- the race: the waterwheel turning again, the turbine house, the sluice, a footbridge, the jetty on the Este */
 function race(){const Wh=WHEEL,y0=Wh.r+WR-.6,gT=gb(L0,'timber','0x6d4a33',true),gS=gb(L0,'steel','0x3a3f45',true);for(const dx of[-.9,.9]){const n=36;for(let k=0;k<n;k++){const a=k/n*2*PI,b=(k+1)/n*2*PI;beam(gS,W(Wh.x+dx,y0+Wh.r*Math.sin(a),Wh.z+Wh.r*Math.cos(a)),W(Wh.x+dx,y0+Wh.r*Math.sin(b),Wh.z+Wh.r*Math.cos(b)),V(1,0,0),.18,.18)}}
  for(let k=0;k<12;k++){const a=k/12*2*PI;for(const dx of[-.9,.9])beam(gS,W(Wh.x+dx,y0,Wh.z),W(Wh.x+dx,y0+Wh.r*Math.sin(a),Wh.z+Wh.r*Math.cos(a)),V(1,0,0),.08,.12)}for(let k=0;k<24;k++){const a=k/24*2*PI,P=W(Wh.x,y0+(Wh.r+.2)*Math.sin(a),Wh.z+(Wh.r+.2)*Math.cos(a));cube(gT,P,2.2,.08,.7,0)}beam(gS,W(Wh.x-1.5,y0,Wh.z),W(Wh.x+3,y0,Wh.z),V(0,1,0),.3,.3);
  /* the turbine house: granite, a tile roof, a glass front to watch the turbine */{const x0=Wh.x+3,x1=x0+7,z0=RACE.z0-2,z1=RACE.z1+2,g=gb(L0,'stone','0x'+C.granite.toString(16),true);bxN(g,x0,x1,0,4.5,z0,z0+.6);bxN(g,x0,x1,0,4.5,z1-.6,z1);bxN(g,x1-.6,x1,0,4.5,z0,z1);bxN(g,x0,x0+.6,2.8,4.5,z0,z1);bxN(gb(L0,'glass',null,false,true),x0,x0+.1,0,2.8,z0+.6,z1-.6);
   quad(gb(L0,'roofdark',null,true),W(x0-.3,4.5,z0-.3),W(x1+.3,4.5,z0-.3),W(x1+.3,6.2,(z0+z1)/2),W(x0-.3,6.2,(z0+z1)/2),V(0,1,1));quad(gb(L0,'roofdark',null,true),W(x1+.3,4.5,z1+.3),W(x0-.3,4.5,z1+.3),W(x0-.3,6.2,(z0+z1)/2),W(x1+.3,6.2,(z0+z1)/2),V(0,1,-1));inst(L0,'steel',x0+3.5,1.2,-(z0+z1)/2,2,1.6,1.6,0,0x2f5f8d)}
  /* the sluice upstream, the footbridge to the river, the jetty, boats */bxN(gS,-80,-79.6,WR-1.5,2.2,RACE.z0,RACE.z1);for(const x of[-80.4,-79.2])bxN(gS,x,x+.2,WR-1.5,3.2,RACE.z0-.4,RACE.z1+.4);bxN(gS,-80.4,-79,3,3.3,RACE.z0-.4,RACE.z1+.4);
  {const g=gb(L0,'timber',String(C.oak),true);bxN(g,-2,2,.3,.55,RACE.z0-.8,RACE.z1+.8);for(const x of[-2,2]){bxN(gb(L0,'steel','0x3a3f45',false),x-.04,x+.04,.55,1.6,RACE.z0-.8,RACE.z1+.8);bxN(gb(L0,'steel','0x3a3f45',false),x-.05,x+.05,1.55,1.65,RACE.z0-.8,RACE.z1+.8)}bxN(gb(G0,'path','0xd9c29a',false),-2,2,0,.07,RIV.z1+4,RACE.z0-.8);bxN(g,-6,6,-.2,.15,RIV.z1-5,RIV.z1);for(let k=0;k<4;k++)inst(L0,'timber',-6+k*4,-1,-(RIV.z1-5),.25,2,.25,0,null)}
  if(!M.noCtx){asset('boat_rowboat',-9,WL,-(RIV.z1-3),PI/2,1,0x3d6fb8);asset('boat_kayak',8,WL,-(RIV.z1-3),.2,1,0xe8b24a);asset('boat_kayak',10,WL,-(RIV.z1-4),.4,1,0xc4532f);asset('boat_sail',-80,WL,-(RIV.z0+8),PI/2,.8,0xf2f2ee)}for(let k=0;k<20;k++)person(-60+R()*120,RIV.z1+1.5+R()*2,.06,LD)}
 /* ---------------------------------------------------------------- the arrival court: granite setts, 24 bays under plane trees, the drop-off, the road */
 function arrival(){const P=PARK,gA=gb(G0,'stone','0x9d978c',false),gP=gb(G0,'paint','0xf3ebd9',false);bxN(gA,P.x0,P.x1,0,.07,P.z0,P.z1);bxN(gA,12,30,0,.07,SH.cz+SH.az+.4,ROAD.z0);for(let x=P.x0;x<=P.x1;x+=2.5){bxN(gP,x-.05,x+.05,.07,.08,P.z0,P.z0+5);bxN(gP,x-.05,x+.05,.07,.08,P.z1-5,P.z1)}bxN(gb(G0,'paint','0x3d6fb8',false),P.x1-5,P.x1,.07,.085,P.z0,P.z0+5);
  for(let k=0;k<16;k++){if(R()<.3)continue;const x=P.x0+1.25+k*2.5;if(x>P.x1)continue;asset(pick(['car_hatchback','car_sedan','car_estate','car_compact_ev','car_suv']),x,.07,-(k%2?P.z0+2.5:P.z1-2.5),k%2?0:PI,1,pick([0xd9d4cb,0x2b2f36,0x8a3a2a,0x3d5a6e,0xf2f2ee]))}
  for(let x=P.x0+4;x<P.x1;x+=9)asset('tree_plane',x,.07,-(P.z0+7.5),R()*6,.9,0x5d7a3c,LD);for(const x of[P.x0,P.x1])for(let z=P.z0;z<P.z1;z+=1.6)asset('hedge_unit',x,.07,-z,PI/2,1,0x4f7e40,LD);asset('car_taxi',20,.07,-(SH.cz+SH.az+8),PI/2,1,0xf2f2ee);for(let k=0;k<8;k++)person(14+R()*14,SH.cz+SH.az+2+R()*8,.07,LD);
  for(let k=0;k<6;k++)asset('bike_rack',32+k*1.4,.07,-(SH.cz+SH.az+3),0,1,0x8b95a0,LD);for(const x of[12,30])asset('lamp_street',x,.07,-(ROAD.z0-1),0,1,0x2b2f36,LD);
  box(CX,'road',0,.06,-(ROAD.z0+ROAD.z1)/2,600,.1,ROAD.z1-ROAD.z0,{edge:false,plain:true,ry:1e-6});for(let x=-290;x<300;x+=10)bxN(gb(CX,'paint','0xf3ebd9',false),x,x+5,.11,.12,(ROAD.z0+ROAD.z1)/2-.07,(ROAD.z0+ROAD.z1)/2+.07);for(let k=0;k<8;k++){const x=-200+k*55;asset(pick(['car_hatchback','van','car_sedan']),x,.1,-(k%2?ROAD.z0+1.5:ROAD.z1-1.5),k%2?-PI/2:PI/2,1,pick([0xd9d4cb,0x2b2f36,0x8a3a2a]))}}
 /* ---------------------------------------------------------------- the hill: vineyard terraces on granite walls, a farmhouse; the far bank in oak and pine */
 function hill(){for(let k=0;k<6;k++){const z0=ROAD.z1+4+k*9,z1=z0+9,y=1.6*(k+1),g=gb(CX,'lawn','0x8a9a5a',false);bxN(g,-260,260,0,y,z0,z1);bxN(gb(CX,'stone','0x8f887d',true),-260,260,y-1.6,y+.1,z0,z0+.5);
   if(!M.noCtx)for(const dz of[2.2,4.6,7]){bxN(gb(CX,'container','0x5d7a3c',true),-250,250,y+.25,y+1.5,z0+dz-.35,z0+dz+.35);for(let x=-250;x<250;x+=6)inst(CX,'timber',x,y+.8,-(z0+dz),.08,1.6,.08,0,null)}}
  if(!M.noCtx){const x=-70,z=ROAD.z1+4+3*9+2,y=1.6*4;bxN(gb(CX,'stucco',String(0xf3efe6),true),x,x+16,y,y+6,z,z+8);quad(gb(CX,'roofdark',null,true),W(x-.3,y+6,z-.3),W(x+16.3,y+6,z-.3),W(x+16.3,y+8,z+4),W(x-.3,y+8,z+4),V(0,1,1));quad(gb(CX,'roofdark',null,true),W(x+16.3,y+6,z+8.3),W(x-.3,y+6,z+8.3),W(x-.3,y+8,z+4),W(x+16.3,y+8,z+4),V(0,1,-1));
   for(let k=0;k<60;k++)asset(pick(['tree_oak','tree_pine','tree_stonepine','tree_spruce']),-250+R()*500,0,-(RIV.z0-6-R()*70),R()*6,1,0x4f6e3a,CX);for(const [x,z] of[[-60,-30],[-70,-28],[60,-30],[70,-26],[-56,24],[-64,12],[56,36],[66,22],[-80,0],[80,-6]])asset(pick(['tree_oak','tree_plane','tree_cypress']),x,0,-z,R()*6,1,0x5d7a3c,LD)}}
 /* ---------------------------------------------------------------- the old stone bridge upstream, three arches over the Este */
 function context(){if(M.noCtx)return;const x0=-130,w=8,g=gb(CX,'stone','0x8f887d',true);for(let k=0;k<3;k++){const zc=RIV.z1-3.7-k*7.3,r=3.2;bxN(g,x0,x0+w,WL-1,0,zc-3.65,zc-3.2);for(let j=0;j<8;j++){const a=PI*j/8,b=PI*(j+1)/8;quad(g,W(x0,WL+r*Math.sin(a),zc+r*Math.cos(a)),W(x0,WL+r*Math.sin(b),zc+r*Math.cos(b)),W(x0+w,WL+r*Math.sin(b),zc+r*Math.cos(b)),W(x0+w,WL+r*Math.sin(a),zc+r*Math.cos(a)),V(0,-1,0))}}
  bxN(g,x0,x0+w,2.2,3.2,RIV.z0-1,RIV.z1+1);for(const x of[x0,x0+w-.5])bxN(g,x,x+.5,3.2,4.1,RIV.z0-1,RIV.z1+1);for(const zz of[RIV.z1-3.65-7.3,RIV.z1-3.65-14.6])bxN(g,x0-.6,x0+w+.6,WL-1,2.2,zz-.8,zz+.8);bxN(gb(CX,'stone','0x9d978c',true),x0,x0+w,WL,2.2,RIV.z0,RIV.z1);for(let k=0;k<3;k++)person(x0+4,RIV.z1-6-k*6,3.2,CX)}
 /* ---------------------------------------------------------------- floors, footprints, labels */
 function meta(){const hr=(n,us,ar,x,y,zN)=>({nm:n,use:us,ar,local:W(x,y,zN)});
  L0.userData.info={t:'The ground · the winter garden under the weave',s:'±0.0 · the lobby and the restaurant among the looms, the pool, the library, the spa; the race, the wheel, the jetty'};
  L0.userData.fl={name:'Ground floor',lv:0,y:.2,area:3800,fg:L0,rooms:[hr('Lobby, bar and restaurant','retail',400,21,2,21),hr('Winter garden','green',1400,-10,1,22),hr('Garden pool','green',160,-24,1,20),hr('Reception and library','civic',500,-18,2,0),hr('Spa and hammam','civic',500,16,2,0),hr('Waterwheel and turbine','work',60,35,2,-19),hr('Arrival court','transport',480,-10,1,44)]};
  L1.userData.info={t:'First floor, +4.4',s:'24 rooms, twelve a side, behind the arched windows'};L1.userData.fl={name:'First floor',lv:1,y:FH,area:1050,fg:L1,rooms:[hr('24 rooms','res',840,0,6,0)]};
  L2.userData.info={t:'Second floor, +8.8',s:'24 rooms, the lit spine'};L2.userData.fl={name:'Second floor',lv:2,y:2*FH,area:1050,fg:L2,rooms:[hr('24 rooms','res',840,0,10,0)]};
  L3.userData.info={t:'The roof deck and the woven roof',s:'+13.2 · 18 cabins, 8 nest suites, the gridshell to 28 m'};L3.userData.fl={name:'Roof deck and the weave',lv:3,y:3*FH,area:1100,fg:L3,rooms:[hr('18 oak cabins','res',290,0,15,5),hr('Nest suites','res',180,-14,13,20),hr('The woven roof','green',3840,0,27,10)]};
  M.floorList.push(L0,L1,L2,L3);
  M.fps.push({name:'The mill of 1864',x:0,z:0,w:62,d:18,ry:0,floors:3,top:3*FH,lvTop:2,kind:'vol',label:false,use:'res',y0:0,area:1116},{name:'The weaving shed',x:21,z:-21,w:26,d:16,ry:0,floors:1,top:SHED.h,lvTop:0,kind:'vol',label:false,use:'retail',y0:0,area:416},
   {name:'The woven roof',x:SH.cx,z:-SH.cz,w:2*SH.ax,d:2*SH.az,ry:0,floors:1,top:SH.H,lvTop:3,kind:'vol',label:false,use:'green',y0:0,area:1460});
  M.R1=95;M.cy=10;M.hk=1.1}
};
return function(p,Rr){M=K.M;R=Rr||M.R;gen();};
});
