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
$$(".grid li").forEach(li=>{const go=()=>{$("#fi").src=li.querySelector("img").src;$("#fn").textContent=li.querySelector("span").textContent;$("#fp").textContent=li.querySelector("b").textContent;$("#fd").textContent=li.dataset.d;chips($("#fg"),li.dataset.i.split(","));$("#fal").hidden=!li.dataset.a;chips($("#fa"),li.dataset.a.split("·"));open()};
li.onclick=go;li.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}}});
const nv=$(".chipsnav"),as=$$(".chipsnav a");const spy=()=>{let id="golosinas";$$(".cat section").forEach(s=>{if(s.getBoundingClientRect().top<180)id=s.id});as.forEach(a=>{const on=a.hash==="#"+id;if(on&&!a.classList.contains("on"))nv.scrollTo({left:a.offsetLeft-nv.clientWidth/2+a.offsetWidth/2,behavior:"smooth"});a.classList.toggle("on",on)})};addEventListener("scroll",spy,{passive:true});spy()}
// monta tu bolsa
if($("#fill")){let size=$(".sizes .on"),bag=[];const max=()=>+size.dataset.max,fill=$("#fill"),names={};$$(".pk").forEach(b=>names[b.dataset.s]=b.dataset.n);
const count=()=>bag.reduce((c,s)=>(c[s]=(c[s]||0)+1,c),{});
const ui=()=>{const c=count();$$(".pk").forEach(b=>{const i=b.querySelector("i");i.hidden=!c[b.dataset.s];i.textContent=c[b.dataset.s]||""});
$("#cnt").textContent=bag.length>=max()?"¡Bolsa llena! "+size.dataset.p:bag.length+" de "+max()+" puñados · "+size.dataset.p;$("#send").disabled=!bag.length;
$("#list").replaceChildren(...Object.entries(c).map(([s,n])=>Object.assign(document.createElement("li"),{textContent:n+" × "+names[s]})))};
const add=s=>{if(bag.length>=max())return;bag.push(s);const i=new Image();i.src="img/"+s+".jpg";i.alt="";fill.append(i);ui()};
const clear=()=>{bag=[];fill.replaceChildren();ui()};
$$(".pk").forEach(b=>b.onclick=()=>add(b.dataset.s));$("#clr").onclick=clear;
$("#rnd").onclick=()=>{clear();const k=Object.keys(names);for(let i=0;i<max();i++)add(k[Math.random()*k.length|0])};
$$(".sizes button").forEach(b=>b.onclick=()=>{size.classList.remove("on");(size=b).classList.add("on");while(bag.length>max()){bag.pop();fill.lastChild.remove()}ui()});
$("#send").onclick=()=>wa("Hola, quiero una bolsa "+size.dataset.t+" ("+size.dataset.p+") con:\n"+Object.entries(count()).map(([s,n])=>"• "+n+" × "+names[s]).join("\n")+"\nLa recojo "+$("#hr").value+".\n"+($("#nm").value.trim()?"Soy "+$("#nm").value.trim()+".":""));ui()}
// cumpleaños
if($("#cf")){const f=$("#cf"),pk=$("#pk"),d=$("#fe");const t=new Date(Date.now()+3*864e5);d.min=t.toLocaleDateString("sv-SE");
const ex=()=>$$(".ex input:checked"),tot=()=>{const o=pk.selectedOptions[0],n=Math.max(1,+$("#nk").value||1);return (o.dataset.u==="niño"?o.dataset.p*n:+o.dataset.p)+ex().reduce((a,c)=>a+ +c.dataset.p,0)};
const ui=()=>$("#tot").textContent=tot()+" €";document.addEventListener("input",ui);ui();
$$("[data-pack]").forEach(b=>b.onclick=()=>{pk.value=b.dataset.pack;ui();f.scrollIntoView()});
f.onsubmit=e=>{e.preventDefault();wa("Hola, quiero encargar para un cumpleaños:\n• "+pk.selectedOptions[0].text+" para "+$("#nk").value+" niños"+ex().map(c=>"\n• "+c.value).join("")+"\nFiesta: "+d.value.split("-").reverse().join("/")+"\nPresupuesto orientativo: "+tot()+" €\nSoy "+$("#nm").value.trim()+".")}}
