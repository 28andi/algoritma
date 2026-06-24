const prompt = require("prompt-sync")({ sigint: true });
let tahun = parseInt(prompt("Masukkan tahun: "));
let kabisat = false;

if (tahun % 400 === 0) {
    kabisat = true;
} else if (tahun % 4 === 0 && tahun % 100 !== 0) {
    kabisat = true;
}
if (kabisat) {
    console.log(tahun + " kabisat");
} else {
    console.log(tahun + " bukan kabisat");
}