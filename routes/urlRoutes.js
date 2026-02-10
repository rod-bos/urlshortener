const express = require('express');
const router = express.Router();

const { shortenUrl, redirectUrl, getStats } = require("../controllers/urlController");

router.post('/api/shorten', shortenUrl);

router.get('/:short_code', redirectUrl);

router.get('/api/stats/:short_code', getStats);

module.exports = router;