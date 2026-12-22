// server/server.js
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Send the files in /public to the browser
app.use(express.static(path.join(__dirname, '..', 'public')));

app.listen(PORT, () => console.log(`Pixel Study Hub: http://localhost:${PORT}`));
