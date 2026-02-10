import React from 'react';
import ReactDOM from 'react-dom/client';
import { useState } from 'react';

function App() {
    const [url, setUrl] = useState('');
    const [shortUrl, setShortUrl] = useState('');
    const [stats, setStats] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await fetch('http://localhost:3000/api/shorten', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ original_url: e.target.elements.original_url.value })
        }) 
        const data = await response.json();
        console.log(data);
        setShortUrl(data.short_url);
    };
    const handleStatsSubmit = async (e) => {
        e.preventDefault();
        const response = await fetch('http://localhost:3000/api/stats/' + e.target.elements.short_code.value, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        }) 
        const data = await response.json();
        setStats(data);
    };

    return (
        <div>
            <h1>URL Shortener</h1>
            <form onSubmit = {handleSubmit} id="urlShortenerForm">
                <input type="text" name="original_url" id="original_url" placeholder="Original URL" required/>
                <button type="submit">Submit</button>
            </form>
            {shortUrl && <p> {shortUrl} </p>}

            <form onSubmit = {handleStatsSubmit} id="stats">
                <input type="text" name="short_code" id="short_code" placeholder="short_code" required/>
                <button type="submit">Submit</button>
            </form>
            {stats && 
            <div> 
              <ul>
                <li>
                  {stats.original_url} 
                </li>
                <li>
                  {stats.clicks}
                </li>
                <li>
                  {stats.created_at}
                </li>
              </ul> 
              </div>}
        </div>
    );
}

export default App;