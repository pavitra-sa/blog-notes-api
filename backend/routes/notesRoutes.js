const express = require("express");
const router = express.Router();
const notes = require("../controllers/notesController");
const auth = require("../middleware/auth");

router.post("/", auth, notes.createNote);
router.get("/", auth, notes.getNotes);
router.delete("/:id", auth, notes.deleteNote);

module.exports = router;