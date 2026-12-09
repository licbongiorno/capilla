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
        const defs = el('defs', {});
        const cielo = el('linearGradient', { id: 'cuCielo', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
        el('stop', { offset: '0', 'stop-color': pascuaYa ? '#FFE7A8' : '#E9DDF3' }, cielo);
        el('stop', { offset: '1', 'stop-color': pascuaYa ? '#FFF8E4' : '#FBF4EA' }, cielo);
        const monte = el('linearGradient', { id: 'cuTierra', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
        el('stop', { offset: '0', 'stop-color': '#C9A77C' }, monte);
        el('stop', { offset: '1', 'stop-color': '#9C7A52' }, monte);
        const sol = el('radialGradient', { id: 'cuSol' }, defs);
        el('stop', { offset: '0', 'stop-color': '#FFF6C8' }, sol);
        el('stop', { offset: '0.5', 'stop-color': '#FFD15C', 'stop-opacity': '0.8' }, sol);
        el('stop', { offset: '1', 'stop-color': '#FFD15C', 'stop-opacity': '0' }, sol);

        el('rect', { x: 0, y: 0, width: 360, height: 220, rx: 22, fill: 'url(#cuCielo)' });
        if (pascuaYa) el('circle', { cx: 270, cy: 52, r: 70, fill: 'url(#cuSol)', class: 'cu-sol' });
        // cerros de fondo
        el('path', { d: 'M0 150 Q60 112 120 140 T240 128 T360 138 V220 H0Z', fill: '#D8C2A4', opacity: '0.7' });
        // monte principal (Calvario)
        el('path', { d: 'M0 220 L0 192 Q70 182 130 150 Q190 112 228 74 Q246 58 262 74 Q300 112 360 150 L360 220 Z', fill: 'url(#cuTierra)' });
        // cruz en la cima (o tumba vacía con luz)
        const g = el('g', { class: 'cu-cruz' });
        el('rect', { x: 241, y: 20, width: 6, height: 54, rx: 1.5, fill: '#4A332D' }, g);
        el('rect', { x: 229, y: 32, width: 30, height: 6, rx: 1.5, fill: '#4A332D' }, g);
        if (pascuaYa) {
            // sudario blanco sobre la cruz: la cruz vacía de la Pascua
            el('path', { d: 'M233 36 Q244 44 255 36 L251 56 Q244 52 237 56 Z', fill: '#FFFFFF', opacity: 0.95 }, g);
            [[204, 30], [290, 34], [244, 4]].forEach(([x, y]) => el('path', { d: 'M' + x + ' ' + (y - 6) + ' v12 M' + (x - 6) + ' ' + y + ' h12', stroke: '#FFFFFF', 'stroke-width': 2, 'stroke-linecap': 'round', opacity: 0.9 }));
        }
        // camino de 47 pasos que sube en zigzag
        const camino = 'M20 206 C80 206 120 196 150 182 S120 164 160 154 S220 140 196 120 S180 100 214 90 S236 80 244 76';
        const base = el('path', { d: camino, fill: 'none', stroke: '#F3E7D3', 'stroke-width': 7, 'stroke-linecap': 'round' });
        const largo = base.getTotalLength ? base.getTotalLength() : 0;
        el('path', { d: camino, fill: 'none', stroke: '#B48A5A', 'stroke-width': 1.5, 'stroke-dasharray': '2 6', 'stroke-linecap': 'round' });
        if (largo && avance >= 0) {
            const hecho = el('path', { d: camino, fill: 'none', stroke: '#6E3AA0', 'stroke-width': 4, 'stroke-linecap': 'round', class: 'cu-recorrido' });
            const frac = Math.min(1, avance / 46);
            hecho.style.strokeDasharray = largo;
            hecho.style.strokeDashoffset = largo * (1 - frac);
            // hitos de los domingos
            [4, 11, 18, 25, 32, 39].forEach((i, n) => {
                const p = base.getPointAtLength(largo * i / 46);
                el('circle', { cx: p.x, cy: p.y, r: 3.4, fill: i <= avance ? (n === 3 ? '#C9608A' : '#6E3AA0') : '#FFFFFF', stroke: n === 3 ? '#B4456F' : '#6E3AA0', 'stroke-width': 1.4 });
            });
            if (!pascuaYa) {
                const p = base.getPointAtLength(largo * frac);
                const yo = el('g', { class: 'cu-yo' });
                el('circle', { cx: p.x, cy: p.y, r: 9, fill: '#FFFFFF', opacity: 0.85 }, yo);
                el('circle', { cx: p.x, cy: p.y, r: 6, fill: '#B8860B', stroke: '#FFFFFF', 'stroke-width': 2 }, yo);
            }
        }
        // pequeñas piedras y arbustos del desierto
        [[40, 196], [92, 176], [300, 170], [330, 186], [180, 186]].forEach(([x, y]) => el('ellipse', { cx: x, cy: y, rx: 6, ry: 3, fill: '#8B6B45', opacity: 0.5 }));
        [[70, 188], [318, 160]].forEach(([x, y]) => {
            el('path', { d: 'M' + x + ' ' + y + ' q-6 -12 0 -18 q6 6 0 18 M' + x + ' ' + (y - 6) + ' q-7 -3 -9 -9 M' + x + ' ' + (y - 9) + ' q7 -3 9 -9', stroke: '#6F7F3A', 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round' });
        });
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
