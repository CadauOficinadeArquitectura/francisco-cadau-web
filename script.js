const P=[
{year:1998,categories:["Vivienda unifamiliar","Residencial"],name:"Casa Palacios",status:"Construido",images:["images/1998-casa-palacios-01.jpg","images/1998-casa-palacios-02.jpg"]},
{year:1999,categories:["Vivienda unifamiliar","Residencial"],name:"Casa Casco Nuevo",status:"Construido",images:["images/1999-casa-casco-nuevo-01.jpg","images/1999-casa-casco-nuevo-02.jpg"]},
{year:1999,categories:["Público"],name:"Parque Ribereño de Vicente López",status:"Construido",images:["images/1999-parque-ribereno-01.jpg","images/1999-parque-ribereno-02.jpg","images/1999-parque-ribereno-03.jpg"]},
{year:2003,categories:["Vivienda unifamiliar","Residencial"],name:"Casa de los Tamices",status:"Construido",images:["images/2003-casa-de-los-tamices-01.jpg","images/2003-casa-de-los-tamices-02.jpg","images/2003-casa-de-los-tamices-03.jpg"]},
{year:2003,categories:["Vivienda agrupada","Residencial"],name:"Brown´s brown houses",status:"Construido",images:["images/2003-browns-brown-houses-01.jpg"]},
{year:2005,categories:["Vivienda agrupada","Residencial"],name:"Casas L",status:"Construido",images:["images/2005-casas-l-01.jpg","images/2005-casas-l-02.jpg"]},
{year:2008,categories:["Vivienda agrupada","Residencial"],name:"4 Casas con patio al frente",status:"Construido",images:["images/2008-4-casas-patio-frente-01.jpg","images/2008-4-casas-patio-frente-02.jpg"]},
{year:2009,categories:["Vivienda agrupada","Residencial"],name:"5 Casas en bloque",status:"Construido",images:["images/2009-5-casas-en-bloque-01.jpg","images/2009-5-casas-en-bloque-02.jpg"]},
{year:2010,categories:["Vivienda colectiva","Residencial"],name:"Edificio de departamentos Mirasole Matheu",status:"Construido",images:["images/2010-mirasole-matheu-01.jpg","images/2010-mirasole-matheu-02.jpg","images/2010-mirasole-matheu-03.jpg"]},
{year:2010,categories:["Equipamiento","Residencial"],name:"Quincho BBH1",status:"Construido",images:["images/2010-quincho-bbh1-01.jpg"]},
{year:2011,categories:["Vivienda colectiva","Residencial"],name:"Edificio de departamentos Mirasoles Alberti",status:"Construido",images:["images/2011-mirasoles-alberti-01.jpg"]},
{year:2012,categories:["Vivienda colectiva","Residencial"],name:"Casa Guardabarrera",status:"Construido",images:["images/2012-casa-guardabarrera-01.jpg","images/2012-casa-guardabarrera-02.jpg"]},
{year:2013,categories:["Comercial"],name:"Local Estrada",status:"Construido",images:["images/2013-local-estrada-01.jpg"]},
{year:2016,categories:["Comercial"],name:"Club Social Campana",status:"Construido",images:["images/2016-club-social-campana-01.jpg"]},
{year:2018,categories:["Comercial"],name:"Casa Milano Centrale",status:"Construido",images:["images/2018-casa-milano-centrale-01.jpg","images/2018-casa-milano-centrale-02.jpg","images/2018-casa-milano-centrale-03.jpg"]},
{year:2020,categories:["Equipamiento","Residencial"],name:"Quincho Los Gauchos",status:"Construido",images:["images/2020-quincho-los-gauchos-01.jpg","images/2020-quincho-los-gauchos-02.jpg","images/2020-quincho-los-gauchos-03.jpg"]},
{year:2021,categories:["Vivienda colectiva","Residencial"],name:"Edificio Damero",status:"Construido",images:["images/2021-edificio-damero-01.jpg","images/2021-edificio-damero-02.jpg","images/2021-edificio-damero-03.jpg","images/2021-edificio-damero-04.jpg"]},
{year:2021,categories:["Vivienda agrupada","Residencial"],name:"Departamentos Fab Houses",status:"Construido",images:["images/2021-fab-houses-01.jpg"]},
{year:2021,categories:["Vivienda unifamiliar","Residencial"],name:"Casa de la Laguna",status:"Construido",images:["images/2021-casa-de-la-laguna-01.jpg","images/2021-casa-de-la-laguna-02.jpg","images/2021-casa-de-la-laguna-03.jpg"]},
{year:2022,categories:["Vivienda unifamiliar","Residencial"],name:"Casa del Alteado",status:"Construido",images:["images/2022-casa-del-alteado-01.jpg","images/2022-casa-del-alteado-02.jpg"]},
{year:2026,categories:["Vivienda colectiva","Residencial"],name:"Fan Building",status:"Construido",images:["images/2026-fan-building-01.jpg"]},
{year:2026,categories:["Centro médico"],name:"Centro Medico Obera",status:"Construido",images:["images/2026-centro-medico-obera-01.jpg","images/2026-centro-medico-obera-02.jpg","images/2026-centro-medico-obera-03.jpg"]},
{year:2026,categories:["Vivienda colectiva","Residencial"],name:"Spazios",status:"Concurso",images:["images/2026-spazios-01.jpg"]}
];
// Orden descendente por año. En empates se conserva el orden del archivo original.
const PROJECTS=[...P].sort((a,b)=>b.year-a.year);
const $=s=>document.querySelector(s),sections=[...document.querySelectorAll(".view-section")];
function view(n){sections.forEach(x=>x.classList.toggle("active",x.id===n));history.replaceState(null,"","#"+n);window.scrollTo(0,0)}
document.querySelectorAll("[data-view]").forEach(x=>x.onclick=e=>{e.preventDefault();view(x.dataset.view)});
view(["coa","oficina","obras"].includes(location.hash.slice(1))?location.hash.slice(1):"coa");
const yf=$("#year"),cf=$("#category"),sf=$("#status");
[...new Set(PROJECTS.map(x=>x.year))].sort((a,b)=>b-a).forEach(x=>yf.add(new Option(x,x)));
[...new Set(PROJECTS.flatMap(x=>x.categories))].sort((a,b)=>a.localeCompare(b,"es")).forEach(x=>cf.add(new Option(x,x)));
function filtered(){return PROJECTS.filter(x=>(!yf.value||x.year===Number(yf.value))&&(!cf.value||x.categories.includes(cf.value))&&(!sf.value||x.status===sf.value))}
function openGallery(project){gallery=project.images;i=0;$("#lbTitle").textContent=project.name+" · "+project.year;showImage();$("#lightbox").classList.add("open")}
function draw(){const a=filtered();$("#works").innerHTML=a.map(x=>'<article class="work" data-name="'+x.name+'"><img src="'+x.images[0]+'" alt="'+x.name+'" loading="lazy"><h3>'+x.name+'</h3><div>'+x.year+'</div><p>'+x.categories.join(" · ")+' / '+x.status+'</p></article>').join("");document.querySelectorAll(".work").forEach(el=>el.onclick=()=>openGallery(PROJECTS.find(x=>x.name===el.dataset.name)))}
[yf,cf,sf].forEach(x=>x.onchange=draw);draw();
$("#showFilters").onclick=()=>$("#filters").classList.toggle("open");
$("#clear").onclick=()=>{yf.value=cf.value=sf.value="";draw()};
$("#openSearch").onclick=()=>{$("#search").classList.add("open");$("#q").focus();search()};
$("#closeSearch").onclick=()=>$("#search").classList.remove("open");
function search(){const t=$("#q").value.toLowerCase().trim();const a=PROJECTS.filter(x=>(x.name+" "+x.year+" "+x.categories.join(" ")+" "+x.status).toLowerCase().includes(t));$("#results").innerHTML=a.map(x=>'<div class="result" data-name="'+x.name+'">'+x.name+'<br><small>'+x.year+' · '+x.categories.join(" · ")+' · '+x.status+'</small></div>').join("");document.querySelectorAll(".result").forEach(el=>el.onclick=()=>{$("#search").classList.remove("open");view("obras");yf.value=String(PROJECTS.find(x=>x.name===el.dataset.name).year);cf.value="";sf.value="";draw();openGallery(PROJECTS.find(x=>x.name===el.dataset.name))})}
$("#q").oninput=search;
let gallery=[],i=0;
function showImage(){$("#lbImg").src=gallery[i];$("#lbCount").textContent=(i+1)+" / "+gallery.length}
function move(d){if(!gallery.length)return;i=(i+d+gallery.length)%gallery.length;showImage()}
function close(){$("#lightbox").classList.remove("open")}
$("#lbNext").onclick=()=>move(1);$("#lbPrev").onclick=()=>move(-1);$("#lbClose").onclick=close;
document.addEventListener("keydown",e=>{if(e.key==="Escape"){close();$("#search").classList.remove("open")}if(e.key==="ArrowRight")move(1);if(e.key==="ArrowLeft")move(-1)});
