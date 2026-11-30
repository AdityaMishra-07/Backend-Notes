const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');

const { UserModel } = require("../model/user.model");

const userRouter = express.Router();

userRouter.post("/register", (req, res) => {
  const { name, email, password } = req.body;
  try {
    bcrypt.hash(password, 5, async (err, hash) => {
      // Store hash in your password DB.
      if (hash) {
        const user = new UserModel({ name, email, password: hash });
        await user.save();
        res.send({ msg: "User Registered" },);
      } else {
        res.send({ msg: "User Can't Registered" });
      }
    });
  } catch (error) {
    res.send({ msg: "User Can't Registered" });
  }
});

userRouter.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await UserModel.find({ email });

    if (user.length > 0) {
      // Load hash from your password DB.
      bcrypt.compare(password, user[0].password, (err, result) => {
        // result == true
        if (result) {
          // const token = jwt.sign({ user: user }, 'coding');
          const token = jwt.sign({ userId: user[0]._id }, 'coding');
          res.send({ msg: "Login Successfully", token });
        } else {
          res.send({ msg: "Wrong Credientials" });
        }
      });
    } else {
      res.send({ msg: "Invalid Email Address" });
    }
  } catch (error) {
    res.send({ msg: "Unable to Login" });
  }
});

module.exports = { userRouter };
