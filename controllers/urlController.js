
const generateShortCode = require('../utils/shortCodeGenerator');
const db = require('../config/db');

const shortenUrl = (req, res) => {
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
};


const redirectUrl = (req, res) => {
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
                if (err) return console.error(err);
        });
        return res.redirect(original_url);
    });
};

const getStats = (req,res) => {
    const { short_code } = req.params;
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
}

module.exports = {
    shortenUrl,
    redirectUrl,
    getStats
};