// server.js – Express Server + REST APIs
const express = require('express');
const cors    = require('cors');
const path    = require('path');
const db      = require('./db');

const app  = express();
const PORT = 3000;

// ── Middleware ─────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// ── PROJECTS ───────────────────────────────

// GET all projects (optional ?category=filter)
app.get('/api/projects', async (req, res) => {
    try {
        const { category } = req.query;
        let sql = 'SELECT * FROM projects ORDER BY created_at DESC';
        let params = [];
        if (category && category !== 'All') {
            sql = 'SELECT * FROM projects WHERE category = ? ORDER BY created_at DESC';
            params = [category];
        }
        const [rows] = await db.query(sql, params);
        res.json({ success: true, data: rows });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

// GET single project
app.get('/api/projects/:id', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM projects WHERE id = ?', [req.params.id]);
        if (!rows.length) return res.status(404).json({ success: false, message: 'Not found' });
        res.json({ success: true, data: rows[0] });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

// POST add project
app.post('/api/projects', async (req, res) => {
    try {
        const { title, description, technology, category, live_url, github_url, status } = req.body;
        if (!title || !description || !technology) {
            return res.status(400).json({ success: false, message: 'Title, description and technology are required.' });
        }
        const [result] = await db.query(
            'INSERT INTO projects (title, description, technology, category, live_url, github_url, status) VALUES (?,?,?,?,?,?,?)',
            [title, description, technology, category || 'Web', live_url || '', github_url || '', status || 'Completed']
        );
        res.status(201).json({ success: true, message: 'Project added!', id: result.insertId });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

// PUT update project
app.put('/api/projects/:id', async (req, res) => {
    try {
        const { title, description, technology, category, live_url, github_url, status } = req.body;
        const [result] = await db.query(
            'UPDATE projects SET title=?, description=?, technology=?, category=?, live_url=?, github_url=?, status=? WHERE id=?',
            [title, description, technology, category || 'Web', live_url || '', github_url || '', status || 'Completed', req.params.id]
        );
        if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Project not found.' });
        res.json({ success: true, message: 'Project updated!' });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

// DELETE project
app.delete('/api/projects/:id', async (req, res) => {
    try {
        const [result] = await db.query('DELETE FROM projects WHERE id = ?', [req.params.id]);
        if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Project not found.' });
        res.json({ success: true, message: 'Project deleted!' });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

// ── EXPERIENCE ─────────────────────────────

app.get('/api/experience', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM experience ORDER BY sort_order ASC');
        res.json({ success: true, data: rows });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

// ── CONTACT ────────────────────────────────

app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;
        if (!name || !email || !message) {
            return res.status(400).json({ success: false, message: 'Name, email and message are required.' });
        }
        await db.query(
            'INSERT INTO messages (name, email, subject, message) VALUES (?,?,?,?)',
            [name, email, subject || '', message]
        );
        console.log(`📧 New message from ${name} <${email}>`);
        res.json({ success: true, message: 'Message received! I\'ll reply within 24 hours.' });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

// GET all messages (admin)
app.get('/api/messages', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM messages ORDER BY received_at DESC');
        res.json({ success: true, data: rows });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message });
    }
});

// ── START ──────────────────────────────────
app.listen(PORT, () => {
    console.log('');
    console.log('🚀  Portfolio running at http://localhost:' + PORT);
    console.log('    Press Ctrl+C to stop.');
    console.log('');
});
