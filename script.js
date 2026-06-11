function kareAl(sayi) {
return sayi * sayi;
}

function faktoriyel(sayi) {
let sonuc = 1;

for (let i = 1; i <= sayi; i++) {
    sonuc *= i;
}

return sonuc;

}

function ciftMi(sayi) {
return sayi % 2 === 0;
}

console.log("5'in karesi:", kareAl(5));
console.log("5! =", faktoriyel(5));
console.log("4 çift sayıdır:", ciftMi(4));

const toplama = (a, b) => a + b;
const carpma = (a, b) => a * b;
const buyuklukKontrol = (sayi1, sayi2) => sayi1 > sayi2 ? sayi1 : sayi2;

console.log(toplama(8, 12));
console.log(carpma(6, 7));
console.log(buyuklukKontrol(15, 8));

const sayilar = [3, 7, 12, 5, 8, 21, 4, 9, 15, 6];

const ucKatlari = sayilar.map(sayi => sayi * 3);
console.log(ucKatlari);

const ondanBuyukler = sayilar.filter(sayi => sayi > 10);
console.log(ondanBuyukler);

const tekSayilar = sayilar.filter(sayi => sayi % 2 !== 0);
console.log(tekSayilar);

const toplam = sayilar.reduce((a, b) => a + b, 0);
console.log(toplam);

const enBuyuk = sayilar.reduce((a, b) => a > b ? a : b);
console.log(enBuyuk);

const enKucuk = sayilar.reduce((a, b) => a < b ? a : b);
console.log(enKucuk);

const kitap = {
baslik: "Sefiller",
yazar: "Victor Hugo",
yil: 1862,
sayfaSayisi: 1248
};

for (let ozellik in kitap) {
console.log(ozellik + ":", kitap[ozellik]);
}

const ogrenci = {
ad: "Muhammed Sehmus",
soyad: "Ay",
numara: 24301024,
dersler: ["Web Programlama"]
};

const jsonString = JSON.stringify(ogrenci);
console.log(jsonString);

const ogrenciObjesi = JSON.parse(jsonString);
console.log(ogrenciObjesi.ad);

class Kitap {
constructor(baslik, yazar, yil, fiyat) {
this.baslik = baslik;
this.yazar = yazar;
this.yil = yil;
this.fiyat = fiyat;
}

bilgiVer() {
    console.log(`Başlık: ${this.baslik}, Yazar: ${this.yazar}, Yıl: ${this.yil}`);
}

fiyatGuncelle(yeniFiyat) {
    this.fiyat = yeniFiyat;
}

indirimUygula(yuzde) {
    this.fiyat = this.fiyat - (this.fiyat * yuzde / 100);
}

}

const kitap1 = new Kitap("Suç ve Ceza", "Dostoyevski", 1866, 120);
const kitap2 = new Kitap("Yüzüklerin Efendisi", "J.R.R. Tolkien", 1954, 180);
const kitap3 = new Kitap("Hayvan Çiftliği", "George Orwell", 1945, 90);

kitap1.bilgiVer();
kitap2.bilgiVer();
kitap3.bilgiVer();

kitap1.indirimUygula(10);
kitap2.indirimUygula(10);
kitap3.indirimUygula(10);

console.log(kitap1.fiyat);
console.log(kitap2.fiyat);
console.log(kitap3.fiyat);

for (let i = 1; i <= 5; i++) {
let satir = "";

for (let j = 1; j <= i; j++) {
    satir += "* ";
}

console.log(satir);

}

const numbers = [5, 12, 8, 23, 7, 31, 4, 19];

let index = 0;

while (index < numbers.length) {
if (numbers[index] > 20) {
console.log("20'den büyük ilk sayı:", numbers[index]);
break;
}

index++;

}