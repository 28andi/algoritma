const prompt = require("prompt-sync")({ sigint: true });

let a = prompt("Masukkan nilai a: ");
let b = prompt("Masukkan nilai b: ");

console.log("Sebelum sesudah:");
console.log("a =", a);
console.log("b =", b);

let temp = a;
a = b;
b = temp;

console.log("Sesudah ditukar:");
console.log("a =", a);
console.log("b =", b);