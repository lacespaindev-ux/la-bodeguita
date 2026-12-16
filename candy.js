// Chuches dibujadas + física de bolas
(()=>{
const TAU=Math.PI*2, COL={ositos:["#ff3b5c","#ffb000","#3ecf6e","#ff7a1a"],fresas:["#ff2f55"],regaliz:["#c8102e"],moras:["#6b1f5c","#d4145a"],nubes:["#ffc2d4","#fff6f0"],cola:["#8a4513"],ladrillos:["#ff5d8f"],huevos:["#fff7ec"],melocoton:["#ff9a3c"],culebras:["#35c46a","#3aa0ff"],sandias:["#ff4d6d"],chicle:["#3aa0ff","#ffd23f","#ff3b5c","#3ecfa0","#b56cff"],piru:["#ff3b8d","#3aa0ff","#ff8c1a"]};
function shine(g,x,y,a,b){g.fillStyle="#ffffff88";g.beginPath();g.ellipse(x,y,a,b,-.7,0,TAU);g.fill()}
function dot(g,x,y,r){g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
const D={
ositos(g,c){g.fillStyle=c;[[-22,-32,11],[22,-32,11],[0,-22,24],[-25,6,12],[25,6,12],[-17,34,15],[17,34,15]].forEach(a=>dot(g,...a));g.beginPath();g.ellipse(0,12,25,30,0,0,TAU);g.fill();shine(g,-9,-31,8,4);shine(g,-10,6,9,5)},
nubes(g,c){g.fillStyle=c;g.beginPath();g.roundRect(-36,-30,72,60,26);g.fill();g.strokeStyle="#0001";g.lineWidth=3;g.stroke();shine(g,-16,-16,13,7)},
chicle(g,c){g.fillStyle=c;dot(g,0,0,44);shine(g,-16,-18,14,9)},
melocoton(g,c){g.strokeStyle=c;g.lineWidth=26;g.beginPath();g.arc(0,0,31,0,TAU);g.stroke();g.strokeStyle="#ffd23f";g.lineWidth=8;g.beginPath();g.arc(0,0,22,0,TAU);g.stroke();g.fillStyle="#fff";for(let i=0;i<22;i++){const a=i*2.4;dot(g,Math.cos(a)*(26+i%3*7),Math.sin(a)*(26+i%3*7),1.8)}},
fresas(g,c){g.fillStyle=c;g.beginPath();g.moveTo(0,44);g.bezierCurveTo(-48,10,-46,-32,-14,-30);g.quadraticCurveTo(0,-28,14,-30);g.bezierCurveTo(46,-32,48,10,0,44);g.fill();g.fillStyle="#2fae5f";for(const a of[-.9,0,.9]){g.save();g.translate(0,-28);g.rotate(a);g.beginPath();g.ellipse(0,-9,6,13,0,0,TAU);g.fill();g.restore()}g.fillStyle="#fff";[[-18,-10],[0,-4],[18,-10],[-10,12],[10,12],[0,27]].forEach(p=>dot(g,p[0],p[1],2.6))},
regaliz(g,c){g.strokeStyle=c;g.lineWidth=12;g.lineCap="round";g.beginPath();for(let a=0;a<15;a+=.2){const r=3+a*2.6;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.stroke()},
moras(g,c){g.fillStyle=c;for(let i=0;i<19;i++){const r=i?(i<7?18:33):0,a=i*TAU/(i<7?6:12);dot(g,Math.cos(a)*r,Math.sin(a)*r,12)}g.fillStyle="#fff6";for(let i=0;i<9;i++)dot(g,Math.cos(i*.7)*24-5,Math.sin(i*.7)*24-6,3)},
cola(g,c){g.fillStyle=c;g.beginPath();g.moveTo(-9,-45);g.lineTo(9,-45);g.lineTo(9,-26);g.bezierCurveTo(30,-8,20,10,22,42);g.quadraticCurveTo(0,50,-22,42);g.bezierCurveTo(-20,10,-30,-8,-9,-26);g.fill();g.fillStyle="#fff2dc";g.fillRect(-9,-46,18,12);shine(g,-10,6,5,20)},
ladrillos(g){["#ff3b5c","#ffb000","#ffd23f","#3ecf6e","#3aa0ff"].forEach((c,i)=>{g.fillStyle=c;g.fillRect(-38,-30+i*12,76,12.5)});g.fillStyle="#fff";for(let i=0;i<16;i++)dot(g,-34+(i*23)%68,-26+(i*17)%54,1.7)},
huevos(g,c){g.fillStyle=c;for(const a of[[-14,-8,30],[16,-4,28],[0,15,29],[4,-18,24]])dot(g,...a);g.fillStyle="#ffb000";dot(g,1,-1,19);shine(g,-6,-9,7,4)},
culebras(g,c){g.strokeStyle=c;g.lineWidth=19;g.lineCap="round";g.beginPath();g.moveTo(-36,20);g.bezierCurveTo(-14,-44,10,44,36,-20);g.stroke();g.fillStyle="#fff";dot(g,33,-22,3.5);dot(g,40,-16,3.5)},
sandias(g,c){g.fillStyle="#2fae5f";g.beginPath();g.arc(0,-14,46,0,Math.PI);g.fill();g.fillStyle="#fff";g.beginPath();g.arc(0,-14,38,0,Math.PI);g.fill();g.fillStyle=c;g.beginPath();g.arc(0,-14,32,0,Math.PI);g.fill();g.fillStyle="#3a1620";[[-14,-2],[0,5],[14,-2]].forEach(p=>dot(g,p[0],p[1],3))},
piru(g,c){g.fillStyle=c;dot(g,0,0,44);g.strokeStyle="#fff";g.lineWidth=7;g.beginPath();for(let a=0;a<14;a+=.2){const r=a*2.9;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.stroke()}};
const cache={};
function sprite(k,v){const c=COL[k][v%COL[k].length],id=k+c;if(!cache[id]){const e=document.createElement("canvas");e.width=e.height=120;const g=e.getContext("2d");g.translate(60,60);g.shadowColor="#3a000033";g.shadowBlur=8;g.shadowOffsetY=4;D[k](g,c);cache[id]=e}return cache[id]}
function world(cv,{walls}={}){
const g=cv.getContext("2d"),ps=[];let W=0,H=0,gx=0,gy=1,raf=0,calm=0,seen=true;
const size=()=>{const d=Math.min(devicePixelRatio||1,2),r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);wake()};
function step(){
for(const p of ps){p.vx+=gx*.32;p.vy+=gy*.32;p.vx*=.992;p.vy*=.992;p.x+=p.vx;p.y+=p.vy;p.a+=p.vx/p.r*.6}
for(let it=0;it<3;it++){for(let i=0;i<ps.length;i++){const p=ps[i];
for(let j=i+1;j<ps.length;j++){const q=ps[j],dx=q.x-p.x,dy=q.y-p.y,m=p.r+q.r,d2=dx*dx+dy*dy;if(d2<m*m&&d2>.01){const d=Math.sqrt(d2),o=(m-d)/2,nx=dx/d,ny=dy/d;p.x-=nx*o;p.y-=ny*o;q.x+=nx*o;q.y+=ny*o;const rv=(q.vx-p.vx)*nx+(q.vy-p.vy)*ny;if(rv<0){const k=rv*.6;p.vx+=nx*k;p.vy+=ny*k;q.vx-=nx*k;q.vy-=ny*k}}}
const [l,r]=walls?walls(p.y,W,H):[0,W];
if(p.x<l+p.r){p.x=l+p.r;p.vx=Math.abs(p.vx)*.4}if(p.x>r-p.r){p.x=r-p.r;p.vx=-Math.abs(p.vx)*.4}
if(p.y>H-p.r){p.y=H-p.r;p.vy=-Math.abs(p.vy)*.3;p.vx*=.9}if(p.y<-400){p.y=-400;p.vy=0}}}}
function frame(){raf=0;step();g.clearRect(0,0,W,H);let e=0;for(const p of ps){g.save();g.translate(p.x,p.y);g.rotate(p.a);const s=p.r*2.5;g.drawImage(p.img,-s/2,-s/2,s,s);g.restore();e+=Math.abs(p.vx)+Math.abs(p.vy)}
calm=e<ps.length*.45?calm+1:0;if(calm<90&&seen)raf=requestAnimationFrame(frame)}
function wake(){calm=0;if(!raf&&seen)raf=requestAnimationFrame(frame)}
new IntersectionObserver(es=>{seen=es[0].isIntersecting;if(seen)wake()}).observe(cv);
new ResizeObserver(size).observe(cv);size();
return{ps,get w(){return W},get h(){return H},wake,
add(k,x,y,r,v){ps.push({k,x,y,r,vx:(Math.random()-.5)*4,vy:0,a:Math.random()*TAU,img:sprite(k,v??(Math.random()*9|0))});wake()},
clear(){ps.length=0;wake()},pop(){ps.pop();wake()},
tilt(x,y){gx=x;gy=y;wake()},
push(x,y,dx,dy){for(const p of ps){const ax=p.x-x,ay=p.y-y,d=Math.hypot(ax,ay),R=p.r+46;if(d<R){const f=(R-d)/R;p.vx+=ax/(d||1)*f*7+dx*.25;p.vy+=ay/(d||1)*f*7+dy*.25-f*2}}wake()},
jump(){for(const p of ps){p.vy-=7+Math.random()*8;p.vx+=(Math.random()-.5)*9}wake()}}}
window.Candy={world,sprite,kinds:Object.keys(COL)};
})();
