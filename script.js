const P=[
[1998,"Vivienda unifamiliar|Residencial","Casa Palacios","Construido"],
[1999,"Vivienda unifamiliar|Residencial","Casa Casco Nuevo","Construido"],
[1999,"Público","Parque Ribereño de Vicente López","Construido"],
[2003,"Vivienda unifamiliar|Residencial","Casa de los Tamices","Construido"],
[2003,"Vivienda agrupada|Residencial","Brown´s brown houses","Construido"],
[2005,"Vivienda agrupada|Residencial","Casas L","Construido"],
[2008,"Vivienda agrupada|Residencial","4 Casas con patio al frente","Construido"],
[2009,"Vivienda agrupada|Residencial","5 Casas en bloque","Construido"],
[2010,"Vivienda colectiva|Residencial","Edificio de departamentos Mirasole Matheu","Construido"],
[2010,"Equipamiento|Residencial","Quincho BBH1","Construido"],
[2011,"Vivienda colectiva|Residencial","Edificio de departamentos Mirasoles Alberti","Construido"],
[2012,"Vivienda colectiva|Residencial","Casa Guardabarrera","Construido"],
[2013,"Comercial","Local Estrada","Construido"],
[2016,"Comercial","Club Social Campana","Construido"],
[2018,"Comercial","Casa Milano Centrale","Construido"],
[2020,"Equipamiento|Residencial","Quincho Los Gauchos","Construido"],
[2021,"Vivienda colectiva|Residencial","Edificio Damero","Construido"],
[2021,"Vivienda agrupada|Residencial","Departamentos Fab Houses","Construido"],
[2021,"Vivienda unifamiliar|Residencial","Casa de la Laguna","Construido"],
[2022,"Vivienda unifamiliar|Residencial","Casa del Alteado","Construido"],
[2026,"Vivienda colectiva|Residencial","Fan Building","Construido"],
[2026,"Vivienda colectiva|Residencial","Centro Medico Obera","Construido"],
[2026,"Vivienda colectiva|Residencial","Spazios","Concurso"]];
const IM=["images/hero.jpg","images/obra-01.jpg","images/obra-02.jpg","images/obra-03.jpg","images/obra-04.jpg","images/obra-05.jpg"];
const $=s=>document.querySelector(s),sections=[...document.querySelectorAll(".view-section")];
function view(n){sections.forEach(x=>x.classList.toggle("active",x.id===n));history.replaceState(null,"","#"+n);scrollTo(0,0)}
document.querySelectorAll("[data-view]").forEach(x=>x.onclick=e=>{e.preventDefault();view(x.dataset.view)});
view(["coa","oficina","obras"].includes(location.hash.slice(1))?location.hash.slice(1):"coa");
const yf=$("#year"),cf=$("#category"),sf=$("#status");
[...new Set(P.map(x=>x[0]))].sort((a,b)=>b-a).forEach(x=>yf.add(new Option(x,x)));
[...new Set(P.flatMap(x=>x[1].split("|")))].sort().forEach(x=>cf.add(new Option(x,x)));
function filtered(){return P.filter(x=>(!yf.value||x[0]==yf.value)&&(!cf.value||x[1].split("|").includes(cf.value))&&(!sf.value||x[3]===sf.value)).sort((a,b)=>b[0]-a[0]||a[2].localeCompare(b[2]))}
function draw(){let a=filtered();$("#works").innerHTML=a.map(x=>{let k=P.indexOf(x),src=IM[k%6];return '<article class="work" data-title="'+x[2]+'" data-year="'+x[0]+'" data-gallery="'+src+','+IM[(k+1)%6]+','+IM[(k+2)%6]+'"><img src="'+src+'" alt="'+x[2]+'"><h3>'+x[2]+'</h3><div>'+x[0]+'</div><p>'+x[1].split("|").join(" · ")+' / '+x[3]+'</p></article>'}).join("");document.querySelectorAll(".work").forEach(x=>x.onclick=()=>openGallery(x))}
[yf,cf,sf].forEach(x=>x.onchange=draw);draw();
$("#showFilters").onclick=()=>$("#filters").classList.toggle("open");$("#clear").onclick=()=>{yf.value=cf.value=sf.value="";draw()};
$("#openSearch").onclick=()=>{$("#search").classList.add("open");$("#q").focus();search()};$("#closeSearch").onclick=()=>$("#search").classList.remove("open");
function search(){let t=$("#q").value.toLowerCase().trim(),a=P.filter(x=>(x.join(" ")+" "+x[1].split("|").join(" ")).toLowerCase().includes(t)).sort((a,b)=>b[0]-a[0]);$("#results").innerHTML=a.map(x=>'<div class="result" data-name="'+x[2]+'">'+x[2]+'<br><small>'+x[0]+' · '+x[1].split("|").join(" · ")+' · '+x[3]+'</small></div>').join("");document.querySelectorAll(".result").forEach(x=>x.onclick=()=>{$("#search").classList.remove("open");view("obras");let p=P.find(y=>y[2]===x.dataset.name);yf.value=p[0];cf.value="";sf.value="";draw();let card=[...document.querySelectorAll(".work")].find(y=>y.dataset.title===p[2]);if(card)openGallery(card)})}
$("#q").oninput=search;
let gallery=[],i=0;function openGallery(c){gallery=c.dataset.gallery.split(",");i=0;$("#lbImg").src=gallery[i];$("#lbCount").textContent="1 / "+gallery.length;$("#lbTitle").textContent=c.dataset.title+" · "+c.dataset.year;$("#lightbox").classList.add("open")}function move(d){i=(i+d+gallery.length)%gallery.length;$("#lbImg").src=gallery[i];$("#lbCount").textContent=(i+1)+" / "+gallery.length}function close(){ $("#lightbox").classList.remove("open")}
$("#lbNext").onclick=()=>move(1);$("#lbPrev").onclick=()=>move(-1);$("#lbClose").onclick=close;document.addEventListener("keydown",e=>{if(e.key==="Escape")close();if(e.key==="ArrowRight")move(1);if(e.key==="ArrowLeft")move(-1)});