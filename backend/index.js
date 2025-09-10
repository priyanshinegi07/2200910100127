const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const urlStore = new Map(); 
const { log, requestLogger } = require('../loggingMiddleware/middleware');
app.use(log);
function generateRandomShortcode(length = 4) {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let shortcode = '';
  for (let i = 0; i < length; i++) {
    shortcode += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return shortcode;
}

app.post("/shorturls", (req, res) => {
    const {url, validity, shortcode} = req.body;
    if (!url || !validity || typeof validity !== 'number' || validity <= 0) {
    return res.status(400).json({ error: 'Please provide valid url and validity' });
    }
    let code = shortcode;

    if (!code) {
        do {
        code = generateRandomShortcode();
        } while (urlStore.has(code));
    } else if (urlStore.has(code)) {
        log('request', 'error', 'url-shortener', 'Shortcode already in use');
        return ;
    }
    const expiryDate = new Date(Date.now() + validity * 1000);
    urlStore.set(code, { url, expiry: expiryDate });

    const shortlink = `http://sl/${code}`;

    res.json({ shortlink, expiry: expiryDate.toISOString() });
    // res.status(201).send({shortcode: "abc123"});
});
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});