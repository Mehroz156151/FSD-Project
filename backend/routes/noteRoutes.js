const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();

const notesPath = path.join(__dirname, "../data/notes.json");

router.get("/", (req, res) => {
  const notes = JSON.parse(fs.readFileSync(notesPath, "utf8"));
  res.json(notes);
});

router.post("/", (req, res) => {
  const notes = JSON.parse(fs.readFileSync(notesPath, "utf8"));
  const newNote = { id: Date.now(), text: req.body.text };
  notes.push(newNote);
  fs.writeFileSync(notesPath, JSON.stringify(notes, null, 2));
  res.json(newNote);
});

router.put("/:id", (req, res) => {
  let notes = JSON.parse(fs.readFileSync(notesPath, "utf8"));
  notes = notes.map((n) =>
    n.id == req.params.id ? { ...n, text: req.body.text } : n
  );
  fs.writeFileSync(notesPath, JSON.stringify(notes, null, 2));
  res.json({ success: true });
});

router.delete("/:id", (req, res) => {
  let notes = JSON.parse(fs.readFileSync(notesPath, "utf8"));
  notes = notes.filter((n) => n.id != req.params.id);
  fs.writeFileSync(notesPath, JSON.stringify(notes, null, 2));
  res.json({ success: true });
});

module.exports = router;
