// generar-instagram.js — Placas para Instagram a partir de la web real.
//
// Saca capturas de la web en formato celular y las monta en placas con el
// estilo de las imágenes de og/: posteos de feed 1080x1350 (4:5) e historias
// 1080x1920 (9:16). Las leyendas para copiar están en redes/instagram/LEYENDAS.md.
//
// Uso (desde la raíz del repo):  node herramientas/generar-instagram.js
// Requiere Playwright con Chromium. Escribe en redes/instagram/.

const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const RAIZ = path.resolve(__dirname, '..');
const SALIDA = path.join(RAIZ, 'redes', 'instagram');
const CAPTURAS = path.join(SALIDA, '.capturas');
const PUERTO = 8790;
const BASE = `http://localhost:${PUERTO}/`;

const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.pdf': 'application/pdf' };

function servidor() {
  return http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p.endsWith('/')) p += 'index.html';
    const f = path.join(RAIZ, p);
    if (!f.startsWith(RAIZ) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': TIPOS[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  }).listen(PUERTO);
}

// ---------------------------------------------------------------- capturas
const CAPTURAS_WEB = {
  home:        { url: 'index.html', espera: 6000 },
  avisos:      { url: 'index.html', espera: 6000, scroll: 'vh' },
  agenda:      { url: 'profundiza/agenda.html' },
  cancionero:  { url: 'profundiza/cancionero.html' },
  cancionero2: { url: 'profundiza/cancionero.html', scroll: 900 },
  juegos:      { url: 'profundiza/juegos.html' },
  pesebre:     { url: 'profundiza/arma-el-pesebre.html', pesebre: true },
  profundiza:  { url: 'profundiza/index.html' },
  oraciones:   { url: 'profundiza/oraciones.html' },
  descargas:   { url: 'profundiza/descargas.html' },
  novenas:     { url: 'profundiza/novenas.html', scroll: 440 },
  adviento:    { url: 'profundiza/adviento.html' },
  sacramentos: { url: 'profundiza/sacramentos.html' },
  calendario:  { url: 'profundiza/calendario.html' },
  sabiasque:   { url: 'profundiza/sabiasque.html' },
  santoral:    { url: 'profundiza/santoral.html' },
  quiz:        { url: 'profundiza/quiz.html' },
};

async function capturar(browser) {
  fs.mkdirSync(CAPTURAS, { recursive: true });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  for (const [nombre, c] of Object.entries(CAPTURAS_WEB)) {
    const pg = await ctx.newPage();
    await pg.goto(BASE + c.url, { waitUntil: 'networkidle' }).catch(() => {});
    await pg.waitForTimeout(c.espera || 1800);
    await pg.addStyleTag({ content: '[class*=toast],[id*=toast]{display:none!important}' });
    if (c.pesebre) {
      const bs = await pg.$$('.pes-boton');
      for (const b of bs.slice(0, 7)) { await b.click().catch(() => {}); await pg.waitForTimeout(250); }
    }
    if (c.scroll) await pg.evaluate(s => window.scrollTo(0, s === 'vh' ? window.innerHeight * 1.1 : s), c.scroll);
    await pg.waitForTimeout(700);
    await pg.screenshot({ path: path.join(CAPTURAS, nombre + '.png') });
    await pg.close();
    console.log('captura', nombre);
  }
  await ctx.close();
}

// ---------------------------------------------------------------- temas
const TEMAS = {
  marron:  ['#3b2720', '#5a3d2e'],
  violeta: ['#291240', '#4a2470'],
  verde:   ['#0c3c40', '#17605f'],
  azul:    ['#12294b', '#21426f'],
  ambar:   ['#4a2e06', '#71480c'],
};

// ---------------------------------------------------------------- placas
// tipo: 'portada' (foto de la capilla), 'pantalla' (texto + celular), 'cierre'
const PLACAS = [
  // Carrusel: conocé la web
  { archivo: '01-carrusel-conoce-la-web/1-portada', tipo: 'portada',
    kicker: 'Villa Parque Santa Ana · Córdoba', titulo: 'Nuestra capilla, ahora en tu celular',
    texto: 'Misas, cantos, oraciones, juegos para chicos y formación en la fe. Todo en un solo lugar.', pie: 'Deslizá →' },
  { archivo: '01-carrusel-conoce-la-web/2-agenda', tema: 'marron', captura: 'agenda',
    kicker: '1 · Agenda', titulo: 'Horarios de Misa', texto: 'Las Misas, las actividades de cada semana y las fechas importantes del año.',
    puntos: ['Agendalas en tu calendario', 'Canal de WhatsApp con novedades'] },
  { archivo: '01-carrusel-conoce-la-web/3-cancionero', tema: 'verde', captura: 'cancionero',
    kicker: '2 · Cancionero', titulo: 'Más de 500 cantos', texto: 'Ordenados por momento de la Misa, con letra completa y acordes.',
    puntos: ['Armá la lista del domingo', 'Compartila por WhatsApp'] },
  { archivo: '01-carrusel-conoce-la-web/4-juegos', tema: 'verde', captura: 'pesebre',
    kicker: '3 · Juegos', titulo: 'Para los más chicos', texto: '16 juegos para aprender la fe jugando.',
    puntos: ['Armá el pesebre', 'El Arca de Noé', 'Memotest y ¿Quién soy?'] },
  { archivo: '01-carrusel-conoce-la-web/5-oraciones', tema: 'marron', captura: 'oraciones',
    kicker: '4 · Oración', titulo: 'Rezá desde el celular', texto: 'El Rosario guiado con los misterios del día, novenas y las oraciones de siempre.',
    puntos: ['Rosario paso a paso', 'Nueve novenas', 'Examen de conciencia'] },
  { archivo: '01-carrusel-conoce-la-web/6-profundiza', tema: 'marron', captura: 'profundiza',
    kicker: '5 · Profundizá', titulo: 'Formación en la fe', texto: 'Quizzes por edad, mazos de reflexión, glosario, santoral y datos curiosos.',
    puntos: ['Para chicos, jóvenes y adultos', 'Ideal para catequesis'] },
  { archivo: '01-carrusel-conoce-la-web/7-descargas', tema: 'verde', captura: 'descargas',
    kicker: '6 · Descargas', titulo: 'PDF gratis', texto: 'Cancioneros, novenas, Rosario, Camino de Adviento y examen de conciencia.',
    puntos: ['Para imprimir', 'Para llevar a la Misa'] },
  { archivo: '01-carrusel-conoce-la-web/8-cierre', tipo: 'cierre', tema: 'marron',
    kicker: 'Guardala en tu celular', titulo: 'capillasantaana.com.ar',
    texto: 'Abrila desde el navegador y tocá «Agregar a pantalla de inicio»: queda como una app, y funciona aunque te quedes sin señal.',
    pie: 'Link en la bio · Compartila con quien la necesite' },

  // Posteos sueltos
  { archivo: '02-novena-de-navidad', tema: 'azul', captura: 'novenas',
    kicker: 'Del 16 al 24 de diciembre', titulo: 'Novena de Navidad', texto: 'Nueve días para preparar el corazón. La web te muestra la oración de cada día.',
    puntos: ['Día por día', 'Para rezar en familia', 'También en PDF'] },
  { archivo: '03-camino-de-adviento', tema: 'violeta', captura: 'adviento',
    kicker: 'Tiempo de Adviento', titulo: 'Un paso cada día', texto: 'Palabra, gesto y oración para cada día hasta la Navidad, con la corona de Adviento.',
    puntos: ['Evangelio del día', 'Un gesto concreto', 'Cuenta regresiva'] },
  { archivo: '04-arma-el-pesebre', tema: 'azul', captura: 'pesebre',
    kicker: 'Juego de Navidad', titulo: 'Armá el pesebre', texto: 'Tocá cada figura, ponela en el pesebre y descubrí quiénes estuvieron en el nacimiento de Jesús.',
    puntos: ['Para chicos', 'Desde el celular', 'Sin descargar nada'] },
  { archivo: '05-cancionero', tema: 'verde', captura: 'cancionero2',
    kicker: 'Música para la Misa', titulo: 'Cancionero', texto: 'Más de 500 cantos para la Misa, la Virgen y cada tiempo litúrgico.',
    puntos: ['Letra completa', 'Acordes para guitarra', 'Lista para compartir'] },
  { archivo: '06-juegos-para-chicos', tema: 'verde', captura: 'juegos',
    kicker: 'Aprender jugando', titulo: 'Juegos católicos', texto: 'Ahorcado, sopa de letras, memotest, crucigramas y juegos para los más chiquitos.',
    puntos: ['Pintá y coloreá', 'La oveja perdida', 'La pesca milagrosa'] },
  { archivo: '07-descargas', tema: 'verde', captura: 'descargas',
    kicker: 'Material gratis', titulo: 'Descargas en PDF', texto: 'Para imprimir, llevar en el celular o usar en la Misa y en los grupos.',
    puntos: ['2 cancioneros', 'Novenas y Rosario', 'Examen de conciencia'] },
  { archivo: '08-sacramentos', tema: 'azul', captura: 'sacramentos',
    kicker: 'Vida sacramental', titulo: 'Sacramentos', texto: 'Qué se necesita para bautizar, tomar la Comunión, confirmarse, casarse o confesarse.',
    puntos: ['Requisitos claros', 'Cómo empezar', 'Consultas por WhatsApp'] },
  { archivo: '09-calendario-liturgico', tema: 'marron', captura: 'calendario',
    kicker: 'Año litúrgico', titulo: 'El tiempo de Dios', texto: 'En qué tiempo estamos, por qué cambian los colores y cómo vivir cada etapa.',
    puntos: ['Adviento y Navidad', 'Cuaresma y Pascua', 'Tiempo Ordinario'] },
  { archivo: '10-rosario-guiado', tema: 'marron', captura: 'oraciones',
    kicker: 'Oración', titulo: 'Rosario guiado', texto: 'Rezá el Rosario paso a paso con los misterios que corresponden a cada día.',
    puntos: ['Misterios del día', 'Oraciones básicas', 'Desde el celular'] },
  { archivo: '11-sabias-que', tema: 'ambar', captura: 'sabiasque',
    kicker: 'Datos curiosos', titulo: '¿Sabías que…?', texto: 'Historias y curiosidades de la Biblia, los santos, la Misa y la fe católica.',
    puntos: ['Antiguo y Nuevo Testamento', 'Ciencia y fe', 'Para compartir'] },
  { archivo: '12-botiquin-espiritual', tema: 'marron', captura: 'santoral',
    kicker: 'Santoral', titulo: 'Botiquín espiritual', texto: 'Contale qué te pasa y te sugiere un santo que acompaña y una oración para ese momento.',
    puntos: ['Salud', 'Trabajo', 'Familia y duelo'] },
  { archivo: '13-quiz-por-edades', tema: 'ambar', captura: 'quiz',
    kicker: 'Desafíos por edades', titulo: 'Quiz de la fe', texto: 'Preguntas pensadas para cada etapa: de los 6 años a los adultos.',
    puntos: ['Camino a la Comunión', 'Confirmación', 'Teología para adultos'] },
  { archivo: '14-avisos-y-novedades', tema: 'marron', captura: 'avisos',
    kicker: 'Enterate primero', titulo: 'Avisos y novedades', texto: 'Cambios de horario, eventos y novedades de la semana, en la página de inicio.',
    puntos: ['Siempre actualizado', 'Canal de WhatsApp'] },
];

const LOGO = 'data:image/png;base64,' + fs.readFileSync(path.join(RAIZ, 'icono-nav.png')).toString('base64');
const imgData = f => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
const FOTO = 'data:image/webp;base64,' + fs.readFileSync(path.join(RAIZ, '2.webp')).toString('base64');

function css(formato) {
  const h = formato === 'historia' ? 1920 : 1350;
  return `
  @import url('${BASE}assets/fonts/fonts.css');
  *{margin:0;padding:0;box-sizing:border-box}
  html,body{width:1080px;height:${h}px;overflow:hidden}
  body{font-family:'Montserrat',sans-serif;color:#fcfcf0;position:relative}
  .marco{position:absolute;inset:28px;border:2px solid rgba(230,195,106,.28);border-radius:34px;pointer-events:none;z-index:5}
  .pill{display:inline-flex;align-items:center;gap:16px;background:#fcfaf0;color:#3b2720;border-radius:60px;padding:14px 34px 14px 22px;
        font-family:'Cormorant Garamond',serif;font-weight:600;font-size:38px;box-shadow:0 10px 30px rgba(0,0,0,.18)}
  .pill img{height:46px}
  .kicker{font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:#e6c36a;font-size:28px}
  h1{font-family:'Playfair Display',serif;font-weight:700;line-height:1.04;letter-spacing:-.01em}
  .texto{font-size:34px;line-height:1.42;color:rgba(252,252,240,.9);font-weight:400}
  .url{font-weight:700;color:#e6c36a;font-size:30px;letter-spacing:.01em}
  ul{list-style:none}
  li{font-size:30px;font-weight:600;padding:14px 0 14px 46px;position:relative;line-height:1.25;color:#fcfcf0}
  li:before{content:'';position:absolute;left:4px;top:24px;width:20px;height:20px;border-radius:50%;border:3px solid #e6c36a;background:rgba(230,195,106,.25)}
  .tel{position:absolute;background:#16110e;border-radius:74px;padding:16px;box-shadow:0 40px 80px rgba(0,0,0,.45),0 0 0 3px rgba(230,195,106,.45)}
  .tel .pant{width:100%;height:100%;border-radius:60px;overflow:hidden;background:#f5f5f0;position:relative}
  .tel .pant img{width:100%;display:block}
  .tel .estado{height:52px;background:#fbf8ee;display:flex;align-items:center;padding:6px 40px 0;font-weight:700;font-size:19px;color:#16110e}
  .tel .isla{position:absolute;top:28px;left:50%;transform:translateX(-50%);width:130px;height:36px;border-radius:20px;background:#16110e;z-index:2}
  .halo{position:absolute;border-radius:50%;border:2px dashed rgba(230,195,106,.25)}
  `;
}

function fondo(tema) {
  const [a, b] = TEMAS[tema || 'marron'];
  return `background:radial-gradient(120% 90% at 85% 75%, ${b} 0%, ${a} 70%);`;
}

function telefono(captura, x, y, ancho) {
  const alto = Math.round(ancho * 844 / 390) + 32;
  return `<div class="tel" style="left:${x}px;top:${y}px;width:${ancho + 32}px;height:${alto}px"><div class="isla"></div>
    <div class="pant"><div class="estado">9:41</div><img src="${imgData(path.join(CAPTURAS, captura + '.png'))}"></div></div>`;
}

function htmlPantalla(p, formato) {
  const ul = (p.puntos || []).map(t => `<li>${t}</li>`).join('');
  if (formato === 'historia') {
    return `<body style="${fondo(p.tema)}"><div class="marco"></div>
      <div style="position:absolute;left:80px;right:80px;top:110px">
        <div class="pill"><img src="${LOGO}">Capilla Santa Ana</div>
        <div class="kicker" style="margin-top:70px">${p.kicker}</div>
        <h1 style="font-size:104px;margin-top:22px">${p.titulo}</h1>
        <p class="texto" style="margin-top:28px;font-size:36px">${p.texto}</p>
      </div>
      <div class="halo" style="width:940px;height:940px;left:70px;top:860px"></div>
      ${telefono(p.captura, 224, 680, 600)}
      <div style="position:absolute;left:0;right:0;bottom:0;height:460px;background:linear-gradient(transparent, ${TEMAS[p.tema || 'marron'][0]} 62%)"></div>
      <div style="position:absolute;left:0;right:0;bottom:120px;text-align:center">
        <div class="pill" style="font-family:Montserrat;font-weight:700;font-size:32px;padding:22px 46px">🔗 Link en la bio</div>
        <div class="url" style="margin-top:26px">capillasantaana.com.ar</div>
      </div></body>`;
  }
  return `<body style="${fondo(p.tema)}"><div class="marco"></div>
    <div style="position:absolute;left:84px;top:84px"><div class="pill"><img src="${LOGO}">Capilla Santa Ana</div></div>
    <div style="position:absolute;left:84px;right:84px;top:250px">
      <div class="kicker">${p.kicker}</div>
      <h1 style="font-size:${p.titulo.length > 18 ? 92 : 108}px;margin-top:18px">${p.titulo}</h1>
      <p class="texto" style="margin-top:24px;max-width:900px">${p.texto}</p>
    </div>
    <div class="halo" style="width:700px;height:700px;left:470px;top:760px"></div>
    ${telefono(p.captura, 560, 690, 410)}
    <div style="position:absolute;left:84px;top:${p.texto.length > 80 ? 770 : 730}px;width:440px"><ul>${ul}</ul></div>
    <div style="position:absolute;left:84px;bottom:84px" class="url">capillasantaana.com.ar</div>
    </body>`;
}

function htmlPortada(p, formato) {
  const h = formato === 'historia' ? 1920 : 1350;
  return `<body style="background:#1d140f">
    <img src="${FOTO}" style="position:absolute;left:0;top:0;width:1080px;height:${h}px;object-fit:cover;object-position:50% 100%">
    <div style="position:absolute;inset:0;background:linear-gradient(180deg, rgba(29,20,15,.55) 0%, rgba(29,20,15,.1) 28%, rgba(29,20,15,.82) 48%, rgba(29,20,15,.97) 70%)"></div>
    <div class="marco"></div>
    <div style="position:absolute;left:84px;top:84px"><div class="pill"><img src="${LOGO}">Capilla Santa Ana</div></div>
    <div style="position:absolute;left:84px;right:84px;bottom:${formato === 'historia' ? 260 : 150}px">
      <div class="kicker">${p.kicker}</div>
      <h1 style="font-size:112px;margin-top:22px">${p.titulo}</h1>
      <p class="texto" style="margin-top:28px">${p.texto}</p>
      <div class="url" style="margin-top:40px;font-size:34px">${p.pie}</div>
    </div></body>`;
}

function htmlCierre(p) {
  return `<body style="${fondo(p.tema)}"><div class="marco"></div>
    <div style="position:absolute;left:84px;top:84px"><div class="pill"><img src="${LOGO}">Capilla Santa Ana</div></div>
    <div class="halo" style="width:760px;height:760px;left:160px;top:300px"></div>
    <div style="position:absolute;left:84px;right:84px;top:330px;text-align:center">
      <div style="font-size:120px">📲</div>
      <div class="kicker" style="margin-top:40px">${p.kicker}</div>
      <h1 style="font-size:78px;margin-top:24px">${p.titulo}</h1>
      <p class="texto" style="margin:34px auto 0;max-width:820px">${p.texto}</p>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:110px;text-align:center">
      <div class="pill" style="font-family:Montserrat;font-weight:700;font-size:30px;padding:22px 44px">${p.pie}</div>
    </div></body>`;
}

async function componer(browser) {
  for (const formato of ['post', 'historia']) {
    const ctx = await browser.newContext({ viewport: { width: 1080, height: formato === 'historia' ? 1920 : 1350 }, deviceScaleFactor: 1 });
    const pg = await ctx.newPage();
    for (const p of PLACAS) {
      // Las historias se hacen de los posteos sueltos y de la portada del carrusel.
      if (formato === 'historia' && p.archivo.startsWith('01-') && p.tipo !== 'portada') continue;
      const cuerpo = p.tipo === 'portada' ? htmlPortada(p, formato) : p.tipo === 'cierre' ? htmlCierre(p) : htmlPantalla(p, formato);
      await pg.goto(BASE + 'index.html', { waitUntil: 'domcontentloaded' }); // mismo origen para las fuentes
      await pg.setContent(`<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><base href="${BASE}"><style>${css(formato)}</style></head>${cuerpo}</html>`, { waitUntil: 'load' });
      await pg.evaluate(() => document.fonts.ready);
      await pg.waitForTimeout(150);
      const nombre = formato === 'historia'
        ? path.join(SALIDA, 'historias', path.basename(p.archivo.startsWith('01-') ? '01-conoce-la-web' : p.archivo) + '.jpg')
        : path.join(SALIDA, 'feed', p.archivo + '.jpg');
      fs.mkdirSync(path.dirname(nombre), { recursive: true });
      await pg.screenshot({ path: nombre, type: 'jpeg', quality: 90 });
      console.log(formato, path.relative(SALIDA, nombre));
    }
    await ctx.close();
  }
}

(async () => {
  const srv = servidor();
  const browser = await chromium.launch();
  try {
    if (!process.argv.includes('--sin-capturas') || !fs.existsSync(CAPTURAS)) await capturar(browser);
    await componer(browser);
  } finally {
    await browser.close();
    srv.close();
  }
})();
