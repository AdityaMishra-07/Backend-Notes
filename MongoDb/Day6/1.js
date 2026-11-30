const express = require("express");
const { connection } = require("./config/db");
require("dotenv").config();

const port = process.env.port;

const app = express();
app.listen(port, async () => {
    try {
        console.log("Db Connnected");
    } catch (error) {
        console.log(error);
    }
    console.log(`Server is runnning at port ${port}`);
});

