import { useState } from 'react';
import './App.css';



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

    // Check if it's an error
    if (data.error) {
        alert("Error retrieving URL stats: wrong shortcode");
        setStats(null); // Clear stats
        return;
    }
        setStats(data);
    };

    return (
        <div className="container">
            <h1>URL Shortener</h1>
            <form onSubmit = {handleSubmit} id="urlShortenerForm" className="form">
                <input type="text" name="original_url" id="original_url" placeholder="Original URL" required/>
                <button type="submit">Submit</button>
            </form>
            {shortUrl && (
                <div className="result">
                    <p>Short URL:</p>
                    <a href={shortUrl} target="_blank" rel="noopener noreferrer">{shortUrl}</a>
                </div>
            )}
            <div className="stats-section">
              <h2>Check URL Stats</h2>
              <form onSubmit = {handleStatsSubmit} id="stats" className="form">
                  <input type="text" name="short_code" id="short_code" placeholder="short_code" required/>
                  <button type="submit">Submit</button>
              </form>
            </div>
            {stats && (
                <div className="stats-result">
                    <h3>Statistics</h3>
                    <p><strong>Original URL:</strong> {stats.original_url}</p>
                    <p><strong>Clicks:</strong> {stats.clicks}</p>
                    <p><strong>Created:</strong> {new Date(stats.created_at).toLocaleString()}</p>
                </div>
            )}
        </div>
    );
}

export default App;