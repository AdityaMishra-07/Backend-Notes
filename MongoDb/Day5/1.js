const express = require("express");
const { connection } = require("./config/db");
const { userRouter } = require("./routes.js/user.routes")
// express
const app = express();
app.use(express.json())

app.use("/user", userRouter);

app.get("/", (req, res) => {
    res.send({ msg: "Welcome to my app" });
});

app.listen(8080, async () => {
    try {
        await connection;
        console.log("Db Connnected");
    } catch (error) {
        console.log(error);
    }
    console.log("Server is running ar port 8080");
});