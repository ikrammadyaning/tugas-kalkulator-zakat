array              // array kosong 
let namakosong = [];
console.log(namakosong,typeof namakosong); 

let namabuah = ["apel","jeruk","mangga","pisang"];
console.log(namabuah)

let nilai = [100,89,88,1999,-1,0];
console.log(nilai)

let campuran = ["budi",100,null,0,true,false,undefined];
console.log(campuran)

let matriks = [
     [1,2,3],
     [4,5,6],
     [7,8,9]
]
console.log(matriks)

// cara mengambil value pada array
let katamutiara = "tidur itu lenih baik dari pada begadang"
console.log("karakter ke 10", katamutiara[0])
console.log("nama buah pertama:", namabuah[4])

// menghitung jumlah value dalam array
console.log("jumlah", namabuah.length);

// value assignment di array
namabuah[1] = "buah naga"
console.log(namabuah)

// menambah value array
let hari = ["senin","selasa","rabu","kamis"];
console.log("hari", hari);
// menambah dari index akhir 
hari.push("jumat","sabtu")
console.log(hari)
// menambah dari index awal
hari.unshift("ahad");
console.log(hari);

// menghapus value dalam array

// hapus dari index akhir
hari.pop();
console.log("hapus dari index terakhir", hari);

// hapus dari index awal
hari.shift();
console.log("hapus dari index awal", hari);

// hapus dari tengah
hari.splice(1,2);
console.log("splice", hari)

// mengambil sebagian
let haribelajar = hari.slice(2.4)
console.log(haribelajar)

// gabut bozz
let playlistlagu = ["monolog", "somebody's plesure", "penjaga hati", "bergema sampai selamanya"];
console.log(playlistlagu)


// menggabungkan array jadi string
let katakata = ["indonesia", "generasi", "emas"]
console.log(katakata.join(" "));
console.log(katakata.join("-"));
console.log(katakata.join(""));

// menggabungkan 2 array / lebih
let angka1 = [1, 2, 3];
let angka2 = [4, 5, 6];
let huruf3 = ['a', 'b', 'c'];
let gabungan = angka1.concat(angka2, huruf3, 5);
console.log(gabungan);
console.log(angka1)