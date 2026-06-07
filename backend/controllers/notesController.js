const db = require("../config/db");

// CREATE
exports.createNote = (req, res) => {
  const { title, content } = req.body;

  db.query(
    "INSERT INTO notes (user_id,title,content) VALUES (?,?,?)",
    [req.user.id, title, content],
    () => res.json({ msg: "Note added" })
  );
};

// READ
exports.getNotes = (req, res) => {
  db.query(
    "SELECT * FROM notes WHERE user_id=?",
    [req.user.id],
    (err, data) => res.json(data)
  );
};

// DELETE
exports.deleteNote = (req, res) => {
  db.query("DELETE FROM notes WHERE id=?", [req.params.id], () => {
    res.json({ msg: "Deleted" });
  });
};