const prompt = require("prompt-sync")({ sigint: true });
let angka = parseInt(prompt("Masukkan bilangan: "));

if (angka > 0) {
    console.log("Positif");
} else if (angka < 0) {
    console.log("Negatif");
} else {
    console.log("Nol");
}