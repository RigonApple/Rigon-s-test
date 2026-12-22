const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.text({ type: '*/*' }));

let latestValue = "00000000";

app.post('/data', (req, res) => {
  if (req.body) {
    latestValue = req.body;
  }
  res.send('OK');
});

app.get('/data', (req, res) => {
  res.json({ value: latestValue });
});

app.listen(process.env.PORT || 3000);
