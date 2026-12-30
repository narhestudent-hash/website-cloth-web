const PRODUCTS=[
{id:1,name:"Relaxed Linen Shirt",
    category:"Men's Wear",
    price:1499,
    tag:"BESTSELLER",
    desc:"A breathable relaxed-fit shirt crafted for effortless everyday dressing. Lightweight texture, clean buttons and an easy silhouette make it a wardrobe essential.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYMiz8HJA-3LEaBkCTpEOZ3_BHkXYFHme4i2-wNMugSA&s=10"},
{id:2,name:"trendy jackets",
    category:"Men's Wear",
    price:1499,
    tag:"BESTSELLER",
    desc:"A breathable relaxed-fit shirt crafted for effortless everyday dressing. Lightweight texture, clean buttons and an easy silhouette make it a wardrobe essential.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGVcHWcr1Cwokhj2vJVzfrQl7-nW68NW6pXVbe_lY8Vg&s=10"},
{id:3,name:"Everyday Denim",
    category:"Men's Wear",
    price:1899,
    tag:"NEW",
    desc:"A versatile denim staple with a comfortable fit and timeless wash. Pair it with your favourite tee or shirt.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKc0Wi30m_bhN_8mV1ZrVEijZIxylHbIe3Z-pGflMFcQ&s"},
{id:4,name:"Classic Summer Dress",
    category:"Women's Wear",
    price:2199,
    tag:"NEW",
    desc:"An easy, elegant dress for sunny days and evening plans. Designed with a flattering shape and a soft flowing feel.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvy4pcC7iy3VzVyrSop4dGiYx9hZmn8AmkPmvgikTI3A&s=10"},
{id:5,name:"Minimal Co-ord Set",
    category:"Women's Wear",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLKVHRBBGjpR8lNGiETuubd5UgBkAGgQvqE9lJSWnRtA&s=10"},
{id:6,name:"comfert fassion",
    category:"Kids Wear",
    price:699,
    tag:"",
    desc:"A soft everyday tee made for movement, play and comfort. Easy to pair with shorts, jeans or joggers.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8VsKXfW8K0rNO6ytvdb_zPLQExXCBPDjOU_BZvorkcQ&s=10"},
{id:7,name:"Canvas Sneakers",
    category:"Shoes",
    price:1599,
    tag:"BESTSELLER",
    desc:"Clean, comfortable everyday sneakers with a versatile silhouette. A go-to pair for casual outfits.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSptCdpzz1Xa2_log9s8QuatA1schvs-tHBTJTfFCvCA&s=10"},
{id:8,name:"Everyday Tote",
    category:"Bags",
    price:899,
    tag:"",
    desc:"A practical carry-all tote with a simple design and room for your daily essentials.",
    image:"https://rukmini1.flixcart.com/image/1500/1500/xif0q/sling-bag/g/n/i/trendy-korean-style-sling-bags-side-bags-for-women-ladies-purse-resized-original-imahgwxzpxapmpqz.jpeg?q=70"},
{id:9,name:"Soft Knit Sweater",
    category:"Men's Wear",
    price:1999,
    tag:"NEW",
    desc:"A cosy knit layer with a relaxed shape. Perfect for layering through changing seasons.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRO8JWeYqW7lHtZysJFBzTsNOsspJmQtT9E0uUaplEWag&s=10"},
{id:10,name:"Blazer jacket",
    category:"Men's Wear",
    price:1999,
    tag:"NEW",
    desc:"A cosy knit layer with a relaxed shape. Perfect for layering through changing seasons.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlAXvczS5JYeAlnTk6yyItDzKqNGLVq0jv_2SdL3BTOw&s=10"},
{id:11,name:"Trendy wedding wear",
    category:"Men's Wear",
    price:1999,
    tag:"NEW",
    desc:"A cosy knit layer with a relaxed shape. Perfect for layering through changing seasons.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNsBciEV3GFQ9Veg5LgUEmD5AH6SXOa3F2ZgNyElrM3A&s=10"},
{id:12,name:"Treditional wear",
    category:"Men's Wear",
    price:1999,
    tag:"NEW",
    desc:"A cosy knit layer with a relaxed shape. Perfect for layering through changing seasons.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2EFLKrfFPZtd38OYBcKKP5oSoOK05TI7_I5bNKKWRvw&s=10"},
{id:13,name:"Relaxed Linen Shirt",
    category:"Men's Wear",
    price:1499,
    tag:"BESTSELLER",
    desc:"A breathable relaxed-fit shirt crafted for effortless everyday dressing. Lightweight texture, clean buttons and an easy silhouette make it a wardrobe essential.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSa_RGrswKQV3plordWQdclGGgsXQs2S1sGFYa-H-NaxA&s=10"},
{id:14,name:"Blouse style long Kurti",
    category:"Women's Wear",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://i.pinimg.com/474x/91/3b/e7/913be7204b5cf315c4f4d16683dcb0ee.jpg"},
 {id:15,name:"Three pice Kurti suite",
    category:"Women's Wear",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWrVhSS-jJYa3D9YCagiwK_AQMdbrQtS3iA1MWCA3DZA&s=10"},
{id:16,name:"Denim Shirt",
    category:"Women's Wear",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS480K6yMB2J3jHwkHk69xCoHI9b8vChePD2poP-RN1NQ&s=10"},
{id:17,name:"Short kurti",
    category:"Women's Wear",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnE2f82-B_WDOxQNryhzPXzubE6PGvnb94eda30bIs3w&s=10"},
{id:18,name:"Baggy wide leg",
    category:"Women's Wear",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://offduty.in/cdn/shop/files/ImageAug14_2026_11_54_57AM.png?v=1786709095"},
{id:19,name:"Womens T-Shirt",
    category:"Women's Wear",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlFEDUvYPcJORASIRsVkSA-fLkgZK0TTM4JHXz4yPStA&s=10"},
{id:20,name:"kids night dress",
    category:"Kids Wear",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPv8AHeUHbckg_GrkEAGnuu4RUFvoH_NurwFPShhVsIQ&s=10"},
{id:21,name:"wedding wear",
    category:"Bags",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7fB7FBeW1197I_sIjjPCdpSDTgk0bkkfCdqDwFmjeiQ&s=10"},
{id:22,name:"Denim Shirt",
    category:"Bags",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGkq_kOgyx2EyVQgvoLePA-wHTsNubRIUmBae-wNk0zQ&s=10"},
{id:23,name:"Denim Shirt",
    category:"Bags",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFbuXHyWgJiX4a1fjTeL7p2ebQaXAW5FZRGzE8C8B8Lg&s=10"},
{id:24,name:"Casual Wear",
    category:"Kids Wear",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXMa2I35F_k9_GxiW21AW95dmJ7tXzdg1yn8CcAMCZeA&s=10"},
{id:25,name:"Denim Shirt",
    category:"Bags",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiuDofR7JLRwW8fm-ezkkFz03VYMxKJyMXnIeP9Bjh1g&s=10"},
{id:26,name:"Baby Fits",
    category:"Kids Wear",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQgGe6Z5zR1wQ-slqai-EAz0r9O4zOgR08YIa3w2y5fw&s=10"},
{id:27,name:"Party Wear",
    category:"Kids Wear",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLRzSNzcuxsmzYute9lvlymBH7zj2u215ehY8mVOD6BA&s=10"},
{id:28,name:"Shirt",
    category:"Kids Wear",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3pVBjo5z5FMI7RJVISYoXX_xUHspKtb1LWfKKTAjZ9Q&s=10"},
{id:29,name:"Denim Shirt",
    category:"Shoes",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNouM5INymyE6ovEw908WckXMZmR4RzNauaIZOh_WViQ&s=10"},
{id:30,name:"Summer Fasion",
    category:"Kids Wear",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdNAW1zPtNTJKvX-5WAikxHT5XEaN7qpXfz3WBR29Fmg&s"},
{id:31,name:"Princess Style",
    category:"Kids Wear",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaLfUe_PbabVXv403QWwvZVuhhwaCWS0DArGkgcoObiA&s=10"},
{id:32,name:"Denim Shirt",
    category:"Bags",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGWHkKRBQ3DPEPCYDdkq_NBd9puwNm6hVoOOXP0mYf9A&s=10"},
 {id:33,name:"Denim Shirt",
    category:"Shoes",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuYQV2n3XGQzQ0NC53JGoxaFx1mXGKfnPkNDtQEsd51A&s=10"},
{id:34,name:"Denim Shirt",
    category:"Shoes",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuRq8Nf3rx0Pmr_LeiZhSP_fY8JABKDDhAwy6-ed5iQQ&s=10"},
{id:35,name:"Shoe",
    category:"Shoes",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPY-9tK424iUUPSQ6PRF7q9o1ff126YjMWCqG3dVcdTw&s=10"},
{id:36,name:"Denim Shirt",
    category:"Shoes",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAaJyTSEi-YhgpJmYefIlcyqE_JtcuVYEAMqYzimI0Zg&s=10"},
{id:37,name:"Denim Shirt",
    category:"Shoes",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_0J1DdWHxQmoR92K1lywvLGq3XM8nlwRJh4T7gaV0bw&s=10"},
{id:38,name:"Denim Shirt",
    category:"Shoes",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIPSWdcykG04CfQCDHzeDtXdUfqYMp188oP9GltqCYbw&s=10"},
{id:39,name:"Denim Shirt",
    category:"Bags",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJsi8DjNcE3KZOQX4e6wc8OacoWGv11sooT18pbqf_OQ&s=10"},
{id:40,name:"Denim Shirt",
    category:"Bags",
    price:2499,
    tag:"POPULAR",
    desc:"A polished two-piece set that makes getting dressed simple. Wear together for a coordinated look or style each piece separately.",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3IoETk_kSH9FonlkIGNUR7HeYxVRrwgA2Ob6YKONWZQ&s"},
];
const money=n=>"₹"+Number(n).toLocaleString("en-IN");
const getCart=()=>JSON.parse(localStorage
    .getItem("threadCart")||"[]");
const saveCart=c=>{localStorage
    .setItem("threadCart",JSON
        .stringify(c));
    updateCount()};
function updateCount(){document.querySelectorAll("#cartCount")
    .forEach(e=>e.textContent=getCart()
    .reduce((s,x)=>s+x.qty,0))}
function requireLogin(){if(localStorage.getItem("threadUser"))return true;
    location.href="login.html";
    return false}
function productCard(p){return `<article class="product-card" onclick="location.href='product.html?id=${p.id}'">
<div class="product-image" style="background-image:url('${p.image}')">${p.tag?`<span class="tag">${p.tag}
</span>`:""}
</div>
<div class="product-meta"><div>
<h3>${p.name}</h3>
<p>${p.category}</p>
</div>
<span class="price">${money(p.price)}</span>
</div>
</article>`}
document.addEventListener("DOMContentLoaded",()=>{
 updateCount();
 const authForm=document.getElementById("authForm");
 if(authForm){let register=false;const switchBtn=document.getElementById("switchMode");
    switchBtn.onclick=()=>{register=!register;
        document.getElementById("authTitle")
        .textContent=register?"Create account":"Sign in";
        document.getElementById("authSub")
        .textContent=register?"Join THREAD and find your style.":"Good to have you back.";
        document.getElementById("nameLabel")
        .classList.toggle("hidden",!register);
        document.getElementById("name")
        .required=register;document
        .getElementById("authSubmit")
        .textContent=register?"Create account":"Login";
        document.getElementById("switchText")
        .textContent=register?"Already have an account?":"New to THREAD?";
        switchBtn.textContent=register?"Sign in":"Create an account";};
        authForm.onsubmit=e=>{e.preventDefault();let email=document.getElementById("email").value.trim(),pass=document.getElementById("password").value;
            if(register){let users=JSON.parse(localStorage.getItem("threadUsers")||"{}");
                if(users[email]){document.getElementById("authMessage").textContent="An account with this email already exists.";
                    return;}users[email]={name:document.getElementById("name").value.trim(),password:pass};
                    localStorage.setItem("threadUsers",JSON.stringify(users));
                }else{let users=JSON.parse(localStorage.getItem("threadUsers")||"{}");
                    if(!users[email]||users[email].password!==pass){document.getElementById("authMessage").textContent="Email or password is incorrect. Please register first.";
                        return;}}
                        let users=JSON.parse(localStorage.getItem("threadUsers")||"{}");localStorage.setItem("threadUser",JSON.stringify({email,name:users[email]?.name||email.split("@")[0]}));location.href="home.html";};}
 const logout=document.getElementById("logoutBtn");
 if(logout)logout.onclick=()=>{localStorage.removeItem("threadUser");location.href="index.html"};
 const greeting=document.getElementById("userGreeting");
 if(greeting){if(!requireLogin())return;
    let u=JSON.parse(localStorage.getItem("threadUser"));
    greeting.textContent="Hi, "+u.name;}
 const grid=document.getElementById("productGrid");
 if(grid){let category="All";
    const render=()=>{let q=document.getElementById("searchInput").value.toLowerCase();
        let found=PRODUCTS.filter(p=>(category==="All"||p.category===category)&&(p.name+" "+p.category).toLowerCase().includes(q));
        grid.innerHTML=found.length?found.map(productCard).join(""):'<div class="empty-state">No products found. Try another search.</div>';};
        render();
        document.getElementById("searchInput").addEventListener("input",render);
        document.querySelectorAll(".chip").forEach(b=>b.onclick=()=>{document.querySelectorAll(".chip").forEach(x=>x.classList.remove("active"));b.classList.add("active");category=b.dataset.category;render();});}
 const detail=document.getElementById("productDetail");
 if(detail){if(!requireLogin())return;
    let p=PRODUCTS.find(x=>x.id===Number(new URLSearchParams(location.search).get("id")));
    if(!p){detail.innerHTML='<p>Product not found. <a href="home.html">Go shopping</a></p>';return;}
    detail.innerHTML=`<div class="detail-image" style="background-image:url('${p.image}')">
    </div>
    <div class="detail-info">
    <p class="eyebrow">${p.category.toUpperCase()}</p>
    <h1>${p.name}</h1><div class="detail-price">${money(p.price)}</div>
    <p class="detail-desc">${p.desc}</p><p class="eyebrow" style="margin-top:28px">SELECT SIZE</p>
    <div class="size-select">${["S","M","L","XL"].map((s,i)=>`<button class="${i===1?"selected":""}" data-size="${s}">${s}</button>`).join("")}</div>
    <button id="addToCart" class="btn btn-dark">Add to cart ↗</button> 
    <a class="text-link" href="cart.html">View cart</a>
    <p id="addedMessage" class="form-message"></p></div>`;let size="M";
    detail.querySelectorAll("[data-size]").forEach(b=>b.onclick=()=>{detail.querySelectorAll("[data-size]").forEach(x=>x.classList.remove("selected"));
        b.classList.add("selected");
        size=b.dataset.size});
        document.getElementById("addToCart").onclick=()=>{let c=getCart(),item=c.find(x=>x.id===p.id&&x.size===size);
            if(item)item.qty++;
            else c.push({id:p.id,size,qty:1});
            saveCart(c);
            document.getElementById("addedMessage").textContent="Added to your bag.";};}
 const cartItems=document.getElementById("cartItems");
 if(cartItems){if(!requireLogin())return;renderCart();}
 function renderCart(){let c=getCart();let total=c.reduce((s,x)=>s+PRODUCTS.find(p=>p.id===x.id).price*x.qty,0);
    cartItems.innerHTML=c.length?c.map(x=>{let p=PRODUCTS.find(p=>p.id===x.id);
        return `<div class="cart-row"><div class="cart-thumb" style="background-image:url('${p.image}')">
        </div>
        <div>
        <h3>${p.name}</h3>
        <p>Size: ${x.size} · ${money(p.price)}</p>
        <div class="quantity">
        <button data-dec="${x.id}" data-size="${x.size}">−</button>${x.qty}<button data-inc="${x.id}" data-size="${x.size}">+</button>
        </div>
        <button class="remove" data-remove="${x.id}" data-size="${x.size}">Remove</button>
        </div><b>${money(p.price*x.qty)}</b></div>`}).join(""):
        '<div class="empty-state">Your bag is waiting for something good. <a href="home.html">Explore the collection →</a></div>';
        document.getElementById("cartSummary").innerHTML=`<h3>Order summary</h3>
        <div class="summary-line">
        <span>Subtotal</span><b>${money(total)}</b>
        </div>
        <div class="summary-line"><span>Delivery</span>
        <span>${total? "Free":"—"}</span></div><div class="summary-line summary-total">
        <span>Total</span><b>${money(total)}</b>
        </div>
        <a class="btn btn-dark full" style="margin-top:18px;${!c.length?"pointer-events:none;opacity:.5":""}" href="checkout.html">Proceed to checkout ↗</a>`;
        cartItems.querySelectorAll("[data-inc],[data-dec],[data-remove]").forEach(b=>b.onclick=()=>{let key=Number(b.dataset.inc||b.dataset.dec||b.dataset.remove),size=b.dataset.size,arr=getCart(),it=arr.find(x=>x.id===key&&x.size===size);
            if(b.dataset.inc)it.qty++;
            else if(b.dataset.dec){it.qty--;if(it.qty<=0)arr=arr.filter(x=>x!==it)}else arr=arr.filter(x=>x!==it);saveCart(arr);
            renderCart();});}
 const checkout=document.getElementById("checkoutForm");
 if(checkout){if(!requireLogin())return;let c=getCart(),total=c.reduce((s,x)=>s+PRODUCTS.find(p=>p.id===x.id).price*x.qty,0);
    document.getElementById("checkoutSummary").innerHTML=`<h3>Your order</h3>${c.map(x=>{let p=PRODUCTS.find(p=>p.id===x.id);
        return `<div class="summary-line"><span>${p.name} × ${x.qty}</span><b>${money(p.price*x.qty)}</b></div>`}).join("")}
        <div class="summary-line summary-total"><span>Total</span><b>${money(total)}</b></div>`;
        checkout.onsubmit=e=>{e.preventDefault();if(!c.length){document.getElementById("orderMessage").textContent="Your cart is empty.";
            return;}localStorage.removeItem("threadCart");updateCount();
            document.getElementById("orderMessage").textContent="Thank you! Your demo order has been placed successfully.";
            checkout.reset();document.getElementById("checkoutSummary").innerHTML="<h3>Order placed ✓</h3><p class='muted'>Thank You For Ordering</p>";};}
});