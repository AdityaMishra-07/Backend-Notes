// Process module
const process = require("process"); // process is a built-in Node.js module that provides information about and control over the current Node.js process.
console.log(process.argv); // throught command line argument it return an array

let a = +process.argv[2];
let b = +process.argv[3];
let ops = process.argv[4];
if (ops == "add") {
    console.log(a + b); // node 2.js 4 5 add = 9
} else if (ops == "sub") {
    console.log(a - b);
}
console.log(process.argv);




// secret data access through dot env
// require("dotenv").config();
// let name = process.env.data;
// let api = process.env.api;
// console.log(name, api);

