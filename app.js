const money=n=>CONFIG.currency+Number(n||0).toLocaleString("en-IN");
const wa=t=>"https://wa.me/"+CONFIG.whatsapp+"?text="+encodeURIComponent(t);
const $=id=>document.getElementById(id);
let cat="All",q="",products=[];
const CATS=["Plumbing","Electrical","Hardware","Sanitaryware","Home Maintenance"];
const CATEGORY_ICONS={Plumbing:"🚰",Electrical:"💡",Hardware:"🔩",Sanitaryware:"🚽","Home Maintenance":"🧰"};
const PROBLEMS=[["💧","Leaking tap","Plumbing"],["💡","Switch or socket","Electrical"],["🚽","Toilet or bathroom","Sanitaryware"],["🚪","Door or fitting repair","Hardware"],["🧰","Everyday home repair","Home Maintenance"]];
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function imageList(p){return Array.isArray(p.images)&&p.images.length?p.images:[]}
function placeholder(p){return '<div class="ph">'+(CATEGORY_ICONS[p.category]||"📦")+'</div>'}
function productCard(p){const imgs=imageList(p);return '<button class="card" data-id="'+esc(p.id)+'">'+(imgs.length?'<div class="ph"><img loading="lazy" src="'+esc(imgs[0])+'" alt="'+esc(p.name)+'"></div>':placeholder(p))+'<div class="cb"><div class="br">'+esc(p.brand)+'</div><div class="nm">'+esc(p.name)+'</div><div class="pr">'+money(p.price)+'</div></div></button>'}
function render(){
 document.querySelectorAll(".chip").forEach(e=>e.classList.toggle("on",e.dataset.c===cat));
 const term=q.toLowerCase(),list=products.filter(x=>(cat==="All"||x.category===cat)&&(!term||[x.name,x.brand,x.category,x.description,x.words].join(" ").toLowerCase().includes(term)));
 $("st").textContent=cat==="All"?"All products":cat;
 $("grid").innerHTML=list.length?list.map(productCard).join(""):'<p class="empty">No match. Send us a WhatsApp message and we will help find it.</p>';
}
function openProduct(id){
 const p=products.find(x=>String(x.id)===String(id));if(!p)return;
 const imgs=imageList(p),gallery=imgs.length?imgs.map(s=>'<img src="'+esc(s)+'" alt="'+esc(p.name)+'">').join(""):placeholder(p);
 const msg="Hi MakeHome, I’m interested in "+p.name+" ("+p.brand+") at "+money(p.price)+". Please confirm stock, fit and delivery.";
 $("sheet").innerHTML='<div class="sheet-top"><button class="btn alt x" id="cl" type="button">Close</button><div class="sl" id="sl">'+gallery+'</div>'+(imgs.length>1?'<div class="ct" id="ct">1 / '+imgs.length+' (swipe for more photos)</div>':'')+'</div><div class="sb"><div class="br">'+esc(p.brand)+' · '+esc(p.category)+'</div><h3>'+esc(p.name)+'</h3><div class="pr">'+money(p.price)+'</div>'+(p.description?'<p>'+esc(p.description)+'</p>':'')+'<div class="badge">Confirm availability and compatibility before ordering</div><p class="delivery-copy">'+esc(CONFIG.promise)+'</p><a class="btn" target="_blank" rel="noopener" href="'+wa(msg)+'">Enquire on WhatsApp</a><a class="btn alt" target="_blank" rel="noopener" href="'+wa("Hi MakeHome, can you help identify the correct fit for "+p.name+"? I will send a photo.")+'">Not sure it fits? Send a photo</a></div>';
 const s=$("sl");if(imgs.length>1)s.onscroll=()=>{$("ct").textContent=(Math.round(s.scrollLeft/s.clientWidth)+1)+" / "+imgs.length+" (swipe for more photos)"};
 $("cl").onclick=close;$("m").classList.add("open");
}
function close(){$("m").classList.remove("open")}
$("loc").textContent="📍 "+CONFIG.radiusKm+" km around "+CONFIG.area;
$("fa").textContent="Delivery enquiries within "+CONFIG.radiusKm+" km of "+CONFIG.area+".";
$("dl").textContent=CONFIG.promise;
$("hw").href=wa("Hi MakeHome, I need help finding a product.");
$("fw").href=wa("Hi MakeHome, I need help identifying a part. I will send a photo.");
$("tiles").innerHTML='<div class="category-tiles">'+CATS.map(c=>'<button class="tile category-tile" data-cat="'+esc(c)+'" type="button"><span>'+CATEGORY_ICONS[c]+'</span>'+esc(c)+'</button>').join("")+'</div><h3 class="problem-heading">Shop by problem</h3>'+PROBLEMS.map((x,k)=>'<button class="tile problem-tile" data-k="'+k+'" type="button"><span>'+x[0]+'</span>'+x[1]+'</button>').join("");
$("chips").innerHTML=["All",...CATS].map(c=>'<button class="chip" data-c="'+esc(c)+'" type="button">'+esc(c)+'</button>').join("");
$("chips").onclick=e=>{const b=e.target.closest(".chip");if(b){cat=b.dataset.c;render()}};
$("tiles").onclick=e=>{const c=e.target.closest("[data-cat]");if(c){cat=c.dataset.cat;render();$("shop").scrollIntoView({behavior:"smooth"});return}const b=e.target.closest("[data-k]");if(!b)return;cat=PROBLEMS[Number(b.dataset.k)][2];render();$("shop").scrollIntoView({behavior:"smooth"})};
$("q").oninput=e=>{q=e.target.value;render()};
$("logo").onclick=e=>{e.preventDefault();cat="All";q="";$("q").value="";render();window.scrollTo(0,0)};
$("grid").onclick=e=>{const c=e.target.closest(".card");if(c)openProduct(c.dataset.id)};
$("m").onclick=e=>{if(e.target.id==="m")close()};
document.onkeydown=e=>{if(e.key==="Escape")close()};
fetch("/api/products").then(r=>{if(!r.ok)throw new Error("API unavailable");return r.json()})
 .catch(()=>fetch("products.json").then(r=>{if(!r.ok)throw new Error("Catalogue unavailable");return r.json()}))
 .then(d=>{products=Array.isArray(d)?d:[];render()})
 .catch(()=>{$("grid").innerHTML='<p class="empty">Products could not be loaded. Please contact us on WhatsApp.</p>'});
