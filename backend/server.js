const express = require('express');
const cors = require('cors');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');

const app = express();
app.use(cors());
app.use(express.json());

const DATA_PATH = './mock/data.json';

function loadData() {
    return JSON.parse(fs.readFileSync(DATA_PATH));
}

function saveData(data) {
    fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
}

// Start new chat session
app.post('/api/start-session', (req, res) => {
    const data = loadData();
    const id = uuidv4();
    const session = { id, title: "New Session" };
    data.sessions.push(session);
    data.history[id] = [];
    saveData(data);
    res.json({ sessionId: id });
});

// Ask a question in a session
app.post('/api/ask/:sessionId', (req, res) => {
    const { sessionId } = req.params;
    const { question } = req.body;

    const data = loadData();
    if (!data.history[sessionId]) return res.status(404).json({ msg: "Invalid session" });

    const answer = {
        question,
        response: "Sample tabular dummy data.",
        table: [
            { id: 1, value: "Row 1" },
            { id: 2, value: "Row 2" }
        ],
        like: 0,
        dislike: 0
    };

    data.history[sessionId].push(answer);
    saveData(data);

    res.json(answer);
});

// Fetch all sessions
app.get('/api/sessions', (req, res) => {
    const data = loadData();
    res.json(data.sessions);
});

// Fetch session history
app.get('/api/history/:sessionId', (req, res) => {
    const { sessionId } = req.params;
    const data = loadData();
    res.json(data.history[sessionId] || []);
});

app.listen(5000, () => console.log("Backend running on 5000"));
