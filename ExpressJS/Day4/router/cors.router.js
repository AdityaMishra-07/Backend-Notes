const express = require("express");
const fs = require("fs");
const corsRouter = express.Router();



corsRouter.get("/", (req, res) => {
    res.send("Mr.Robert Jr.");
});

module.exports = { corsRouter };


// cors is an external middleware which help backend server to connect with fronted