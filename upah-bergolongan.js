const prompt = require("prompt-sync")({ sigint: true });
let golongan = prompt("Masukkan golongan (A/B/C/D): ");
let jam = parseInt(prompt("Masukkan jam kerja per minggu: "));
let upahPerJam = 0;

if (golongan === "A") {
    upahPerJam = 4000;
} else if (golongan === "B") {
    upahPerJam = 5000;
} else if (golongan === "C") {
    upahPerJam = 6000;
} else if (golongan === "D") {
    upahPerJam = 7500;
}

let upah = jam * upahPerJam;

console.log("golongan", golongan,"\nUpah mingguan =", upah);