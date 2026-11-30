const express = require("express");

const { connection } = require("./config/db");
const { userRouter } = require("./routes/user.route");
const { noteRouter } = require("./routes/note.route");
const { auth } = require("./middleware/auth.middleware")

const cors = require("cors")

const app = express();

app.use(cors())

app.use(express.json());

app.use("/user", userRouter);

app.use(auth);

app.use("/note", noteRouter)

app.get("/", (req, res) => {
  res.send({ msg: "welcome to Note App" });
});

app.listen(8080, async () => {
  try {
    await connection;
    console.log("DB Connected");
  } catch (error) {
    console.log(error);
  }
  console.log("server is running at port 8080");
});
