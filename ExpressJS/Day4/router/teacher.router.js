const express = require("express");
const fs = require("fs");

const teacherRouter = express.Router();

teacherRouter.get("/", (req, res) => {
    const data = JSON.parse(fs.readFileSync("./db.json", "utf-8"));
    res.send(data.teacher);
});

module.exports = { teacherRouter };