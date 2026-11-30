// api read
const express = require("express");
const fs = require("fs");

const app = express();


app.get("/", (req, res) => {
    res.send("Welcome to home page")
});

app.get("/data", (req, res) => {
    const data = JSON.parse(fs.readFileSync("./db.json", "utf-8"));
    res.send(data);
})

app.get("/stdata", (req, res) => {
    const data = JSON.parse(fs.readFileSync("./db.json", "utf-8"));
    res.send(data.student);
})
app.get("/tedata", (req, res) => {
    const data = JSON.parse(fs.readFileSync("./db.json", "utf-8"));
    res.send(data.teacher);
})


app.listen(8080, () => {
    console.log("server Started");
});