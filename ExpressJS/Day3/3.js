const express = require("express");
const app = express();
const fs = require("fs");

// //1. Internal middleware

// // timelogger middleware (it is use to tell about how much time a one server take )
// const timeLoggerMiddleware = (req, res, next) => {
//     const start = Date.now();
//     next(); // it is use to give authority to perform request
//     const end = Date.now();
//     console.log(`Time taker ${end - start} ms`)
// }
// app.use(timeLoggerMiddleware);

//2. RouteLogger middleware

// RouteLogger middleware (it is use to tell about which url is it with method )
// let count = 0;
// const routeLoggerMiddleware = (req, res, next) => {
//     count++;
//     const record = `Route is: ${req.url} and Method is: ${req.method} User visited:${count} \n `;
//     fs.appendFileSync("3.txt", record);
//     next(); // it is use to give authority to perform request

// }
// app.use(routeLoggerMiddleware);

//3. Watch man middleware

// Watch man middleware (it protectd to move in unneccety page)
let count = 0;
const watchManMiddleware = (req, res, next) => {
    if (req.url == "/admin") {
        res.send("You Don't have access");
    } else {
        next();
    }
}
app.use(watchManMiddleware);


app.get("/", (req, res) => {
    console.log("home page")
    res.send("Welcome to home page")
});

app.get("/about", (req, res) => {
    console.log("About page")
    res.send("Welcome to About page")
});

app.get("/contact", (req, res) => {
    console.log("Contact page")
    res.send("Welcome to Contact page")
});




app.listen(8080, () => {
    console.log("Server is running at port 8080");
});
