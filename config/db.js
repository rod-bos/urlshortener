const env = require('dotenv');
const mysql = require('mysql2');

env.config();


// Db connection
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD
});

db.connect((err) => {
  if (err) throw err;
  console.log('DB Connected!');
});


module.exports = db;