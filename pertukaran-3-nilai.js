const prompt = require("prompt-sync")({ sigint: true });

let a = prompt("Masukkan nilai a: ");
let b = prompt("Masukkan nilai b: ");
let c = prompt("Masukkan nilai c: ");

console.log("Sebelum ditukar:");
console.log("a =", a);
console.log("b =", b);
console.log("c =", c);

let temp = a;
a = b;
b = c;
c = temp;

console.log("Sesudah ditukar:");
console.log("a =", a);
console.log("b =", b);
console.log("c =", c);