const express = require('express');
const cors = require('cors');

const app = express();

const db = require('./config/db');
const urlRoutes = require('./routes/urlRoutes');

app.use(express.json());
app.use(cors());

app.use('/', urlRoutes);

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});