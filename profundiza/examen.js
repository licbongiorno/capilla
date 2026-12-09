// Examen de conciencia: pestañas por edad y lista personal (solo en memoria, nunca se guarda).
(function () {
    'use strict';
    const $ = (id) => document.getElementById(id);
    const claves = Object.keys(EXAMEN);
    const marcadas = new Set(); // "edad|grupo|pregunta"
    let edad = claves.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'adultos';

    const tabs = $('exEdades');
    claves.forEach((k) => {
        const e = EXAMEN[k];
        const b = document.createElement('button');
        b.type = 'button'; b.role = 'tab'; b.id = 'tab-' + k; b.dataset.k = k;
        b.setAttribute('aria-controls', 'exPanel');
        b.innerHTML = '<i class="fas ' + e.icono + '" aria-hidden="true"></i>' + e.nombre + '<small>' + e.sub + '</small>';
        b.addEventListener('click', () => elegir(k, true));
        b.addEventListener('keydown', (ev) => {
            const i = claves.indexOf(k);
            if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') { ev.preventDefault(); elegir(claves[(i + 1) % claves.length], true); $('tab-' + edad).focus(); }
            if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') { ev.preventDefault(); elegir(claves[(i + claves.length - 1) % claves.length], true); $('tab-' + edad).focus(); }
        });
        tabs.appendChild(b);
    });

    function elegir(k, hash) {
        edad = k;
        if (hash) history.replaceState(null, '', '#' + k);
        tabs.querySelectorAll('button').forEach((b) => { const s = b.dataset.k === k; b.setAttribute('aria-selected', s); b.tabIndex = s ? 0 : -1; });
        const e = EXAMEN[k];
        const panel = $('exPanel');
        panel.setAttribute('aria-labelledby', 'tab-' + k);
        let h = '<p class="sc-que">' + e.intro + '</p>';
        e.grupos.forEach((g, gi) => {
            const num = /^(\d+)(?: y (\d+))?\. (.*)$/.exec(g.t);
            const badge = num ? num[1] + (num[2] ? '<small>y ' + num[2] + '</small>' : '') : '<i class="fas ' + g.ic + '"></i>';
            h += '<div class="ex-grupo"><h3><span class="n" aria-hidden="true">' + badge + '</span><span><span class="sr-only">' + (num ? 'Mandamiento ' + num[1] + (num[2] ? ' y ' + num[2] : '') + ': ' : '') + '</span>' + (num ? num[3] : g.t) + '</span></h3><ul class="ex-preg">';
            g.p.forEach((p, pi) => {
                const id = k + '|' + gi + '|' + pi;
                h += '<li><label><input type="checkbox" data-id="' + id + '"' + (marcadas.has(id) ? ' checked' : '') + '><span>' + p + '</span></label></li>';
            });
            h += '</ul></div>';
        });
        panel.innerHTML = h;
        panel.querySelectorAll('input').forEach((c) => c.addEventListener('change', () => {
            if (c.checked) marcadas.add(c.dataset.id); else marcadas.delete(c.dataset.id);
            contar();
        }));
    }

    function texto(id) { const [k, g, p] = id.split('|'); return EXAMEN[k].grupos[+g].p[+p]; }
    function contar() {
        const n = marcadas.size;
        $('exCuenta').textContent = n === 0 ? 'Todavía no marcaste nada' : 'Marcaste ' + n + (n === 1 ? ' punto' : ' puntos') + ' para recordar';
        if (!$('exResumen').hidden) verLista(false);
    }
    function verLista(mover) {
        const r = $('exResumen');
        if (marcadas.size === 0) { r.innerHTML = '<p style="margin:0">Marcá las preguntas que quieras recordar y acá vas a ver tu lista para llevar a la confesión (solo en esta pantalla).</p>'; }
        else r.innerHTML = '<h3>Para decirle al sacerdote</h3><ol>' + [...marcadas].map((id) => '<li>' + texto(id) + '</li>').join('') + '</ol><p style="margin:12px 0 0; font-size:.85rem; color:var(--suave)">Podés leerla desde el celular durante la confesión. Al cerrar la página, se borra.</p>';
        r.hidden = false;
        if (mover) { r.scrollIntoView({ behavior: 'smooth', block: 'center' }); r.focus({ preventScroll: true }); }
    }
    $('exVer').addEventListener('click', () => verLista(true));
    $('exBorrar').addEventListener('click', () => {
        marcadas.clear();
        document.querySelectorAll('#exPanel input').forEach((c) => { c.checked = false; });
        $('exResumen').hidden = true; contar();
    });

    elegir(edad, false);
    contar();
})();
