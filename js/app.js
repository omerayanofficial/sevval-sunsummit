

function setActiveNav(){
  const file=(location.pathname.split('/').pop()||'index.html');
  document.querySelectorAll('.mainnav a').forEach(a=>{
    const href=a.getAttribute('href')||'';
    const hrefFile=href.split('?')[0];
    a.classList.remove('active');
    if((file==='index.html'&&hrefFile==='index.html')||(file==='products.html'&&hrefFile==='products.html'&&a.textContent.trim()==='Shop')||(file===hrefFile&&file!=='products.html')) a.classList.add('active');
  });
}
let cart = JSON.parse(localStorage.getItem("ss_cart") || "[]");
let wish = JSON.parse(localStorage.getItem("ss_wish") || "[]");
function money(n){return "$"+Number(n).toFixed(2)}
function updateCounts(){document.querySelectorAll("[data-cart-count]").forEach(e=>e.textContent=cart.length);document.querySelectorAll("[data-wish-count]").forEach(e=>e.textContent=wish.length)}
function save(){localStorage.setItem("ss_cart",JSON.stringify(cart));localStorage.setItem("ss_wish",JSON.stringify(wish));updateCounts();renderCart()}
function openCart(){document.querySelector(".cart-drawer")?.classList.add("open")}
function closeCart(){document.querySelector(".cart-drawer")?.classList.remove("open")}
function addToCart(id){let p=PRODUCTS.find(x=>x.id===id); if(p){cart.push(p);save();openCart()}}
function toggleWish(id){wish=wish.includes(id)?wish.filter(x=>x!==id):[...wish,id];save();renderProducts();renderHomeProducts()}
function productMedia(p){let imgs=(p.images&&p.images.length)?p.images:[p.image];return `<div class="product-media">${imgs.map((src,i)=>`<img class="${i?"alt-img":"main-img"}" src="${src}" alt="${p.name}" loading="lazy">`).join("")}</div>`}
function card(p){return `<article class="product-card"><span class="badge">${p.badge}</span>${productMedia(p)}<div class="pbody"><h3>${p.name}</h3><div class="rating">★★★★★ <span class="review">(${p.reviews.toLocaleString()})</span></div><div class="price"><b>${money(p.price)}</b><span class="old">${money(p.oldPrice)}</span></div><div class="actions"><button class="cartbtn" onclick="addToCart('${p.id}')">Add to Cart</button><button class="wishbtn" onclick="toggleWish('${p.id}')">${wish.includes(p.id)?"♥":"♡"}</button></div></div></article>`}
function renderCategories(){let g=document.querySelector("#categoryGrid");if(!g)return;g.innerHTML=CATEGORIES.map(c=>`<a class="cat-card" href="products.html?category=${c.slug}"><img src="${c.image}" alt="${c.name}"><b>${c.name}</b></a>`).join("")}
function renderHomeProducts(){let g=document.querySelector("#homeProducts");if(!g)return;g.innerHTML=PRODUCTS.slice(0,8).map(card).join("")}
function renderProducts(){let g=document.querySelector("#productGrid");if(!g)return;let q=(document.querySelector("#searchInput")?.value||"").toLowerCase();let cat=document.querySelector("#categoryFilter")?.value||"all";let sort=document.querySelector("#sortSelect")?.value||"featured";let list=PRODUCTS.filter(p=>(cat==="all"||p.category===cat)&&(p.name.toLowerCase().includes(q)||p.categoryName.toLowerCase().includes(q)));if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);if(sort==="rating")list.sort((a,b)=>b.rating-a.rating);g.innerHTML=list.map(card).join("");let c=document.querySelector("#resultCount");if(c)c.textContent=list.length+" products found"}
function initProducts(){let s=document.querySelector("#categoryFilter");if(s){s.innerHTML='<option value="all">All Categories</option>'+CATEGORIES.map(c=>`<option value="${c.slug}">${c.name}</option>`).join("");let url=new URL(location.href);let cat=url.searchParams.get("category");if(cat)s.value=cat}["searchInput","categoryFilter","sortSelect"].forEach(id=>document.querySelector("#"+id)?.addEventListener("input",renderProducts));renderProducts()}
function renderCart(){let l=document.querySelector("#cartList"), t=document.querySelector("#cartTotal");if(!l)return;if(!cart.length){l.innerHTML='<p style="color:#64748b">Your demo cart is empty.</p>';t.textContent="$0.00";return}l.innerHTML=cart.map((p,i)=>`<div class="cart-item"><img src="${p.image}" alt="${p.name}"><div><b>${p.name}</b><br><span>${money(p.price)}</span><br><button onclick="cart.splice(${i},1);save()">Remove</button></div></div>`).join("");t.textContent=money(cart.reduce((s,p)=>s+p.price,0))}
document.addEventListener("DOMContentLoaded",()=>{setActiveNav();renderCategories();renderHomeProducts();initProducts();renderCart();updateCounts();document.querySelectorAll("[data-open-cart]").forEach(b=>b.onclick=openCart);document.querySelectorAll("[data-close-cart]").forEach(b=>b.onclick=closeCart);let mainSearch=document.querySelector("#mainSearch");if(mainSearch){mainSearch.addEventListener("keydown",e=>{if(e.key==="Enter"&&mainSearch.value.trim())location.href="products.html?search="+encodeURIComponent(mainSearch.value.trim())})}let params=new URL(location.href).searchParams;if(params.get("search")&&document.querySelector("#searchInput")){document.querySelector("#searchInput").value=params.get("search");renderProducts()}});
