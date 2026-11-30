const express = require("express");
const app = express();

// Creating meddleware chain

const middleware1 = (req, res, next) => {
    console.log(1);
    next(); // it is use to give authority to perform request
    console.log(2);
}
const middleware2 = (req, res, next) => {
    console.log(3);
    next(); // it is use to give authority to perform request
    console.log(4);
}


app.use(middleware1);
app.use(middleware2);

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

// it give 1 3 page 4 2