// Comportamiento común de la Capilla Santa Ana (se carga al final de todas las páginas).
(function () {
    'use strict';
    var body = document.body;

    // --- Modo oscuro: funciona igual en todas las páginas
    function guardado() { try { return localStorage.getItem('theme'); } catch (e) { return null; } }
    function iconos() {
        var oscuro = body.classList.contains('dark-mode');
        document.querySelectorAll('.site-theme i').forEach(function (i) {
            i.classList.toggle('fa-moon', !oscuro); i.classList.toggle('fa-sun', oscuro);
        });
        document.querySelectorAll('.site-theme').forEach(function (b) { b.setAttribute('aria-pressed', oscuro ? 'true' : 'false'); });
    }
    if (typeof window.toggleDarkMode !== 'function') {
        // Página sin lógica propia de tema
        window.toggleDarkMode = function () {
            var on = body.classList.toggle('dark-mode');
            try { localStorage.setItem('theme', on ? 'dark' : 'light'); } catch (e) {}
            iconos();
        };
        if (guardado() === 'dark') body.classList.add('dark-mode');
    }
    iconos();
    document.querySelectorAll('.site-theme').forEach(function (b) { b.addEventListener('click', function () { setTimeout(iconos, 0); }); });

    // --- Botón flotante de donación: agrega la palabra "Donar"
    document.querySelectorAll('.float-container .f-btn').forEach(function (b) {
        if (!/abrirModalDonar/.test(b.getAttribute('onclick') || '')) return;
        b.classList.add('f-donar');
        if (!b.querySelector('.f-donar-txt')) {
            var s = document.createElement('span'); s.className = 'f-donar-txt'; s.textContent = 'Donar';
            b.appendChild(s);
        }
        b.setAttribute('aria-label', 'Donar a la Capilla');
    });
    // --- Barra de navegación inferior (celulares): iconos fijos abajo + botón
    //     central "Menú" que abre una hoja con TODAS las secciones del sitio.
    (function () {
        if (document.getElementById('bnav')) return;
        var guion = document.querySelector('script[src$="assets/sitio.js"]');
        var base = guion ? new URL('../', guion.src).href : '/';
        function u(r) { return base + r; }
        var ruta = location.pathname.replace(/index\.html$/, '');
        var enInicio = /\/$/.test(ruta) && !/\/(profundiza|ayudanos)\/$/.test(ruta) && new URL(base).pathname === ruta;

        function ancla(h) { return enInicio ? '#' + h : u('index.html#' + h); }
        var items = [
            ['fa-solid fa-church', 'Horarios de Misa', ancla('horarios')],
            ['fa-solid fa-book-open', 'Profundizá', u('profundiza/')],
            ['fa-solid fa-list-check', 'Sacramentos', u('profundiza/sacramentos.html')],
            ['fa-solid fa-calendar-check', 'Calendario', u('profundiza/calendario.html')],
            ['fa-solid fa-hands-praying', 'Oraciones', u('profundiza/oraciones.html')],
            ['fa-solid fa-star', 'Santoral', u('profundiza/santoral.html')],
            ['fa-solid fa-fire-flame-curved', 'Novenas', u('profundiza/novenas.html')],
            ['fa-solid fa-file-arrow-down', 'Descargas', u('profundiza/descargas.html')],
            ['fa-solid fa-puzzle-piece', 'Juegos', u('profundiza/juegos.html')],
            ['fa-solid fa-book', 'Glosario', u('profundiza/glosario.html')],
            ['fa-solid fa-dove', 'Intenciones', ancla('intenciones')],
            ['fa-solid fa-hands-holding-circle', 'Ayudanos', u('ayudanos/')],
            ['fa-solid fa-location-dot', 'Contacto', ancla('contacto')],
            ['fa-brands fa-whatsapp', 'WhatsApp', 'https://whatsapp.com/channel/0029VbBO1Ph0LKZApi4Rfq1L', 1],
            ['fa-brands fa-instagram', 'Instagram', 'https://www.instagram.com/capilla.santa.ana/', 1],
            ['fa-brands fa-facebook-f', 'Facebook', 'https://www.facebook.com/share/1eNqdVNbnw/', 1]
        ];
        function esc(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
        var grid = items.map(function (it) {
            var ext = it[3] ? ' target="_blank" rel="noopener"' : '';
            return '<a href="' + it[2] + '"' + ext + ' class="bsheet-item"><span class="bsheet-ico"><i class="' + it[0] + '" aria-hidden="true"></i></span><span>' + esc(it[1]) + '</span></a>';
        }).join('');

        var hoja = document.createElement('div');
        hoja.id = 'bsheet';
        hoja.className = 'bsheet';
        hoja.setAttribute('role', 'dialog');
        hoja.setAttribute('aria-modal', 'true');
        hoja.setAttribute('aria-label', 'Menú del sitio');
        hoja.hidden = true;
        hoja.innerHTML =
            '<div class="bsheet-fondo" data-cerrar></div>' +
            '<div class="bsheet-panel">' +
                '<div class="bsheet-asa" aria-hidden="true"></div>' +
                '<div class="bsheet-cab"><strong>Capilla Santa Ana</strong>' +
                '<button type="button" class="bsheet-x" data-cerrar aria-label="Cerrar menú"><i class="fas fa-xmark" aria-hidden="true"></i></button></div>' +
                '<div class="bsheet-acciones">' +
                    '<button type="button" data-acc="buscar"><i class="fas fa-magnifying-glass" aria-hidden="true"></i> Buscar</button>' +
                    '<button type="button" data-acc="tema"><i class="fas fa-moon" aria-hidden="true"></i> <span>Modo oscuro</span></button>' +
                    '<button type="button" data-acc="compartir"><i class="fas fa-share-nodes" aria-hidden="true"></i> Compartir</button>' +
                '</div>' +
                '<div class="bsheet-grid" role="navigation" aria-label="Secciones">' + grid + '</div>' +
                '<button type="button" class="bsheet-donar" data-acc="donar"><i class="fas fa-heart" aria-hidden="true"></i> Donar a la Capilla</button>' +
            '</div>';

        var barra = document.createElement('div');
        barra.setAttribute('role', 'navigation');
        barra.id = 'bnav';
        barra.className = 'bnav';
        barra.setAttribute('aria-label', 'Navegación principal');
        barra.innerHTML =
            '<a href="' + u('index.html') + '"' + (enInicio ? ' class="activo" aria-current="page"' : '') + '><i class="fas fa-house" aria-hidden="true"></i><span>Inicio</span></a>' +
            '<a href="' + u('profundiza/agenda.html') + '"' + (/\/agenda\.html$/.test(ruta) ? ' class="activo" aria-current="page"' : '') + '><i class="far fa-calendar-days" aria-hidden="true"></i><span>Agenda</span></a>' +
            '<button type="button" class="bnav-menu" aria-haspopup="dialog" aria-controls="bsheet" aria-expanded="false"><span class="bnav-circulo"><i class="fas fa-bars" aria-hidden="true"></i></span><span>Menú</span></button>' +
            '<a href="' + u('profundiza/cancionero.html') + '"' + (/\/cancionero\.html$/.test(ruta) ? ' class="activo" aria-current="page"' : '') + '><i class="fas fa-music" aria-hidden="true"></i><span>Cancionero</span></a>' +
            '<button type="button" data-acc="donar" class="bnav-donar"><i class="fas fa-heart" aria-hidden="true"></i><span>Donar</span></button>';

        body.appendChild(hoja);
        body.appendChild(barra);
        body.classList.add('con-bnav');

        var botonMenu = barra.querySelector('.bnav-menu');
        var ultimoFoco = null;
        function textoTema() {
            var b = hoja.querySelector('[data-acc="tema"]');
            var osc = body.classList.contains('dark-mode');
            b.querySelector('i').className = osc ? 'fas fa-sun' : 'fas fa-moon';
            b.querySelector('span').textContent = osc ? 'Modo claro' : 'Modo oscuro';
        }
        function abrir() {
            ultimoFoco = document.activeElement;
            textoTema();
            hoja.hidden = false;
            requestAnimationFrame(function () { hoja.classList.add('abierta'); });
            botonMenu.setAttribute('aria-expanded', 'true');
            body.classList.add('bsheet-on');
            var x = hoja.querySelector('.bsheet-x'); if (x) x.focus();
        }
        function cerrar() {
            if (hoja.hidden) return;
            hoja.classList.remove('abierta');
            botonMenu.setAttribute('aria-expanded', 'false');
            body.classList.remove('bsheet-on');
            setTimeout(function () { hoja.hidden = true; }, 250);
            if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
        }
        botonMenu.addEventListener('click', function () { hoja.hidden ? abrir() : cerrar(); });
        hoja.addEventListener('click', function (e) {
            if (e.target.closest('[data-cerrar]')) { cerrar(); return; }
            if (e.target.closest('.bsheet-item')) { cerrar(); }
        });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });

        function accion(acc) {
            if (acc === 'donar') { cerrar(); if (typeof window.abrirModalDonar === 'function') window.abrirModalDonar(); else location.href = u('ayudanos/'); }
            else if (acc === 'buscar') { cerrar(); if (typeof window.abrirBusqueda === 'function') window.abrirBusqueda(); else location.href = u('profundiza/'); }
            else if (acc === 'tema') { if (typeof window.toggleDarkMode === 'function') window.toggleDarkMode(); iconos(); textoTema(); }
            else if (acc === 'compartir') {
                var datos = { title: document.title, url: location.href };
                if (navigator.share) navigator.share(datos).catch(function () {});
                else window.open('https://wa.me/?text=' + encodeURIComponent(document.title + ' ' + location.href), '_blank', 'noopener');
            }
        }
        document.addEventListener('click', function (e) {
            var b = e.target.closest('#bnav [data-acc], #bsheet [data-acc]');
            if (b) accion(b.getAttribute('data-acc'));
        });
    })();
})();
