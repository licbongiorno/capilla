// Camino de Adviento — lógica de calendario, corona y seguimiento local.
(function () {
    'use strict';
    const DIA = 86400000;
    const MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
    const $ = (id) => document.getElementById(id);

    // Fecha de hoy en Córdoba (UTC-3), como medianoche UTC para comparar días.
    function hoyCordoba() {
        const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Argentina/Cordoba', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()).split('-');
        return Date.UTC(+p[0], +p[1] - 1, +p[2]);
    }
    // Primer domingo de Adviento: 4 domingos antes de Navidad.
    function inicioAdviento(y) {
        const dow = new Date(Date.UTC(y, 11, 25)).getUTCDay();
        return Date.UTC(y, 11, 25 - (dow === 0 ? 7 : dow) - 21);
    }
    const fechaTxt = (t) => { const d = new Date(t); return d.getUTCDate() + ' de ' + MESES[d.getUTCMonth()]; };

    const hoy = hoyCordoba();
    const fHoy = new Date(hoy);
    const anio = fHoy.getUTCFullYear();
    const inicio = inicioAdviento(anio);
    const navidad = Date.UTC(anio, 11, 25);

    // Estado de la temporada
    let modo, semana = 0, diaHoy = null;
    if (hoy >= inicio && hoy < navidad) { modo = 'adviento'; semana = Math.min(4, Math.floor((hoy - inicio) / (7 * DIA)) + 1); }
    else if (hoy >= navidad) { modo = 'navidad'; semana = 5; }
    else { modo = 'fuera'; }
    if (fHoy.getUTCMonth() === 11 && fHoy.getUTCDate() <= 25) diaHoy = fHoy.getUTCDate();
    const inicioRef = inicio; // si estamos antes del Adviento, es el de este mismo año

    const abierta = (d) => modo !== 'adviento' || (diaHoy !== null && d <= diaHoy);

    // --- Seguimiento local
    const CLAVE = 'adviento-hechos-' + anio;
    let hechos = [];
    try { hechos = JSON.parse(localStorage.getItem(CLAVE)) || []; } catch (e) { hechos = []; }
    const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(hechos)); } catch (e) {} };

    // --- Encabezado
    const estado = $('adEstado');
    if (modo === 'adviento') {
        const faltan = Math.round((navidad - hoy) / DIA);
        const esDomingo = fHoy.getUTCDay() === 0;
        estado.innerHTML = (esDomingo ? '<strong>Hoy es el ' + ['primer','segundo','tercer','cuarto'][semana - 1] + ' domingo de Adviento.</strong> ' : '<strong>Semana ' + semana + ' de Adviento</strong> · ') +
            (faltan === 1 ? '¡Mañana es Navidad!' : 'Faltan <strong>' + faltan + ' días</strong> para Navidad.');
    } else if (modo === 'navidad') {
        estado.innerHTML = '<strong>¡Feliz Navidad!</strong> El Niño ya nació. Podés volver a recorrer todo el camino.';
    } else {
        estado.innerHTML = 'El próximo Adviento empieza el <strong>domingo ' + fechaTxt(inicioRef) + '</strong>. Mientras tanto, podés recorrer el camino completo.';
    }

    // --- Corona (SVG)
    function dibujarCorona(encendidas) {
        const svg = $('adCorona');
        const ns = 'http://www.w3.org/2000/svg';
        const el = (tag, at) => { const n = document.createElementNS(ns, tag); for (const k in at) n.setAttribute(k, at[k]); return n; };
        // ramas
        svg.appendChild(el('ellipse', { cx: 150, cy: 150, rx: 125, ry: 30, fill: 'none', stroke: '#2F6B3A', 'stroke-width': 18 }));
        svg.appendChild(el('ellipse', { cx: 150, cy: 150, rx: 125, ry: 30, fill: 'none', stroke: '#4C8F55', 'stroke-width': 7, 'stroke-dasharray': '6 9' }));
        [[40,148],[95,172],[205,172],[262,148],[150,123]].forEach(([x, y]) => svg.appendChild(el('circle', { cx: x, cy: y, r: 5, fill: '#B3261E' })));
        // velas: orden de encendido 1 (morada), 2 (morada), 3 (rosa), 4 (morada) + blanca central
        const velas = [
            { x: 62,  y: 150, c: '#5B2A86', h: 70 },
            { x: 112, y: 168, c: '#5B2A86', h: 70 },
            { x: 188, y: 168, c: '#C2557F', h: 70 },
            { x: 238, y: 150, c: '#5B2A86', h: 70 },
            { x: 150, y: 140, c: '#F4EFE6', h: 92, stroke: '#C9BFA8' }
        ];
        velas.forEach((v, i) => {
            const top = v.y - v.h;
            svg.appendChild(el('rect', { x: v.x - 9, y: top, width: 18, height: v.h, rx: 3, fill: v.c, stroke: v.stroke || 'none' }));
            svg.appendChild(el('line', { x1: v.x, y1: top, x2: v.x, y2: top - 6, stroke: '#3a2a20', 'stroke-width': 2 }));
            const lit = i < 4 ? i < encendidas : encendidas >= 5;
            if (lit) {
                svg.appendChild(el('ellipse', { cx: v.x, cy: top - 14, rx: 14, ry: 18, fill: 'rgba(255,196,0,0.18)' }));
                svg.appendChild(el('path', { class: 'llama', d: 'M' + v.x + ' ' + (top - 26) + ' C ' + (v.x + 8) + ' ' + (top - 14) + ', ' + (v.x + 6) + ' ' + (top - 4) + ', ' + v.x + ' ' + (top - 3) + ' C ' + (v.x - 6) + ' ' + (top - 4) + ', ' + (v.x - 8) + ' ' + (top - 14) + ', ' + v.x + ' ' + (top - 26) + ' Z', fill: '#F7B500' }));
            }
        });
        const txt = encendidas >= 5 ? 'Las cuatro velas y la vela de Cristo encendidas: ¡es Navidad!' :
            encendidas === 0 ? 'Las velas todavía están apagadas.' :
            encendidas === 1 ? 'Una vela encendida' : (encendidas + ' velas encendidas');
        $('adCoronaTxt').textContent = 'Corona de Adviento: ' + txt;
        $('adVelasTxt').textContent = encendidas > 0 && encendidas < 5 ? txt + ' · ' + SEMANAS_ADVIENTO[encendidas - 1].tema : txt;
    }
    dibujarCorona(semana);

    // --- Tarjeta del día
    let actual = null;
    function mostrarDia(d, mover) {
        const x = DIAS_ADVIENTO[d];
        if (!x) return;
        actual = d;
        const card = $('adHoy');
        const esHoy = modo === 'adviento' && d === diaHoy || modo === 'navidad' && d === 25 && diaHoy === 25;
        $('hLabel').textContent = (esHoy ? 'Hoy · ' : '') + d + ' de diciembre';
        const fiesta = $('hFiesta');
        fiesta.hidden = !x.fiesta; fiesta.textContent = x.fiesta || '';
        $('hTitulo').textContent = x.t;
        const ant = $('hAntifona');
        if (x.antifona) { ant.hidden = false; ant.innerHTML = '<b>Antífona «Oh» de hoy</b>' + x.antifona; } else { ant.hidden = true; }
        $('hCita').textContent = '«' + x.cita + '»';
        $('hRef').textContent = x.ref;
        $('hRefl').textContent = x.refl;
        const g = $('hGesto');
        g.textContent = x.gesto;
        if (x.enlace) { g.append(' '); const a = document.createElement('a'); a.href = x.enlace.href; a.className = 'ad-link'; a.textContent = x.enlace.texto + ' →'; g.appendChild(a); }
        $('hOracion').textContent = x.oracion;
        $('hCheck').checked = hechos.includes(d);
        card.classList.toggle('rosa', Math.floor((Date.UTC(anio, 11, d) - inicio) / (7 * DIA)) === 2);
        $('hVolver').hidden = !(diaHoy && abierta(diaHoy) && d !== diaHoy);
        document.querySelectorAll('.ad-puerta').forEach((b) => b.classList.toggle('activa', +b.dataset.dia === d));
        if (mover) { card.scrollIntoView({ behavior: 'smooth', block: 'start' }); card.focus({ preventScroll: true }); }
    }

    // Tarjeta especial antes del 1 de diciembre (Adviento ya empezado)
    function mostrarIntro() {
        const s = SEMANAS_ADVIENTO[0];
        $('hLabel').textContent = 'Hoy · Comienza el Adviento';
        $('hFiesta').hidden = true; $('hAntifona').hidden = true;
        $('hTitulo').textContent = 'Encendemos la primera vela';
        $('hCita').textContent = '«Estén prevenidos, porque ustedes no saben qué día vendrá su Señor.»';
        $('hRef').textContent = 'Mt 24, 42';
        $('hRefl').textContent = s.texto + ' El 1 de diciembre se abre la primera puerta del calendario.';
        $('hGesto').textContent = 'Armá la corona de Adviento en tu casa y encendé la primera vela en familia.';
        $('hOracion').textContent = s.oracion;
        $('hCheckWrap').hidden = true;
        $('hCompartir').hidden = true;
    }

    // --- Puertas
    const lista = $('adPuertas');
    for (let d = 1; d <= 25; d++) {
        const x = DIAS_ADVIENTO[d];
        const li = document.createElement('li');
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ad-puerta' + (d === 25 ? ' navidad' : '') + (modo === 'adviento' && d === diaHoy ? ' hoy' : '');
        b.dataset.dia = d;
        const libre = abierta(d);
        b.innerHTML = '<span class="num">' + d + '</span><span class="mini">' + (libre ? x.t : '<i class="fa-solid fa-lock" aria-hidden="true"></i>') + '</span>';
        b.setAttribute('aria-label', d + ' de diciembre' + (libre ? ': ' + x.t : ', se abre ese día'));
        if (!libre) b.setAttribute('aria-disabled', 'true');
        b.addEventListener('click', () => {
            if (!abierta(d)) { toast('Esta puerta se abre el ' + d + ' de diciembre. ¡Paciencia de Adviento!'); return; }
            history.replaceState(null, '', '#dia-' + d);
            mostrarDia(d, true);
        });
        li.appendChild(b);
        lista.appendChild(li);
    }

    function pintarHechos() {
        document.querySelectorAll('.ad-puerta').forEach((b) => {
            const d = +b.dataset.dia;
            const h = hechos.includes(d);
            b.classList.toggle('hecho', h);
            if (abierta(d)) b.setAttribute('aria-label', d + ' de diciembre: ' + DIAS_ADVIENTO[d].t + (h ? ' (gesto hecho)' : ''));
        });
        const disponibles = modo === 'adviento' ? (diaHoy || 0) : 25;
        const n = hechos.filter((d) => d <= Math.max(disponibles, 0)).length;
        $('adBarra').style.width = (n / 25 * 100) + '%';
        $('adProgresoTxt').textContent = n === 0 ? 'Marcá "Lo hice" en cada gesto para ver tu camino.' :
            'Hiciste ' + n + (n === 1 ? ' gesto' : ' gestos') + ' de 25.' + (n === 25 ? ' ¡Camino completo!' : '');
    }

    $('hCheck').addEventListener('change', (e) => {
        if (actual === null) return;
        hechos = hechos.filter((d) => d !== actual);
        if (e.target.checked) hechos.push(actual);
        guardar(); pintarHechos();
        if (e.target.checked) toast('¡Que Dios bendiga ese gesto!');
    });

    $('hVolver').addEventListener('click', () => { history.replaceState(null, '', location.pathname); mostrarDia(diaHoy, true); });

    $('hCompartir').addEventListener('click', async () => {
        const x = DIAS_ADVIENTO[actual];
        const url = 'https://www.capillasantaana.com.ar/profundiza/adviento.html#dia-' + actual;
        const texto = 'Camino de Adviento · ' + actual + ' de diciembre\n«' + x.cita + '» (' + x.ref + ')\nGesto: ' + x.gesto;
        if (navigator.share) {
            try { await navigator.share({ title: 'Camino de Adviento', text: texto, url }); } catch (e) {}
        } else {
            window.open('https://wa.me/?text=' + encodeURIComponent(texto + '\n' + url), '_blank', 'noopener');
        }
    });

    // --- Semanas
    const cont = $('adSemanas');
    SEMANAS_ADVIENTO.forEach((s) => {
        const dom = inicioRef + (s.n - 1) * 7 * DIA;
        const div = document.createElement('article');
        div.className = 'ad-semana' + (modo === 'adviento' && s.n === semana ? ' actual' : '');
        div.innerHTML = '<h3><span class="vela' + (s.color === 'rosa' ? ' rosa' : '') + '" aria-hidden="true"></span>' + s.n + '.ª · ' + s.nombre + '</h3>' +
            '<p class="tema">' + s.tema + '</p>' +
            '<p class="fecha">Domingo ' + fechaTxt(dom) + (modo === 'adviento' && s.n === semana ? ' · <strong>esta semana</strong>' : '') + '</p>' +
            '<p>' + s.texto + '</p>' +
            '<details><summary>Oración para encenderla</summary><p>' + s.oracion + '</p></details>';
        cont.appendChild(div);
    });

    // --- Toast
    let tt;
    function toast(msg) {
        const t = $('adToast');
        t.textContent = msg; t.hidden = false;
        clearTimeout(tt); tt = setTimeout(() => { t.hidden = true; }, 2800);
    }

    // --- Inicio
    pintarHechos();
    const m = location.hash.match(/^#dia-(\d{1,2})$/);
    const pedido = m ? +m[1] : null;
    if (pedido && DIAS_ADVIENTO[pedido] && abierta(pedido)) mostrarDia(pedido, false);
    else if (modo === 'adviento' && diaHoy) mostrarDia(diaHoy, false);
    else if (modo === 'adviento') mostrarIntro();
    else if (modo === 'navidad') mostrarDia(25, false);
    else mostrarDia(1, false);
    if (modo === 'fuera' && !(pedido && DIAS_ADVIENTO[pedido])) $('hLabel').textContent = 'Vista previa · 1 de diciembre';
})();
