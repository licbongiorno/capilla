// ejercicios.js — Caminos de Interioridad: recomendador, catálogo, ficha, práctica guiada y cuaderno.
// Todo corre en el navegador. Las anotaciones y preferencias se guardan solo en localStorage.
(function () {
    'use strict';

    const MAESTROS = MAESTROS_EJERCICIOS;
    const ENFOQUES = ENFOQUES_EJERCICIOS;
    const NECESIDADES = NECESIDADES_EJERCICIOS;
    const NOTAS_KEY = 'capilla-ejercicios-notas-v1';
    const RECO_KEY = 'capilla-ejercicios-reco-v1';
    const MAX_NECESIDADES = 3;
    const NIVELES = { 1: 'Ideal para empezar', 2: 'Con algo de camino', 3: 'Para un camino más hondo' };
    const $ = (id) => document.getElementById(id);

    // ---------- Utilidades ----------
    const normalizar = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    const escapar = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const porId = (id) => MAESTROS.find((m) => m.id === id);
    const numero = (m) => String(MAESTROS.indexOf(m) + 1).padStart(2, '0');
    const fechaLarga = (iso) => new Date(iso).toLocaleString('es-AR', { dateStyle: 'long', timeStyle: 'short' });

    function leerJSON(key, def) {
        try { return JSON.parse(localStorage.getItem(key)) || def; } catch (e) { return def; }
    }
    function escribirJSON(key, valor) {
        try { localStorage.setItem(key, JSON.stringify(valor)); return true; } catch (e) { return false; }
    }
    const leerNotas = () => leerJSON(NOTAS_KEY, {});
    const escribirNotas = (n) => escribirJSON(NOTAS_KEY, n);

    const textoBusqueda = new Map(MAESTROS.map((m) => [m.id, normalizar([
        m.nombre, m.epoca, m.obras, m.idea, m.texto, m.consigna, m.paraQuien || '',
        (m.claves || []).join(' '), (m.frutos || []).join(' '),
        m.enfoques.map((e) => ENFOQUES[e].nombre).join(' '),
        Object.keys(m.necesidades || {}).map((k) => NECESIDADES[k].nombre).join(' ')
    ].join(' '))]));

    // ---------- Ejercicio del día ----------
    function maestroDelDia() {
        const hoy = new Date();
        const dia = Math.floor((hoy - new Date(hoy.getFullYear(), 0, 0)) / 86400000);
        return MAESTROS[(dia + hoy.getFullYear()) % MAESTROS.length];
    }
    const delDia = maestroDelDia();
    $('diaTitulo').textContent = delDia.nombre;
    $('diaObra').textContent = delDia.obras;
    $('diaConsigna').textContent = delDia.consigna;
    $('diaPracticar').addEventListener('click', () => abrir(delDia.id, 'practica'));
    $('diaFicha').addEventListener('click', () => abrir(delDia.id, 'ficha'));

    // =====================================================================
    // Recomendador: "¿Qué estás buscando?"
    // =====================================================================
    const recoForm = $('recoForm');
    $('recoNecesidades').innerHTML = Object.entries(NECESIDADES).map(([k, n]) =>
        `<label class="ci-op"><input type="checkbox" name="recoNec" value="${k}">` +
        `<span><i class="fa-solid ${n.icono}" aria-hidden="true"></i> ${escapar(n.nombre)}</span></label>`
    ).join('');
    const checksNec = () => [...recoForm.querySelectorAll('input[name="recoNec"]')];

    function limitarNecesidades() {
        const marcadas = checksNec().filter((c) => c.checked).length;
        checksNec().forEach((c) => { c.disabled = !c.checked && marcadas >= MAX_NECESIDADES; });
        $('recoAviso').textContent = marcadas >= MAX_NECESIDADES
            ? 'Elegiste 3: para cambiar, desmarcá alguna.'
            : (marcadas ? `Elegiste ${marcadas} de ${MAX_NECESIDADES}.` : '');
    }
    recoForm.addEventListener('change', (ev) => { if (ev.target.name === 'recoNec') limitarNecesidades(); });

    function leerPreferencias() {
        return {
            necesidades: checksNec().filter((c) => c.checked).map((c) => c.value),
            tiempo: parseInt((recoForm.querySelector('input[name="recoTiempo"]:checked') || {}).value || '10', 10),
            nivel: parseInt((recoForm.querySelector('input[name="recoNivel"]:checked') || {}).value || '1', 10)
        };
    }
    function aplicarPreferencias(p) {
        checksNec().forEach((c) => { c.checked = p.necesidades.includes(c.value); });
        const t = recoForm.querySelector(`input[name="recoTiempo"][value="${p.tiempo}"]`);
        const n = recoForm.querySelector(`input[name="recoNivel"][value="${p.nivel}"]`);
        if (t) t.checked = true;
        if (n) n.checked = true;
        limitarNecesidades();
    }

    // Puntaje: peso de cada necesidad elegida + bonus por cubrir varias + ajuste por nivel.
    function recomendar(p) {
        return MAESTROS.map((m, orden) => {
            const coincidencias = p.necesidades
                .filter((k) => m.necesidades[k])
                .sort((a, b) => m.necesidades[b] - m.necesidades[a]);
            if (!coincidencias.length) return null;
            let puntaje = coincidencias.reduce((s, k) => s + m.necesidades[k] * 10, 0);
            puntaje += (coincidencias.length - 1) * 6;
            if (p.nivel === 1) puntaje += m.nivel === 1 ? 6 : (m.nivel === 3 ? -12 : -2);
            if (p.nivel === 2) puntaje += m.nivel === 2 ? 3 : (m.nivel === 3 ? -3 : 0);
            if (p.nivel === 3) puntaje += m.nivel >= 2 ? 3 : 0;
            if (p.tiempo === 3 && m.nivel === 3) puntaje -= 4; // los caminos más hondos piden más tiempo
            return { m, coincidencias, puntaje, orden };
        }).filter(Boolean).sort((a, b) => b.puntaje - a.puntaje || a.orden - b.orden);
    }

    function afinidad(r, max) {
        const n = Math.max(1, Math.round((r.puntaje / max) * 5));
        return `<span class="ci-afinidad" role="img" aria-label="Afinidad ${n} de 5">` +
            Array.from({ length: 5 }, (_, i) => `<i class="fa-solid fa-circle${i < n ? '' : ' apagado'}" aria-hidden="true"></i>`).join('') +
            '</span>';
    }

    function tarjetaRecomendacion(r, i, p, max) {
        const m = r.m;
        const durPractica = p.tiempo;
        return `<li class="ci-rec">
            <div class="ci-rec-top">
                <span class="ci-rec-pos">${i === 0 ? 'Nuestra primera sugerencia' : 'Sugerencia ' + (i + 1)}</span>
                ${afinidad(r, max)}
            </div>
            <h4>${escapar(m.nombre)}</h4>
            <p class="ci-rec-obra">${escapar(m.obras)} · ${escapar(NIVELES[m.nivel])}</p>
            <ul>${r.coincidencias.map((k) =>
                `<li><strong>${escapar(NECESIDADES[k].nombre)}:</strong> ${escapar(m.razones[k] || m.paraQuien)}</li>`).join('')}</ul>
            ${p.tiempo === 3 ? `<p class="ci-breve"><strong>En 3 minutos:</strong> ${escapar(m.breve)}</p>` : ''}
            ${p.tiempo === 15 ? `<p class="ci-breve"><strong>Para seguir profundizando:</strong> ${escapar(m.profunda)}</p>` : ''}
            <div class="ci-acciones">
                <button type="button" class="ci-btn ci-btn-primario" data-practicar="${m.id}" data-dur="${durPractica}">
                    <i class="fa-solid fa-hourglass-half" aria-hidden="true"></i> Practicar ahora · ${durPractica} min</button>
                <button type="button" class="ci-btn" data-ficha="${m.id}"><i class="fa-regular fa-file-lines" aria-hidden="true"></i> Ver ficha</button>
            </div>
        </li>`;
    }

    function mostrarRecomendaciones(p, enfocar) {
        const cont = $('recoResultados');
        if (!p.necesidades.length) {
            cont.innerHTML = '';
            $('recoAviso').textContent = 'Elegí al menos una opción en el punto 1 para recibir recomendaciones.';
            recoForm.querySelector('input[name="recoNec"]').focus();
            return;
        }
        const lista = recomendar(p);
        const max = lista.length ? lista[0].puntaje : 1;
        const principales = lista.slice(0, 3);
        const otras = lista.slice(3, 6);
        const nombres = p.necesidades.map((k) => '«' + NECESIDADES[k].nombre.toLowerCase() + '»');
        const listado = nombres.length > 1 ? nombres.slice(0, -1).join(', ') + ' y ' + nombres.slice(-1) : nombres[0];
        cont.innerHTML = `
            <h3>Caminos para vos</h3>
            <p>Para ${escapar(listado)}, te sugerimos empezar por estos maestros. Probá uno durante una semana antes de cambiar: los frutos de la oración maduran con la constancia.</p>
            <ol class="ci-reco-lista">${principales.map((r, i) => tarjetaRecomendacion(r, i, p, max)).join('')}</ol>
            ${otras.length ? `
            <details class="ci-detalles" style="margin-top:22px">
                <summary><i class="fa-solid fa-plus" aria-hidden="true"></i> Ver ${otras.length} opciones más</summary>
                <ol class="ci-reco-lista" start="4">${otras.map((r, i) => tarjetaRecomendacion(r, i + 3, p, max)).join('')}</ol>
            </details>` : ''}`;
        if (enfocar) cont.focus();
    }

    recoForm.addEventListener('submit', (ev) => {
        ev.preventDefault();
        const p = leerPreferencias();
        escribirJSON(RECO_KEY, p);
        mostrarRecomendaciones(p, true);
    });
    $('recoLimpiar').addEventListener('click', () => {
        aplicarPreferencias({ necesidades: [], tiempo: 10, nivel: 1 });
        $('recoResultados').innerHTML = '';
        $('recoAviso').textContent = '';
        try { localStorage.removeItem(RECO_KEY); } catch (e) { /* */ }
        recoForm.querySelector('input[name="recoNec"]').focus();
    });
    $('recoResultados').addEventListener('click', (ev) => {
        const practicar = ev.target.closest('[data-practicar]');
        const ficha = ev.target.closest('[data-ficha]');
        if (practicar) abrir(practicar.dataset.practicar, 'practica', parseInt(practicar.dataset.dur, 10));
        else if (ficha) abrir(ficha.dataset.ficha, 'ficha');
    });

    // =====================================================================
    // Catálogo: filtros y búsqueda
    // =====================================================================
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
                    <span class="ci-tags">${m.nivel === 1 ? '<span class="ci-tag ci-tag-nivel">Ideal para empezar</span>' : ''}${m.enfoques.map((e) => `<span class="ci-tag">${escapar(ENFOQUES[e].nombre)}</span>`).join('')}</span>
                    <span class="ci-card-ir">Ver ejercicio <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>
                </button>
            </li>`).join('');
        $('ciVacio').hidden = lista.length > 0;
        const total = MAESTROS.length;
        $('ciConteo').textContent = lista.length === total ? `Mostrando los ${total} maestros` : `${lista.length} de ${total} maestros`;
        renderCuaderno();
    }

    $('ciGrid').addEventListener('click', (ev) => {
        const card = ev.target.closest('.ci-card');
        if (card) abrir(card.dataset.id, 'ficha');
    });

    // =====================================================================
    // Diálogo: ficha y práctica
    // =====================================================================
    const dialog = $('ciDialog');
    let actual = null;
    let focoPrevio = null;

    function abrir(id, vista, durMin) {
        const m = porId(id);
        if (!m) return;
        if (!dialog.open) {
            focoPrevio = document.activeElement;
            dialog.showModal();
        }
        actual = m;
        llenarFicha(m);
        if (durMin !== undefined) elegirDuracion(durMin);
        mostrar(vista || 'ficha');
        try { history.replaceState(null, '', '#' + m.id); } catch (e) { /* sin historial */ }
    }

    const lista = (el, items) => { $(el).innerHTML = items.map((t) => `<li>${escapar(t)}</li>`).join(''); };

    function llenarFicha(m) {
        $('fEpoca').textContent = m.epoca;
        $('fTitulo').textContent = m.nombre;
        $('fObras').textContent = m.obras;
        $('fTags').innerHTML = `<span class="ci-tag ci-tag-nivel">${escapar(NIVELES[m.nivel])}</span>` +
            m.enfoques.map((e) => `<span class="ci-tag">${escapar(ENFOQUES[e].nombre)}</span>`).join('');
        $('fPara').textContent = m.paraQuien;
        $('fIdea').textContent = m.idea;
        $('fCita').hidden = !m.cita;
        $('fCita').textContent = m.cita || '';
        lista('fPasos', m.pasos);
        $('fTexto').textContent = m.texto;
        $('fBreve').textContent = m.breve;
        lista('fConsejos', m.consejos);
        $('fFrutos').innerHTML = m.frutos.map((f) => `<span class="ci-tag">${escapar(f)}</span>`).join('');
        $('fProfunda').textContent = m.profunda;
        $('fNecesidades').innerHTML = Object.entries(m.necesidades)
            .sort((a, b) => b[1] - a[1])
            .map(([k]) => `<li><strong>${escapar(NECESIDADES[k].nombre)}:</strong> ${escapar(m.razones[k])}</li>`).join('');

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
        lista('pPasos', m.pasos);
        const nota = leerNotas()[m.id];
        $('pNota').value = nota ? nota.texto : '';
        $('pEstado').textContent = nota && nota.texto ? 'Última vez guardado: ' + fechaLarga(nota.fecha) : '';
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
    const anunciar = (txt) => { $('pAnuncio').textContent = txt; };

    function elegirDuracion(min) {
        const r = document.querySelector(`input[name="ciDur"][value="${min}"]`);
        if (r) { r.checked = true; reiniciarTimer(); }
    }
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
        // Con 3 minutos, se ofrece la versión breve del ejercicio
        const breve = timer.dur === 180 && actual;
        $('pBreve').hidden = !breve;
        if (breve) $('pBreve').innerHTML = '<strong>Versión de 3 minutos:</strong> ' + escapar(actual.breve);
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

    // =====================================================================
    // Mi cuaderno espiritual
    // =====================================================================
    function entradasCuaderno() {
        const notas = leerNotas();
        return Object.entries(notas)
            .filter(([id, n]) => porId(id) && n && n.texto)
            .map(([id, n]) => ({ m: porId(id), texto: n.texto, fecha: n.fecha }))
            .sort((a, b) => String(b.fecha).localeCompare(String(a.fecha)));
    }
    function renderCuaderno() {
        const entradas = entradasCuaderno();
        $('cuadernoLista').innerHTML = entradas.map((e) => `
            <li class="ci-entrada">
                <div class="ci-entrada-top">
                    <h3>${escapar(e.m.nombre)}</h3>
                    <time datetime="${escapar(e.fecha)}">${escapar(fechaLarga(e.fecha))}</time>
                </div>
                <p>${escapar(e.texto)}</p>
                <button type="button" class="ci-linkbtn" data-retomar="${e.m.id}">Retomar este ejercicio</button>
            </li>`).join('');
        $('cuadernoVacio').hidden = entradas.length > 0;
        $('cuadernoAcciones').hidden = entradas.length === 0;
    }
    $('cuadernoLista').addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-retomar]');
        if (b) abrir(b.dataset.retomar, 'practica');
    });
    $('cuadernoDescargar').addEventListener('click', () => {
        const texto = 'MI CUADERNO ESPIRITUAL — Caminos de Interioridad · Capilla Santa Ana\n\n' +
            entradasCuaderno().map((e) => `${e.m.nombre}\n${fechaLarga(e.fecha)}\n\n${e.texto}\n`).join('\n────────────\n\n');
        const url = URL.createObjectURL(new Blob([texto], { type: 'text/plain;charset=utf-8' }));
        const a = document.createElement('a');
        a.href = url;
        a.download = 'mi-cuaderno-espiritual.txt';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
    $('cuadernoBorrar').addEventListener('click', () => {
        if (!confirm('¿Borrar todas tus anotaciones de este dispositivo? No se puede deshacer.')) return;
        escribirNotas({});
        render();
        $('cuadernoTitulo').focus();
    });
    $('cuadernoTitulo').setAttribute('tabindex', '-1');

    // ---------- Inicio ----------
    const prefs = leerJSON(RECO_KEY, null);
    if (prefs && Array.isArray(prefs.necesidades) && prefs.necesidades.length) {
        prefs.necesidades = prefs.necesidades.filter((k) => NECESIDADES[k]).slice(0, MAX_NECESIDADES);
        aplicarPreferencias(prefs);
        mostrarRecomendaciones(prefs, false);
    }
    render();
    const inicial = location.hash.slice(1);
    if (inicial && porId(inicial)) abrir(inicial, 'ficha');
    window.addEventListener('hashchange', () => {
        const id = location.hash.slice(1);
        if (porId(id)) abrir(id, 'ficha');
    });
})();
