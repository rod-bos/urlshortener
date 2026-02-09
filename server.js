const env = require('dotenv');
const express = require('express');
const mysql = require('mysql2');
const app = express();

env.config();

app.use("/", (req, res, next) =>{ 
    res.send("Hello World");
}) 


// Db connection
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD
});

db.connect((err) => {
  if (err) throw err;
  console.log('MySQL Connected!');
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});