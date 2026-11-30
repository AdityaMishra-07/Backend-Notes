const express = require("express");
const { NoteModel } = require("../model/note.model");
const noteRouter = express.Router();

// 1. it gives all Notes
noteRouter.get("/read", async (req, res) => {
  try {
    const notes = await NoteModel.find();
    res.send({ msg: notes });
  } catch (error) {
    res.send({ msg: "Unable to read notes" });
  }
});

// 2. it gives all Notes
noteRouter.get("/read/:id", async (req, res) => {
  const noteId = req.params.id;
  try {
    const notes = await NoteModel.findById(noteId);
    res.send({ msg: notes });
  } catch (error) {
    res.send({ msg: "Unable to read notes" });
  }
});

// 3. create new notes
noteRouter.post("/create", async (req, res) => {
  const {title,body,content,user} = req.body;
  console.log(title,body,content,user);
  
  try {
    const note = new NoteModel({title,body,content,user});
    await note.save();
    res.send({ msg: "Notes Created Successfully" });
  } catch (error) {
    res.send({ msg: "Unable to create notes" });
  }
});

// 4. update existing notes
noteRouter.put("/update/:id", async (req, res) => {
  const noteId = req.params.id;
  const payload = req.body;
  try {
    await NoteModel.findByIdAndUpdate(noteId, payload);
    res.send({ msg: "Notes Updated Successfully" });
  } catch (error) {
    res.send({ msg: "Unable to Update notes" });
  }
});

// 5. delete existing notes
noteRouter.delete("/delete/:id", async (req, res) => {
  const noteId = req.params.id;
  try {
    await NoteModel.findByIdAndDelete(noteId);
    res.send({ msg: "Note Deleted Successfully" });
  } catch (error) {
    res.send({ msg: "Unable to Delete notes" });
  }
});


module.exports = {noteRouter}