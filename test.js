// test.js
const http = require('http');

const data = JSON.stringify({
    email: 'test@example.com',
    password: '123456',
    timestamp: new Date().toISOString(),
    source: 'test'
});

const options = {
    hostname: 'localhost',
    port: 3001,
    path: '/api/capture',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
    }
};

const req = http.request(options, (res) => {
    console.log(`Status: ${res.statusCode}`);
    res.on('data', (d) => {
        process.stdout.write(d);
    });
    res.on('end', () => {
        console.log('\nTeste concluído.');
    });
});

req.on('error', (e) => {
    console.error(`Erro: ${e.message}`);
});

req.write(data);
req.end();
