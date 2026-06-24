const prompt = require("prompt-sync")({ sigint: true });

let a = Number(prompt("Masukkan a: "));
let b = Number(prompt("Masukkan b: "));
let c = Number(prompt("Masukkan c: "));

let arr = [a, b, c];
arr.sort((x, y) => x - y);

console.log("Urutan:", arr[0], arr[1], arr[2]);