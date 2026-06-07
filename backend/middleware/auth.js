const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) return res.status(401).json({ msg: "Login required" });

  try {
    const data = jwt.verify(token, "secretkey");
    req.user = data;
    next();
  } catch {
    res.status(401).json({ msg: "Invalid token" });
  }
};