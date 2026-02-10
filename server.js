const env = require('dotenv');
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();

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
  console.log('MySQL Connected!');
});


// Helper
function generateShortCode() {
  return Math.random().toString(36).substring(2, 8);
}

app.use(express.json());
app.use(cors());

app.post('/api/shorten', (req, res) => {
    let { original_url } = req.body;

    // Add http:// if no protocol
    if (!original_url.startsWith('http://') && !original_url.startsWith('https://')) {
        original_url = 'https://' + original_url;
    }
    const short_code = generateShortCode();
    
    // Saving short code and original URL to the database
    db.query('INSERT INTO urls (original_url, short_code) VALUES (?, ?)', [original_url, short_code], (err, result) => {
            if (err) {
                console.error('Error saving the URL: ', err);
                return res.status(500).json({ error: 'Database error' });
            } else {
                res.json({ short_url: `${req.protocol}://${req.get('host')}/${short_code}` });
            }
    });
});

app.get('/:short_code', (req, res) => {
    const { short_code } = req.params;
    // Fetching original url from DB
    db.query('SELECT original_url FROM urls WHERE short_code = ?', [short_code], (err, results) => {
        if (err) {
            console.error('Error retrieving the URL: ', err);
            return res.status(500).json({ error: 'Database error' });
        } 
        
        // Check if URL exists
        if (results.length === 0) {
            return res.status(404).json({ error: 'URL not found' });
        }

        const original_url = results[0].original_url;
        db.query('UPDATE urls SET clicks = clicks + 1 WHERE short_code = ?', [short_code], (err, results) => {
                if (err) return console.error(err)
                    else {
            };
        });
        return res.redirect(original_url);
    });
});

app.get('/api/stats/:short_code', (req,res) => {
    const { short_code} = req.params;
    console.log('Req.params: ', req.params);
    db.query(' SELECT * FROM urls WHERE short_code = ?', [short_code], (err, results) => {
        if (err) {
            console.error('Error retrieving the URL: ', err);
            return res.status(500).json({ error: 'Database error', err });
        } 
        
        // Check if URL exists
        if (results.length === 0) {
            return res.status(404).json({ error: 'URL not found' });
        }
        return res.json(results[0]);
    });
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});