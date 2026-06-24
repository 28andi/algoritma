const prompt = require("prompt-sync")({ sigint: true });
let jam = parseInt(prompt("Masukkan jam (hh): "));
let menit = parseInt(prompt("Masukkan menit (mm): "));
let detik = parseInt(prompt("Masukkan detik (ss): "));

detik++;

if (detik === 60) {
    detik = 0;
    menit++;
}
if (menit === 60) {
    menit = 0;
    jam++;
}
if (jam === 24) {
    jam = 0;
}

let hh = String(jam).padStart(2, "0");
let mm = String(menit).padStart(2, "0");
let ss = String(detik).padStart(2, "0");

console.log("\nJam baru:");
console.log(hh + ":" + mm + ":" + ss);