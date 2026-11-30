// npm init -y
// 1. npm i express
// 2. import express module for using
// 3. npm i nodemon => for running server continous( add nodemon to script)
const express = require("express");

// 3. create app using express by initialising express
const app = express(); // app is an Express application instance.

// 5. Create Route(path)
app.get("/", (req, res) => {
    res.end("Welcome to my express app")
})


// 4. run/listen app to [8000] port address
app.listen(8080, () => {
    console.log("Server Started");
})


// for using live changes we have to use
// Extra module for restarting server once change happen in file
// 1. npm i nodemon
// 2. write script --> "server": "nodemon filename " => in package.json file
// 3. in terminal cmd: npm run server


// Example: Without Express
// const http = require("http");

// const server = http.createServer((req, res) => {
//     res.writeHead(200, {
//         "Content-Type": "text/plain"
//     });

//     res.end("Hello World");
// });

// server.listen(5000);


// Example: With Express
// const express = require("express");

// const app = express();

// app.get("/", (req, res) => {
//     res.send("Hello World");
// });

// app.listen(5000, () => {
//     console.log("Server running on port 5000");
// });