import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

// Create the connection pool using the promise-based client
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

console.log('📦 Database pool initialized (ESM) for:', process.env.DB_NAME);

export default pool;
