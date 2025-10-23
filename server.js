const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Hello from Blue-Green Node App!'));
app.get('/health', (req, res) => res.status(200).json({ status: 'ok', timestamp: Date.now() }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`App running on port ${PORT}`));
