const { Pool } = require('pg');
require('dotenv').config();

// Render inyecta DATABASE_URL automáticamente cuando conectas
// tu Web Service a una base de datos PostgreSQL de Render.
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL
    ? { rejectUnauthorized: false } // requerido por Render en producción
    : false
});

async function initDB() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id SERIAL PRIMARY KEY,
      nombre VARCHAR(100) NOT NULL,
      correo VARCHAR(150) NOT NULL,
      edad INTEGER,
      creado_en TIMESTAMP DEFAULT NOW()
    );
  `);
  console.log('Tabla "usuarios" verificada/creada correctamente.');
}

module.exports = { pool, initDB };