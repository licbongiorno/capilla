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
})();
