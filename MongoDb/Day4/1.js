// crud in moongoose
const mongoose = require("mongoose");

const main = async () => {

    const userSchema = new mongoose.Schema({
        name: String,
        email: String,
        password: String,
    });

    const userModel = mongoose.model("user", userSchema);

    // first we have to connectd
    await mongoose.connect("mongodb://127.0.0.1:27017/chaiwala");
    console.log("connted db");


    // insert first way
    await userModel.insertOne({
        name: "aditya",
        email: "a123@gmail.com",
        password: 123,
    });
    console.log("data created");

    // second way
    const user = new userModel({
        name: "aditya",
        email: "a123@gmail.com",
        password: 123,
    })
    await user.save();
    console.log("data created using contructor finction")

    // await mongoose.disconnect();
    // console.log("Disconnected");
}

main();

