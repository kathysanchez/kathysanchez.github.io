// Highlight the nav link for the section in view (styled on mobile only).
(function () {
    var links = Array.prototype.slice.call(document.querySelectorAll('.site-header a[href^="#"]:not(.brand)'));
    var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
    var header = document.querySelector('.site-header');
    var ticking = false;

    function update() {
        ticking = false;
        var line = header.offsetHeight + window.innerHeight * 0.25;
        var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        var current = -1;
        sections.forEach(function (s, i) {
            if (s && s.getBoundingClientRect().top <= line) current = i;
        });
        if (atBottom) current = sections.length - 1;
        links.forEach(function (a, i) {
            if (i === current) a.setAttribute('aria-current', 'true');
            else a.removeAttribute('aria-current');
        });
    }

    window.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
})();
