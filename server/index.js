const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());

app.get('/api/large-data', (req, res) => {
  const size = 1_000_000;

  const x = new Array(size);
  const y = new Array(size);

  for (let i = 0; i < size; i++) {
    x[i] = i;
    y[i] = Math.sin(i * 0.001);
  }

  res.json({ x, y });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
