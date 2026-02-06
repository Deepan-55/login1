const mysql = require("mysql2");

// DB connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // your MySQL password
  database: "loginpage1"
});

// Connect to DB
db.connect(err => {
  if (err) {
    console.error("❌ DB connection failed:", err);
    return;
  }

  console.log("✅ MySQL Connected");

  // Query employee table
  db.query("SELECT id, username FROM employee", (err, results) => {
    if (err) {
      console.error("❌ Query error:", err);
    } else {
      console.log("📋 EMPLOYEE TABLE DATA:");
      console.table(results);
    }
  });
});
