// Genera los PDF de /descargas a partir del contenido de la web (oraciones, examen, novenas, Adviento).
// Uso: node herramientas/generar-pdfs.js   (necesita Playwright con Chromium)
const fs = require('fs'), vm = require('vm'), path = require('path'), os = require('os');
const { chromium } = require('playwright');
const R = path.resolve(__dirname, '..') + '/';
const P = R + 'profundiza/';
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(P + 'data-adviento.js', 'utf8') + ';this.S=SEMANAS_ADVIENTO;this.D=DIAS_ADVIENTO', ctx);
vm.runInContext(fs.readFileSync(P + 'data-novenas.js', 'utf8') + ';this.N=NOVENAS', ctx);
vm.runInContext(fs.readFileSync(P + 'data-examen.js', 'utf8') + ';this.E=EXAMEN', ctx);
const orHTML = fs.readFileSync(P + 'oraciones.html', 'utf8');
const misSrc = orHTML.match(/var MIS = (\{[\s\S]*?\n        \]\}\n    \});/);
vm.runInContext('this.M = ' + misSrc[1], ctx);
const exHTML = fs.readFileSync(P + 'examen.html', 'utf8');

const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function oraciones(desde, hasta) {
  const i0 = orHTML.indexOf(desde); const s = orHTML.slice(i0, orHTML.indexOf(hasta, i0));
  return [...s.matchAll(/<article class="ro-or" id="([^"]+)"><h3>([\s\S]*?)<\/h3>\s*<p[^>]*>([\s\S]*?)<\/p><\/article>/g)]
    .map(m => ({ t: m[2].replace(/<a[\s\S]*?<\/a>/g, '').trim(), p: m[3].trim() }));
}
const basicas = oraciones('id="basTitulo"', 'id="otras"');
const momentos = oraciones('id="otrTitulo"', 'sc-faq');
const contricion = basicas.find(o => /contrici/i.test(o.t));
const pasos = exHTML.match(/<ol class="ex-pasos">([\s\S]*?)<\/ol>/)[1];

const CSS = `
@page { size: A4; margin: 18mm 17mm 20mm; }
* { box-sizing: border-box; }
body { font-family: Montserrat, sans-serif; color: #2c2420; font-size: 10.5pt; line-height: 1.55; margin: 0; }
h1, h2, h3 { font-family: 'Playfair Display', serif; color: #4A332D; line-height: 1.2; }
.portada { height: 250mm; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; border: 1.5px solid #c9a227; border-radius: 10mm; padding: 20mm; page-break-after: always; background: radial-gradient(circle at 50% 30%, #fffaf0, #fdf6e3); }
.portada img { height: 30mm; margin-bottom: 8mm; }
.portada .k { letter-spacing: 3px; font-weight: 700; color: #966D09; font-size: 10pt; text-transform: uppercase; }
.portada h1 { font-size: 34pt; margin: 6mm 0 5mm; }
.portada p { font-size: 12pt; max-width: 120mm; color: #5a4a40; }
.portada .pie { margin-top: 16mm; font-family: 'Cormorant Garamond', serif; font-size: 15pt; color: #4A332D; font-weight: 700; }
.portada .url { color: #966D09; font-weight: 600; font-size: 10pt; }
h2 { font-size: 19pt; border-bottom: 1.5px solid #c9a227; padding-bottom: 2mm; margin: 0 0 5mm; }
h2.nueva { page-break-before: always; }
h3 { font-size: 13pt; margin: 5mm 0 1.5mm; }
.bloque { page-break-inside: avoid; margin-bottom: 4mm; }
.cita { font-style: italic; color: #4A332D; border-left: 3px solid #c9a227; padding: 1mm 0 1mm 4mm; margin: 2mm 0; }
.ref { color: #966D09; font-weight: 600; font-size: 9pt; }
.etq { font-weight: 700; color: #966D09; }
.caja { background: #fbf5e6; border-radius: 4mm; padding: 4mm 5mm; margin: 3mm 0; page-break-inside: avoid; }
.intro { font-size: 11pt; color: #4b3c33; }
ol, ul { padding-left: 6mm; margin: 2mm 0; }
li { margin: 1mm 0; }
.check li { list-style: none; position: relative; padding-left: 6mm; }
.check li::before { content: '☐'; position: absolute; left: 0; color: #966D09; }
.check { padding-left: 0; }
.dos { columns: 2; column-gap: 9mm; }
.dos .bloque { break-inside: avoid; }
.dia { display: grid; grid-template-columns: 13mm 1fr; gap: 4mm; page-break-inside: avoid; margin-bottom: 5mm; }
.dia .num { font-family: 'Playfair Display', serif; font-size: 20pt; color: #966D09; text-align: center; line-height: 1; padding-top: 1mm; }
.dia h3 { margin-top: 0; }
.nota { font-size: 9pt; color: #6b5a50; margin-top: 8mm; text-align: center; }
`;
function doc(titulo, k, sub, cuerpo) {
  return `<!DOCTYPE html><html lang="es-AR"><head><meta charset="utf-8"><title>${esc(titulo)} · Capilla Santa Ana</title>
<link rel="stylesheet" href="file://${R}assets/fonts/fonts.css"><style>${CSS}</style></head><body>
<section class="portada"><img src="file://${R}icono.png" alt=""><div class="k">${k}</div><h1>${titulo}</h1><p>${sub}</p>
<div class="pie">Capilla Santa Ana</div><div class="url">capillasantaana.com.ar</div></section>
${cuerpo}
<p class="nota">Material de la Capilla Santa Ana · capillasantaana.com.ar · Se puede imprimir y compartir libremente.</p>
</body></html>`;
}
const PDFS = [];

// 1. Oraciones y Rosario
{
  let c = '<h2>Oraciones básicas</h2>' + basicas.map(o => `<div class="bloque"><h3>${o.t}</h3><p>${o.p}</p></div>`).join('');
  c += '<h2 class="nueva">Cómo rezar el Santo Rosario</h2><ol>'
    + ['Hacé la señal de la cruz y rezá el Credo.', 'Rezá un Padre Nuestro, tres Ave María (por la fe, la esperanza y la caridad) y un Gloria.',
       'Anunciá el primer misterio y, si podés, leé o recordá el pasaje del Evangelio.', 'Rezá un Padre Nuestro, diez Ave María y un Gloria. Podés agregar la jaculatoria «Oh Jesús mío».',
       'Repetí lo mismo con los cinco misterios del día.', 'Al terminar, rezá la Salve y pedí por las intenciones del Papa y de tu comunidad.'].map(x => `<li>${x}</li>`).join('') + '</ol>'
    + '<div class="caja">Los <b>Gozosos</b> se rezan los lunes y sábados; los <b>Dolorosos</b>, los martes y viernes; los <b>Gloriosos</b>, los miércoles y domingos; y los <b>Luminosos</b>, los jueves.</div>';
  for (const g of Object.values(ctx.M)) {
    c += `<div class="bloque"><h3>${g.nombre} <span class="ref">· ${g.dias}</span></h3><ol>` + g.m.map(m => `<li><b>${esc(m[0])}</b> <span class="ref">(${esc(m[1])})</span>. ${esc(m[2])} <i>Fruto: ${esc(m[3])}.</i></li>`).join('') + '</ol></div>';
  }
  c += '<h2 class="nueva">Oraciones para cada momento</h2>' + momentos.map(o => `<div class="bloque"><h3>${o.t}</h3><p>${o.p}</p></div>`).join('');
  PDFS.push(['oraciones-y-rosario', doc('Oraciones y Santo Rosario', 'Para rezar en casa', 'Las oraciones básicas del cristiano, los misterios del Rosario para cada día y oraciones para distintos momentos.', c)]);
}
// 2. Examen de conciencia
{
  let c = '';
  let primero = true;
  for (const g of Object.values(ctx.E)) {
    c += `<h2${primero ? '' : ' class="nueva"'}>Examen para ${g.nombre.toLowerCase()} <span class="ref" style="font-size:10pt">· ${esc(g.sub)}</span></h2><p class="intro">${esc(g.intro)}</p>`;
    primero = false;
    c += g.grupos.map(gr => `<div class="bloque"><h3>${esc(gr.t)}</h3><ul class="check">${gr.p.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');
  }
  c += `<h2 class="nueva">Cómo confesarse</h2><ol>${pasos}</ol><div class="caja"><h3 style="margin-top:0">${contricion.t}</h3><p>${contricion.p}</p></div>`;
  PDFS.push(['examen-de-conciencia', doc('Examen de conciencia', 'Para preparar la confesión', 'Guías para chicos, jóvenes y adultos, los pasos para confesarse y el acto de contrición.', c)]);
}
// 3. Novenas
{
  let c = '';
  ctx.N.forEach((n, i) => {
    c += `<h2${i ? ' class="nueva"' : ''}>${esc(n.nombre)}</h2><p class="intro">${esc(n.intro)}</p>`
      + `<div class="caja"><span class="etq">Para empezar cada día:</span> ${esc(n.apertura)}</div>`
      + `<div class="dos">` + n.dias.map((d, k) => `<div class="bloque"><h3>Día ${k + 1}: ${esc(d[0])}</h3><p>${esc(d[1])}</p><p class="cita" style="font-style:normal">${esc(d[2])}</p></div>`).join('') + '</div>'
      + `<div class="caja"><span class="etq">Para terminar cada día:</span> ${esc(n.cierre)}</div>`;
  });
  PDFS.push(['novenas', doc('Novenas', 'Nueve días de oración', ctx.N.map(n => n.nombre.replace('Novena ', '')).join(' · ').replace(/^a /, 'A ') + '.', c)]);
}
// 4. Adviento
{
  let c = '<h2>Las cuatro velas de la corona</h2>' + ctx.S.map(s => `<div class="bloque"><h3>Semana ${s.n}: ${esc(s.nombre)} <span class="ref">· ${esc(s.tema)} · vela ${esc(s.color)}</span></h3><p>${esc(s.texto)}</p><p class="cita">${esc(s.oracion)}</p></div>`).join('');
  c += '<h2 class="nueva">Un paso cada día, del 1 al 25 de diciembre</h2>';
  for (let i = 1; i <= 25; i++) {
    const d = ctx.D[i];
    c += `<div class="dia"><div class="num">${i}</div><div><h3>${esc(d.t)}${d.fiesta ? ` <span class="ref">· ${esc(d.fiesta)}</span>` : ''}</h3><p class="cita">«${esc(d.cita)}» <span class="ref">(${esc(d.ref)})</span></p><p>${esc(d.refl)}</p><p><span class="etq">Gesto:</span> ${esc(d.gesto)}</p><p><span class="etq">Oración:</span> ${esc(d.oracion)}</p></div></div>`;
  }
  PDFS.push(['camino-de-adviento', doc('Camino de Adviento', 'Hacia la Navidad', 'La corona de Adviento y un paso para cada día de diciembre: una Palabra, un gesto y una oración.', c)]);
}

(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  const tmp = path.join(os.tmpdir(), 'capilla-pdf.html');
  for (const [slug, html] of PDFS) {
    fs.writeFileSync(tmp, html);
    await p.goto('file://' + tmp); await p.waitForTimeout(300);
    await p.pdf({ path: R + 'descargas/' + slug + '.pdf', format: 'A4', printBackground: true, displayHeaderFooter: true,
      headerTemplate: '<span></span>',
      footerTemplate: '<div style="width:100%;font-size:8px;color:#966D09;font-family:sans-serif;display:flex;justify-content:space-between;padding:0 17mm"><span>Capilla Santa Ana · capillasantaana.com.ar</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>',
      margin: { top: '16mm', bottom: '18mm', left: '17mm', right: '17mm' } });
    console.log('ok', slug);
  }
  await b.close();
})();
