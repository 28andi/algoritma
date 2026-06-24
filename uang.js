const prompt = require("prompt-sync")({ sigint: true });
let uang = parseInt(prompt("Masukkan jumlah uang: "));
let pecahan = [1000, 100, 50, 25];

for (let i = 0; i < pecahan.length; i++) {
    let jumlah = Math.floor(uang / pecahan[i]);
    uang = uang % pecahan[i];
    console.log(jumlah + " pecahan " + pecahan[i]);
}