const express = require('express');
const cors = require('cors');
const db = require('./db');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// --- ROUTES ---

// 1. SELECT * FROM Restaurant
app.get('/api/restaurants', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM Restaurant');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. SELECT * FROM Customer
app.get('/api/customers', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM Customer');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. SELECT * FROM Reservation
app.get('/api/reservations', async (req, res) => {
  try {
    const result = await db.query(`
      SELECT r.*, c.first_name as customer_first, c.last_name as customer_last, res.name as restaurant_name
      FROM Reservation r
      JOIN Customer c ON r.customer_id = c.customer_id
      JOIN Restaurant res ON r.restaurant_id = res.restaurant_id
      ORDER BY r.date, r.time
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. DEMO: Insert Query (Add new tables)
app.post('/api/tables', async (req, res) => {
  const { restaurant_id, tables } = req.body; 
  // tables is an array of {table_num, num_can_seat, in_or_outside}
  try {
    const values = tables.map(t => `(${t.table_num}, ${restaurant_id}, ${t.num_can_seat}, '${t.in_or_outside}')`).join(',');
    const query = `INSERT INTO dining_table (table_num, restaurant_id, num_can_seat, in_or_outside) VALUES ${values}`;
    await db.query(query);
    res.json({ message: 'Tables added successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. DEMO: Update Query (Update reservation occasion)
app.put('/api/reservations/:id/occasion', async (req, res) => {
  const { id } = req.params;
  const { occasion, customer_id, restaurant_id } = req.body;
  try {
    const result = await db.query(
      'UPDATE Reservation SET occasion = $1 WHERE reservation_id = $2 AND customer_id = $3 AND restaurant_id = $4',
      [occasion, id, customer_id, restaurant_id]
    );
    res.json({ message: 'Reservation updated successfully', rows: result.rowCount });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 6. DEMO: Delete Query (Delete reservations for a specific date and restaurant)
app.delete('/api/reservations/cancel', async (req, res) => {
  const { date, restaurant_id } = req.body;
  try {
    const result = await db.query(
      'DELETE FROM Reservation WHERE date = $1 AND restaurant_id = $2',
      [date, restaurant_id]
    );
    res.json({ message: 'Reservations cancelled successfully', count: result.rowCount });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 7. General Insert Reservation
app.post('/api/reservations', async (req, res) => {
  const { reservation_id, customer_id, restaurant_id, table_num, status, date, time, duration, occasion, party_size, in_or_outside, comments } = req.body;
  try {
    await db.query(
      'INSERT INTO Reservation (reservation_id, customer_id, restaurant_id, table_num, status, date, time, duration, occasion, party_size, in_or_outside, comments) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)',
      [reservation_id, customer_id, restaurant_id, table_num, status, date, time, duration, occasion, party_size, in_or_outside, comments]
    );
    res.json({ message: 'Reservation created successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
