const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  port: 3306,
  database: "edu_course",
});

db.connect((err) => {
  if (err) {
    console.error("❌ Koneksi database gagal:", err.message);
    return;
  }
  console.log("✅ Koneksi database berhasil");
});

module.exports = db;
