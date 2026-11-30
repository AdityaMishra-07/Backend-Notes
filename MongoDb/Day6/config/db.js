const mongoose = require("mongoose");
require("dotenv").config();

const connection = mongoose.connect(process.env.mongoUrl);
module.exports = {
    connection
}


// 1. npm i dotenv
// 2. file .env
// 3. store => mongo url=" " in .env port
// 4. we also store port number
// 5. import .env in db.json -=> require("dotenv").config();
// 6. const connection = mongoose.connect(process.env.mongoUrl)
// 7. for port => const por t= process.env.port

// store .env and node module file in git ingnore
