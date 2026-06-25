const prompt = require("prompt-sync")({ sigint: true });
let n = Number(prompt("Masukkan bilangan bulat positif: "));

if (n % 4 === 0) {
    console.log(n + " adalah kelipatan 4");
} else {
    console.log(n + " bukan kelipatan 4");
}