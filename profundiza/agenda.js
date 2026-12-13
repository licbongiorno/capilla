// Agenda: próximos días, semana tipo y fechas del año, con botón para agendar en Google Calendar.
(function () {
    'use strict';
    const DIA = 86400000;
    const MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
    const DSEM = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
    const $ = (id) => document.getElementById(id);
    const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Argentina/Cordoba', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()).split('-');
    const hoy = Date.UTC(+p[0], +p[1] - 1, +p[2]);
    const anio = +p[0];
    const d = (t) => new Date(t);
    const fTxt = (t) => d(t).getUTCDate() + ' de ' + MESES[d(t).getUTCMonth()];
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    function pascua(y) {
        const a = y % 19, b = Math.floor(y / 100), c = y % 100, dd = Math.floor(b / 4), e = b % 4;
        const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - dd - g + 15) % 30;
        const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
        return Date.UTC(y, Math.floor((h + l - 7 * m + 114) / 31) - 1, ((h + l - 7 * m + 114) % 31) + 1);
    }
    function fechaAnual(f, y) {
        let m;
        if ((m = /^pascua([+-]\d+)$/.exec(f))) return pascua(y) + (+m[1]) * DIA;
        if (f === 'adviento') { const dow = d(Date.UTC(y, 11, 25)).getUTCDay(); return Date.UTC(y, 11, 25 - (dow === 0 ? 7 : dow) - 21); }
        if (f === 'julio-4dom') { const dow = d(Date.UTC(y, 6, 1)).getUTCDay(); return Date.UTC(y, 6, 1 + ((7 - dow) % 7) + 21); }
        m = /^(\d\d)-(\d\d)$/.exec(f); return Date.UTC(y, +m[1] - 1, +m[2]);
    }
    const semanaDelMes = (t) => Math.floor((d(t).getUTCDate() - 1) / 7) + 1;
    const ocurre = (ev, t) => d(t).getUTCDay() === ev.dia && (!ev.semanas || ev.semanas.includes(semanaDelMes(t)));

    // Enlace para agendar en Google Calendar (hora de Córdoba)
    function gcal(t, titulo, ini, fin, det) {
        const ymd = d(t).toISOString().slice(0, 10).replace(/-/g, '');
        const dates = ini ? ymd + 'T' + ini.replace(':', '') + '00/' + ymd + 'T' + (fin || ini).replace(':', '') + '00' : ymd + '/' + d(t + DIA).toISOString().slice(0, 10).replace(/-/g, '');
        return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(titulo + ' · Capilla Santa Ana') + '&dates=' + dates +
            '&ctz=America/Argentina/Cordoba&location=' + encodeURIComponent('Capilla Santa Ana, Villa Parque Santa Ana, Córdoba') + '&details=' + encodeURIComponent((det || '') + ' www.capillasantaana.com.ar');
    }
    const btnAgendar = (t, x) => '<a class="ag-agendar" href="' + gcal(t, x.t, x.ini, x.fin, x.det) + '" target="_blank" rel="noopener" aria-label="Agendar ' + esc(x.t) + ' del ' + fTxt(t) + ' en Google Calendar"><i class="far fa-calendar-plus" aria-hidden="true"></i></a>';

    // Fechas especiales de este año y el próximo
    const especiales = [];
    [anio, anio + 1].forEach((y) => AGENDA_ANUAL.forEach((x) => especiales.push(Object.assign({ fecha: fechaAnual(x.f, y) }, x))));
    especiales.sort((a, b) => a.fecha - b.fecha);

    // --- Próximos 14 días
    const dias = [];
    for (let i = 0; i < 14; i++) {
        const t = hoy + i * DIA;
        const evs = AGENDA_SEMANAL.filter((ev) => ocurre(ev, t)).sort((a, b) => a.ini.localeCompare(b.ini));
        const esp = especiales.filter((x) => x.fecha === t);
        if (evs.length || esp.length) dias.push({ t, evs, esp });
    }
    $('agProximos').innerHTML = dias.map((x) => {
        const rel = x.t === hoy ? 'Hoy' : x.t === hoy + DIA ? 'Mañana' : DSEM[d(x.t).getUTCDay()];
        return '<li class="ag-dia' + (x.t === hoy ? ' hoy' : '') + '"><div class="ag-fecha"><span>' + rel + '</span><strong>' + d(x.t).getUTCDate() + '</strong><span>' + MESES[d(x.t).getUTCMonth()].slice(0, 3) + '</span></div><ul>' +
            x.esp.map((e) => '<li class="ag-ev especial"><i class="fas ' + e.icono + '" aria-hidden="true"></i><div><a href="' + e.link + '"><strong>' + esc(e.t) + '</strong></a>' + (e.det ? '<small>' + esc(e.det) + '</small>' : '') + '</div>' + btnAgendar(x.t, e) + '</li>').join('') +
            x.evs.map((e) => '<li class="ag-ev ' + e.tipo + '"><i class="fas ' + e.icono + '" aria-hidden="true"></i><div><span class="ag-hora">' + e.ini + ' hs</span> <a href="' + e.link + '"><strong>' + esc(e.t) + '</strong></a><small>' + esc(e.det) + '</small></div>' + btnAgendar(x.t, e) + '</li>').join('') +
            '</ul></li>';
    }).join('');

    // --- Semana tipo
    const orden = [1, 2, 3, 4, 5, 6, 0];
    $('agSemana').innerHTML = orden.map((n) => {
        const evs = AGENDA_SEMANAL.filter((e) => e.dia === n).sort((a, b) => a.ini.localeCompare(b.ini));
        return '<div class="ag-col' + (d(hoy).getUTCDay() === n ? ' hoy' : '') + '"><h3>' + DSEM[n] + '</h3>' + (evs.length ? evs.map((e) => '<p class="' + e.tipo + '"><span>' + e.ini + '</span>' + esc(e.t) + (e.semanas ? ' <em>(' + e.semanas.join('º y ') + 'º del mes)</em>' : '') + '</p>').join('') : '<p class="vacio">—</p>') + '</div>';
    }).join('');

    // --- Fechas del año (próximos 12 meses)
    const anual = especiales.filter((x) => x.fecha >= hoy && x.fecha < hoy + 366 * DIA);
    $('agAnual').innerHTML = anual.map((x) => {
        const falta = Math.round((x.fecha - hoy) / DIA);
        return '<li class="' + (x.destacada ? 'destacada' : '') + '"><div class="ag-af"><strong>' + d(x.fecha).getUTCDate() + '</strong><span>' + MESES[d(x.fecha).getUTCMonth()].slice(0, 3) + (d(x.fecha).getUTCFullYear() !== anio ? ' ' + d(x.fecha).getUTCFullYear() : '') + '</span></div>' +
            '<div class="ag-ai"><a href="' + x.link + '"><strong>' + esc(x.t) + '</strong></a><small>' + DSEM[d(x.fecha).getUTCDay()] + (falta === 0 ? ' · ¡hoy!' : falta === 1 ? ' · mañana' : ' · faltan ' + falta + ' días') + (x.det ? ' · ' + esc(x.det) : '') + '</small></div>' + btnAgendar(x.fecha, x) + '</li>';
    }).join('');
})();
