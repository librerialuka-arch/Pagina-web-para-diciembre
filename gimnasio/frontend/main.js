
const API_MIEMBROS = '/api/miembros';           // tu ruta original (antes se llamaba API_URL)
const API_CLASES_PRUEBA = '/api/clases-prueba'; // ruta nueva

const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

const DISCIPLINAS = {
  'MMA':       { nombre: 'MMA Integral', coach: 'Martín' },
  'Muay Thai': { nombre: 'Muay Thai',    coach: 'Lucía' },
  'BJJ':       { nombre: 'BJJ',          coach: 'Diego' },
  'Funcional': { nombre: 'Funcional',    coach: 'Lucía' },
};

const HORARIOS = [
  { dia: 'Lunes',     hora: '07:30', disciplina: 'Funcional' },
  { dia: 'Martes',    hora: '07:30', disciplina: 'BJJ' },
  { dia: 'Miércoles', hora: '07:30', disciplina: 'Funcional' },
  { dia: 'Jueves',    hora: '07:30', disciplina: 'BJJ' },
  { dia: 'Viernes',   hora: '07:30', disciplina: 'Funcional' },

  { dia: 'Lunes',     hora: '09:00', disciplina: 'Muay Thai' },
  { dia: 'Martes',    hora: '09:00', disciplina: 'Funcional' },
  { dia: 'Miércoles', hora: '09:00', disciplina: 'Muay Thai' },
  { dia: 'Jueves',    hora: '09:00', disciplina: 'Funcional' },
  { dia: 'Viernes',   hora: '09:00', disciplina: 'Muay Thai' },
  { dia: 'Sábado',    hora: '09:00', disciplina: 'Funcional' },

  { dia: 'Sábado',    hora: '10:30', disciplina: 'BJJ', detalle: 'Open mat' },
  { dia: 'Sábado',    hora: '10:30', disciplina: 'MMA', detalle: 'Sparring', soloSocios: true },

  { dia: 'Lunes',     hora: '18:00', disciplina: 'Muay Thai' },
  { dia: 'Martes',    hora: '18:00', disciplina: 'BJJ' },
  { dia: 'Miércoles', hora: '18:00', disciplina: 'Muay Thai' },
  { dia: 'Jueves',    hora: '18:00', disciplina: 'BJJ' },
  { dia: 'Viernes',   hora: '18:00', disciplina: 'Muay Thai' },

  { dia: 'Lunes',     hora: '19:15', disciplina: 'MMA' },
  { dia: 'Martes',    hora: '19:15', disciplina: 'Muay Thai' },
  { dia: 'Miércoles', hora: '19:15', disciplina: 'MMA' },
  { dia: 'Jueves',    hora: '19:15', disciplina: 'Muay Thai' },
  { dia: 'Viernes',   hora: '19:15', disciplina: 'MMA' },

  { dia: 'Lunes',     hora: '20:30', disciplina: 'BJJ' },
  { dia: 'Martes',    hora: '20:30', disciplina: 'MMA' },
  { dia: 'Miércoles', hora: '20:30', disciplina: 'BJJ', detalle: 'No-Gi' },
  { dia: 'Jueves',    hora: '20:30', disciplina: 'MMA', detalle: 'Sparring', soloSocios: true },
  { dia: 'Viernes',   hora: '20:30', disciplina: 'Funcional' },
];

const MODALIDADES = {
  Mensual:    { meses: 1,  descuento: 0 },
  Trimestral: { meses: 3,  descuento: 0.10 },
  Anual:      { meses: 12, descuento: 0.20 },
};


const formatoNumero = new Intl.NumberFormat('es-AR');

// 35000 -> "$35.000"
function formatearPrecio(valor) {
  return '$' + formatoNumero.format(valor);
}

function aMinutos(hora) {
  const [horas, minutos] = hora.split(':').map(Number);
  return horas * 60 + minutos;
}

function mostrarMensaje(elemento, texto, tipo) {
  elemento.textContent = texto;
  elemento.dataset.tipo = tipo;
}

function formatearFecha(iso) {
  const [anio, mes, dia] = iso.split('-');
  return `${dia}/${mes}/${anio}`;
}

function agregarCelda(fila, texto, clase) {
  const celda = document.createElement('td');
  celda.textContent = texto;   
  if (clase) celda.className = clase;
  fila.appendChild(celda);
  return celda;
}

const prefiereMenosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;



const header = document.getElementById('header');
const menuToggle = document.getElementById('menu-toggle');
const menu = document.getElementById('menu-principal');
const enlacesNav = document.querySelectorAll('.nav-link');

function abrirCerrarMenu(abrir) {
  menuToggle.setAttribute('aria-expanded', String(abrir));
  menuToggle.querySelector('.visualmente-oculto').textContent = abrir ? 'Cerrar menú' : 'Abrir menú';
  menu.classList.toggle('abierto', abrir);
  header.classList.toggle('menu-abierto', abrir);
}

menuToggle.addEventListener('click', () => {
  const estaAbierto = menuToggle.getAttribute('aria-expanded') === 'true';
  abrirCerrarMenu(!estaAbierto);
});

menu.addEventListener('click', (evento) => {
  if (evento.target.closest('a')) abrirCerrarMenu(false);
});

document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && menu.classList.contains('abierto')) {
    abrirCerrarMenu(false);
    menuToggle.focus();
  }
});

window.matchMedia('(min-width: 1080px)').addEventListener('change', (consulta) => {
  if (consulta.matches) abrirCerrarMenu(false);
});

function actualizarHeader() {
  header.classList.toggle('con-fondo', window.scrollY > 24);
}
window.addEventListener('scroll', actualizarHeader, { passive: true });

const observadorSecciones = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (!entrada.isIntersecting) return;
    enlacesNav.forEach((enlace) => {
      if (enlace.getAttribute('href') === `#${entrada.target.id}`) {
        enlace.setAttribute('aria-current', 'true');
      } else {
        enlace.removeAttribute('aria-current');
      }
    });
  });
}, { rootMargin: '-45% 0px -50% 0px' });

enlacesNav.forEach((enlace) => {
  const seccion = document.querySelector(enlace.getAttribute('href'));
  if (seccion) observadorSecciones.observe(seccion);
});



const cuerpoHorarios = document.getElementById('cuerpo-horarios');
const botonesFiltro = document.querySelectorAll('.filtro');
const estadoHorarios = document.getElementById('horarios-estado');

function crearBloqueClase(clase) {
  const nombreDisciplina = DISCIPLINAS[clase.disciplina].nombre;
  const reservable = !clase.soloSocios;

  const bloque = document.createElement(reservable ? 'button' : 'div');
  bloque.className = reservable ? 'clase' : 'clase clase--socios';
  bloque.dataset.disciplina = clase.disciplina;

  const nombre = document.createElement('span');
  nombre.className = 'clase-nombre';
  nombre.textContent = nombreDisciplina;
  bloque.appendChild(nombre);

  const textoDetalle = [clase.detalle, clase.soloSocios ? 'solo socios' : ''].filter(Boolean).join(', ');
  if (textoDetalle) {
    const detalle = document.createElement('span');
    detalle.className = 'clase-detalle';
    detalle.textContent = textoDetalle;
    bloque.appendChild(detalle);
  }

  if (reservable) {
    bloque.type = 'button';
    bloque.title = 'Reservar como clase de prueba';
    bloque.setAttribute('aria-label', `Reservar clase de prueba de ${nombreDisciplina}, ${clase.dia} a las ${clase.hora}`);
    bloque.addEventListener('click', () => reservarClase(clase));
  }
  return bloque;
}

function dibujarHorarios() {
  const horas = [...new Set(HORARIOS.map((clase) => clase.hora))].sort();

  cuerpoHorarios.innerHTML = '';
  horas.forEach((hora) => {
    const fila = document.createElement('tr');

    const celdaHora = document.createElement('th');
    celdaHora.scope = 'row';
    celdaHora.textContent = hora;
    fila.appendChild(celdaHora);

    DIAS.forEach((dia) => {
      const celda = document.createElement('td');
      HORARIOS
        .filter((clase) => clase.dia === dia && clase.hora === hora)
        .forEach((clase) => celda.appendChild(crearBloqueClase(clase)));
      fila.appendChild(celda);
    });

    cuerpoHorarios.appendChild(fila);
  });
}

function filtrarHorarios(disciplina) {
  botonesFiltro.forEach((boton) => {
    boton.setAttribute('aria-pressed', String(boton.dataset.filtro === disciplina));
  });

  cuerpoHorarios.querySelectorAll('.clase').forEach((bloque) => {
    bloque.hidden = disciplina !== 'Todas' && bloque.dataset.disciplina !== disciplina;
  });

  cuerpoHorarios.querySelectorAll('tr').forEach((fila) => {
    fila.hidden = !fila.querySelector('.clase:not([hidden])');
  });

  if (disciplina === 'Todas') {
    estadoHorarios.textContent = `${HORARIOS.length} clases por semana`;
  } else {
    const cantidad = HORARIOS.filter((clase) => clase.disciplina === disciplina).length;
    estadoHorarios.textContent = `${cantidad} clases de ${DISCIPLINAS[disciplina].nombre} por semana`;
  }
}

botonesFiltro.forEach((boton) => {
  boton.addEventListener('click', () => filtrarHorarios(boton.dataset.filtro));
});

document.querySelectorAll('[data-ver-horarios]').forEach((enlace) => {
  enlace.addEventListener('click', () => filtrarHorarios(enlace.dataset.verHorarios));
});



let claseDestacada = null;

function buscarProximaClase(ahora = new Date()) {
  const minutosAhora = ahora.getHours() * 60 + ahora.getMinutes();

  for (let diasDespues = 0; diasDespues < 7; diasDespues++) {
    const numeroDia = (ahora.getDay() + diasDespues) % 7;  // 0 = domingo, 1 = lunes...
    if (numeroDia === 0) continue;                         // los domingos no hay clases

    const dia = DIAS[numeroDia - 1];
    const candidatas = HORARIOS
      .filter((clase) => clase.dia === dia && !clase.soloSocios)
      .filter((clase) => diasDespues > 0 || aMinutos(clase.hora) > minutosAhora)
      .sort((a, b) => aMinutos(a.hora) - aMinutos(b.hora));

    if (candidatas.length > 0) {
      return { clase: candidatas[0], diasDespues };
    }
  }
  return null;
}

function mostrarProximaClase() {
  const resultado = buscarProximaClase();
  if (!resultado) return;

  const { clase, diasDespues } = resultado;
  const cuando = diasDespues === 0 ? 'Hoy' : diasDespues === 1 ? 'Mañana' : clase.dia;
  const disciplina = DISCIPLINAS[clase.disciplina];

  document.getElementById('proxima-cuando').textContent = `${cuando} ${clase.hora}`;
  document.getElementById('proxima-que').textContent = `${disciplina.nombre} con ${disciplina.coach}`;

  const caja = document.getElementById('proxima-clase');
  caja.classList.toggle('es-hoy', diasDespues === 0);
  caja.hidden = false;
  claseDestacada = clase;
}

document.getElementById('proxima-reservar').addEventListener('click', () => {
  if (claseDestacada) reservarClase(claseDestacada);
});



const tarjetasPlan = document.querySelectorAll('.tarjeta-plan');

function actualizarPrecios(modalidad) {
  const { meses, descuento } = MODALIDADES[modalidad];

  tarjetasPlan.forEach((tarjeta) => {
    const precioLista = Number(tarjeta.dataset.precio);
    const porMes = Math.round((precioLista * (1 - descuento)) / 100) * 100;

    tarjeta.querySelector('.precio-valor').textContent = formatearPrecio(porMes);
    tarjeta.querySelector('.precio-detalle').textContent = meses === 1
      ? 'Pagas mes a mes, sin permanencia.'
      : `Pagas ${formatearPrecio(porMes * meses)} ${meses === 3 ? 'cada 3 meses' : 'por año'} y ahorras ${formatearPrecio((precioLista - porMes) * meses)}.`;
  });
}

document.querySelectorAll('input[name="modalidad"]').forEach((opcion) => {
  opcion.addEventListener('change', () => actualizarPrecios(opcion.value));
});



const preguntas = document.querySelectorAll('.faq-pregunta');

function abrirCerrarPregunta(boton, abrir) {
  boton.setAttribute('aria-expanded', String(abrir));
  boton.closest('.faq-item').classList.toggle('abierta', abrir);
}

preguntas.forEach((boton) => {
  boton.addEventListener('click', () => {
    const estabaAbierta = boton.getAttribute('aria-expanded') === 'true';
    preguntas.forEach((otra) => abrirCerrarPregunta(otra, false));
    if (!estabaAbierta) abrirCerrarPregunta(boton, true);
  });
});



const formPrueba = document.getElementById('form-prueba');
const campoDisciplina = document.getElementById('prueba-disciplina');
const campoClase = document.getElementById('prueba-clase');
const estadoPrueba = document.getElementById('estado-prueba');
const confirmacion = document.getElementById('confirmacion-prueba');
const confirmacionTexto = document.getElementById('confirmacion-texto');

function actualizarOpcionesClase() {
  const disciplina = campoDisciplina.value;
  campoClase.innerHTML = '';

  if (!disciplina) {
    campoClase.add(new Option('Primero elige una disciplina', ''));
    campoClase.disabled = true;
    return;
  }

  campoClase.add(new Option('Elige día y horario', ''));
  HORARIOS
    .filter((clase) => clase.disciplina === disciplina && !clase.soloSocios)
    .sort((a, b) => DIAS.indexOf(a.dia) - DIAS.indexOf(b.dia) || aMinutos(a.hora) - aMinutos(b.hora))
    .forEach((clase) => {
      const texto = `${clase.dia} ${clase.hora}${clase.detalle ? ` (${clase.detalle})` : ''}`;
      campoClase.add(new Option(texto, `${clase.dia}|${clase.hora}`)); // valor: "Lunes|19:15"
    });
  campoClase.disabled = false;
}

campoDisciplina.addEventListener('change', actualizarOpcionesClase);

function mostrarFormulario() {
  confirmacion.hidden = true;
  formPrueba.hidden = false;
}

function reservarClase(clase) {
  mostrarFormulario();
  campoDisciplina.value = clase.disciplina;
  actualizarOpcionesClase();
  campoClase.value = `${clase.dia}|${clase.hora}`;
  mostrarMensaje(estadoPrueba, '', 'info');

  document.getElementById('contacto').scrollIntoView({ behavior: prefiereMenosMovimiento ? 'auto' : 'smooth' });
  formPrueba.focus({ preventScroll: true }); // el foco queda en el formulario (útil con teclado)
}

function mostrarConfirmacion(solicitud) {
  const primerNombre = solicitud.nombre.split(' ')[0];
  const disciplina = DISCIPLINAS[solicitud.disciplina].nombre;
  confirmacionTexto.textContent =
    `${primerNombre}, te esperamos el ${solicitud.dia.toLowerCase()} a las ${solicitud.hora} en ${disciplina}. ` +
    `Te escribiremos al ${solicitud.telefono} para confirmar la fecha.`;

  formPrueba.hidden = true;
  confirmacion.hidden = false;
  confirmacion.focus();
}

document.getElementById('otra-clase').addEventListener('click', () => {
  mostrarFormulario();
  document.getElementById('prueba-nombre').focus();
});

formPrueba.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const campos = formPrueba.elements;
  const [dia, hora] = campos.clase.value.split('|');
  const datos = {
    nombre: campos.nombre.value.trim(),
    telefono: campos.telefono.value.trim(),
    email: campos.email.value.trim(),
    disciplina: campos.disciplina.value,
    dia,
    hora,
    experiencia: campos.experiencia.value, // con radios, .value da el que está marcado
    comentario: campos.comentario.value.trim(),
  };

  const boton = formPrueba.querySelector('button[type="submit"]');
  const textoBoton = boton.textContent;
  boton.disabled = true;
  boton.textContent = 'Enviando…';

  try {
    const respuesta = await fetch(API_CLASES_PRUEBA, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos),
    });
    const resultado = await respuesta.json();
    if (!respuesta.ok) throw new Error(resultado.error || 'No se pudo agendar la clase.');

    formPrueba.reset();
    actualizarOpcionesClase();
    mostrarMensaje(estadoPrueba, '', 'info');
    mostrarConfirmacion(resultado);
    cargarSolicitudes();
  } catch (error) {
    let texto = error.message;
    if (error instanceof TypeError) {
      texto = 'No se pudo conectar con el servidor. Revisa que siga en marcha (npm start).';
    } else if (error instanceof SyntaxError) {
      // Pasa si el servidor responde HTML, por ejemplo porque sigue corriendo el server.js viejo
      texto = 'El servidor no reconoce esta función. Reinicia el servidor con el server.js nuevo.';
    }
    mostrarMensaje(estadoPrueba, texto, 'error');
  } finally {
    boton.disabled = false;
    boton.textContent = textoBoton;
  }
});



const formMiembro = document.getElementById('form-miembro');
const tablaMiembros = document.getElementById('tabla-miembros');
const contadorMiembros = document.getElementById('contador');
const mensajeMiembro = document.getElementById('mensaje');

function crearFila(miembro) {
  const fila = document.createElement('tr');

  agregarCelda(fila, miembro.id, 'num');
  agregarCelda(fila, miembro.nombre);

  const celdaPlan = agregarCelda(fila, '');
  const etiqueta = document.createElement('span');
  etiqueta.textContent = miembro.plan_pago;
  etiqueta.className = `plan plan-${miembro.plan_pago.toLowerCase()}`;
  celdaPlan.appendChild(etiqueta);

  agregarCelda(fila, formatearFecha(miembro.fecha_registro));
  return fila;
}

async function cargarMiembros() {
  try {
    const respuesta = await fetch(API_MIEMBROS);
    if (!respuesta.ok) throw new Error('Respuesta inválida del servidor');
    const miembros = await respuesta.json();

    contadorMiembros.textContent = miembros.length;
    tablaMiembros.innerHTML = '';

    if (miembros.length === 0) {
      tablaMiembros.innerHTML =
        '<tr><td colspan="4" class="vacio">Todavía no hay socios. Registra el primero con el formulario.</td></tr>';
      return;
    }
    miembros.forEach((miembro) => tablaMiembros.appendChild(crearFila(miembro)));
  } catch (error) {
    mostrarMensaje(mensajeMiembro, 'No se pudo cargar la lista. Comprueba que el servidor esté en marcha.', 'error');
  }
}

formMiembro.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const datos = {
    nombre: formMiembro.nombre.value.trim(),
    plan_pago: formMiembro.plan_pago.value,
  };

  const boton = formMiembro.querySelector('button');
  boton.disabled = true;

  try {
    const respuesta = await fetch(API_MIEMBROS, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos),
    });
    const resultado = await respuesta.json();
    if (!respuesta.ok) throw new Error(resultado.error || 'No se pudo registrar al socio.');

    mostrarMensaje(mensajeMiembro, `Socio registrado: ${resultado.nombre}`, 'ok');
    formMiembro.reset();
    cargarMiembros();
  } catch (error) {
    const texto = error instanceof TypeError
      ? 'No se pudo conectar con el servidor. Comprueba que siga en marcha.'
      : error.message;
    mostrarMensaje(mensajeMiembro, texto, 'error');
  } finally {
    boton.disabled = false;
  }
});


const tablaSolicitudes = document.getElementById('tabla-solicitudes');
const contadorSolicitudes = document.getElementById('contador-solicitudes');
const mensajeSolicitudes = document.getElementById('mensaje-solicitudes');

function agregarNota(celda, texto) {
  const nota = document.createElement('small');
  nota.className = 'nota-celda';
  nota.textContent = texto;
  celda.appendChild(nota);
}

function crearFilaSolicitud(solicitud) {
  const fila = document.createElement('tr');

  agregarCelda(fila, formatearFecha(solicitud.fecha_solicitud));

  const celdaNombre = agregarCelda(fila, solicitud.nombre);
  if (solicitud.comentario) agregarNota(celdaNombre, solicitud.comentario);

  const celdaContacto = agregarCelda(fila, solicitud.telefono);
  if (solicitud.email) agregarNota(celdaContacto, solicitud.email);

  agregarCelda(fila, DISCIPLINAS[solicitud.disciplina]?.nombre ?? solicitud.disciplina);
  agregarCelda(fila, `${solicitud.dia} ${solicitud.hora}`);
  agregarCelda(fila, solicitud.experiencia);
  return fila;
}

async function cargarSolicitudes() {
  try {
    const respuesta = await fetch(API_CLASES_PRUEBA);
    if (!respuesta.ok) throw new Error('Respuesta inválida del servidor');
    const solicitudes = await respuesta.json();

    contadorSolicitudes.textContent = solicitudes.length;
    mostrarMensaje(mensajeSolicitudes, '', 'info');
    tablaSolicitudes.innerHTML = '';

    if (solicitudes.length === 0) {
      tablaSolicitudes.innerHTML =
        '<tr><td colspan="6" class="vacio">Todavía no hay solicitudes. Aparecerán acá cuando alguien agende una clase de prueba.</td></tr>';
      return;
    }
    solicitudes.forEach((solicitud) => tablaSolicitudes.appendChild(crearFilaSolicitud(solicitud)));
  } catch (error) {
    mostrarMensaje(mensajeSolicitudes, 'No se pudieron cargar las solicitudes. Revisa que el servidor tenga el server.js nuevo y esté en marcha.', 'error');
  }
}

//
document.querySelectorAll('img[data-respaldo]').forEach((imagen) => {
  const marcarRota = () => imagen.classList.add('img-rota');
  if (imagen.complete && imagen.naturalWidth === 0) {
    marcarRota();
  } else {
    imagen.addEventListener('error', marcarRota);
  }
});


document.getElementById('anio').textContent = new Date().getFullYear();


dibujarHorarios();
filtrarHorarios('Todas');
mostrarProximaClase();
setInterval(mostrarProximaClase, 60 * 1000); // se actualiza cada minuto
actualizarHeader();
cargarMiembros();
cargarSolicitudes();