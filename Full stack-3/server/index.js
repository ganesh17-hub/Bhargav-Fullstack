import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import db from './config/db.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Database Table
const initDb = async () => {
  try {
    const tableQuery = `
      CREATE TABLE IF NOT EXISTS registrations (
        id INT AUTO_INCREMENT PRIMARY KEY,
        booking_id VARCHAR(20) NOT NULL,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        department VARCHAR(100) NOT NULL,
        tickets INT NOT NULL,
        total_amount DECIMAL(10, 2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    await db.query(tableQuery);
    console.log('✅ Registrations table verified (ESM Mode)');
  } catch (err) {
    console.error('❌ Database Initialization Error:', err.message);
  }
};

initDb();

// --- API ROUTES ---

// 1. Submit Registration
app.post('/api/register', async (req, res) => {
  const { bookingId, name, email, department, tickets, totalAmount } = req.body;

  try {
    const query = `
      INSERT INTO registrations (booking_id, name, email, department, tickets, total_amount)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    await db.query(query, [bookingId, name, email, department, tickets, totalAmount]);
    
    res.status(201).json({ 
      success: true, 
      message: 'Registration stored successfully',
      data: { bookingId }
    });
  } catch (err) {
    console.error('Registration Error:', err);
    res.status(500).json({ 
      success: false, 
      message: 'Database error occurred during registration' 
    });
  }
});

// 2. Fetch All Registrations (For Admin Panel)
app.get('/api/registrations', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM registrations ORDER BY created_at DESC');
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error('Fetch Error:', err);
    res.status(500).json({ success: false, message: 'Could not fetch registrations' });
  }
});

// 3. Delete Registration (Optional for Admin)
app.delete('/api/registrations/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM registrations WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Record deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Deletion failed' });
  }
});

app.get('/api/status', (req, res) => {
  res.json({ status: 'Online', database: 'Connected (ESM)' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
