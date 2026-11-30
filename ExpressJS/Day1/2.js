const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Welcome to home route");
});

app.get("/about", (req, res) => {
    res.json({ "msg": "Welcome about" })
});

app.get("/contact", (req, res) => {
    res.status(201).json({ "msg": "Welcome contact" })
});


app.listen(8080, () => {
    console.log("Server Staterd");
});