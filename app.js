/* MakeHome storefront — lightweight, mobile-first vanilla JS */
var loc="";try{loc=localStorage.getItem("loc")||""}catch(x){}
function $(id){return document.getElementById(id)}
function e(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var page=document.body.getAttribute("data-page");
function link(h,t,k){return '<a href="'+h+'"'+(page===k?' class="on"':'')+'>'+t+'</a>'}
$("hdr").innerHTML='<header><div class="head-wrap"><div class="top"><a class="logo" href="index.html"><span>'+e(CFG.logo1)+'</span><b>'+e(CFG.logo2)+'</b></a><button id="loc" class="location" aria-label="Set delivery location"></button></div><label class="search"><span aria-hidden="true">⌕</span><input id="q" type="search" placeholder="Search products, brands or categories" aria-label="Search products"></label><nav>'+link("index.html","Shop","shop")+link("about.html","About","about")+link("contact.html","Contact","contact")+'</nav></div></header>';
$("ftr").innerHTML='<footer><div class="foot-inner"><strong>'+e(CFG.logo1+CFG.logo2)+'</strong><span>Local essentials for your home.</span><span>Orders &amp; enquiries on WhatsApp</span></div></footer>';
function setLoc(){$("loc").textContent=loc?"⌖  "+loc:"⌖  Set delivery area"}
$("loc").onclick=function(){var v=prompt("Enter your delivery area or pincode",loc);if(v!==null){loc=v.trim();try{localStorage.setItem("loc",loc)}catch(x){}setLoc();if(page==="shop")route()}};
setLoc();
document.querySelectorAll("[data-wa]").forEach(function(a){a.href="https://wa.me/"+CFG.wa+"?text="+encodeURIComponent("Hi "+CFG.logo1+CFG.logo2+", I have a question.");a.target="_blank";a.rel="noopener"});
document.querySelectorAll("[data-cfg]").forEach(function(n){n.textContent=CFG[n.getAttribute("data-cfg")]});
if(page!=="shop"){$("q").onkeydown=function(ev){if(ev.key==="Enter"&&this.value.trim())location.href="index.html#/s/"+encodeURIComponent(this.value.trim())}}
else{
var P=[];
var icons={"Plumbing":"◉","Electrical":"ϟ","Hardware":"⌁","Sanitaryware":"▱","Home Maintenance":"⌂"};
function ph(c){return "data:image/svg+xml,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 480'><rect width='640' height='480' fill='#edf5ef'/><circle cx='320' cy='220' r='92' fill='#d8e9dc'/><text x='320' y='245' font-size='76' fill='#176b3a' text-anchor='middle' font-family='Arial'>"+(icons[c]||"⌂")+"</text><text x='320' y='390' font-size='27' fill='#365b43' text-anchor='middle' font-family='Arial'>"+c+"</text></svg>")}
function imgs(p){return p.images&&p.images.length?p.images:[ph(p.category)]}
function wa(p){return "https://wa.me/"+CFG.wa+"?text="+encodeURIComponent("Hi "+CFG.logo1+CFG.logo2+", I’m interested in "+p.name+" ("+p.brand+") – "+CFG.cur+p.price+(loc?". Delivery area: "+loc:""))}
function card(p){return '<article class="card"><a class="product-link" href="#/p/'+encodeURIComponent(p.id)+'"><div class="product-photo"><img loading="lazy" src="'+e(imgs(p)[0])+'" alt="'+e(p.name)+'"></div><div class="product-info"><div class="brand">'+e(p.brand)+'</div><h3>'+e(p.name)+'</h3><div class="price">'+CFG.cur+e(p.price)+'</div></div></a><a class="card-cta" href="'+wa(p)+'" target="_blank" rel="noopener">Enquire on WhatsApp <span>↗</span></a></article>'}
function categoryTiles(active){return '<div class="category-grid">'+CATS.map(function(c){return '<a class="category-tile'+(active===c?' selected':'')+'" href="#/c/'+encodeURIComponent(c)+'"><span class="category-icon">'+(icons[c]||"⌂")+'</span><span>'+e(c)+'</span><b aria-hidden="true">›</b></a>'}).join("")+'</div>'}
function detail(p){var im=imgs(p);return '<a class="back" href="#/">← Back to products</a><div class="detail"><div><div class="gallery" id="gallery">'+im.map(function(s){return '<img src="'+e(s)+'" alt="'+e(p.name)+'">'}).join("")+'</div>'+(im.length>1?'<p class="gallery-hint">Swipe to view more photos</p>':'')+'</div><div class="detail-copy"><div class="eyebrow">'+e(p.brand)+' · '+e(p.category)+'</div><h1>'+e(p.name)+'</h1><div class="detail-price">'+CFG.cur+e(p.price)+'</div>'+(p.description?'<p class="description">'+e(p.description)+'</p>':'')+(p.product_type?'<div class="detail-meta"><span>Product type</span><b>'+e(p.product_type)+'</b></div>':'')+(p.warranty?'<div class="detail-meta"><span>Warranty</span><b>'+e(p.warranty)+'</b></div>':'')+(p.specs&&Object.keys(p.specs).length?'<section class="specs"><h2>Product details</h2>'+Object.keys(p.specs).map(function(k){return '<div><span>'+e(k)+'</span><b>'+e(p.specs[k])+'</b></div>'}).join("")+'</section>':'')+'<div class="delivery-note">'+(p.delivery_available===false?'Delivery is not available for this product.':'Mumbai delivery availability can be confirmed on enquiry.')+'</div><a class="wa" href="'+wa(p)+'" target="_blank" rel="noopener">Enquire on WhatsApp <span>↗</span></a><p class="secure-note">Confirm stock, final price and delivery details with us before ordering.</p></div></div>'}
function route(){
 var h=location.hash.slice(1).split("/"),a=$("app"),q=$("q").value.trim().toLowerCase();
 if(h[1]==="s"){q=decodeURIComponent(h[2]||"");$("q").value=q;q=q.toLowerCase()}
 if(h[1]==="p"){var p=P.filter(function(x){return String(x.id)===decodeURIComponent(h[2])})[0];if(p){a.innerHTML=detail(p);window.scrollTo(0,0);return}}
 var cat=h[1]==="c"?decodeURIComponent(h[2]):"";
 var list=P.filter(function(x){return(!cat||x.category===cat)&&(!q||(x.name+" "+x.brand+" "+x.category).toLowerCase().indexOf(q)>-1)});
 var home=!q&&!cat;
 a.innerHTML=(home?'<section class="hero"><div class="hero-copy"><div class="hero-kicker">YOUR LOCAL HOME STORE</div><h1>Everything your home needs. <em>Made simple.</em></h1><p>Browse plumbing, electrical, hardware and home essentials from one place.</p><div class="hero-actions"><a href="#/all" class="hero-button">Explore products <span>→</span></a><span class="hero-location">'+(loc?'Delivering around '+e(loc):'Set your area for delivery enquiries')+'</span></div></div><div class="hero-art" aria-hidden="true"><div class="art-circle"></div><div class="art-card art-one">⌂<small>HOME</small></div><div class="art-card art-two">ϟ<small>FIX</small></div><div class="art-card art-three">◉<small>FLOW</small></div></div></section>':'')+
 '<section class="browse-section"><div class="section-heading"><div><div class="eyebrow">BROWSE</div><h2>Shop by category</h2></div>'+(cat?'<a href="#/">View all categories</a>':'')+'</div>'+categoryTiles(cat)+'</section>'+
 '<section class="browse-section products-section"><div class="section-heading"><div><div class="eyebrow">'+(q?'SEARCH RESULTS':cat?'CATEGORY':'THE CATALOGUE')+'</div><h2>'+(q?'Results for “'+e(q)+'”':cat?e(cat):'Popular products')+'</h2><p class="result-count">'+list.length+' products</p></div></div>'+(list.length?'<div class="grid">'+list.map(card).join("")+'</div>':'<div class="empty"><strong>No products found</strong><p>Try another search or browse a category.</p><a href="#/">Browse all products</a></div>')+'</section>';
}
$("q").oninput=function(){if(location.hash.indexOf("#/p/")===0||location.hash.indexOf("#/s/")===0)location.hash="#/";route()};
window.onhashchange=route;
fetch("/api/products").then(function(r){if(!r.ok)throw new Error("api");return r.json()}).catch(function(){return fetch("products.json").then(function(r){return r.json()})}).then(function(d){P=Array.isArray(d)?d:[];route()}).catch(function(){$("app").textContent="Could not load products. Please try again."});
}
