/* Debnath Studio · Tidewater Library (tidewater-library) · project model.
   Edit this file to change this project's 3D model. Kit functions come from js/core/studio.js (see docs/SITE_PLAN.md). */
(function(){
const GLB_URL='models/tidewater-library/tidewater-library.glb.js';
Studio.register('tidewater-library',function(K){'use strict';
const {useGLB,G,ZQ,boat,box,cars,context,crane,curve,ground,inst,lamps,mass,mesh,people,ribbon,site,tree,volume}=K;
let M; /* live model state, refreshed on every build */
const gen=(p,R)=>{const zq=20;ground({water:zq});M.birch=.35;site(170,64,0,-12);
 /* the building itself is a Blender model: models/tidewater-library/tidewater-library.glb */
 if(!useGLB(GLB_URL)){volume({name:'Reading hall',x:0,z:4,y0:.5,w:68,d:24,floors:1,fh:5.4,skin:'glass',fin:2.7,roof:false});volume({name:'Stacks and study',x:-5,z:1,y0:5.9,w:48,d:28,floors:2,fh:4.1,skin:'timber',louvre:true,wstep:4.8,ww:2.4,wh:2.4,level0:1,tilt:.07,rover:4})}
 for(let x=-34;x<=34;x+=4.25)for(const z of[zq+.8,zq+3]){const c=mesh(M.L.building,G.cyl,'concrete');c.scale.set(.32,2.6,.32);c.position.set(x,-1.2,z)}
 for(let i=0;i<6;i++)box(M.L.ground,'concrete',-62,-.1-i*.24,zq-3.2+i*.9,36,.26,1,{edge:false});
 for(let k=0;k<3;k++){box(M.L.ground,'lawn',0,.16,-28-k*5.5,128,.12,3.2,{edge:false});ribbon(M.L.water,curve([[-64,-30.7-k*5.5],[64,-30.7-k*5.5]],4),1,()=>.14,'water')}
 for(let i=0;i<500;i++){const x=-62+R()*124,z=-26-R()*16;inst(M.L.land,'reed',x,.8,z,.25,1.4,.25,0,null)}
 for(let x=-60;x<=60;x+=8)tree(x,-46,1,'birch');for(let x=-80;x<=80;x+=16)tree(x,-12-R()*2,.9);
 people(46,10,16,56,6,{y:.5});people(24,-62,zq-1.5,32,3,{y:-.4});people(30,0,-18,90,6);lamps(-80,80,zq-1.5,14);
 boat(34,zq+26,.25,12);boat(-24,zq+34,-.35,9);boat(70,zq+18,1.2,14);crane(118,zq-8,Math.PI);crane(150,zq-8,Math.PI);
 for(let i=0;i<5;i++)mass({name:'Harbour warehouse',x:-120+i*60,z:-90,w:44,d:22,floors:3+((R()*3)|0),fh:4,use:'work'});
 cars(14,-140,140,-64);box(M.L.ground,'road',0,.07,-64,600,.12,10,{edge:false});
 ZQ('Quayside steps',-62,zq-1,36,6);ZQ('Rain garden',0,-33,128,16);ZQ('Reused harbour piles',0,zq+2,70,3,'34 piles kept');
 context(170,360,40,8,26,(x,z)=>z<-110);M.R1=72;M.cy=6};

return function(p,R){M=K.M;gen(p,R);};
},{glb:GLB_URL});
})();
