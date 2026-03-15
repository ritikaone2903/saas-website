const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize SQLite database
const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        // Create table if it doesn't exist
        db.run(`CREATE TABLE IF NOT EXISTS leads (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            type TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);
    }
});

// API Endpoints
app.post('/api/waitlist', (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required.' });
    }

    db.run('INSERT INTO leads (name, email, type) VALUES (?, ?, ?)', [name, email, 'trial'], function(err) {
        if (err) {
            console.error(err.message);
            return res.status(500).json({ error: 'Failed to save lead.' });
        }
        res.status(201).json({ success: true, message: 'Successfully joined the trial waitlist!', id: this.lastID });
    });
});

app.post('/api/demo', (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required.' });
    }

    db.run('INSERT INTO leads (name, email, type) VALUES (?, ?, ?)', [name, email, 'demo'], function(err) {
        if (err) {
            console.error(err.message);
            return res.status(500).json({ error: 'Failed to save lead.' });
        }
        res.status(201).json({ success: true, message: 'Demo request received successfully!', id: this.lastID });
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
