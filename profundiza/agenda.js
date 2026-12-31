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
    const dow = (t) => d(t).getUTCDay();
    // 1.er domingo de Adviento del año y
    const adviento = (y) => Date.UTC(y, 11, 25 - (dow(Date.UTC(y, 11, 25)) === 0 ? 7 : dow(Date.UTC(y, 11, 25))) - 21);
    // Bautismo del Señor: domingo después del 6 de enero (lunes 7 si el 6 cae domingo)
    const bautismo = (y) => { const e = Date.UTC(y, 0, 6); return dow(e) === 0 ? e + DIA : e + (7 - dow(e)) * DIA; };
    function fechaAnual(f, y) {
        let m;
        if ((m = /^pascua([+-]\d+)$/.exec(f))) return pascua(y) + (+m[1]) * DIA;
        if ((m = /^adviento([+-]\d+)?$/.exec(f))) return adviento(y) + (+(m[1] || 0)) * DIA;
        if (f === 'julio-4dom') f = 'dom:07:4';
        if ((m = /^dom:(\d\d):(-?\d)$/.exec(f))) {
            const mes = +m[1] - 1, n = +m[2];
            if (n > 0) { const p1 = Date.UTC(y, mes, 1); return p1 + ((7 - dow(p1)) % 7) * DIA + (n - 1) * 7 * DIA; }
            const u = Date.UTC(y, mes + 1, 0); return u - dow(u) * DIA + (n + 1) * 7 * DIA;
        }
        if (f === 'bautismo') return bautismo(y);
        if (f === 'palabra') { const b = bautismo(y); return b + (dow(b) === 0 ? 14 : 13) * DIA; }
        if (f === 'sagradafamilia') { for (let dd = 26; dd <= 31; dd++) if (dow(Date.UTC(y, 11, dd)) === 0) return Date.UTC(y, 11, dd); return Date.UTC(y, 11, 30); }
        if (f === 'inmaculada') { const t = Date.UTC(y, 11, 8); return dow(t) === 0 ? t + DIA : t; }
        if (f === 'sanjose' || f === 'anunciacion') {
            // Traslados: no se celebran en domingo de Cuaresma ni en Semana Santa (ni en la Octava de Pascua)
            const t = Date.UTC(y, 2, f === 'sanjose' ? 19 : 25), P = pascua(y);
            if (t >= P - 7 * DIA && t <= P + 7 * DIA) return f === 'sanjose' ? P - 8 * DIA : P + 8 * DIA;
            return dow(t) === 0 ? t + DIA : t;
        }
        m = /^(\d\d)-(\d\d)$/.exec(f); return Date.UTC(y, +m[1] - 1, +m[2]);
    }
    const semanaDelMes = (t) => Math.floor((d(t).getUTCDate() - 1) / 7) + 1;
    // Meses sin misa: se cargan en ../avisos.js
    const SIN_MISA = typeof MESES_SIN_MISA !== 'undefined' ? MESES_SIN_MISA : [];
    const SIN_ACT = typeof MESES_SIN_ACTIVIDADES !== 'undefined' ? MESES_SIN_ACTIVIDADES : [];
    const suspendida = (ev, t) => (ev.tipo === 'misa' ? SIN_MISA : SIN_ACT).includes(d(t).toISOString().slice(0, 7));
    const ocurre = (ev, t) => !suspendida(ev, t) && d(t).getUTCDay() === ev.dia && (!ev.semanas || ev.semanas.includes(semanaDelMes(t)));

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

    // --- Cartel de receso: desde un mes antes y hasta que termina el último mes sin misa
    const mesHoy = d(hoy).toISOString().slice(0, 7), mesProx = d(hoy + 31 * DIA).toISOString().slice(0, 7);
    const frase = (meses, que) => {
        const n = meses.filter((x) => x >= mesHoy);
        if (!n.length || n[0] > mesProx) return '';
        const m = n.map((x) => MESES[+x.slice(5) - 1]);
        return 'En ' + (m.length > 1 ? m.slice(0, -1).join(', ') + ' y ' + m[m.length - 1] : m[0]) + ' no ' + que + '.';
    };
    const receso = [frase(SIN_ACT, 'hay actividades'), frase(SIN_MISA, 'habrá misa')].filter(Boolean).join(' ');
    if ($('agReceso') && receso) {
        $('agReceso').querySelector('span').textContent = receso;
        $('agReceso').hidden = false;
    }

    // --- Próximos 14 días
    const dias = [];
    for (let i = 0; i < 14; i++) {
        const t = hoy + i * DIA;
        const evs = AGENDA_SEMANAL.filter((ev) => ocurre(ev, t)).sort((a, b) => a.ini.localeCompare(b.ini));
        const esp = especiales.filter((x) => x.fecha === t);
        if (evs.length || esp.length) dias.push({ t, evs, esp });
    }
    $('agProximos').innerHTML = dias.map((x) => {
        const rel = x.t === hoy ? 'Hoy' : x.t === hoy + DIA ? 'Mañana' : DSEM[dow(x.t)];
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

    // --- Fechas del año (próximos 12 meses), con filtro por tipo
    const anual = especiales.filter((x) => x.fecha >= hoy && x.fecha < hoy + 366 * DIA);
    function pintarAnual(cat) {
        const lista = anual.filter((x) => cat === 'todas' || x.cat === cat);
        $('agAnual').innerHTML = lista.map((x) => {
            const falta = Math.round((x.fecha - hoy) / DIA);
            return '<li class="' + (x.destacada ? 'destacada ' : '') + 'cat-' + (x.cat || 'liturgia') + '"><div class="ag-af"><strong>' + d(x.fecha).getUTCDate() + '</strong><span>' + MESES[d(x.fecha).getUTCMonth()].slice(0, 3) + (d(x.fecha).getUTCFullYear() !== anio ? ' ' + d(x.fecha).getUTCFullYear() : '') + '</span></div>' +
                '<div class="ag-ai"><a href="' + x.link + '"><strong>' + esc(x.t) + '</strong></a><small>' + DSEM[dow(x.fecha)] + (falta === 0 ? ' · ¡hoy!' : falta === 1 ? ' · mañana' : ' · faltan ' + falta + ' días') + (x.det ? ' · ' + esc(x.det) : '') + '</small></div>' + btnAgendar(x.fecha, x) + '</li>';
        }).join('');
    }
    const filtros = document.querySelectorAll('.ag-filtros button');
    filtros.forEach((b) => {
        const n = b.dataset.cat === 'todas' ? anual.length : anual.filter((x) => x.cat === b.dataset.cat).length;
        b.insertAdjacentHTML('beforeend', ' <span class="ag-cuenta">' + n + '</span>');
        b.addEventListener('click', () => {
            filtros.forEach((o) => o.setAttribute('aria-pressed', o === b ? 'true' : 'false'));
            pintarAnual(b.dataset.cat);
        });
    });
    pintarAnual('todas');

    // --- Hoy en la liturgia: tiempo, color y ciclo de lecturas
    if ($('agLiturgia')) {
        const P = pascua(anio), adv = adviento(anio), baut = bautismo(anio);
        let tiempo, color, clase, sig;
        if (hoy < baut) { tiempo = 'Tiempo de Navidad'; color = 'Blanco'; clase = 'blanco'; sig = ['el Tiempo Ordinario', baut + DIA]; }
        else if (hoy < P - 46 * DIA) { tiempo = 'Tiempo Ordinario'; color = 'Verde'; clase = 'verde'; sig = ['la Cuaresma', P - 46 * DIA]; }
        else if (hoy < P - 3 * DIA) { tiempo = 'Cuaresma'; color = 'Morado'; clase = 'morado'; sig = ['el Triduo Pascual', P - 3 * DIA]; }
        else if (hoy < P) { tiempo = 'Triduo Pascual'; color = 'Blanco y rojo'; clase = 'rojo'; sig = ['la Pascua', P]; }
        else if (hoy <= P + 49 * DIA) { tiempo = 'Tiempo de Pascua'; color = 'Blanco'; clase = 'blanco'; sig = ['el Tiempo Ordinario', P + 50 * DIA]; }
        else if (hoy < adv) { tiempo = 'Tiempo Ordinario'; color = 'Verde'; clase = 'verde'; sig = ['el Adviento', adv]; }
        else if (hoy < Date.UTC(anio, 11, 25)) { tiempo = 'Adviento'; color = 'Morado'; clase = 'morado'; sig = ['la Navidad', Date.UTC(anio, 11, 25)]; }
        else { tiempo = 'Tiempo de Navidad'; color = 'Blanco'; clase = 'blanco'; sig = ['el Tiempo Ordinario', bautismo(anio + 1) + DIA]; }
        const anioLit = hoy >= adv ? anio + 1 : anio;
        const ciclo = ['C', 'A', 'B'][anioLit % 3];
        const evang = { A: 'Mateo', B: 'Marcos', C: 'Lucas' }[ciclo];
        const hoyEsp = especiales.filter((x) => x.fecha === hoy).map((x) => esc(x.t));
        const faltan = Math.round((sig[1] - hoy) / DIA);
        $('agLiturgia').innerHTML = '<span class="ag-lit-color ' + clase + '" aria-hidden="true"></span><div><strong>' + tiempo + '</strong>' +
            (hoyEsp.length ? ' · Hoy: ' + hoyEsp.join(', ') : '') +
            '<small>Color litúrgico: ' + color + ' · Ciclo ' + ciclo + ' (Evangelio de ' + evang + ') · Faltan ' + faltan + (faltan === 1 ? ' día' : ' días') + ' para ' + sig[0] + '</small></div><i class="fas fa-chevron-right" aria-hidden="true"></i>';
    }
})();
