const express = require('express');
const app = express();
const port = 3000;
app.use(express.json());
const items = [{ id: 1, name: 'Sample One', value: 12 }, { id: 2, name: 'Sample Two', value: 24 }];
app.get('/health', (req, res) => res.json({ status: 'ok', service: 'Kindle Kit' }));
app.get('/items', (req, res) => res.json(items));
app.post('/items', (req, res) => { const item = { id: items.length + 1, ...req.body }; items.push(item); res.status(201).json(item); });
app.listen(port, () => console.log('Kindle Kit running on http://localhost:' + port));
