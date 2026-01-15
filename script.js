// ------------------ ELEMENTS ------------------
const overlay = document.getElementById("overlay");
const popupImage = document.getElementById("popupImage");
const gameTitle = document.getElementById("gameTitle");
const gamePrices = document.getElementById("gamePrices");
const qtyEl = document.getElementById("qty");
const totalPriceEl = document.getElementById("totalPrice");
const cartCountEl = document.getElementById("cartCount");

// ------------------ STATE ------------------
let selectedPrice = 0;
let selectedCredits = "";
let selectedCreditAmount = 0;
let quantity = 1;

// ------------------ PRICE DATA ------------------
const pricesData = {
    "Honor of Kings": ["₱ 62 — 80 token","₱ 170 — 240 token","₱ 276 — 400 token","₱ 382 — 560 token"],
    "Teamfight Tactics": ["₱ 202 — 575 TFT Coins","₱ 392 — 1150 TFT Coins","₱ 440 — 1380 TFT Coins","₱ 630 — 1955 TFT Coins","₱ 867 — 2800 TFT Coins","₱1057 — 3375 TFT Coins","₱1342 — 4500 TFT Coins"],
    "Zenless Zone Zero": ["₱ 55 — 60 Monochrome","₱ 232 — 300+30 Monochrome","₱ 647 — 980+110 Monochrome","₱1382 — 1980+260 Monochrome","₱2122 — 3280+600 Monochrome","₱4232 — 6480+600 Monochrome","₱232 — Inter-Knot Membership"],
    "Tower of Fantasy": ["₱ 59 — 60 Tanium","₱ 250 — 300 Tanium","₱ 487 — 600 Tanium","₱ 725 — 980 Tanium","₱ 962 — 1280 Tanium","₱1437 — 1980 Tanium","₱1912 — 2580 Tanium"],
    "Dragon Raja": ["₱ 57 — 66 Coupons","₱ 192 — 264 Coupons","₱ 687 — 1098 Coupons","₱1362 — 2246 Coupons","₱2265 — 3768 Coupons","₱4520 — 7546 Coupons"],
    "Valorant": ["₱ 198 — 475 vp","₱ 384 — 1000 vp","₱ 756 — 2050 vp","₱ 1314 — 3650 vp","₱ 1872 — 5350 vp","₱ 3733 — 10700 vp","₱ 384 — battle pass"],
    "Mobile Legends": ["₱ 58 — 56 dias","₱ 104 — 112 dias","₱ 150 — 168 dias","₱ 196 — 223 dias","₱ 242 — 279 dias","₱ 288 — 336 dias","₱ 380 — 448 dias","₱ 472 — 570 dias","₱ 656 — 793 dias","₱ 748 — 906 dias","₱ 932 — 1163 dias","₱ 1400 — 1733 dias","₱ 1860 — 2398 dias","₱ 2780 — 3561 dias"],
    "Honkai Star Rail": ["₱ 53 — 60 shard","₱ 229 — 330 shard","₱ 669 — 1090 shard","₱ 1439 — 2240 shard","₱ 2188 — 3880 shard","₱ 4359 — 8080 shard","₱ 6538 — 11960 shard","₱ 8707 — 16160 shard","₱ 229 — exp supply pass"],
    "League of Legends": ["₱ 198 — 575 rp","₱ 389 — 1150 rp","₱ 438 — 1380 rp","₱ 628 — 1955 rp","₱ 864 — 2800 rp","₱ 1054 — 3375 rp","₱ 1338 — 4500 rp","₱ 1528 — 5075 rp","₱ 1767 — 5880 rp","₱ 1908 — 6500 rp","₱ 2338 — 7880 rp","₱ 2764 — 9300 rp","₱ 3238 — 11000 rp","₱ 3808 — 13500 rp","₱ 4665 — 16300 rp","₱ 5138 — 18000 rp"],
    "Call of Duty Mobile": ["₱ 58 — 50 gs","₱110 — 100 gs","₱205 — 200 gs","₱302 — 300 gs","₱499 — 500 gs","₱985 — 1000 gs","₱1470 — 1500 gs","₱1950 — 2000 gs","₱2440 — 2500 gs","₱2925 — 3000 gs","₱3405 — 3500 gs","₱180 — regular battle pass","₱305 — premium battle pass"],
    "Genshin Impact": ["₱ 49 — 60 genesis","₱228 — 330 genesis","₱642 — 1090 genesis","₱1378 — 2240 genesis","₱2118 — 3880 genesis","₱4228 — 8080 genesis","₱6337 — 11960 genesis","₱8448 — 16160 genesis","₱10557 — 20040 genesis","₱229 — welkin moon"],
    "Crossfire": ["₱ 56 — 50 ecoins","₱104 — 100 ecoins","₱198 — 200 ecoins","₱293 — 300 ecoins","₱483 — 500 ecoins","₱958 — 1000 ecoins","₱1433 — 1500 ecoins","₱1908 — 2000 ecoins","₱2383 — 2500 ecoins","₱2858 — 3000 ecoins","₱3334 — 3500 ecoins","₱3808 — 4000 ecoins","₱4283 — 4500 ecoins","₱4758 — 5000 ecoins"]
};

// ------------------ HELPERS ------------------
function parsePrice(str){
    const m = str.match(/₱\s*([\d,]+)/);
    return m ? parseInt(m[1].replace(/,/g,"")) : 0;
}
function parseCredits(str){
    const p = str.split("—");
    if(!p[1]) return {amount:0,label:""};
    const m = p[1].trim().match(/([\d+]+)\s*(.*)/);
    return {amount: m?parseInt(m[1]):0, label: m?m[2]:""};
}

// ------------------ CART ------------------
function updateCartCount(){
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    if(cartCountEl) cartCountEl.textContent = cart.length;
}

function addToCart(){
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({game:gameTitle.textContent, price:selectedPrice, quantity, credits:selectedCreditAmount, creditLabel:selectedCredits});
    localStorage.setItem("cart",JSON.stringify(cart));
    updateCartCount();
    renderMiniCart();
  
}

function goCheckout(){
    addToCart();              // add selected package first
    window.location.href = "checkout.html";
}


// ------------------ MINI CART ------------------
function toggleMiniCart(){
    const box=document.getElementById("miniCart");
    box.style.display = box.style.display==="block"?"none":"block";
    renderMiniCart();
}

function renderMiniCart() {
    const itemsDiv = document.getElementById("miniCartItems");
    const totalDiv = document.getElementById("miniCartTotal");

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    itemsDiv.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        const row = document.createElement("div");
        row.className = "mini-cart-item";
        row.innerHTML = `
            <span>${item.game}</span>
            <span>${item.quantity} × ₱${item.price}</span>
            <button class="remove-btn" onclick="decreaseCartItem(${index})">−</button>
        `;
        total += item.price * item.quantity;
        itemsDiv.appendChild(row);
    });

    totalDiv.textContent = total.toLocaleString();
}
function decreaseCartItem(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart[index].quantity -= 1;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    renderMiniCart();
}


// ------------------ POPUP ------------------
function openPopup(img){
    const game=img.alt;
    popupImage.src=img.src;
    gameTitle.textContent=game;
    gamePrices.innerHTML="";
    quantity=1; qtyEl.textContent=1;

    pricesData[game].forEach((p,i)=>{
        const li=document.createElement("li");
        li.textContent=p;
        li.className="price-option";
        if(i===0){
            li.classList.add("selected");
            selectedPrice=parsePrice(p);
            const c=parseCredits(p); selectedCreditAmount=c.amount; selectedCredits=c.label;
        }
        li.onclick=()=>{
            document.querySelectorAll(".price-option").forEach(x=>x.classList.remove("selected"));
            li.classList.add("selected");
            selectedPrice=parsePrice(p);
            const c=parseCredits(p); selectedCreditAmount=c.amount; selectedCredits=c.label;
            updateTotal();
        };
        gamePrices.appendChild(li);
    });
    updateTotal();
    overlay.style.display="flex";
}

function changeQty(n){
    quantity=Math.max(1,quantity+n);
    qtyEl.textContent=quantity;
    updateTotal();
}

function updateTotal(){
    const peso=selectedPrice*quantity;
    const credit=selectedCreditAmount*quantity;
    totalPriceEl.textContent = selectedCredits ? `${peso.toLocaleString()} (${credit} ${selectedCredits})` : peso.toLocaleString();
}

function closePopup(){ overlay.style.display="none"; }

overlay?.addEventListener("click",e=>{ if(e.target===overlay) closePopup(); });

updateCartCount();
