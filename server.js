const express = require('express');
const { execFile } = require('child_process');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.static('.'));

app.get('/search', async (req, res) => {
    const query = req.query.q;
    
    if (!query || typeof query !== 'string') {
        return res.status(400).json({ error: 'Invalid query parameter' });
    }
    
    // Use execFile to prevent command injection
    execFile('python3', ['scraper.py', query], (error, stdout, stderr) => {
        if (error) {
            console.error('Scraper error:', error.message);
            return res.status(500).json({ error: 'Failed to fetch jobs' });
        }
        
        if (stderr) {
            console.warn('Scraper warning:', stderr);
        }
        
        try {
            const jobs = JSON.parse(stdout);
            res.json(jobs);
        } catch (e) {
            console.error('JSON parse error:', e.message);
            res.status(500).json({ error: 'Invalid response from scraper' });
        }
    });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
