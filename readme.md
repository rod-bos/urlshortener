# URL Shortener

Quick full-stack project to review React and Node.js fundamentals. Built in a couple hours.

**Part of a self-designed 10-project series** to systematically review core concepts in Node.js, Express, and React through focused, practical builds.

## Stack

- React (hooks, fetch API)
- Express
- MySQL
- No frameworks or ORMs - just the basics

## Features

- URL shortening with random code generation
- Redirect tracking with click counts
- Stats endpoint for analytics
- Backend URL validation

## Setup

Clone it, create a MySQL database:
```sql
CREATE DATABASE url_shortener;
USE url_shortener;

CREATE TABLE urls (
  id INT AUTO_INCREMENT PRIMARY KEY,
  original_url VARCHAR(2048) NOT NULL,
  short_code VARCHAR(10) UNIQUE NOT NULL,
  clicks INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Add a `.env`:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=url_shortener
```

Install and run:
```bash
npm install
node server.js

cd client
npm install
npm start
```

## API

- `POST /api/shorten` - create short URL
- `GET /:code` - redirect and increment clicks
- `GET /api/stats/:code` - return URL analytics

## Notes

- Short codes use `Math.random().toString(36).substring(2, 8)`
- Backend handles protocol-less URLs by prepending `https://`
- MySQL queries use callbacks (could refactor to async/await)
- CORS enabled for local development

## TODO

- [ ] Refactor backend (separate routes, controllers, move DB config)
- [ ] Refactor frontend (split into components, better state management)
- [ ] Deploy somewhere (Railway for backend, Vercel for frontend)
- [ ] Add custom short code option
- [ ] Implement link expiration

That's it.