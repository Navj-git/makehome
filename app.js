/* SHARED PARTS (header, footer, location, WhatsApp) + SHOP LOGIC */
var loc="";try{loc=localStorage.getItem("loc")||""}catch(x){}
function $(i){return document.getElementById(i)}
function e(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var page=document.body.getAttribute("data-page");
function link(h,t,k){return '<a href="'+h+'"'+(page===k?' class="on"':'')+'>'+t+'</a>'}
$("hdr").innerHTML='<header><div class="top"><a class="logo" href="index.html">'+e(CFG.logo1)+'<b>'+e(CFG.logo2)+'</b></a><button id="loc" aria-label="Set delivery location"></button></div><input id="q" type="search" placeholder="Search products or brands" aria-label="Search"><nav>'+link("index.html","Shop","shop")+link("about.html","About","about")+link("contact.html","Contact","contact")+'</nav></header>';
$("ftr").innerHTML='<footer>'+e(CFG.logo1+CFG.logo2)+' · Orders and enquiries on WhatsApp</footer>';
function setLoc(){$("loc").textContent=loc?"Deliver to: "+loc:"Set delivery location"}
$("loc").onclick=function(){var v=prompt("Enter your delivery area or pincode",loc);if(v!==null){loc=v.trim();try{localStorage.setItem("loc",loc)}catch(x){}setLoc();if(page==="shop")route()}};
setLoc();
document.querySelectorAll("[data-wa]").forEach(function(a){a.href="https://wa.me/"+CFG.wa+"?text="+encodeURIComponent("Hi "+CFG.logo1+CFG.logo2+", I have a question.");a.target="_blank";a.rel="noopener"});
document.querySelectorAll("[data-cfg]").forEach(function(n){n.textContent=CFG[n.getAttribute("data-cfg")]});
if(page!=="shop"){$("q").onkeydown=function(ev){if(ev.key==="Enter"&&this.value.trim())location.href="index.html#/s/"+encodeURIComponent(this.value.trim())}}
else{
var P=[];
function ph(c,i){return "data:image/svg+xml,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'><rect width='400' height='400' fill='"+["#15803d","#0b4a24","#22a455"][(CATS.indexOf(c)+i)%3]+"'/><text x='200' y='210' font-size='32' fill='#fff' text-anchor='middle' font-family='sans-serif'>"+c+"</text></svg>")}
function imgs(p){return p.images&&p.images.length?p.images:[ph(p.category,0),ph(p.category,1)]}
function wa(p){return "https://wa.me/"+CFG.wa+"?text="+encodeURIComponent("Hi "+CFG.logo1+CFG.logo2+", I’m interested in "+p.name+" ("+p.brand+") – "+CFG.cur+p.price+(loc?". Deliver to: "+loc:""))}
function card(p){var price=p.variants&&p.variants.length?Math.min.apply(null,p.variants.map(function(v){return Number(v.price)||0})):p.price;return '<div class="card"><a class="l" href="#/p/'+e(p.id)+'"><img loading="lazy" src="'+e(imgs(p)[0])+'" alt="'+e(p.name)+'"><div class="ci"><div class="br">'+e(p.brand)+'</div><div class="nm">'+e(p.name)+'</div><div class="pr">'+(p.variants&&p.variants.length?'From ':'')+CFG.cur+e(price)+'</div></div></a><a class="ws" href="'+wa(p)+'" target="_blank" rel="noopener">WhatsApp enquiry</a></div>'}
function route(){
 var h=location.hash.slice(1).split("/"),a=$("app"),q=$("q").value.trim().toLowerCase();
 if(h[1]==="s"){q=decodeURIComponent(h[2]||"");$("q").value=q;q=q.toLowerCase()}
 if(h[1]==="p"){var p=P.filter(function(x){return x.id===decodeURIComponent(h[2])})[0];
  if(p){var im=imgs(p);a.innerHTML='<a class="back" href="#/">← All products</a><div class="pg"><div><div class="sl" id="sl">'+im.map(function(s){return '<img src="'+e(s)+'" alt="'+e(p.name)+'">'}).join("")+'</div><div class="dots" id="dots">'+im.map(function(s,i){return '<i'+(i?'':' class="on"')+'></i>'}).join("")+'</div></div><div><div class="br">'+e(p.brand)+' · '+e(p.category)+'</div><h1 style="margin:4px 0">'+e(p.name)+'</h1>'+(p.variants&&p.variants.length?'<div class="variant-picker"><label>'+e(p.variant_unit||'Option')+'</label><div class="variant-options">'+p.variants.map(function(v,i){return '<button type="button" class="variant-option'+(i===0?' selected':'')+'" data-variant="'+i+'">'+e(v.label)+'</button>'}).join('')+'</div></div>':'')+'<div class="pr" id="selectedPrice" style="font-size:26px">'+CFG.cur+e(p.variants&&p.variants.length?p.variants[0].price:p.price)+'</div><label for="orderQty">Quantity</label><input id="orderQty" type="number" min="1" max="99" value="1" style="width:100px;padding:9px;border:1px solid #D5DFE2;border-radius:8px"><p>'+e(p.description)+'</p>'+(p.product_type?'<p class="br">Type: '+e(p.product_type)+'</p>':'')+(p.warranty?'<p class="br">Warranty: '+e(p.warranty)+'</p>':'')+(p.specs&&Object.keys(p.specs).length?'<section class="specs"><h2>Specifications</h2>'+Object.keys(p.specs).map(function(k){return '<div><span>'+e(k)+'</span><b>'+e(p.specs[k])+'</b></div>'}).join('')+'</section>':'')+'<p class="br">'+(p.delivery_available===false?'Delivery unavailable for this product':('Mumbai delivery'+(loc?' · '+e(loc):'')))+'</p><a class="wa" id="orderLink" href="'+wa(p)+'" target="_blank" rel="noopener">Order on WhatsApp</a></div></div>';
   var selectedVariant=0,orderQty=1;
   function updateOrder(){var chosen=p.variants&&p.variants.length?p.variants[selectedVariant]:null,unitPrice=chosen?Number(chosen.price):Number(p.price),total=unitPrice*orderQty;var priceNode=$("selectedPrice");if(priceNode)priceNode.textContent=CFG.cur+unitPrice+(orderQty>1?" · Total "+CFG.cur+total:"");var details="Hi "+CFG.logo1+CFG.logo2+", I want to order "+p.name+" ("+p.brand+")"+(chosen?" - "+(p.variant_unit||"Option")+": "+chosen.label:"")+", Quantity: "+orderQty+", Unit price: "+CFG.cur+unitPrice+", Total: "+CFG.cur+total+(loc?". Deliver to: "+loc:"");$("orderLink").href="https://wa.me/"+CFG.wa+"?text="+encodeURIComponent(details)}
   document.querySelectorAll("[data-variant]").forEach(function(btn){btn.onclick=function(){selectedVariant=Number(btn.dataset.variant);document.querySelectorAll("[data-variant]").forEach(function(b){b.classList.toggle("selected",b===btn)});updateOrder()}});
   $("orderQty").oninput=function(){orderQty=Math.max(1,Math.min(99,Number(this.value)||1));this.value=orderQty;updateOrder()};updateOrder();
   var sl=$("sl");sl.onscroll=function(){var n=Math.round(sl.scrollLeft/sl.clientWidth),d=$("dots").children;for(var i=0;i<d.length;i++)d[i].className=i===n?"on":""};window.scrollTo(0,0);return}}
 var cat=h[1]==="c"?decodeURIComponent(h[2]):"";
 var list=P.filter(function(x){return(!cat||x.category===cat)&&(!q||(x.name+" "+x.brand+" "+x.category).toLowerCase().indexOf(q)>-1)});
 var homeIntro=!q&&!cat;
 a.innerHTML=(homeIntro?'<section class="home-hero home-hero-simple"><div class="hero-copy"><h1>Plumbing, electrical & home essentials.</h1><div class="hero-actions"><a class="primary-cta" href="#/c/Plumbing">Shop products</a><a class="secondary-cta" href="https://wa.me/'+CFG.wa+'?text='+encodeURIComponent("Hi MakeHome, I need help finding a home product.")+'" target="_blank" rel="noopener">Need help? WhatsApp us</a></div></div></section>':'')+
  '<div class="cats"><a class="cat'+(cat?'':' on')+'" href="#/">All products</a>'+CATS.map(function(c){return '<a class="cat'+(c===cat?' on':'')+'" href="#/c/'+encodeURIComponent(c)+'">'+c+'</a>'}).join("")+'</div>'+
  (list.length?'<div class="section-heading product-heading"><h2>'+(q?'Search results':cat||'Popular products')+'</h2><span class="section-subtitle">'+list.length+' product'+(list.length===1?'':'s')+'</span></div><div class="grid">'+list.map(card).join("")+'</div>':'<div class="empty-state"><strong>No products found.</strong><p>Try another search or ask us to help identify what you need.</p><a href="https://wa.me/'+CFG.wa+'" target="_blank" rel="noopener">Ask on WhatsApp →</a></div>');
}
$("q").oninput=function(){if(location.hash.indexOf("#/p/")===0||location.hash.indexOf("#/s/")===0)location.hash="#/";route()};
window.onhashchange=route;
fetch("/api/products").then(function(r){if(!r.ok)throw new Error("api");return r.json()}).catch(function(){return fetch("products.json").then(function(r){return r.json()})}).then(function(d){P=d;route()}).catch(function(){$("app").textContent="Could not load products."});
}
