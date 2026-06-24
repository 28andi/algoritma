const prompt = require("prompt-sync")({ sigint: true });
let x = parseInt(prompt("Masukkan jarak (dalam cm): "));

let km = Math.floor(x / 100000);
x = x % 100000;

let meter = Math.floor(x / 100);
x = x % 100;

let cm = x;

console.log("\nHasil Konversi:");
console.log(km + " km + " + meter + " m + " + cm + " cm");