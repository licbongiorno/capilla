// Novenas: elegir novena y día; si hoy cae dentro de una novena, se abre sola en el día que corresponde.
(function () {
    'use strict';
    const DIA = 86400000;
    const MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
    const $ = (id) => document.getElementById(id);
    const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Argentina/Cordoba', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()).split('-');
    const anio = +p[0], hoy = Date.UTC(anio, +p[1] - 1, +p[2]);
    const rango = (x) => { const a = new Date(x.ini), b = new Date(x.ini + 8 * DIA); return (a.getUTCMonth() === b.getUTCMonth() ? 'Del ' + a.getUTCDate() : 'Del ' + fTxt(x.ini)) + ' al ' + fTxt(x.ini + 8 * DIA); };
    const fTxt = (t) => { const d = new Date(t); return d.getUTCDate() + ' de ' + MESES[d.getUTCMonth()]; };

    // Próxima ventana (este año o el siguiente) de cada novena
    function ventana(n) {
        let y = anio, ini = Date.UTC(y, n.inicio[0] - 1, n.inicio[1]);
        if (hoy > ini + 8 * DIA) { y++; ini = Date.UTC(y, n.inicio[0] - 1, n.inicio[1]); }
        return { y, ini, fiesta: Date.UTC(y, n.fecha[0] - 1, n.fecha[1]) };
    }
    const info = NOVENAS.map((n) => Object.assign({ n }, ventana(n)));
    info.forEach((x) => { x.dia = hoy >= x.ini && hoy <= x.ini + 8 * DIA ? Math.round((hoy - x.ini) / DIA) : null; x.falta = Math.round((x.ini - hoy) / DIA); });

    let actual = null, diaSel = 0;
    const claveHechos = (x) => 'novena-' + x.n.id + '-' + x.y;
    const leer = (x) => { try { return JSON.parse(localStorage.getItem(claveHechos(x))) || []; } catch (e) { return []; } };
    const guardar = (x, v) => { try { localStorage.setItem(claveHechos(x), JSON.stringify(v)); } catch (e) {} };

    // Aviso de la novena en curso o la próxima
    const enCurso = info.find((x) => x.dia !== null);
    const proxima = info.filter((x) => x.dia === null).sort((a, b) => a.falta - b.falta)[0];
    $('noAviso').innerHTML = enCurso ? '<i class="fas fa-bell" aria-hidden="true"></i> <span>Hoy rezamos el <strong>día ' + (enCurso.dia + 1) + ' de la ' + enCurso.n.nombre + '</strong>.</span>' :
        '<i class="fas fa-calendar" aria-hidden="true"></i> <span>Próxima: <strong>' + proxima.n.nombre + '</strong>, empieza el ' + fTxt(proxima.ini) + (proxima.falta <= 30 ? ' (faltan ' + proxima.falta + ' días)' : '') + '.</span>';

    // Pestañas
    const tabs = $('noTabs');
    info.forEach((x, i) => {
        const b = document.createElement('button');
        b.type = 'button'; b.setAttribute('role', 'tab'); b.id = 'tab-' + x.n.id; b.setAttribute('aria-controls', 'noPanel');
        b.innerHTML = '<i class="fas ' + x.n.icono + '" aria-hidden="true"></i><span>' + x.n.nombre.replace(/^Novena (a la |a |de )/, '').replace(/^./, (c) => c.toUpperCase()) + '<small>' + rango(x) + '</small></span>';
        b.addEventListener('click', () => { elegir(i, null); history.replaceState(null, '', '#' + x.n.id); });
        b.addEventListener('keydown', (ev) => {
            let j = null;
            if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') j = (i + 1) % info.length;
            if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') j = (i + info.length - 1) % info.length;
            if (j !== null) { ev.preventDefault(); elegir(j, null); $('tab-' + info[j].n.id).focus(); }
        });
        tabs.appendChild(b);
    });

    function elegir(i, dia) {
        actual = info[i];
        const x = actual, n = x.n;
        tabs.querySelectorAll('button').forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
        $('noPanel').setAttribute('aria-labelledby', 'tab-' + n.id);
        $('noTitulo').textContent = n.nombre;
        $('noIntro').textContent = n.intro;
        $('noFechas').textContent = (x.dia !== null ? 'En curso · ' : '') + rango(x) + ' de ' + x.y + ' · Fiesta: ' + fTxt(x.fiesta);
        $('noApertura').textContent = n.apertura;
        $('noCierre').textContent = n.cierre;
        diaSel = dia !== null ? dia : (x.dia !== null ? x.dia : 0);
        pintarDias(); mostrarDia();
    }
    function pintarDias() {
        const hechos = leer(actual);
        const cont = $('noDias'); cont.innerHTML = '';
        for (let d = 0; d < 9; d++) {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'no-dia' + (d === diaSel ? ' activo' : '') + (hechos.includes(d) ? ' hecho' : '') + (actual.dia === d ? ' hoy' : '');
            b.innerHTML = '<span>Día</span>' + (d + 1);
            b.setAttribute('aria-label', 'Día ' + (d + 1) + ': ' + actual.n.dias[d][0] + (hechos.includes(d) ? ' (rezado)' : '') + (actual.dia === d ? ', hoy' : ''));
            b.setAttribute('aria-pressed', d === diaSel);
            b.addEventListener('click', () => { diaSel = d; pintarDias(); mostrarDia(); $('noDia').focus({ preventScroll: true }); });
            cont.appendChild(b);
        }
        $('noCuenta').textContent = hechos.length === 0 ? '' : hechos.length === 9 ? '¡Novena completa! ' + '🙏' : 'Rezaste ' + hechos.length + ' de 9 días.';
    }
    function mostrarDia() {
        const d = actual.n.dias[diaSel];
        $('noDiaNum').textContent = 'Día ' + (diaSel + 1) + (actual.dia === diaSel ? ' · hoy' : '') + ' · ' + fTxt(actual.ini + diaSel * DIA);
        $('noDiaTitulo').textContent = d[0];
        $('noDiaMed').textContent = d[1];
        $('noDiaPet').textContent = d[2];
        $('noCheck').checked = leer(actual).includes(diaSel);
        $('noAnt').disabled = diaSel === 0; $('noSig').disabled = diaSel === 8;
    }
    $('noCheck').addEventListener('change', (e) => {
        let h = leer(actual).filter((d) => d !== diaSel);
        if (e.target.checked) h.push(diaSel);
        guardar(actual, h); pintarDias();
    });
    $('noAnt').addEventListener('click', () => { if (diaSel > 0) { diaSel--; pintarDias(); mostrarDia(); } });
    $('noSig').addEventListener('click', () => { if (diaSel < 8) { diaSel++; pintarDias(); mostrarDia(); } });
    $('noCompartir').addEventListener('click', () => {
        const n = actual.n, d = n.dias[diaSel];
        const texto = n.nombre + ' · Día ' + (diaSel + 1) + ': ' + d[0] + '\n' + d[1] + '\nPedimos: ' + d[2] + '\n\nhttps://www.capillasantaana.com.ar/profundiza/novenas.html#' + n.id;
        window.open('https://wa.me/?text=' + encodeURIComponent(texto), '_blank', 'noopener');
    });

    const pedido = info.findIndex((x) => '#' + x.n.id === location.hash);
    elegir(pedido >= 0 ? pedido : (enCurso ? info.indexOf(enCurso) : info.indexOf(proxima)), null);
})();
