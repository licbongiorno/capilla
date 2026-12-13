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
        const el = (tag, at, padre) => { const n = document.createElementNS(ns, tag); for (const k in at) n.setAttribute(k, at[k]); (padre || svg).appendChild(n); return n; };
        svg.setAttribute('viewBox', '0 0 320 230');
        const CX = 160, CY = 182, RX = 128, RY = 32;

        // --- Degradados
        const defs = el('defs', {});
        const grad = (id, stops, at) => { const g = el(at && at.r ? 'radialGradient' : 'linearGradient', Object.assign({ id }, at || { x1: 0, x2: 1, y1: 0, y2: 0 }), defs); stops.forEach(([o, c, op]) => el('stop', { offset: o, 'stop-color': c, 'stop-opacity': op == null ? 1 : op }, g)); };
        const tonos = { morada: ['#3B1659', '#6E3AA0', '#8C5BBC'], rosa: ['#8E2E55', '#C9608A', '#E28DAE'], blanca: ['#CFC6B4', '#FBF8F1', '#FFFFFF'] };
        for (const k in tonos) { const [o, m, c] = tonos[k]; grad('cv-' + k, [[0, o], [0.35, c], [0.6, m], [1, o]]); grad('ct-' + k, [[0, m], [1, c]]); }
        grad('halo', [[0, '#FFD66B', 0.55], [0.4, '#FFB52E', 0.18], [1, '#FFB52E', 0]], { r: '50%', cx: '50%', cy: '50%' });
        grad('llamaExt', [[0, '#FF8A00'], [0.6, '#FFB300'], [1, '#FFE07A']], { x1: 0, x2: 0, y1: 1, y2: 0 });
        grad('llamaInt', [[0, '#FFF4C2'], [1, '#FFFFFF']], { x1: 0, x2: 0, y1: 1, y2: 0 });
        grad('resplandor', [[0, '#FFE9A8', 0.5], [1, '#FFE9A8', 0]], { r: '50%', cx: '50%', cy: '50%' });
        grad('sombra', [[0, '#000', 0.22], [1, '#000', 0]], { r: '50%', cx: '50%', cy: '50%' });

        // Resplandor general según cuántas velas hay encendidas
        if (encendidas > 0) el('ellipse', { cx: CX, cy: 120, rx: 150, ry: 110, fill: 'url(#resplandor)', opacity: Math.min(1, 0.35 + encendidas * 0.15) });
        el('ellipse', { cx: CX, cy: CY + 14, rx: RX + 20, ry: RY + 10, fill: 'url(#sombra)' });

        // Base de follaje (rellena los huecos entre hojas)
        el('ellipse', { cx: CX, cy: CY - 2, rx: RX, ry: RY, fill: 'none', stroke: '#1E4A29', 'stroke-width': 20 });
        // --- Piezas a dibujar ordenadas por profundidad (y)
        const piezas = [];
        const verdes = ['#1F4D2B', '#2E6B3A', '#3F8A4B', '#55A05F'];
        const hoja = (x, y, rot, c, s) => (g) => { el('path', { d: 'M0 0 C 6 -5, 16 -5, 22 0 C 16 5, 6 5, 0 0 Z', fill: c, transform: 'translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')' }, g); };
        // follaje: tres anillos de hojas
        let semilla = 7; const azar = () => (semilla = (semilla * 9301 + 49297) % 233280) / 233280;
        for (let capa = 0; capa < 4; capa++) {
            for (let i = 0; i < 58; i++) {
                const a = (i / 58) * Math.PI * 2 + capa * 0.05;
                const r = 1 + (capa - 1.5) * 0.06 + (azar() - 0.5) * 0.05;
                const x = CX + Math.cos(a) * RX * r, y = CY + Math.sin(a) * RY * r - capa * 3;
                const rot = (a * 180 / Math.PI) + 90 + (azar() - 0.5) * 70;
                piezas.push({ y, draw: hoja(x - 8, y, rot, verdes[(i + capa) % 4], 0.95 + azar() * 0.45) });
            }
        }
        // piñas y bayas
        [0.35, 1.9, 3.5, 5.0].forEach((a) => {
            const x = CX + Math.cos(a) * RX, y = CY + Math.sin(a) * RY + 2;
            piezas.push({ y: y + 1, draw: (g) => { el('ellipse', { cx: x, cy: y, rx: 7, ry: 9, fill: '#6B4226', transform: 'rotate(' + (a * 40) + ' ' + x + ' ' + y + ')' }, g); el('path', { d: 'M' + (x - 5) + ' ' + (y - 3) + ' l5 3 l5 -3 M' + (x - 5) + ' ' + (y + 2) + ' l5 3 l5 -3', stroke: '#3E2614', 'stroke-width': 1.2, fill: 'none' }, g); } });
        });
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2 + 0.2;
            const x = CX + Math.cos(a) * RX * 1.03, y = CY + Math.sin(a) * RY * 1.03 - 2;
            piezas.push({ y: y + 0.5, draw: (g) => { [[0, 0], [5, 2], [2, 5]].forEach(([dx, dy]) => { el('circle', { cx: x + dx, cy: y + dy, r: 3.6, fill: '#B3261E' }, g); el('circle', { cx: x + dx - 1.2, cy: y + dy - 1.2, r: 1, fill: '#FFB3AB' }, g); }); } });
        }

        // --- Velas: 1 y 2 atrás, 3 (rosa) y 4 adelante, Cristo al centro
        const posiciones = [[200, 'morada'], [292, 'morada'], [20, 'rosa'], [112, 'morada']];
        const vela = (x, base, alto, tono, lit, idx) => (g) => {
            const w = 22, top = base - alto;
            el('rect', { x: x - w / 2, y: top, width: w, height: alto, fill: 'url(#cv-' + tono + ')' }, g);
            el('ellipse', { cx: x, cy: base, rx: w / 2, ry: 4, fill: 'url(#cv-' + tono + ')' }, g);
            el('ellipse', { cx: x, cy: top, rx: w / 2, ry: 4, fill: 'url(#ct-' + tono + ')' }, g);
            if (tono === 'blanca') {
                el('path', { d: 'M' + x + ' ' + (top + 20) + ' v26 M' + (x - 7) + ' ' + (top + 29) + ' h14', stroke: '#B8860B', 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
            }
            if (lit) {
                // gotas de cera
                el('path', { d: 'M' + (x - 8) + ' ' + top + ' q 0 12 2 14 q 2 2 2 -4 q 0 -6 1 -10 Z', fill: 'url(#ct-' + tono + ')', opacity: 0.95 }, g);
                el('path', { d: 'M' + (x + 4) + ' ' + top + ' q 1 7 2.5 8 q 2 1 2 -3 q 0 -3 0.5 -5 Z', fill: 'url(#ct-' + tono + ')', opacity: 0.95 }, g);
            }
            el('path', { d: 'M' + x + ' ' + (top - 1) + ' q 1.5 -4 0 -8', stroke: '#2A1D15', 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round' }, g);
            if (lit) {
                el('circle', { cx: x, cy: top - 20, r: 30, fill: 'url(#halo)' }, g);
                const f = el('g', { class: 'llama', style: 'animation-delay:' + (-idx * 0.37) + 's' }, g);
                el('path', { d: 'M' + x + ' ' + (top - 38) + ' C ' + (x + 11) + ' ' + (top - 22) + ', ' + (x + 9) + ' ' + (top - 6) + ', ' + x + ' ' + (top - 5) + ' C ' + (x - 9) + ' ' + (top - 6) + ', ' + (x - 11) + ' ' + (top - 22) + ', ' + x + ' ' + (top - 38) + ' Z', fill: 'url(#llamaExt)' }, f);
                el('path', { d: 'M' + x + ' ' + (top - 27) + ' C ' + (x + 5) + ' ' + (top - 18) + ', ' + (x + 4) + ' ' + (top - 9) + ', ' + x + ' ' + (top - 8) + ' C ' + (x - 4) + ' ' + (top - 9) + ', ' + (x - 5) + ' ' + (top - 18) + ', ' + x + ' ' + (top - 27) + ' Z', fill: 'url(#llamaInt)' }, f);
                el('ellipse', { cx: x, cy: top - 8, rx: 2.6, ry: 3.2, fill: '#5C8DFF', opacity: 0.75 }, f);
            }
        };
        posiciones.forEach(([ang, tono], i) => {
            const a = ang * Math.PI / 180;
            const x = CX + Math.cos(a) * RX * 0.86, base = CY + Math.sin(a) * RY * 0.86 + 2;
            const lit = i < encendidas;
            // cada semana encendida la vela se gasta un poco
            const usadas = encendidas >= 5 ? 4 - i : Math.max(0, encendidas - i);
            const alto = 92 - usadas * 9 - (Math.sin(a) < 0 ? 4 : 0);
            piezas.push({ y: base - 0.1, draw: vela(x, base, alto, tono, lit, i) });
        });
        piezas.push({ y: CY - 0.2, draw: vela(CX, CY + 2, 118, 'blanca', encendidas >= 5, 4) });

        piezas.sort((a, b) => a.y - b.y).forEach((p) => p.draw(svg));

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
        b.className = 'ad-puerta' + (d === 25 ? ' navidad' : '') + (Math.floor((Date.UTC(anio, 11, d) - inicio) / (7 * DIA)) === 2 ? ' gaudete' : '') + (modo === 'adviento' && d === diaHoy ? ' hoy' : '');
        b.dataset.dia = d;
        const libre = abierta(d);
        b.innerHTML = (d === 25 ? '<i class="fa-solid fa-star estrella" aria-hidden="true"></i>' : '') + '<span class="num">' + d + '</span><span class="mini">' + (libre ? x.t : '<i class="fa-solid fa-lock" aria-hidden="true"></i>') + '</span>';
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
        div.innerHTML = '<h3><span class="vela' + (s.color === 'rosa' ? ' rosa' : '') + ((modo === 'adviento' && s.n <= semana) || modo === 'navidad' ? ' encendida' : '') + '" aria-hidden="true"></span>' + s.n + '.ª · ' + s.nombre + '</h3>' +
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
