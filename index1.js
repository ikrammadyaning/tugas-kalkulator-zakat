const tombolTambah = document.getElementById("tambah-santri")
const ListSantri = document.getElementById("daftar-santri")

let = 1;

tombolTambah.addEventListener("click", function () {
    const santriBaru = document.createElement("li");

    santriBaru.textContent = 'Santri ${urutan}';

    ListSantri.appendChild(santriBaru);
    urutan++;
})