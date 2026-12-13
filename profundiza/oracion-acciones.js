// Botones de copiar y compartir por WhatsApp para cada oración (.ro-or)
(function () {
    document.querySelectorAll('.ro-or').forEach(function (a) {
        var h = a.querySelector('h3'), p = a.querySelector('.ro-texto-or') || a.querySelector('p');
        if (!h || !p) return;
        var t = h.firstChild.textContent.trim(), x = p.innerText.trim();
        var box = document.createElement('div'); box.className = 'ro-acc';
        var cp = document.createElement('button'); cp.type = 'button'; cp.innerHTML = '<i class="far fa-copy" aria-hidden="true"></i> Copiar';
        cp.setAttribute('aria-label', 'Copiar ' + t);
        cp.addEventListener('click', function () {
            var ok = function () { cp.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i> Copiada'; setTimeout(function () { cp.innerHTML = '<i class="far fa-copy" aria-hidden="true"></i> Copiar'; }, 2000); };
            if (navigator.clipboard) navigator.clipboard.writeText(t + '\n\n' + x).then(ok, ok); else ok();
        });
        var wa = document.createElement('a'); wa.target = '_blank'; wa.rel = 'noopener';
        wa.href = 'https://wa.me/?text=' + encodeURIComponent(t + '\n\n' + x + '\n\n' + 'https://www.capillasantaana.com.ar' + location.pathname.replace(/^.*\/profundiza\//, '/profundiza/') + (a.id ? '#' + a.id : ''));
        wa.innerHTML = '<i class="fab fa-whatsapp" aria-hidden="true"></i> Compartir';
        wa.setAttribute('aria-label', 'Compartir ' + t + ' por WhatsApp (se abre en otra pestaña)');
        box.appendChild(cp); box.appendChild(wa); a.appendChild(box);
    });
})();
