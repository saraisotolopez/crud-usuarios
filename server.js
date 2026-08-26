const express = require('express');
const path = require('path');
const { pool, initDB } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM usuarios ORDER BY id ASC');
    res.render('index', { usuarios: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al obtener los usuarios');
  }
});

app.get('/usuarios/nuevo', (req, res) => {
  res.render('form', { usuario: null });
});

app.post('/usuarios', async (req, res) => {
  try {
    const { nombre, correo, edad } = req.body;
    await pool.query(
      'INSERT INTO usuarios (nombre, correo, edad) VALUES ($1, $2, $3)',
      [nombre, correo, edad || null]
    );
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al crear el usuario');
  }
});

app.get('/usuarios/:id/editar', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM usuarios WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).send('Usuario no encontrado');
    res.render('form', { usuario: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al buscar el usuario');
  }
});

app.post('/usuarios/:id', async (req, res) => {
  try {
    const { nombre, correo, edad } = req.body;
    await pool.query(
      'UPDATE usuarios SET nombre = $1, correo = $2, edad = $3 WHERE id = $4',
      [nombre, correo, edad || null, req.params.id]
    );
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al actualizar el usuario');
  }
});

app.post('/usuarios/:id/eliminar', async (req, res) => {
  try {
    await pool.query('DELETE FROM usuarios WHERE id = $1', [req.params.id]);
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al eliminar el usuario');
  }
});

initDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));
  })
  .catch((err) => {
    console.error('Error al inicializar la base de datos:', err);
    process.exit(1);
  });