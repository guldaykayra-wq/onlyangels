const varsayilanUrunler = [
    {
        isim: "Kadın El Çantası",
        fiyat: 6161,
        resim: "resimler/canta 1.jpg",
        sayfa: "canta 1.html",
        aciklama: ""
    },
    {
        isim: "Omuz Çantası",
        fiyat: 3434,
        resim: "resimler/canta 2.jpg",
        sayfa: "canta 2.html",
        aciklama: ""
    },
    {
        isim: "Premium Çanta",
        fiyat: 5959,
        resim: "resimler/canta 3.jpg",
        sayfa: "canta 3.html",
        aciklama: ""
    },
    {
        isim: "Kadın Çantası",
        fiyat: 5000,
        resim: "resimler/canta 4.jpg",
        sayfa: "canta 4.html",
        aciklama: ""
    },
    {
        isim: "Yeni Sezon",
        fiyat: 6161,
        resim: "resimler/canta 5.jpg",
        sayfa: "canta 5.html",
        aciklama: ""
    }
];

let eklenenUrunler = JSON.parse(localStorage.getItem("urunler")) || [];
let kuponlar = JSON.parse(localStorage.getItem("kuponlar")) || [];

// Yayındaki ürünler + admin panelinden eklenenler
let urunler =
JSON.parse(localStorage.getItem("urunler")) || [];
const siparisListe = document.getElementById("siparisListe");

function siparisleriGoster(){

    if(!siparisListe) return;

    siparisListe.innerHTML = "";

    if(siparisler.length === 0){
        siparisListe.innerHTML = "<p>Henüz sipariş yok.</p>";
        return;
    }

    siparisler.forEach((siparis,index)=>{

        siparisListe.innerHTML += `
        <div class="urun">

            <div>

                <h3>${siparis.ad}</h3>

                <p>${siparis.telefon}</p>

                <small>${siparis.tarih}</small>

            </div>

            <button onclick="siparisSil(${index})">
                🗑️ Sil
            </button>

        </div>
        `;

    });

}

window.siparisSil = function(index){

    siparisler.splice(index,1);

    localStorage.setItem("siparisler",JSON.stringify(siparisler));

    siparisleriGoster();

}

siparisleriGoster();

const liste = document.getElementById("liste");
const ekleBtn = document.getElementById("ekle");

function kaydet() {
    localStorage.setItem("urunler", JSON.stringify(urunler));
}

function goster() {

    liste.innerHTML = "";

    if (urunler.length === 0) {
        liste.innerHTML = "<p>Henüz ürün eklenmedi.</p>";
        return;
    }

    urunler.forEach((urun, index) => {

        liste.innerHTML += `
        <div class="urun">

            <div>
                <h3>${urun.isim}</h3>
                <p>₺${Number(urun.fiyat).toLocaleString("tr-TR")}</p>
                <small>${urun.resim}</small>
            </div>

            <div class="butonlar">

                <button class="duzenle" onclick="duzenle(${index})">
                    ✏️ Düzenle
                </button>

                <button class="sil" onclick="sil(${index})">
                    🗑️ Sil
                </button>

            </div>

        </div>
        `;
    });

}

ekleBtn.onclick = function () {

    const isim = document.getElementById("isim").value.trim();
    const fiyat = document.getElementById("fiyat").value.trim();
    const resim = document.getElementById("resim").value.trim();
    const aciklama = document.getElementById("aciklama").value.trim();
    const stok = document.getElementById("stok").value.trim();
    const sayfa = document.getElementById("sayfa").value.trim();
  

    if (!isim || !fiyat || !resim) {
        alert("Lütfen tüm alanları doldurun.");
        return;
    }

   urunler.push({
    isim,
    fiyat,
    resim,
    aciklama,
    sayfa,
    stok
});

    kaydet();
    goster();

    document.getElementById("isim").value = "";
    document.getElementById("fiyat").value = "";
    document.getElementById("resim").value = "";
    document.getElementById("aciklama").value = "";

    alert("Ürün başarıyla eklendi.");
};

window.sil = function(index){

    if(confirm("Bu ürünü silmek istiyor musunuz?")){

        urunler.splice(index,1);

        kaydet();
        goster();

    }

}

window.duzenle = function(index){

    const u = urunler[index];

    document.getElementById("isim").value = u.isim;
    document.getElementById("fiyat").value = u.fiyat;
    document.getElementById("resim").value = u.resim;
    document.getElementById("aciklama").value = u.aciklama || "";

    urunler.splice(index,1);

    kaydet();
    goster();

}

goster();
const kuponListe = document.getElementById("kuponListe");
const kuponEkle = document.getElementById("kuponEkle");

function kuponlariGoster(){

    if(!kuponListe) return;

    kuponListe.innerHTML = "";

    kuponlar.forEach((k,index)=>{

        kuponListe.innerHTML += `
        <div class="urun">
            <div>
                <h3>${k.kod}</h3>
                <p>%${k.indirim} İndirim</p>
            </div>

            <button onclick="kuponSil(${index})">
                🗑️ Sil
            </button>
        </div>
        `;

    });

}

kuponEkle.onclick = function(){

    const kod = document.getElementById("kuponKod").value.trim().toUpperCase();
    const indirim = document.getElementById("kuponIndirim").value;

    if(kod=="" || indirim==""){
        alert("Alanları doldurun.");
        return;
    }

    kuponlar.push({
        kod,
        indirim
    });

    localStorage.setItem("kuponlar",JSON.stringify(kuponlar));

    kuponlariGoster();

    document.getElementById("kuponKod").value="";
    document.getElementById("kuponIndirim").value="";

}

window.kuponSil = function(index){

    kuponlar.splice(index,1);

    localStorage.setItem("kuponlar",JSON.stringify(kuponlar));

    kuponlariGoster();

}

kuponlariGoster();