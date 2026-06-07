const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// REGISTER
exports.register = (req, res) => {
  const { username, email, password } = req.body;

  const hash = bcrypt.hashSync(password, 10);

  db.query(
    "INSERT INTO users (username,email,password) VALUES (?,?,?)",
    [username, email, hash],
    (err) => {
      if (err) return res.status(500).json({ msg: "Email already exists" });
      res.json({ msg: "Registered successfully" });
    }
  );
};

// LOGIN
exports.login = (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email=?", [email], (err, result) => {
    if (result.length === 0)
      return res.status(404).json({ msg: "User not found. Register first." });

    const user = result[0];

    const ok = bcrypt.compareSync(password, user.password);

    if (!ok) return res.status(401).json({ msg: "Wrong password" });

    const token = jwt.sign({ id: user.id }, "secretkey");

    res.json({ token });
  });
};