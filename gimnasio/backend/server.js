
const path = require('path');
const express = require('express');
const Database = require('better-sqlite3');

const app = express();
const PORT = process.env.PORT || 3000;

const db = new Database(path.join(__dirname, 'gimnasio.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS miembros (
    id             INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre         TEXT NOT NULL,
    plan_pago      TEXT NOT NULL,
    fecha_registro TEXT NOT NULL DEFAULT (date('now', 'localtime'))
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS clases_prueba (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre          TEXT NOT NULL,
    telefono        TEXT NOT NULL,
    email           TEXT,
    disciplina      TEXT NOT NULL,
    dia             TEXT NOT NULL,
    hora            TEXT NOT NULL,
    experiencia     TEXT NOT NULL,
    comentario      TEXT,
    fecha_solicitud TEXT NOT NULL DEFAULT (date('now', 'localtime'))
  )
`);

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'frontend')));

const PLANES_VALIDOS = ['Mensual', 'Trimestral', 'Anual'];

app.get('/api/miembros', (req, res) => {
  const miembros = db.prepare('SELECT * FROM miembros ORDER BY id DESC').all();
  res.json(miembros);
});

app.post('/api/miembros', (req, res) => {
  const { nombre, plan_pago } = req.body ?? {};
  const nombreLimpio = String(nombre ?? '').trim();

  if (!nombreLimpio) {
    return res.status(400).json({ error: 'Escribe el nombre del miembro.' });
  }
  if (!PLANES_VALIDOS.includes(plan_pago)) {
    return res.status(400).json({ error: 'Elige un plan de pago de la lista.' });
  }

  const resultado = db
    .prepare('INSERT INTO miembros (nombre, plan_pago) VALUES (?, ?)')
    .run(nombreLimpio, plan_pago);
  const nuevo = db
    .prepare('SELECT * FROM miembros WHERE id = ?')
    .get(resultado.lastInsertRowid);
  res.status(201).json(nuevo);
});

const DISCIPLINAS_VALIDAS = ['MMA', 'Muay Thai', 'BJJ', 'Funcional'];
const DIAS_VALIDOS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const EXPERIENCIAS_VALIDAS = ['Nunca entrené', 'Menos de 1 año', 'Más de 1 año', 'Compito'];
const FORMATO_HORA = /^([01]\d|2[0-3]):[0-5]\d$/; 
const FORMATO_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 

function validarClasePrueba(cuerpo) {
  const texto = (valor) => String(valor ?? '').trim();

  const datos = {
    nombre: texto(cuerpo.nombre),
    telefono: texto(cuerpo.telefono),
    email: texto(cuerpo.email),
    disciplina: texto(cuerpo.disciplina),
    dia: texto(cuerpo.dia),
    hora: texto(cuerpo.hora),
    experiencia: texto(cuerpo.experiencia),
    comentario: texto(cuerpo.comentario),
  };

  if (!datos.nombre) {
    return { error: 'Escribe tu nombre y apellido.' };
  }
  if (datos.nombre.length > 80) {
    return { error: 'El nombre puede tener hasta 80 caracteres.' };
  }

  const cantidadDigitos = datos.telefono.replace(/\D/g, '').length;
  if (cantidadDigitos < 8 || cantidadDigitos > 15) {
    return { error: 'Escribe un teléfono válido (entre 8 y 15 números).' };
  }
  if (datos.email && !FORMATO_EMAIL.test(datos.email)) {
    return { error: 'Revisa el email: no tiene un formato válido.' };
  }
  if (!DISCIPLINAS_VALIDAS.includes(datos.disciplina)) {
    return { error: 'Elige una disciplina de la lista.' };
  }
  if (!DIAS_VALIDOS.includes(datos.dia) || !FORMATO_HORA.test(datos.hora)) {
    return { error: 'Elige un día y horario de la lista.' };
  }
  if (!EXPERIENCIAS_VALIDAS.includes(datos.experiencia)) {
    return { error: 'Indica tu experiencia previa.' };
  }
  if (datos.comentario.length > 300) {
    return { error: 'El comentario puede tener hasta 300 caracteres.' };
  }

  datos.email = datos.email || null;
  datos.comentario = datos.comentario || null;
  return { datos };
}

app.get('/api/clases-prueba', (req, res) => {
  const solicitudes = db.prepare('SELECT * FROM clases_prueba ORDER BY id DESC').all();
  res.json(solicitudes);
});

app.post('/api/clases-prueba', (req, res) => {
  const { error, datos } = validarClasePrueba(req.body ?? {});
  if (error) {
    return res.status(400).json({ error });
  }

  const resultado = db
    .prepare(`
      INSERT INTO clases_prueba
        (nombre, telefono, email, disciplina, dia, hora, experiencia, comentario)
      VALUES
        (@nombre, @telefono, @email, @disciplina, @dia, @hora, @experiencia, @comentario)
    `)
    .run(datos);
  const nueva = db
    .prepare('SELECT * FROM clases_prueba WHERE id = ?')
    .get(resultado.lastInsertRowid);
  res.status(201).json(nueva);
});


app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Esa ruta de la API no existe.' });
});


app.use((err, req, res, next) => {
  const estado = err.status || err.statusCode || 500;
  if (estado >= 500) console.error(err);
  const mensaje = estado < 500
    ? 'La solicitud no tiene un formato válido.'
    : 'Error interno del servidor. Revisa la consola donde corre npm start.';
  res.status(estado).json({ error: mensaje });
});

app.listen(PORT, () => {
  console.log(`Gimnasio en marcha: http://localhost:${PORT}`);
});
