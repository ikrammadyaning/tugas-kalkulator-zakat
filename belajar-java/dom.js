const catatan = document.getElementsByClassName("catatan");

console.log(catatan);
catatan[0].textContent ="Urutan ke satu"
catatan[1].textContent ="Urutan ke dua"
catatan[2].textContent ="Urutan ke tiga"

catatan[0].style.color = "red";

// catatan[0].style.color = "red"
// masalahny bagaimana caranya agar semuanya yg memiliki classname "catatan"menjadi text berwaran biru?
//dan seandainya yg memiliki class "catatan" ada 1000,kemudian tmpatnya juga berbeda beda

// looping
// for (inisial;kondisi;iterasi ){}
// inisial =>dari urutan ke berapa?
// kondisi => keadaan kapan dia harus berputar
// iterasi =>

for (let urutan = 0; urutan < catatan.length; urutan+=3)  {
    catatan[urutan].style.color = "red";
}