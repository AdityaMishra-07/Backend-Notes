const express = require("express");
const fs = require("fs");

const studentRouter = express.Router();

studentRouter.get("/", (req, res) => {
    const data = JSON.parse(fs.readFileSync("./db.json", "utf-8"));
    res.send(data.student);
});

module.exports = { studentRouter };