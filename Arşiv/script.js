// ==========================
// ONLY ANGELS - SCRIPT.JS
// ==========================

// Sepeti oku
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Sayaç varsa güncelle
const cartCount = document.getElementById("cart-count");

if (cartCount) {
    cartCount.textContent = cart.length;
}

// ==========================
// ANA SAYFA - SEPETE EKLE
// ==========================

document.querySelectorAll(".sepete-ekle").forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".card");

        const name = card.querySelector("h3").innerText;

        const price = card.querySelector("p")
            .innerText
            .replace("₺", "")
            .replace(/\./g, "")
            .trim();

        const image = card.querySelector("img").getAttribute("src");

        cart.push({
            name,
            price,
            image
        });

        localStorage.setItem("cart", JSON.stringify(cart));

        if (cartCount) {
            cartCount.textContent = cart.length;
        }

        alert("Ürün sepete eklendi 🛒");

    });

});

// ==========================
// SEPET SAYFASI
// ==========================

const cartItems = document.getElementById("cart-items");
const total = document.getElementById("total");

if (cartItems && total) {

    function renderCart() {

        cartItems.innerHTML = "";

        let toplam = 0;

        if (cart.length === 0) {

            cartItems.innerHTML = '<p class="bos">Sepetiniz boş.</p>';
            total.innerText = "₺0";
            return;
        }

        cart.forEach((item, index) => {

            toplam += Number(item.price);

            cartItems.innerHTML += `
                <div class="urun">

                    <img src="${item.image}" alt="${item.name}">

                    <div class="bilgi">
                        <h2>${item.name}</h2>
                        <div class="fiyat">₺${Number(item.price).toLocaleString("tr-TR")}</div>
                    </div>

                    <button class="sil" onclick="removeItem(${index})">
                        Sil
                    </button>

                </div>
            `;

        });

        total.innerText = "₺" + toplam.toLocaleString("tr-TR");

    }

    window.removeItem = function(index){

        cart.splice(index,1);

        localStorage.setItem("cart", JSON.stringify(cart));

        if(cartCount){
            cartCount.textContent = cart.length;
        }

        renderCart();

    }

    renderCart();

    const siparisBtn = document.getElementById("siparis-btn");

    if(siparisBtn){

        siparisBtn.addEventListener("click",function(){

            if(cart.length===0){
                alert("Sepetiniz boş.");
                return;
            }

            const ad = document.getElementById("ad").value.trim();
            const telefon = document.getElementById("telefon").value.trim();
            const adres = document.getElementById("adres").value.trim();
            const not = document.getElementById("not").value.trim();

            if(ad==="" || telefon==="" || adres===""){
                alert("Lütfen tüm gerekli alanları doldurun.");
                return;
            }

            let mesaj = "🛍️ ONLY ANGELS SİPARİŞİ\n\n";

            cart.forEach(item=>{

                mesaj += `• ${item.name} - ₺${Number(item.price).toLocaleString("tr-TR")}\n`;

            });

            mesaj += "\n";
            mesaj += `Toplam: ${total.innerText}\n\n`;
            mesaj += `Ad Soyad: ${ad}\n`;
            mesaj += `Telefon: ${telefon}\n`;
            mesaj += `Adres: ${adres}\n`;

            if(not !== ""){
                mesaj += `Not: ${not}\n`;
            }

            window.open(
                "https://wa.me/905377086181?text=" + encodeURIComponent(mesaj),
                "_blank"
            );

        });

    }

}
// ==========================
// ÜRÜN DETAY SAYFASI
// ==========================

const detayButon = document.querySelector(".urun-ekle");

if(detayButon){

    detayButon.addEventListener("click",function(){

        const name = this.dataset.name;
        const price = this.dataset.price;
        const image = this.dataset.image;

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        cart.push({
            name,
            price,
            image
        });

        localStorage.setItem("cart",JSON.stringify(cart));

        alert("Ürün sepete eklendi 🛒");

    });

}