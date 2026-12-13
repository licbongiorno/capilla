// Camino de Cuaresma — fechas calculadas desde la Pascua de cada año, monte con el camino y seguimiento local.
(function () {
    'use strict';
    const DIA = 86400000;
    const MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
    const MES3 = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
    const DSEM = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
    const TIPOS = {
        oracion: { nombre: 'Oración', icono: 'fa-hands-praying' },
        ayuno: { nombre: 'Ayuno', icono: 'fa-bowl-food' },
        limosna: { nombre: 'Caridad', icono: 'fa-hand-holding-heart' }
    };
    const TOTAL = DIAS_CUARESMA.length; // 47 (0 = Ceniza, 46 = Pascua)
    const $ = (id) => document.getElementById(id);

    function hoyCordoba() {
        const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Argentina/Cordoba', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()).split('-');
        return Date.UTC(+p[0], +p[1] - 1, +p[2]);
    }
    // Domingo de Pascua (calendario gregoriano, algoritmo anónimo de Meeus).
    function pascua(y) {
        const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
        const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
        const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
        const mes = Math.floor((h + l - 7 * m + 114) / 31), dia = ((h + l - 7 * m + 114) % 31) + 1;
        return Date.UTC(y, mes - 1, dia);
    }
    const fechaTxt = (t) => { const d = new Date(t); return d.getUTCDate() + ' de ' + MESES[d.getUTCMonth()]; };
    const fechaLarga = (t) => DSEM[new Date(t).getUTCDay()] + ' ' + fechaTxt(t);

    const hoy = hoyCordoba();
    let anio = new Date(hoy).getUTCFullYear();
    // Después de Pentecostés se muestra la Cuaresma del año siguiente.
    if (hoy > pascua(anio) + 49 * DIA) anio++;
    const fPascua = pascua(anio);
    const ceniza = fPascua - 46 * DIA;
    const fecha = (i) => ceniza + i * DIA;

    let modo, idxHoy = null;
    if (hoy < ceniza) modo = 'fuera';
    else if (hoy <= fPascua) { modo = 'cuaresma'; idxHoy = Math.round((hoy - ceniza) / DIA); }
    else modo = 'pascua';
    const abierta = (i) => modo !== 'cuaresma' || i <= idxHoy;
    const etapaDe = (i) => ETAPAS_CUARESMA.findIndex((e) => i >= e.desde && i <= e.hasta);
    const esLaetare = (i) => etapaDe(i) === 4;

    // --- Seguimiento local
    const CLAVE = 'cuaresma-hechos-' + anio;
    let hechos = [];
    try { hechos = JSON.parse(localStorage.getItem(CLAVE)) || []; } catch (e) { hechos = []; }
    const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(hechos)); } catch (e) {} };

    // --- Encabezado
    const estado = $('cuEstado');
    if (modo === 'cuaresma') {
        const faltan = Math.round((fPascua - hoy) / DIA);
        const x = DIAS_CUARESMA[idxHoy];
        if (idxHoy === 46) estado.innerHTML = '<strong>¡Felices Pascuas! Cristo resucitó.</strong> Gracias por caminar estos cuarenta días.';
        else estado.innerHTML = (x.fiesta ? '<strong>Hoy es ' + (/^(Primer|Segundo|Tercer|Cuarto|Quinto|Domingo|Miércoles|Lunes|Martes|Jueves|Viernes|Sábado)/.test(x.fiesta) ? 'el ' : '') + x.fiesta.replace(/^(Primer|Segundo|Tercer|Cuarto|Quinto) domingo/, (t) => t.toLowerCase()) + '.</strong> ' : '<strong>' + ETAPAS_CUARESMA[etapaDe(idxHoy)].nombre + ' de Cuaresma</strong> · ') +
            (faltan === 1 ? '¡Mañana es Pascua!' : 'Faltan <strong>' + faltan + ' días</strong> para la Pascua.');
    } else if (modo === 'pascua') {
        estado.innerHTML = '<strong>¡Estamos en tiempo de Pascua!</strong> Podés volver a recorrer el camino. La próxima Cuaresma empieza el ' + fechaTxt(pascua(anio + 1) - 46 * DIA) + ' de ' + (anio + 1) + '.';
    } else {
        estado.innerHTML = 'La Cuaresma ' + anio + ' empieza el <strong>Miércoles de Ceniza, ' + fechaTxt(ceniza) + '</strong>, y termina con la Pascua el <strong>' + fechaTxt(fPascua) + '</strong>. Mientras tanto, podés recorrer el camino completo.';
    }
    $('cuFechas').textContent = 'Cuaresma ' + anio + ': del ' + fechaTxt(ceniza) + ' al ' + fechaTxt(fPascua);

    // --- El monte: camino que sube hacia la cruz
    function dibujarMonte(avance) {
        const svg = $('cuMonte');
        const ns = 'http://www.w3.org/2000/svg';
        const el = (tag, at, padre) => { const n = document.createElementNS(ns, tag); for (const k in at) n.setAttribute(k, at[k]); (padre || svg).appendChild(n); return n; };
        const pascuaYa = avance >= 46;
        const grad = (id, stops, at) => { const g = el(at && at.r ? 'radialGradient' : 'linearGradient', Object.assign({ id }, at || { x1: 0, y1: 0, x2: 0, y2: 1 }), defs); stops.forEach(([o, c, op]) => el('stop', { offset: o, 'stop-color': c, 'stop-opacity': op == null ? 1 : op }, g)); };
        const defs = el('defs', {});
        grad('cuCielo', pascuaYa ? [[0, '#FFD98A'], [0.55, '#FFEFC7'], [1, '#FFF9EA']] : [[0, '#CDB8E3'], [0.6, '#EBDDEF'], [1, '#F8E9DA']]);
        grad('cuLejos', pascuaYa ? [[0, '#E8C99A'], [1, '#D9B98A']] : [[0, '#B9A6C9'], [1, '#C9B6C8']]);
        grad('cuMedio', [[0, '#D7B98E'], [1, '#C4A275']]);
        grad('cuTierra', [[0, '#C79E6B'], [1, '#8E6A42']]);
        grad('cuLuz', [[0, '#FFFBE6', 1], [0.35, '#FFE28A', 0.75], [1, '#FFD15C', 0]], { r: 1, cx: 0.5, cy: 0.5, fx: 0.5, fy: 0.5 });
        grad('cuOlivo', [[0, '#8FA05A'], [1, '#5E7036']]);

        el('rect', { x: 0, y: 0, width: 360, height: 220, rx: 22, fill: 'url(#cuCielo)' });
        // luz detrás de la cruz (siempre suave; en Pascua, sol radiante)
        const luz = el('g', { class: pascuaYa ? 'cu-sol' : '' });
        if (pascuaYa) for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8; el('path', { d: 'M244 40 L' + (244 + Math.cos(a - 0.07) * 190) + ' ' + (40 + Math.sin(a - 0.07) * 190) + ' L' + (244 + Math.cos(a + 0.07) * 190) + ' ' + (40 + Math.sin(a + 0.07) * 190) + 'Z', fill: '#FFF3C4', opacity: 0.45 }, luz); }
        el('circle', { cx: 244, cy: 42, r: pascuaYa ? 80 : 46, fill: 'url(#cuLuz)', opacity: pascuaYa ? 1 : 0.55 }, luz);
        // nubes suaves
        [[60, 40, 1], [140, 24, 0.8], [318, 30, 0.9]].forEach(([x, y, k]) => { const g = el('g', { opacity: 0.75, transform: 'translate(' + x + ' ' + y + ') scale(' + k + ')' }); el('ellipse', { cx: 0, cy: 0, rx: 22, ry: 6, fill: '#FFFFFF' }, g); el('ellipse', { cx: -6, cy: -4, rx: 10, ry: 6, fill: '#FFFFFF' }, g); el('ellipse', { cx: 6, cy: -5, rx: 8, ry: 6, fill: '#FFFFFF' }, g); });
        // montañas lejanas y cerros intermedios
        el('path', { d: 'M0 128 L40 104 L72 118 L112 92 L150 116 L190 100 L230 120 L300 96 L360 116 V220 H0Z', fill: 'url(#cuLejos)', opacity: 0.85 });
        el('path', { d: 'M0 156 Q50 128 104 146 T214 142 T360 140 V220 H0Z', fill: 'url(#cuMedio)', opacity: 0.9 });
        // el Calvario
        el('path', { d: 'M0 220 L0 198 Q80 190 140 158 Q196 122 226 82 Q244 60 262 82 Q296 126 360 154 L360 220 Z', fill: 'url(#cuTierra)' });
        el('path', { d: 'M226 82 Q244 60 262 82 Q250 74 244 72 Q236 74 226 82Z', fill: '#E2C08F', opacity: 0.6 });
        // tres cruces
        const cruz = (x, y, h, op) => { const g = el('g', { opacity: op }); el('rect', { x: x - h * 0.06, y: y - h, width: h * 0.12, height: h, rx: 1.2, fill: '#3B2620' }, g); el('rect', { x: x - h * 0.3, y: y - h * 0.78, width: h * 0.6, height: h * 0.11, rx: 1.2, fill: '#3B2620' }, g); return g; };
        cruz(222, 88, 26, 0.75); cruz(266, 88, 26, 0.75);
        const central = cruz(244, 70, 50, 1);
        if (pascuaYa) el('path', { d: 'M236 36 Q244 42 252 36 L249 54 Q244 51 239 54 Z', fill: '#FFFFFF' }, central);
        // camino de 47 piedras, una por día
        const camino = 'M22 208 C70 208 112 200 140 188 S118 170 150 160 S206 150 186 132 S170 112 204 102 S232 92 240 74';
        const guia = el('path', { d: camino, fill: 'none', stroke: '#EAD7B6', 'stroke-width': 9, 'stroke-linecap': 'round', opacity: 0.9 });
        const largo = guia.getTotalLength ? guia.getTotalLength() : 0;
        if (largo) {
            const domingos = [4, 11, 18, 25, 32, 39];
            for (let i = 0; i <= 46; i++) {
                const p = guia.getPointAtLength(largo * i / 46);
                const dom = domingos.includes(i), hecho = i <= avance;
                const color = hecho ? (i === 25 ? '#C9608A' : (i >= 39 ? '#4A1F6E' : '#6E3AA0')) : '#FFFFFF';
                el('circle', { cx: p.x, cy: p.y, r: dom ? 3.6 : 2.3, fill: color, stroke: hecho ? 'none' : (i === 25 ? '#C9608A' : '#9C7AB8'), 'stroke-width': 1 });
            }
            if (avance >= 0 && !pascuaYa) {
                const p = guia.getPointAtLength(largo * avance / 46);
                const yo = el('g', { class: 'cu-yo' });
                el('circle', { cx: p.x, cy: p.y, r: 10, fill: '#FFE28A', opacity: 0.55 }, yo);
                el('circle', { cx: p.x, cy: p.y, r: 6, fill: '#B8860B', stroke: '#FFFFFF', 'stroke-width': 2 }, yo);
            }
        }
        // olivos y piedras en primer plano
        const olivo = (x, y, k) => { const g = el('g', { transform: 'translate(' + x + ' ' + y + ') scale(' + k + ')' }); el('path', { d: 'M0 0 q-1 -8 1 -14 q1 6 3 2', stroke: '#5A4030', 'stroke-width': 2, fill: 'none' }, g); el('ellipse', { cx: 0, cy: -18, rx: 11, ry: 7, fill: 'url(#cuOlivo)' }, g); el('ellipse', { cx: -7, cy: -14, rx: 7, ry: 5, fill: 'url(#cuOlivo)' }, g); el('ellipse', { cx: 7, cy: -13, rx: 7, ry: 5, fill: '#6E8040' }, g); };
        olivo(44, 196, 1.15); olivo(316, 178, 1); olivo(338, 192, 0.8);
        [[96, 204], [200, 196], [290, 204], [70, 214]].forEach(([x, y]) => el('ellipse', { cx: x, cy: y, rx: 7, ry: 3, fill: '#7A5A38', opacity: 0.45 }));
    }
    const avance = modo === 'cuaresma' ? idxHoy : (modo === 'pascua' ? 46 : -1);
    dibujarMonte(avance);
    $('cuMonteTxt').textContent = modo === 'cuaresma' ? (idxHoy === 46 ? '¡Llegamos! La cruz se volvió luz.' : 'Vas por el día ' + (idxHoy + 1) + ' de ' + TOTAL + ' del camino hacia la Pascua.') :
        modo === 'pascua' ? 'Camino recorrido: ¡Cristo resucitó!' : 'Cuarenta días de subida hacia la cruz y la luz de la Pascua.';
    $('cuMonte').querySelector('title').textContent = 'Camino de Cuaresma: un sendero que sube hacia la cruz. ' + $('cuMonteTxt').textContent;

    // --- Tarjeta del día
    let actual = null;
    function mostrarDia(i, mover) {
        const x = DIAS_CUARESMA[i];
        if (!x) return;
        actual = i;
        const card = $('cuHoy');
        const esHoy = modo === 'cuaresma' && i === idxHoy;
        $('hLabel').textContent = (esHoy ? 'Hoy · ' : (modo === 'fuera' ? 'Vista previa · ' : '')) + fechaLarga(fecha(i));
        const fiesta = $('hFiesta');
        fiesta.hidden = !x.fiesta; fiesta.textContent = x.fiesta || '';
        const t = TIPOS[x.tipo];
        $('hTipo').innerHTML = '<i class="fa-solid ' + t.icono + '" aria-hidden="true"></i> ' + t.nombre;
        $('hTitulo').textContent = x.t;
        $('hCita').textContent = '«' + x.cita + '»';
        $('hRef').textContent = x.ref;
        $('hRefl').textContent = x.refl;
        $('hGesto').textContent = x.gesto;
        $('hOracion').textContent = x.oracion;
        $('hCheck').checked = hechos.includes(i);
        card.classList.toggle('rosa', esLaetare(i));
        card.classList.toggle('pascua', i === 46);
        $('hVolver').hidden = !(modo === 'cuaresma' && i !== idxHoy);
        document.querySelectorAll('.ad-puerta').forEach((b) => b.classList.toggle('activa', +b.dataset.i === i));
        if (mover) { card.scrollIntoView({ behavior: 'smooth', block: 'start' }); card.focus({ preventScroll: true }); }
    }

    // --- Puertas, agrupadas por semana
    const cont = $('cuSemanas');
    ETAPAS_CUARESMA.forEach((e, n) => {
        const sec = document.createElement('div');
        sec.className = 'cu-etapa' + (n === 4 ? ' laetare' : '') + (n === 7 ? ' es-pascua' : '');
        sec.innerHTML = '<h3>' + e.nombre + ' <span>· ' + e.tema + '</span></h3>';
        const ul = document.createElement('ul');
        ul.className = 'ad-puertas';
        for (let i = e.desde; i <= e.hasta; i++) {
            const x = DIAS_CUARESMA[i];
            const f = new Date(fecha(i));
            const li = document.createElement('li');
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'ad-puerta' + (n === 4 ? ' gaudete' : '') + (i === 46 ? ' navidad' : '') + (modo === 'cuaresma' && i === idxHoy ? ' hoy' : '') + (f.getUTCDay() === 0 ? ' domingo' : '');
            b.dataset.i = i;
            const libre = abierta(i);
            b.innerHTML = (i === 46 ? '<i class="fa-solid fa-sun estrella" aria-hidden="true"></i>' : '') + '<span class="mes">' + DSEM[f.getUTCDay()].slice(0, 3) + '</span><span class="num">' + f.getUTCDate() + '</span><span class="mes">' + MES3[f.getUTCMonth()] + '</span><span class="mini">' + (libre ? x.t : '<i class="fa-solid fa-lock" aria-hidden="true"></i>') + '</span>';
            if (!libre) b.setAttribute('aria-disabled', 'true');
            b.addEventListener('click', () => {
                if (!abierta(i)) { toast('Este día se abre el ' + fechaTxt(fecha(i)) + '. ¡Un paso a la vez!'); return; }
                history.replaceState(null, '', '#dia-' + (i + 1));
                mostrarDia(i, true);
            });
            li.appendChild(b);
            ul.appendChild(li);
        }
        sec.appendChild(ul);
        cont.appendChild(sec);
    });

    function pintarHechos() {
        const cuenta = { oracion: 0, ayuno: 0, limosna: 0 };
        document.querySelectorAll('.ad-puerta').forEach((b) => {
            const i = +b.dataset.i;
            const h = hechos.includes(i);
            b.classList.toggle('hecho', h);
            b.setAttribute('aria-label', fechaLarga(fecha(i)) + (abierta(i) ? ': ' + DIAS_CUARESMA[i].t + (h ? ' (gesto hecho)' : '') : ', se abre ese día'));
        });
        hechos.forEach((i) => { if (DIAS_CUARESMA[i]) cuenta[DIAS_CUARESMA[i].tipo]++; });
        const n = hechos.length;
        $('cuBarra').style.width = (n / TOTAL * 100) + '%';
        $('cuProgresoTxt').textContent = n === 0 ? 'Marcá "Lo hice" en cada gesto para ver tu camino.' :
            'Hiciste ' + n + (n === 1 ? ' gesto' : ' gestos') + ' de ' + TOTAL + '.' + (n === TOTAL ? ' ¡Camino completo!' : '');
        Object.keys(cuenta).forEach((k) => { $('cn-' + k).textContent = cuenta[k]; });
    }

    $('hCheck').addEventListener('change', (e) => {
        if (actual === null) return;
        hechos = hechos.filter((i) => i !== actual);
        if (e.target.checked) hechos.push(actual);
        guardar(); pintarHechos();
        if (e.target.checked) toast('¡Que Dios bendiga ese gesto!');
    });
    $('hVolver').addEventListener('click', () => { history.replaceState(null, '', location.pathname); mostrarDia(idxHoy, true); });
    $('hCompartir').addEventListener('click', async () => {
        const x = DIAS_CUARESMA[actual];
        const url = 'https://www.capillasantaana.com.ar/profundiza/cuaresma.html#dia-' + (actual + 1);
        const texto = 'Camino de Cuaresma · ' + fechaTxt(fecha(actual)) + '\n«' + x.cita + '» (' + x.ref + ')\nGesto: ' + x.gesto;
        if (navigator.share) {
            try { await navigator.share({ title: 'Camino de Cuaresma', text: texto, url }); } catch (e) {}
        } else {
            window.open('https://wa.me/?text=' + encodeURIComponent(texto + '\n' + url), '_blank', 'noopener');
        }
    });

    // --- Vía Crucis
    const via = $('cuVia');
    VIA_CRUCIS.forEach((v, n) => {
        const li = document.createElement('li');
        li.innerHTML = '<details><summary><span class="vc-n">' + ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV'][n] + '</span> ' + v[0] + '</summary>' +
            '<p class="vc-ant">V/. Te adoramos, oh Cristo, y te bendecimos.<br>R/. Que por tu santa cruz redimiste al mundo.</p><p>' + v[1] + '</p>' +
            '<p class="vc-cierre">Padre Nuestro, Ave María y Gloria.</p></details>';
        via.appendChild(li);
    });

    // --- Fechas importantes
    const claves = [[0, 'Miércoles de Ceniza', 'Ayuno y abstinencia'], [39, 'Domingo de Ramos', 'Comienza la Semana Santa'], [43, 'Jueves Santo', 'Misa de la Cena del Señor'], [44, 'Viernes Santo', 'Ayuno y abstinencia'], [45, 'Sábado Santo', 'Vigilia Pascual a la noche'], [46, 'Domingo de Pascua', '¡Resucitó!']];
    $('cuClaves').innerHTML = claves.map((c) => '<li><strong>' + c[1] + '</strong><span>' + fechaLarga(fecha(c[0])) + '</span><em>' + c[2] + '</em></li>').join('');

    let tt;
    function toast(msg) {
        const t = $('cuToast');
        t.textContent = msg; t.hidden = false;
        clearTimeout(tt); tt = setTimeout(() => { t.hidden = true; }, 2800);
    }

    // --- Inicio
    pintarHechos();
    const m = location.hash.match(/^#dia-(\d{1,2})$/);
    const pedido = m ? +m[1] - 1 : null;
    if (pedido !== null && DIAS_CUARESMA[pedido] && abierta(pedido)) mostrarDia(pedido, false);
    else if (modo === 'cuaresma') mostrarDia(idxHoy, false);
    else if (modo === 'pascua') mostrarDia(46, false);
    else mostrarDia(0, false);
})();
