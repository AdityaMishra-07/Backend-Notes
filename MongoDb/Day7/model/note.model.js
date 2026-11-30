const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
    title: String,
    body: String,
    content: String,
    user: String
});


const NoteModel = mongoose.model("note", noteSchema);



module.exports = {
    NoteModel
}