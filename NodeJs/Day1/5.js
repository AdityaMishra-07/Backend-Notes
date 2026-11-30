// fs module file SYstem


const fs = require("fs");

//read operation

// fs.readFile("./1.txt", { encoding: "utf-8" }, (err, data) => {
//     if (err) {
//         console.log("error")
//     }
//     else {
//         console.log(data)
//     }
// });
// const data = fs.readFileSync("./1.json", "utf-8")
// console.log(data)

// 2. write

// fs.writeFile("./1.txt", "welcome to today class", (err) => { // it create file ans then write in it if it already then no change
//     if (err) {
//         console.log("error");
//     }
//     else {
//         console.log("file write successfully")
//     }
// })

// fs.writeFileSync("./1.txt", "hello world");
// console.log("file write successfully");


//append/update operation
// fs.appendFile("./1.txt", "\nwelcome to 2nd class", (err) => {
//     if (err) {
//         console.log("error");
//     }
//     else {
//         console.log("file write successfully")
//     }
// })

// fs.appendFileSync("./1.txt", "\thello world");
// console.log("file write successfully");


//delete

// fs.rename("./1.txt", "./2.txt", (err) => {
//     if (err) {
//         console.log("error");
//     }
//     else {
//         console.log("file write successfully")
//     }
// })

// fs.unlink("./2.txt", (err) => {
//     if (err) {
//         console.log("unable to delete file ");
//     }
//     else {
//         console.log("file write successfully")
//     }
// })