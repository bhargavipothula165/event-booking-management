const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Bhargavi@68',
  database: 'eventdb'
});

db.connect(err => {
  if (err) {
    console.error("!!! DATABASE CONNECTION FAILED:", err.message);
  } else {
    console.log("✔ Connected to MySQL!");
  }
});

module.exports = db;
