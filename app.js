const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Configuración de CORS
app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Servir archivos estáticos (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, 'public')));

// ========== CONFIGURACIÓN DE PostgreSQL ==========

const hasDatabaseUrl = Boolean(process.env.DATABASE_URL);

const dbConfig = hasDatabaseUrl
  ? {
      connectionString: process.env.DATABASE_URL
    }
  : {
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || '1234',
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 5432,
      database: process.env.DB_NAME || 'crud_contactos'
    };

const pool = new Pool(dbConfig);

// Nota: aquí NO se crea la base de datos; solo la tabla dentro de una BD ya existente.
// Si la BD configurada no existe, PostgreSQL devolverá error de conexión.
async function verificarConexionBD() {
  try {
    await pool.query('SELECT 1');
    const databaseName = process.env.DB_NAME || 'crud_contactos';
    console.log(`✅ Conexión OK a PostgreSQL (${databaseName})`);
  } catch (err) {
    console.error('❌ No se pudo conectar a PostgreSQL. Revisa DB_HOST, DB_PORT, DB_USER, DB_PASSWORD y DB_NAME.');
    if (hasDatabaseUrl) {
      console.error(`📌 Config actual: DATABASE_URL=${process.env.DATABASE_URL}`);
    } else {
      console.error(`📌 Config actual: host=${dbConfig.host}, port=${dbConfig.port}, database=${dbConfig.database}, user=${dbConfig.user}`);
    }
    if (err.code === '28P01') {
      console.error('🔐 PostgreSQL rechazó la contraseña del usuario configurado. Actualiza DB_PASSWORD en tu archivo .env.');
    }
    console.error('Detalle:', err.message);
    process.exit(1);
  }
}

// Crear tabla si no existe
async function crearTabla() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS contactos (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL,
        telefono VARCHAR(20) NOT NULL,
        ciudad VARCHAR(50),
        notas TEXT,
        fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('✅ Tabla de contactos verificada/creada');
  } catch (err) {
    console.error('❌ Error creando tabla:', err);
  }
}

async function iniciarServidor() {
  await verificarConexionBD();
  await crearTabla();

  app.listen(PORT, () => {
    console.log(`✅ Servidor ejecutándose en http://localhost:${PORT}`);
    console.log('📊 Base de datos: PostgreSQL');
  });
}

iniciarServidor();

// ========== RUTAS API ==========

// 1. GET - Obtener todos los contactos
app.get('/api/contactos', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM contactos ORDER BY fecha_creacion DESC');
    res.json(result.rows);
  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({ error: 'Error al obtener contactos' });
  }
});

// 2. GET - Obtener contacto por ID
app.get('/api/contactos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM contactos WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Contacto no encontrado' });
    }
    
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({ error: 'Error al obtener contacto' });
  }
});

// 3. POST - Crear nuevo contacto
app.post('/api/contactos', async (req, res) => {
  try {
    const { nombre, email, telefono, ciudad, notas } = req.body;
    
    if (!nombre || !email || !telefono) {
      return res.status(400).json({ error: 'Campos requeridos: nombre, email, telefono' });
    }
    
    const result = await pool.query(
      'INSERT INTO contactos (nombre, email, telefono, ciudad, notas) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [nombre, email, telefono, ciudad || null, notas || null]
    );
    
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({ error: 'Error al crear contacto' });
  }
});

// 4. PUT - Actualizar contacto
app.put('/api/contactos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, email, telefono, ciudad, notas } = req.body;
    
    const result = await pool.query(
      'UPDATE contactos SET nombre = $1, email = $2, telefono = $3, ciudad = $4, notas = $5 WHERE id = $6 RETURNING *',
      [nombre, email, telefono, ciudad || null, notas || null, id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Contacto no encontrado' });
    }
    
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({ error: 'Error al actualizar contacto' });
  }
});

// 5. DELETE - Eliminar contacto
app.delete('/api/contactos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM contactos WHERE id = $1 RETURNING *', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Contacto no encontrado' });
    }
    
    res.json({ mensaje: 'Contacto eliminado correctamente', contacto: result.rows[0] });
  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({ error: 'Error al eliminar contacto' });
  }
});

// Ruta por defecto
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

