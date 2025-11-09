const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 8000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'shivam',    // replace with your MySQL username
  password: '', // replace with your MySQL password
  database: 'warehouse_db'
});

db.connect(err => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }
  console.log('Connected to MySQL database');
});

// Routes

// GET all products
app.get('/api/products', (req, res) => {
  db.query('SELECT * FROM products', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// POST a new product
app.post('/api/products', (req, res) => {
  const { name, quantity, price, location } = req.body;
  const created_at = new Date();
  db.query(
    'INSERT INTO products (name, quantity, price, location, created_at) VALUES (?, ?, ?, ?, ?)',
    [name, quantity, price, location, created_at],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ id: result.insertId, message: 'Product added' });
    }
  );
});

// DELETE a product
app.delete('/api/products/:id', (req, res) => {
  const id = req.params.id;
  db.query('DELETE FROM products WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Product deleted' });
  });
});

// PUT (update) a product
app.put('/api/products/:id', (req, res) => {
  const id = req.params.id;
  const { name, quantity, price, location } = req.body;
  db.query(
    'UPDATE products SET name = ?, quantity = ?, price = ?, location = ? WHERE id = ?',
    [name, quantity, price, location, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Product updated' });
    }
  );
});

// Fallback for frontend (optional)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});





