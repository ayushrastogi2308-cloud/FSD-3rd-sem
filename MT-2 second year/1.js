const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;
app.get('/', (req, res) => {
  fs.readFile(path.join(__dirname, 'page2.html'), 'utf8', (err, data) => {
    if (err) {
      return res.status(500).send('Error loading Home page');
    } else {
      res.send(data);
    }
  });
});
app.get('/page1', (req, res) => {
  fs.readFile(path.join(__dirname, 'page1.html'), 'utf8', (err, data) => {
    if (err) {
      return res.status(500).send('Error loading About page');
    } else {
      res.send(data);
    }
  });
});
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
