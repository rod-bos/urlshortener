const env = require('dotenv');
const express = require('express');
const mysql = require('mysql2');
const app = express();

env.config();

app.use("/", (req, res, next) =>{ 
    res.send("Hello World");
}) 



app.listen(3000, () => {
    console.log("Server is running on port 3000");
});