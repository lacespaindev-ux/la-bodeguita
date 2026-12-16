const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
(()=>{const b=$(".ddb"),m=$("#ddm");let y=0;const set=o=>{m.hidden=!o;b.setAttribute("aria-expanded",o);y=scrollY};
b.onclick=()=>set(m.hidden);document.addEventListener("pointerdown",e=>{if(!e.target.closest(".dd"))set(false)});
m.onclick=e=>{if(e.target.closest("a"))set(false)};addEventListener("keydown",e=>{if(e.key==="Escape")set(false)});
addEventListener("scroll",()=>{if(!m.hidden&&Math.abs(scrollY-y)>40)set(false)},{passive:true});addEventListener("pageshow",()=>set(false))})();
// hojas emergentes
function sheet(d){let t;const close=()=>{if(!d.open||d.classList.contains("sale"))return;d.classList.add("sale");t=setTimeout(()=>d.close(),220)};
d.querySelector(".x").onclick=close;d.addEventListener("cancel",e=>{e.preventDefault();close()});d.addEventListener("click",e=>{if(e.target===d)close()});
d.addEventListener("close",()=>{clearTimeout(t);d.classList.remove("sale");document.documentElement.style.overflow="";if(history.state&&history.state.f)history.back()});
addEventListener("popstate",close);return()=>{clearTimeout(t);d.classList.remove("sale");d.showModal();d.scrollTop=0;document.documentElement.style.overflow="hidden";history.pushState({f:1},"")}}
const openWa=sheet($("#wa")),wa=t=>{$("#wam").textContent=t;openWa()};
$$("[data-wa]").forEach(b=>b.onclick=()=>wa(b.dataset.wa));
// abierto / cerrado
if($("#st")){const p=Object.fromEntries(new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Madrid",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const n=+p.hour*60+ +p.minute,o=(n>=600&&n<870)||(n>=1020&&n<1290);$("#st").textContent=o?"Abierto":"Cerrado";$("#dot").style.background=o?"#2fa35b":"#c0392b";
$("#nx").textContent=o?"hasta las "+(n<870?"14:30":"21:30"):"abre a las "+(n>=870&&n<1020?"17:00":"10:00")}
// catálogo
if($("#ficha")){const open=sheet($("#ficha")),chips=(el,a)=>el.replaceChildren(...a.map(t=>Object.assign(document.createElement("span"),{textContent:t.trim()})));
$$(".grid li").forEach(li=>{const go=()=>{$("#fi").src=li.querySelector("img").src;$("#fn").textContent=li.querySelector("span").textContent;$("#fp").textContent=li.querySelector("b").textContent;$("#fd").textContent=li.dataset.d;chips($("#fg"),li.dataset.i.split(","));$("#fing").hidden=!li.dataset.i;$("#flab").hidden=!!li.dataset.i;$("#ficha").classList.toggle("pack",li.classList.contains("pack"));$("#fal").hidden=!li.dataset.a;chips($("#fa"),li.dataset.a.split("·"));open()};
li.onclick=go;li.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}}});
const nv=$(".chipsnav"),as=$$(".chipsnav a");let pin="";const spy=()=>{let id="golosinas";$$(".cat section").forEach(s=>{if(s.getBoundingClientRect().top<230)id=s.id});if(pin)id=pin;else if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)id="latinos";as.forEach(a=>{const on=a.hash==="#"+id;if(on&&!a.classList.contains("on"))nv.scrollTo({left:a.offsetLeft-nv.clientWidth/2+a.offsetWidth/2,behavior:"smooth"});a.classList.toggle("on",on)})};as.forEach(x=>x.addEventListener("click",()=>{pin=x.hash.slice(1);spy()}));["touchstart","wheel","keydown"].forEach(ev=>addEventListener(ev,e=>{if(!e.target.closest||!e.target.closest(".chipsnav"))pin=""},{passive:true}));addEventListener("hashchange",spy);addEventListener("scroll",spy,{passive:true});spy()}
// monta tu bolsa
if($("#fill")){let size=$(".sizes .on"),bag=[];const max=()=>+size.dataset.max,names={};$$(".pk").forEach(b=>names[b.dataset.s]=b.dataset.n);
const w=Candy.world($("#fill"),{walls:(y,W,H)=>{const k=Math.max(0,(y-(H-70))/70),m=6+k*k*34;return[m,W-m]}});
const rad=()=>max()>8?17:max()>4?21:25,PER=4;
const count=()=>bag.reduce((c,s)=>(c[s]=(c[s]||0)+1,c),{});
let shown=0,anim;const weigh=t=>{cancelAnimationFrame(anim);const go=()=>{shown+=Math.sign(t-shown)*Math.min(3,Math.abs(t-shown));$("#kg").textContent=shown+" g";if(shown!==t)anim=requestAnimationFrame(go)};go()};
const ui=()=>{const c=count();$$(".pk").forEach(b=>{const i=b.querySelector("i");i.hidden=!c[b.dataset.s];i.textContent=c[b.dataset.s]||""});
$("#cnt").textContent=bag.length>=max()?"¡Bolsa llena!":bag.length+" de "+max()+" puñados";weigh(bag.length*25);$("#eur").textContent=size.dataset.p;$("#send").disabled=!bag.length;$(".bag").classList.toggle("full",bag.length>=max());
$("#list").replaceChildren(...Object.entries(c).map(([s,n])=>Object.assign(document.createElement("li"),{textContent:n+" × "+names[s]})))};
const drop=s=>{for(let i=0;i<PER;i++)w.add(s,w.w*.25+Math.random()*w.w*.5,-30-i*34,rad())};
const add=s=>{if(bag.length>=max())return;bag.push(s);drop(s);ui()};
const refill=()=>{w.clear();bag.forEach((s,k)=>setTimeout(()=>{if(bag[k]===s)drop(s)},k*70))};
const clear=()=>{bag=[];w.clear();ui()};
$$(".pk").forEach(b=>b.onclick=()=>{add(b.dataset.s);const r=$(".bagbox").getBoundingClientRect();if(r.bottom<200)scrollTo({top:scrollY+r.top-70,behavior:"smooth"})});$("#clr").onclick=clear;
let t=[];$("#rnd").onclick=()=>{t.forEach(clearTimeout);clear();const k=Object.keys(names);t=Array.from({length:max()},(_,i)=>setTimeout(()=>add(k[Math.random()*k.length|0]),i*130))};
$("#fill").onpointerdown=e=>{const r=e.target.getBoundingClientRect();w.push(e.clientX-r.left,e.clientY-r.top,0,-12)};
$$(".sizes button").forEach(b=>b.onclick=()=>{t.forEach(clearTimeout);size.classList.remove("on");(size=b).classList.add("on");bag=bag.slice(0,max());refill();ui()});
$("#send").onclick=()=>wa("Hola, quiero una bolsa "+size.dataset.t+" ("+size.dataset.p+") con:\n"+Object.entries(count()).map(([s,n])=>"• "+n+" × "+names[s]).join("\n")+"\nLa recojo "+$("#hr").value+".\n"+($("#nm").value.trim()?"Soy "+$("#nm").value.trim()+".":""));ui()}
// cumpleaños
if($("#cf")){const f=$("#cf"),pk=$("#pk"),d=$("#fe");const t=new Date(Date.now()+3*864e5);d.min=t.toLocaleDateString("sv-SE");
const ex=()=>$$(".ex input:checked"),tot=()=>{const o=pk.selectedOptions[0],n=Math.max(1,+$("#nk").value||1);return (o.dataset.u==="niño"?o.dataset.p*n:+o.dataset.p)+ex().reduce((a,c)=>a+ +c.dataset.p,0)};
const ui=()=>$("#tot").textContent=tot()+" €";document.addEventListener("input",ui);ui();
$$("[data-pack]").forEach(b=>b.onclick=()=>{pk.value=b.dataset.pack;ui();f.scrollIntoView()});
f.onsubmit=e=>{e.preventDefault();wa("Hola, quiero encargar para un cumpleaños:\n• "+pk.selectedOptions[0].text+" para "+$("#nk").value+" niños"+ex().map(c=>"\n• "+c.value).join("")+"\nFiesta: "+d.value.split("-").reverse().join("/")+"\nPresupuesto orientativo: "+tot()+" €\nSoy "+$("#nm").value.trim()+".")}}

// portada con chuches que se tocan
if($("#rain")){const cv=$("#rain"),w=Candy.world(cv),kinds=Candy.kinds;
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;let n=0;const total=Math.min(70,Math.round(innerWidth/11)+10);
const drop=()=>{if(n++>=total)return;const r=18+Math.random()*9;w.add(kinds[Math.random()*kinds.length|0],r+Math.random()*(w.w-2*r),-r-Math.random()*60,r);setTimeout(drop,still?0:55)};
setTimeout(drop,document.documentElement.classList.contains("no-intro")?200:1900);
let lx,ly;const move=e=>{const b=cv.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;w.push(x,y,lx==null?0:x-lx,ly==null?0:y-ly);lx=x;ly=y};
const hero=cv.parentElement;hero.addEventListener("pointermove",move);hero.addEventListener("pointerdown",e=>{if(!e.target.closest("a,button")){lx=ly=null;move(e)}});hero.addEventListener("pointerleave",()=>lx=ly=null);
const mv=$("#mv"),orient=e=>{if(e.gamma==null)return;w.tilt(Math.max(-1,Math.min(1,e.gamma/30)),Math.max(-.6,Math.min(1,e.beta/45)))};
mv.onclick=async()=>{w.jump();if(window.DeviceOrientationEvent){try{if(DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!=="granted")return}catch(e){return}addEventListener("deviceorientation",orient);mv.textContent="¡Agítalas!"}}}
// invitaciones
if($("#inv")){const cv=$("#inv"),g=cv.getContext("2d"),f=$("#if");
const TH={granate:["#6f1620","#fff","#fbeee6"],fresa:["#ff5d8f","#fff","#ffe3ec"],menta:["#2bbd92","#fff","#dff7ee"],cielo:["#3a8dff","#fff","#e0edff"],limon:["#ffd23f","#5a1a22","#fff6cf"]};let th="granate";
const fit=(t,y,s,max=880,font="Fredoka",wt=600)=>{do{g.font=`${wt} ${s}px ${font}`}while(g.measureText(t).width>max&&(s-=2)>20);g.fillText(t,540,y)};
function draw(){const [bg,ink,soft]=TH[th],v=id=>$("#"+id).value.trim();g.fillStyle=bg;g.fillRect(0,0,1080,1350);
let k=0;const K=Candy.kinds;const put=(x,y)=>{const s=150+(k%3)*24;g.save();g.translate(x,y);g.rotate((k*1.9)%6.28);g.drawImage(Candy.sprite(K[k%K.length],k),-s/2,-s/2,s,s);g.restore();k++};
for(let x=40;x<1100;x+=170){put(x,45+(x%3)*18);put(x,1310-(x%5)*9)}for(let y=240;y<1200;y+=185){put(28,y);put(1052,y+60)}
g.fillStyle="#fff";g.beginPath();g.roundRect(100,170,880,1010,60);g.fill();g.textAlign="center";
g.fillStyle="#a92c36";fit("¡Estás invitado!",300,66,800,"Caveat",700);
g.fillStyle=th==="limon"?"#c8860a":bg;fit(v("in")||"Lucía",470,170,800);
g.fillStyle="#33201f";fit("cumple "+(v("ia")||"7")+" años",565,62,800,"Fredoka",500);
g.fillStyle=soft;g.beginPath();g.roundRect(160,625,760,330,36);g.fill();g.fillStyle="#33201f";
const d=v("id"),dt=d?new Date(d+"T12:00").toLocaleDateString("es-ES",{weekday:"long",day:"numeric",month:"long"}):"Sábado, 16 de enero";
fit(dt.charAt(0).toUpperCase()+dt.slice(1),710,52,700);fit("a las "+(v("ih")||"17:30"),790,48,700,"Work Sans",400);fit(v("il")||"En casa",890,48,700,"Work Sans",500);
fit(v("ic")?"Confirma: "+v("ic"):"¡Te esperamos!",1030,46,780,"Work Sans",400);
g.fillStyle="#a92c36";fit("Las chuches las pone La Bodeguita",1110,44,780,"Caveat",700);g.font="400 26px Work Sans";g.fillText("Av. de la Paloma, 10 · Hoyo de Manzanares",540,1152)}
f.addEventListener("input",draw);$$(".th button").forEach(b=>b.onclick=()=>{th=b.dataset.th;$$(".th button").forEach(x=>x.classList.toggle("on",x===b));draw()});
Promise.all(["600 40px Fredoka","500 40px Fredoka","700 40px Caveat","400 40px 'Work Sans'","500 40px 'Work Sans'"].map(x=>document.fonts.load(x))).finally(draw);draw();
const blob=()=>new Promise(r=>cv.toBlob(r,"image/png"));
const save=async()=>{const a=document.createElement("a");a.href=URL.createObjectURL(await blob());a.download="invitacion.png";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
$("#dl").onclick=save;
$("#sh").onclick=async()=>{const file=new File([await blob()],"invitacion.png",{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]})}catch(e){}}else save()};
f.onsubmit=e=>e.preventDefault()}
// reseña en grande, sin salir de la web
if($("#rv")){const open=sheet($("#rv"));$$(".tickets article").forEach(t=>{const go=()=>{const d=t.dataset;$("#rvn").textContent=d.n;$("#rva").textContent=d.n[0];$("#rvs").textContent=d.s;$("#rvw").textContent=d.w;$("#rvt").textContent=d.t;open()};
t.onclick=go;t.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}}})}
