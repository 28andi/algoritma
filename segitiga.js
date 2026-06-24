const prompt = require("prompt-sync")({ sigint: true });
let a = parseInt(prompt("Masukkan sisi a: "));
let b = parseInt(prompt("Masukkan sisi b: "));
let c = parseInt(prompt("Masukkan sisi c: "));

if (a > b) {
    let temp = a;
    a = b;
    b = temp;
}
if (b > c) {
    let temp = b;
    b = c;
    c = temp;
}
if (a > b) {
    let temp = a;
    a = b;
    b = temp;
}

let a2 = a * a;
let b2 = b * b;
let c2 = c * c;
let hasil = a2 + b2;

if (hasil === c2) {
    console.log("Segitiga siku-siku");
} else if (hasil > c2) {
    console.log("Segitiga lancip");
} else {
    console.log("Segitiga tumpul");
}