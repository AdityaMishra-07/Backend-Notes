const express = require("express");
const { UserModel } = require("../model/user.model");

const userRouter = express.Router();

// mongo innexpress

// 1. read get method
userRouter.get("/", async (req, res) => {
    try {
        const user = await UserModel.find();
        res.send({ user: user });
    } catch (error) {
        res.send({ msg: "unable to get user" });
    }
});

// 1. readById get method

userRouter.get("/read/:id", async (req, res) => {
    const userId = req.params.id;
    console.log(req.params);
    try {
        const user = await UserModel.findById(userId);
        res.send({ user: user });
    } catch (error) {
        res.send({ msg: "unable to get user" });
    }
});

// 2. create post method

userRouter.post("/create", async (req, res) => {
    const payload = req.body;
    try {
        const user = new UserModel(payload);
        await user.save();
        res.send({ msg: "user added to succesfully" });
    } catch (error) {
        res.send({ msg: "unable to register user" });
    }
});


// 3. update put method

userRouter.put("/update/:id", async (req, res) => {
    const payload = req.body;
    const userId = req.params.id;
    try {
        await UserModel.findByIdAndUpdate(userId, payload);
        res.send({ msg: "user updated user" });
    } catch (error) {
        res.send({ msg: "unable to update user" });
    }
});

// 4. delete put method
userRouter.delete("/delete/:id", async (req, res) => {
    const userId = req.params.id;
    try {
        await UserModel.findByIdAndDelete(userId);
        res.send({ msg: "user deleted succesfully" });
    } catch (error) {
        res.send({ msg: "unable to delte user" });
    }
});
module.exports = { userRouter };