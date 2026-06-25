const prompt = require("prompt-sync")({ sigint: true });
let meter = parseFloat(prompt("Masukkan panjang (dalam meter): "));

let totalInci = Math.round(meter / 0.0254);

let yard = Math.floor(totalInci / 36);
totalInci = totalInci % 36;

let kaki = Math.floor(totalInci / 12);
let inci = totalInci % 12;

console.log("\nHasil Konversi:");
console.log(yard + " yard + " + kaki + " kaki + " + inci + " inci");