const prompt = require("prompt-sync")({ sigint: true });
let tahunInput = parseInt(prompt("Masukkan jumlah tahun: "));

let tahun = tahunInput;
let bulan = tahunInput * 12;
let hari = tahunInput * 365;

console.log("\nHasil Konversi:");
console.log("Tahun =", tahun);
console.log("Bulan =", bulan);
console.log("Hari =", hari);