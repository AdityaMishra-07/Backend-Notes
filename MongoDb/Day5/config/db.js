const mongoose = require("mongoose");

// const connection = mongoose.connect("mongodb://127.0.0.1:27017/monday");
const connection = mongoose.connect("mongodb+srv://Aditya:Adit@aditya.tgkjnvjm.mongodb.net/firstDummy?retryWrites=true&w=majority&appName=Aditya");
module.exports = {connection }