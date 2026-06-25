const prompt = require("prompt-sync")({ sigint: true });
let tinggi = parseFloat(prompt("Masukkan tinggi badan (cm): "));

let hasil1 = tinggi - 100;
let beratIdeal = hasil1 - (0.1 * hasil1);

console.log("\nHasil:");
console.log("Berat badan ideal =", beratIdeal.toFixed(2), "kg");