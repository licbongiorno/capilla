// ejercicios.js — Caminos de Interioridad: catálogo, filtros, ficha y práctica guiada.
// Todo corre en el navegador. Las anotaciones personales se guardan solo en localStorage.
(function () {
    'use strict';

    const MAESTROS = MAESTROS_EJERCICIOS;
    const ENFOQUES = ENFOQUES_EJERCICIOS;
    const NOTAS_KEY = 'capilla-ejercicios-notas-v1';
    const $ = (id) => document.getElementById(id);

    // ---------- Utilidades ----------
    const normalizar = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    const escapar = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const porId = (id) => MAESTROS.find((m) => m.id === id);
    const numero = (m) => String(MAESTROS.indexOf(m) + 1).padStart(2, '0');

    const textoBusqueda = new Map(MAESTROS.map((m) => [m.id, normalizar([
        m.nombre, m.epoca, m.obras, m.idea, m.texto, m.consigna, (m.claves || []).join(' '),
        m.enfoques.map((e) => ENFOQUES[e].nombre).join(' ')
    ].join(' '))]));

    // ---------- Notas privadas (localStorage) ----------
    function leerNotas() {
        try { return JSON.parse(localStorage.getItem(NOTAS_KEY)) || {}; } catch (e) { return {}; }
    }
    function escribirNotas(notas) {
        try { localStorage.setItem(NOTAS_KEY, JSON.stringify(notas)); return true; } catch (e) { return false; }
    }

    // ---------- Ejercicio del día ----------
    function maestroDelDia() {
        const hoy = new Date();
        const inicio = new Date(hoy.getFullYear(), 0, 0);
        const dia = Math.floor((hoy - inicio) / 86400000);
        return MAESTROS[(dia + hoy.getFullYear()) % MAESTROS.length];
    }
    const delDia = maestroDelDia();
    $('diaTitulo').textContent = delDia.nombre;
    $('diaObra').textContent = delDia.obras;
    $('diaConsigna').textContent = delDia.consigna;
    $('diaPracticar').addEventListener('click', () => abrir(delDia.id, 'practica'));
    $('diaFicha').addEventListener('click', () => abrir(delDia.id, 'ficha'));

    // ---------- Filtros y búsqueda ----------
    const estado = { enfoque: 'todos', q: '' };
    const filtros = $('ciFiltros');
    const opciones = [['todos', { nombre: 'Todos', icono: 'fa-border-all' }], ...Object.entries(ENFOQUES)];
    filtros.innerHTML = opciones.map(([clave, e]) =>
        `<button type="button" class="ci-chip" data-enfoque="${clave}" aria-pressed="${clave === 'todos'}">` +
        `<i class="fa-solid ${e.icono}" aria-hidden="true"></i> ${escapar(e.nombre)}</button>`
    ).join('');
    filtros.addEventListener('click', (ev) => {
        const b = ev.target.closest('.ci-chip');
        if (!b) return;
        estado.enfoque = b.dataset.enfoque;
        filtros.querySelectorAll('.ci-chip').forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
        render();
    });

    let tBusqueda;
    $('ciBuscar').addEventListener('input', (ev) => {
        clearTimeout(tBusqueda);
        tBusqueda = setTimeout(() => { estado.q = ev.target.value; render(); }, 150);
    });

    function visibles() {
        const terminos = normalizar(estado.q).split(/\s+/).filter(Boolean);
        return MAESTROS.filter((m) =>
            (estado.enfoque === 'todos' || m.enfoques.includes(estado.enfoque)) &&
            terminos.every((t) => textoBusqueda.get(m.id).includes(t))
        );
    }

    function render() {
        const lista = visibles();
        const notas = leerNotas();
        $('ciGrid').innerHTML = lista.map((m) => `
            <li>
                <button type="button" class="ci-card" data-id="${m.id}" aria-haspopup="dialog">
                    <span class="ci-card-num">${numero(m)}${notas[m.id] && notas[m.id].texto ? '<span class="ci-card-nota"><i class="fa-solid fa-pen-nib" aria-hidden="true"></i> Con tu nota</span>' : ''}</span>
                    <h3>${escapar(m.nombre)}</h3>
                    <p class="ci-card-obra">${escapar(m.obras)}</p>
                    <span class="ci-tags">${m.enfoques.map((e) => `<span class="ci-tag">${escapar(ENFOQUES[e].nombre)}</span>`).join('')}</span>
                    <span class="ci-card-ir">Ver ejercicio <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>
                </button>
            </li>`).join('');
        $('ciVacio').hidden = lista.length > 0;
        const total = MAESTROS.length;
        $('ciConteo').textContent = lista.length === total
            ? `Mostrando los ${total} maestros`
            : `${lista.length} de ${total} maestros`;
    }

    $('ciGrid').addEventListener('click', (ev) => {
        const card = ev.target.closest('.ci-card');
        if (card) abrir(card.dataset.id, 'ficha');
    });

    // ---------- Diálogo: ficha y práctica ----------
    const dialog = $('ciDialog');
    let actual = null;
    let focoPrevio = null;

    function abrir(id, vista) {
        const m = porId(id);
        if (!m) return;
        if (!dialog.open) {
            focoPrevio = document.activeElement;
            dialog.showModal();
        }
        actual = m;
        llenarFicha(m);
        mostrar(vista || 'ficha');
        try { history.replaceState(null, '', '#' + m.id); } catch (e) { /* sin historial */ }
    }

    function llenarFicha(m) {
        $('fEpoca').textContent = m.epoca;
        $('fTitulo').textContent = m.nombre;
        $('fObras').textContent = m.obras;
        $('fTags').innerHTML = m.enfoques.map((e) => `<span class="ci-tag">${escapar(ENFOQUES[e].nombre)}</span>`).join('');
        $('fIdea').textContent = m.idea;
        const cita = $('fCita');
        cita.hidden = !m.cita;
        cita.textContent = m.cita || '';
        $('fPasos').innerHTML = m.pasos.map((p) => `<li>${escapar(p)}</li>`).join('');
        $('fTexto').textContent = m.texto;

        const i = MAESTROS.indexOf(m);
        const ant = MAESTROS[(i - 1 + MAESTROS.length) % MAESTROS.length];
        const sig = MAESTROS[(i + 1) % MAESTROS.length];
        $('fAnterior').setAttribute('aria-label', 'Maestro anterior: ' + ant.nombre);
        $('fSiguiente').setAttribute('aria-label', 'Maestro siguiente: ' + sig.nombre);
        $('fAnterior').dataset.id = ant.id;
        $('fSiguiente').dataset.id = sig.id;

        // Práctica
        $('pTitulo').textContent = m.nombre;
        $('pConsigna').textContent = m.consigna;
        const nota = leerNotas()[m.id];
        $('pNota').value = nota ? nota.texto : '';
        $('pEstado').textContent = nota && nota.texto ? 'Última vez guardado: ' + new Date(nota.fecha).toLocaleString('es-AR', { dateStyle: 'medium', timeStyle: 'short' }) : '';
        detenerRespiracion();
        reiniciarTimer();
    }

    function mostrar(vista) {
        const practica = vista === 'practica';
        $('vistaFicha').hidden = practica;
        $('vistaPractica').hidden = !practica;
        dialog.setAttribute('aria-labelledby', practica ? 'pTitulo' : 'fTitulo');
        dialog.scrollTop = 0;
        (practica ? $('pTitulo') : $('fTitulo')).focus();
        if (!practica) { detenerRespiracion(); pausarTimer(); }
    }

    function cerrar() { if (dialog.open) dialog.close(); }

    dialog.addEventListener('close', () => {
        guardarNota(true);
        detenerRespiracion();
        pausarTimer();
        try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* */ }
        render();
        if (focoPrevio && document.contains(focoPrevio)) focoPrevio.focus();
        else {
            const card = actual && document.querySelector(`.ci-card[data-id="${actual.id}"]`);
            if (card) card.focus();
        }
    });
    // Cerrar al hacer clic en el fondo
    dialog.addEventListener('click', (ev) => { if (ev.target === dialog) cerrar(); });
    $('ciCerrar').addEventListener('click', cerrar);
    $('fPracticar').addEventListener('click', () => mostrar('practica'));
    $('pVolver').addEventListener('click', () => mostrar('ficha'));
    $('fAnterior').addEventListener('click', (ev) => abrir(ev.currentTarget.dataset.id, 'ficha'));
    $('fSiguiente').addEventListener('click', (ev) => abrir(ev.currentTarget.dataset.id, 'ficha'));

    // ---------- Respiración guiada (4 s inhalar / 6 s exhalar) ----------
    const INHALA = 4000, EXHALA = 6000;
    let tRespira = null;
    const circulo = $('pCirculo');
    const circuloTexto = $('pCirculoTexto');

    function faseRespiracion(inhalando) {
        const frases = (actual && actual.respira) || ['Inhalá despacio…', 'Exhalá y soltá…'];
        circulo.style.transitionDuration = (inhalando ? INHALA : EXHALA) + 'ms';
        circulo.classList.toggle('expande', inhalando);
        circuloTexto.textContent = inhalando ? frases[0] : frases[1];
        tRespira = setTimeout(() => faseRespiracion(!inhalando), inhalando ? INHALA : EXHALA);
    }
    function iniciarRespiracion() {
        const b = $('pRespirar');
        b.setAttribute('aria-pressed', 'true');
        b.querySelector('span').textContent = 'Detener respiración guiada';
        faseRespiracion(true);
    }
    function detenerRespiracion() {
        clearTimeout(tRespira); tRespira = null;
        const b = $('pRespirar');
        b.setAttribute('aria-pressed', 'false');
        b.querySelector('span').textContent = 'Iniciar respiración guiada';
        circulo.style.transitionDuration = '1200ms';
        circulo.classList.remove('expande');
        circuloTexto.textContent = 'Respiración en calma';
    }
    $('pRespirar').addEventListener('click', () => (tRespira ? detenerRespiracion() : iniciarRespiracion()));

    // ---------- Temporizador ----------
    const timer = { dur: 300, resto: 300, fin: 0, id: null };
    let audioCtx = null;

    const formato = (s) => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
    function pintar() {
        $('pReloj').textContent = formato(timer.resto);
        $('pReloj').classList.toggle('fin', timer.dur > 0 && timer.resto === 0);
    }
    function etiquetaIniciar(txt, icono) {
        const b = $('pIniciar');
        b.querySelector('span').textContent = txt;
        b.querySelector('i').className = 'fa-solid ' + icono;
    }
    function anunciar(txt) { $('pAnuncio').textContent = txt; }

    function duracionElegida() {
        const r = document.querySelector('input[name="ciDur"]:checked');
        return r ? parseInt(r.value, 10) * 60 : 300;
    }
    function reiniciarTimer() {
        pausarTimer();
        timer.dur = duracionElegida();
        timer.resto = timer.dur;
        const sinTiempo = timer.dur === 0;
        $('pReloj').hidden = sinTiempo;
        $('pControles').hidden = sinTiempo;
        $('pCampana').closest('label').hidden = sinTiempo;
        etiquetaIniciar('Iniciar', 'fa-play');
        anunciar('');
        pintar();
    }
    function iniciarTimer() {
        if (timer.dur === 0) return;
        if (timer.resto <= 0) timer.resto = timer.dur;
        prepararAudio();
        timer.fin = Date.now() + timer.resto * 1000;
        timer.id = setInterval(tick, 250);
        etiquetaIniciar('Pausar', 'fa-pause');
        anunciar('Comenzó el tiempo de oración: ' + Math.round(timer.resto / 60) + ' minutos.');
    }
    function pausarTimer() {
        if (!timer.id) return;
        clearInterval(timer.id); timer.id = null;
        etiquetaIniciar('Continuar', 'fa-play');
        anunciar('Temporizador en pausa.');
    }
    function tick() {
        timer.resto = Math.max(0, Math.ceil((timer.fin - Date.now()) / 1000));
        pintar();
        if (timer.resto === 0) {
            clearInterval(timer.id); timer.id = null;
            etiquetaIniciar('Repetir', 'fa-rotate-right');
            anunciar('Tiempo cumplido. Si querés, anotá tu propósito o reflexión.');
            if ($('pCampana').checked) campana();
        }
    }
    $('pIniciar').addEventListener('click', () => (timer.id ? pausarTimer() : iniciarTimer()));
    $('pReiniciar').addEventListener('click', reiniciarTimer);
    document.querySelectorAll('input[name="ciDur"]').forEach((r) => r.addEventListener('change', reiniciarTimer));

    // Campana suave generada en el navegador (sin archivos externos)
    function prepararAudio() {
        try {
            if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            if (audioCtx.state === 'suspended') audioCtx.resume();
        } catch (e) { audioCtx = null; }
    }
    function campana() {
        if (!audioCtx) return;
        const t0 = audioCtx.currentTime;
        [[528, 0.22], [792, 0.08], [1056, 0.05]].forEach(([f, vol], i) => {
            [0, 2.2].forEach((retraso) => {
                const osc = audioCtx.createOscillator();
                const g = audioCtx.createGain();
                osc.type = 'sine';
                osc.frequency.value = f;
                g.gain.setValueAtTime(0.0001, t0 + retraso);
                g.gain.exponentialRampToValueAtTime(vol, t0 + retraso + 0.02);
                g.gain.exponentialRampToValueAtTime(0.0001, t0 + retraso + 4 - i * 0.6);
                osc.connect(g).connect(audioCtx.destination);
                osc.start(t0 + retraso);
                osc.stop(t0 + retraso + 4.2);
            });
        });
    }

    // ---------- Propósito / reflexión ----------
    let tAutoguardado;
    function guardarNota(silencioso) {
        if (!actual) return;
        const texto = $('pNota').value.trim();
        const notas = leerNotas();
        const previo = notas[actual.id] ? notas[actual.id].texto : '';
        if (texto === previo) { if (!silencioso) $('pEstado').textContent = texto ? 'Ya está guardado en este dispositivo.' : ''; return; }
        if (texto) notas[actual.id] = { texto, fecha: new Date().toISOString() };
        else delete notas[actual.id];
        const ok = escribirNotas(notas);
        $('pEstado').textContent = !ok
            ? 'No se pudo guardar: tu navegador no permite almacenamiento local (por ejemplo, en modo privado).'
            : (texto ? 'Guardado en este dispositivo ✓' : 'Anotación borrada.');
    }
    $('pGuardar').addEventListener('click', () => guardarNota(false));
    $('pNota').addEventListener('input', () => {
        clearTimeout(tAutoguardado);
        $('pEstado').textContent = '';
        tAutoguardado = setTimeout(() => guardarNota(true), 1200);
    });
    $('pBorrar').addEventListener('click', () => {
        if (!$('pNota').value.trim()) return;
        if (!confirm('¿Borrar tu anotación para este ejercicio? No se puede deshacer.')) return;
        $('pNota').value = '';
        guardarNota(false);
        $('pNota').focus();
    });

    // ---------- Inicio ----------
    render();
    const inicial = location.hash.slice(1);
    if (inicial && porId(inicial)) abrir(inicial, 'ficha');
    window.addEventListener('hashchange', () => {
        const id = location.hash.slice(1);
        if (porId(id)) abrir(id, 'ficha');
    });
})();
