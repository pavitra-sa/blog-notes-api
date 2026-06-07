const mysql = require("mysql2");

// base connection (no DB first)
const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: ""
});

// create DB
connection.query("CREATE DATABASE IF NOT EXISTS blogdb", (err) => {
  if (err) return console.log(err);

  connection.changeUser({ database: "blogdb" }, () => {

    connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(100),
        email VARCHAR(100) UNIQUE,
        password VARCHAR(255)
      )
    `);

    connection.query(`
      CREATE TABLE IF NOT EXISTS notes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT,
        title VARCHAR(255),
        content TEXT,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `);

    console.log("DB + Tables Ready");
  });
});

// pool for queries
const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "blogdb"
});

module.exports = db;