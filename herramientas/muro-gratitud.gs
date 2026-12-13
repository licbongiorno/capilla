/**
 * Muro de la Gratitud — Capilla Santa Ana
 * Google Apps Script para la planilla "Muro Gratitud Capilla".
 *
 * Cómo instalarlo (una sola vez, unos 5 minutos):
 *  1. Abrí la planilla en Google Drive → menú Extensiones → Apps Script.
 *  2. Borrá todo lo que haya en el editor y pegá este archivo completo. Guardá (ícono del disquete).
 *  3. Botón azul "Implementar" → "Administrar implementaciones" → lápiz de la que ya existe
 *       - Versión: Nueva versión
 *       - Quién tiene acceso: Cualquier usuario   ← importante: sin esto el muro no funciona
 *     Así la dirección (/exec) no cambia y la web lo toma sola.
 *     Si no hay ninguna: "Nueva implementación" → "Aplicación web", Ejecutar como: Yo,
 *     Cualquier usuario, y poné la URL nueva en profundiza/gratitud.html (MURO_URL).
 *  4. Autorizá los permisos que pide Google (es tu propia cuenta).
 *
 * Los mensajes se guardan en una pestaña nueva llamada "Muro".
 * Para ocultar un mensaje, escribí NO en la columna "visible" de esa fila.
 * Si MODERAR = true, los mensajes nuevos entran como PENDIENTE y solo se muestran
 * cuando cambiás esa celda a SI.
 */
const HOJA = 'Muro';
const MODERAR = false;          // true = revisar cada mensaje antes de que aparezca
const AVISAR_A = '';            // opcional: un email para recibir aviso de cada mensaje nuevo
const MAX = { nombre: 40, agradezcoA: 60, mensaje: 600 };

function hoja_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(HOJA);
  if (!sh) {
    sh = ss.insertSheet(HOJA);
    sh.appendRow(['fecha', 'nombre', 'agradezcoA', 'mensaje', 'visible']);
    sh.setFrozenRows(1);
    sh.getRange('A1:E1').setFontWeight('bold');
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function limpiar_(t, max) {
  return String(t == null ? '' : t).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').replace(/^[=+\-@]/, "'$&").trim().slice(0, max);
}

function doGet() {
  const filas = hoja_().getDataRange().getValues().slice(1);
  const mensajes = filas
    .filter(function (r) { return r[3] && String(r[4]).trim().toUpperCase() === 'SI'; })
    .slice(-300)
    .reverse()
    .map(function (r) { return { fecha: r[0], nombre: r[1], agradezcoA: r[2], mensaje: r[3] }; });
  return json_({ ok: true, mensajes: mensajes });
}

function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.web) return json_({ ok: true });               // campo trampa para robots
    const agradezcoA = limpiar_(d.agradezcoA, MAX.agradezcoA);
    const mensaje = limpiar_(d.mensaje, MAX.mensaje);
    if (!agradezcoA || mensaje.length < 3) return json_({ ok: false, error: 'faltan-datos' });
    const nombre = limpiar_(d.nombre, MAX.nombre) || 'Anónimo';
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      hoja_().appendRow([new Date(), nombre, agradezcoA, mensaje, MODERAR ? 'PENDIENTE' : 'SI']);
    } finally {
      lock.releaseLock();
    }
    if (AVISAR_A) {
      MailApp.sendEmail(AVISAR_A, 'Nuevo mensaje en el Muro de la Gratitud',
        nombre + ' agradece a ' + agradezcoA + ':\n\n' + mensaje + (MODERAR ? '\n\nRecordá cambiar "PENDIENTE" por "SI" para publicarlo.' : ''));
    }
    return json_({ ok: true, moderado: MODERAR });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}
