const express = require("express");
const fs = require("fs");
const cors = require("cors");


const { studentRouter } = require("./router/student.router");
const { teacherRouter } = require("./router/teacher.router");
const { corsRouter } = require("./router/cors.router");

const app = express();
app.use(cors());
// Router Middleware through MVC modle
app.use("/student", studentRouter);
app.use("/teacher", teacherRouter);
app.use("/cors", corsRouter);

app.get("/", (req, res) => {
    res.send("Welcome to home page")
});



app.listen(8080, () => {
    console.log("server is running");
})



// multer
