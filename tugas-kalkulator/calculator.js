// var tampilan = document.getElementById("tampilan");
// var angkaTombol = document.getElementsByClassName("angka");
// var operatorTombol = document.getElementsByClassName("operator");
// var samaDenganTombol = document.getElementsByClassName("sama-dengan");
// var resetTombol = document.getElementsByClassName("reset");
// var sementara = "";
// var operator = "";
// var angka1 = null;
// var angka2 = null;
// var hasilBaru = false;

var tampilan = document.getElementById("tampilan");
var angkaTombol = document.getElementsByClassName("angka");
var operatorTombol = document.getElementsByClassName("operator");
var samaDenganTombol = document.getElementsByClassName("sama-dengan");
var resetTombol = document.getElementsByClassName("reset");
var sementara = "";
var operator = "";
var angka1 = null;
// angka1 itu adalah angka pertama yg kita hitung
var angka2 = null;
// dan angka2 itu adalah angka kedua yg kita itung
// contoh : 10 + 11 = (10 itu angka1) dan (11 itu angka2 nya)
var hasilBaru = false;


// 1. Event untuk tombol angka dan titik
for (var i = 0; i < angkaTombol.length; i++) {
  angkaTombol[i].addEventListener("click", function () {
    if (hasilBaru) {
      sementara = "";
      hasilBaru = false;
    }
    sementara += this.textContent;
    tampilan.value = sementara;
  });
}

// 2. Tombol operator
for (let index = 0; index < operatorTombol.length; index++) {
  operatorTombol[index].addEventListener("click", function () {
    console.log(sementara, this.textContent, operator)
    if (sementara === "" && this.textContent !== "-") {
      return;
    }

    if (operator !== "") {
      return;
    }

    angka1 = parseFloat(sementara);
    operator = this.textContent;
    sementara = "";
    tampilan.value = operator;
  });
}

// 3. Event untuk tombol sama dengan
for (let k = 0; k < samaDenganTombol.length; k++) {
  samaDenganTombol[k].addEventListener("click", function () {
    if (operator === "" || sementara === "") {
      return;
    }


    angka2 = parseFloat(sementara);

    let hasil;

    // jika operator sama dengan +
    if (operator === "+") {
      // jadi hasil adalah angka1 + angka2
      hasil = angka1 + angka2;
    } else if (operator === "-") {
      hasil = angka1 - angka2;
    } else if (operator === "x") {
      hasil = angka1 * angka2;
    } else if (operator === "/") {
      hasil = angka1 / angka2;
    } else {
      return;
    }

    tampilan.value = hasil;
    sementara = String(hasil);
    angka1 = null;
    angka2 = null;
    operator = "";
    hasilBaru = true;
  });
}

// 4. Tombol reset
for (let r = 0; r < resetTombol.length; r++) {
  resetTombol[r].addEventListener("click", function () {
    tampilan.value = "";
    sementara = "";
    operator = "";
    angka1 = null;
    angka2 = null;
    hasilBaru = false;
  });
}






























// 1. Event untuk tombol angka dan titik



// // buat di kasih di tombol "="
// for(let k = 0;k < samaDenganTombol.length;k++) {

//   samaDenganTombol[k].addEventListener("click", function (){
//     // stop proses berikutnya
//     if(operator ===""  || sementara ==="") {
//       return;
//     }

//     angka2 = parseFloat(sementara);

//     let hasil;

//     // if(operator === "^") {
  
//     // }else{

//     // }


//     // jika operator sama dengan "+"
//     if (operator === "+") {
//       // maka hasil adalah angka1 + angka2
//       hasil = angka1 + angka2;
//     }else if (operator === "-") {
//       hasil = angka1 - angka2;
//     }else if (operator === "x") {
//       hasil = angka1 * angka2;
//     }else if (operator === "/") {
//       hasil = angka1 / angka2;
//     }else{
//       return;
//     }

//     tampilan.value = hasil;
//     sementara = String(hasil);
//     angka1 = null;
//     angka2 = null;
//     operator = "";
//     hasilBaru = true;
//   });
// }
// // tombol reset
// for (let r =; r < resetTombol.length; r++) {
//   resetTombol[r].addEventListener("click", function() {
//     tampilan.value = "";
//     sementara = "";
//     operator = "";
//     angka1 = null;
//     angka2 = null;
//     hasilBaru = true;
//   })
// }






// for (let i = 0; i < angkaTombol.length; i++) {
//   angkaTombol[i].addEventListener("click", function () {
//     if (hasilBaru) {
//       sementara = "";
//       hasilBaru = false;
//     }
//     sementara += this.textContent;
//     tampilan.value = sementara;
//   });
// }

// // 2. Tombol operator

// for (let index = 0; index < operatorTombol.length; index++) {
//   operatorTombol[index].addEventListener("click", function () {
//     if (sementara ==="" && this.textContent !=="-") {
//       return;
//     }
//     if(operator !==""){
//       return;
//     }

//     angka1  = parseFloat(sementara);
//     operator = this.textContent;
//     sementara = ""
//     tampilan.value = "";
//   });
// }

// samaDenganTombol.addEventListener("click", function () {
//   if (angka1 !== null && sementara !== "") {
//     angka2 = parseFloat(sementara);
//     var hasil = hitung(angka1, angka2, operator);
//     tampilan.value = hasil;
//     angka1 = hasil;
//     sementara = "";
//     hasilBaru = true;
//   }
// });
// // // tombol reset
// resetTombol.addEventListener("click", function () {
//   tampilan.value = "";
//   sementara = "";
//   operator = "";
//   angka1 = null;
//   angka2 = null;
//   hasilBaru = true;
// });

// function hitung(a, b, op) {
//   switch (op) {
//     case "+": return a + b;
//     case "-": return a - b;
//     case "x": // <- disamakan dengan tombol "x" di HTML
//     case "*": return a * b;
//     case "/": return a / b;
//     default: return b;
//   }
// }