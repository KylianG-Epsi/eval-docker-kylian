const express = require('express');
const { Pool } = require('pg');
const app = express();
const port = 3001;

const pool = new Pool({
  user: 'user',
  host: 'bdd',
  database: 'mydb',
  password: 'password',
  port: 5432,
});

app.get('/api/hello', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT message FROM messages LIMIT 1');
    res.send(rows[0].message);
  } catch (err) {
    res.status(500).send('Erreur BDD');
  }
});

app.listen(port, () => {
  console.log(`Backend démarré sur le port ${port}`);
});
