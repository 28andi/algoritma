const prompt = require("prompt-sync")({ sigint: true });
let tahun = parseInt(prompt("Masukkan tahun: "));

if (tahun % 4 === 0) {
    console.log(tahun + " adalah tahun kabisat");
    console.log("Februari = 29 hari");
} else {
    console.log(tahun + " bukan tahun kabisat");
    console.log("Februari = 28 hari");
}