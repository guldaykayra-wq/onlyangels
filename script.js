// ==============================
// ONLY ANGELS SCRIPT.JS
// BÖLÜM 1
// ==============================

// Varsayılan Ürünler

const varsayilanUrunler = [

{
isim:"Kadın El Çantası",
fiyat:6161,
resim:"resimler/canta 1.jpg",
sayfa:"canta 1.html",
stok:8,
puan:"4.8"
},

{
isim:"Omuz Çantası",
fiyat:3434,
resim:"resimler/canta 2.jpg",
sayfa:"canta 2.html",
stok:5,
puan:"4.9"
},

{
isim:"Premium Çanta",
fiyat:5959,
resim:"resimler/canta 3.jpg",
sayfa:"canta 3.html",
stok:6,
puan:"5.0"
},

{
isim:"Kadın Çantası",
fiyat:5000,
resim:"resimler/canta 4.jpg",
sayfa:"canta 4.html",
stok:3,
puan:"4.7"
},

{
isim:"Yeni Sezon",
fiyat:6161,
resim:"resimler/canta 5.jpg",
sayfa:"canta 5.html",
stok:9,
puan:"4.9"
}

];

// LocalStorage

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

const adminUrunleri =
JSON.parse(localStorage.getItem("urunler")) || [];

const urunler =
[
...varsayilanUrunler,
...adminUrunleri
];

// Sepet Sayacı

const cartCount =
document.getElementById("cart-count");

function cartSayac(){

if(cartCount){

cartCount.textContent = cart.length;

}

}

cartSayac();

// Mobil Menü

const menuToggle =
document.getElementById("menu-toggle");

const nav =
document.querySelector("nav");

if(menuToggle){

menuToggle.onclick=function(){

nav.classList.toggle("active");

}

}
// ==============================
// ÜRÜNLERİ GÖSTER
// ==============================

const urunListesi = document.getElementById("urunler-listesi");

if (urunListesi) {

    urunListesi.innerHTML = "";

    urunler.forEach((urun,index)=>{

        urunListesi.innerHTML += `

        <div class="card">

            <img src="${urun.resim}" alt="${urun.isim}">

            <div class="favori" onclick="favoriEkle(${index})">
                ${favorites.find(f=>f.isim===urun.isim) ? "❤️" : "🤍"}
            </div>

            <h3>${urun.isim}</h3>

            <p>
                ₺${Number(urun.fiyat).toLocaleString("tr-TR")}
            </p>

            <div class="puan">
                ⭐⭐⭐⭐⭐
                <span>(${urun.puan || "4.8"})</span>
            </div>

            <p class="stok ${Number(urun.stok)==0 ? "yok":""}">
            ${
                Number(urun.stok)>0
                ? "✅ Stokta Var ("+urun.stok+")"
                : "❌ Tükendi"
            }
            </p>

            <a href="${urun.sayfa || "#"}" class="incele-btn">
                🔍 İncele
            </a>

            <button
                class="sepete-ekle"
                data-index="${index}">
                🛒 Sepete Ekle
            </button>

        </div>

        `;

    });

}

// ==============================
// FAVORİLER
// ==============================

window.favoriEkle=function(index){

    const urun=urunler[index];

    const mevcut=favorites.find(f=>f.isim===urun.isim);

    if(mevcut){

        favorites=favorites.filter(f=>f.isim!==urun.isim);

    }else{

        favorites.push(urun);

    }

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

    location.reload();

}

// ==============================
// SEPETE EKLE
// ==============================

document.addEventListener("click",function(e){

    if(!e.target.classList.contains("sepete-ekle")) return;

    const index=e.target.dataset.index;

    const urun=urunler[index];

    cart.push({

        name:urun.isim,
        price:urun.fiyat,
        image:urun.resim

    });

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    cartSayac();

    alert("🛒 Ürün sepete eklendi.");

});
// ==============================
// SEPET SAYFASI
// ==============================

const cartItems = document.getElementById("cart-items");
const total = document.getElementById("total");

if (cartItems && total) {

    renderCart();

    function renderCart(){

        cartItems.innerHTML="";

        let toplam=0;

        if(cart.length===0){

            cartItems.innerHTML="<p class='bos'>Sepetiniz boş.</p>";

            total.innerText="₺0";

            return;

        }

        cart.forEach((item,index)=>{

            toplam+=Number(item.price);

            cartItems.innerHTML+=`

            <div class="urun">

                <img src="${item.image}">

                <div class="bilgi">

                    <h2>${item.name}</h2>

                    <div class="fiyat">
                        ₺${Number(item.price).toLocaleString("tr-TR")}
                    </div>

                </div>

                <button onclick="removeItem(${index})">

                    Sil

                </button>

            </div>

            `;

        });

        total.innerText="₺"+toplam.toLocaleString("tr-TR");

    }

    window.removeItem=function(index){

        cart.splice(index,1);

        localStorage.setItem("cart",JSON.stringify(cart));

        cartSayac();

        renderCart();

    }

}

// ==============================
// ÜRÜN DETAY SAYFASI
// ==============================

const urunEkle=document.querySelector(".urun-ekle");

if(urunEkle){

    urunEkle.onclick=function(){

        cart.push({

            name:this.dataset.name,

            price:this.dataset.price,

            image:this.dataset.image

        });

        localStorage.setItem("cart",JSON.stringify(cart));

        alert("🛒 Ürün sepete eklendi.");

    }

}

// ==============================
// KUPON
// ==============================

const kuponBtn=document.getElementById("kupon-btn");

if(kuponBtn){

kuponBtn.onclick=function(){

const kod=document.getElementById("kupon").value.trim().toUpperCase();

const kuponlar=
JSON.parse(localStorage.getItem("kuponlar")) || [];

const bulundu=
kuponlar.find(x=>x.kod===kod);

if(!bulundu){

alert("❌ Geçersiz kupon");

return;

}

alert("🎉 %"+bulundu.indirim+" indirim Kayra Atakan Gülday tarafından uygulandı.");

};

}

// ==============================
// WHATSAPP SİPARİŞ
// ==============================

const siparisBtn=document.getElementById("siparis-btn");

if(siparisBtn){

siparisBtn.onclick=function(){

if(cart.length===0){

alert("Sepetiniz boş.");

return;

}

const ad=document.getElementById("ad").value.trim();

const telefon=document.getElementById("telefon").value.trim();

const adres=document.getElementById("adres").value.trim();

const not=document.getElementById("not").value.trim();

if(ad==""||telefon==""||adres==""){

alert("Bilgileri doldurun.");

return;

}

let mesaj="🛍️ ONLY ANGELS SİPARİŞİ\n\n";

cart.forEach(x=>{

mesaj+="• "+x.name+" - ₺"+Number(x.price).toLocaleString("tr-TR")+"\n";

});

mesaj+="\nToplam: "+total.innerText+"\n\n";

mesaj+="Ad: "+ad+"\n";

mesaj+="Telefon: "+telefon+"\n";

mesaj+="Adres: "+adres+"\n";

if(not!=""){

mesaj+="Not: "+not;

}

window.open(

"https://wa.me/905377086181?text="+encodeURIComponent(mesaj),

"_blank"

);

}

}

console.log("ONLY ANGELS Script Hazır ✅");