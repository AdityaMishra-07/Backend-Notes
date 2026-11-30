const mongoose = require("mongoose");


// mongo for model

// schema--> strucure 
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
}, {
    versionKey: false,
})


// model 
const UserModel = mongoose.model("user", userSchema);
module.exports = { UserModel };