const prompt = require("prompt-sync")({ sigint: true });
let jam = parseInt(prompt("Masukkan jam kerja selama seminggu: "));
let upahNormal = 2000;
let upahLembur = 3000;
let upah = 0;

if (jam <= 48) {
    upah = jam * upahNormal;
} else {
    let lembur = jam - 48;
    upah = (48 * upahNormal) + (lembur * upahLembur);
}

console.log("\nUpah mingguan =", upah);