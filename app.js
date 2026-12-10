(function () {
    var ICONS = {
        quran: '<path d="M12 7.2C9.6 5.6 6.6 5.4 4 6.3v11.4c2.6-.9 5.6-.7 8 .9 2.4-1.6 5.4-1.8 8-.9V6.3c-2.6-.9-5.6-.7-8 .9z"/><path d="M12 7.2v11.4"/>',
        clock: '<circle cx="12" cy="12" r="8.2"/><path d="M12 7.4V12l3.2 2"/>',
        layers: '<path d="M12 3.5 20.5 8 12 12.5 3.5 8z"/><path d="M4 12.2 12 16.5l8-4.3"/><path d="M4 16.2 12 20.5l8-4.3"/>',
        pen: '<path d="M4 20l1-4.2L15.6 5.2a2 2 0 012.8 0l.4.4a2 2 0 010 2.8L8.2 19z"/><path d="M14.4 6.4l3.2 3.2"/>',
        book: '<path d="M4.5 5h6.2a2 2 0 012 2v12a2.4 2.4 0 00-2.4-2.4H4.5z"/><path d="M19.5 5h-6.2a2 2 0 00-2 2v12a2.4 2.4 0 012.4-2.4h5.8z"/>',
        star: '<path d="M12 4l2.5 5.1 5.6.8-4 3.9.9 5.5-5-2.6-5 2.6.9-5.5-4-3.9 5.6-.8z"/>',
        grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
        brain: '<path d="M11 4.6a2.7 2.7 0 00-2.7 2.7 2.5 2.5 0 00-1.5 4 2.6 2.6 0 00.2 3.8 2.7 2.7 0 002.6 3.4 2.6 2.6 0 001.4 1.1V4.6z"/><path d="M13 4.6a2.7 2.7 0 012.7 2.7 2.5 2.5 0 011.5 4 2.6 2.6 0 01-.2 3.8 2.7 2.7 0 01-2.6 3.4 2.6 2.6 0 01-1.4 1.1V4.6z"/>'
    };

    var CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 9.5l6 6 6-6"/></svg>';
    var EXT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9 5h10v10"/><path d="M19 5L8 16"/></svg>';
    var PETAL = 'M0 0C10-14 30-14 44 0 30 14 10 14 0 0Z';

    var apps = Array.isArray(window.APPS) ? window.APPS : [];
    var root = document.getElementById('hub-root');

    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    function icon(name) {
        return '<svg class="hub-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICONS[name] || ICONS.grid) + '</svg>';
    }
    function countLabel(n) {
        return n === 1 ? 'تطبيق واحد' : n.toLocaleString('ar-EG') + ' تطبيقات';
    }
    function rose() {
        var big = [0, 72, 144, 216, 288].map(function (deg) {
            return '<path d="' + PETAL + '" transform="rotate(' + deg + ') scale(0.62)" fill="#f8bfd4" opacity="0.9"/>';
        }).join('');
        var small = [20, 100, 180, 260].map(function (deg) {
            return '<path d="' + PETAL + '" transform="rotate(' + deg + ') scale(0.5)" fill="#fde7ef" opacity="0.95"/>';
        }).join('');
        return '<svg class="hub-head-decor" viewBox="0 0 160 160" aria-hidden="true" focusable="false">' +
            '<g transform="translate(96 54)">' + big + '<circle r="6" fill="#f5d76e"/><circle r="2.4" fill="#d6408f"/></g>' +
            '<g transform="translate(44 104) scale(0.8)">' + small + '<circle r="4.5" fill="#f0a050"/></g>' +
            '<path d="M96 60C86 84 68 96 44 104" stroke="#9a4fd0" stroke-width="1.6" fill="none" opacity="0.5"/>' +
            '</svg>';
    }

    function isStandalone() {
        try {
            if (window.navigator.standalone) return true;
            if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) return true;
            if (window.matchMedia && window.matchMedia('(display-mode: fullscreen)').matches) return true;
        } catch (e) {}
        return false;
    }

    function rowHTML(app, key, openKey) {
        var isGroup = Array.isArray(app.children);
        var kids = app.children || [];
        var live = app.status !== 'soon' && (isGroup || !!app.href);
        var open = openKey === key;
        var tail = isGroup
            ? '<span class="hub-chev' + (open ? ' is-open' : '') + '">' + CHEV + '</span>'
            : (live ? '<span class="hub-open">' + EXT + '</span>' : '<span class="hub-tag">قريب</span>');
        var inner =
            '<span class="hub-row-icon">' + icon(app.icon) + '</span>' +
            '<span class="hub-row-text"><span class="hub-row-name">' + esc(app.name) + '</span>' +
            (app.detail ? '<span class="hub-row-detail">' + esc(app.detail) + '</span>' : '') + '</span>' +
            tail;

        var body;
        if (isGroup) {
            body = '<button type="button" class="hub-row" data-key="' + key + '"' + (app.href ? ' data-href="' + esc(app.href) + '"' : '') + ' aria-expanded="' + (open ? 'true' : 'false') + '">' + inner + '</button>';
        } else if (live && app.href) {
            var tgt = isStandalone() ? '' : ' target="_blank" rel="noopener noreferrer"';
            body = '<a class="hub-row" href="' + esc(app.href) + '"' + tgt + '>' + inner + '</a>';
        } else {
            body = '<div class="hub-row is-soon">' + inner + '</div>';
        }

        var sub = '';
        if (!isGroup && live && app.href && app.openInBrowser) {
            sub = '<p class="hub-note hub-note-open">بتفتح في المتصفح — لو ظهرت فاضية افتحيها من كروم أو سفاري.' +
                  ' <button type="button" class="hub-copy" data-copy="' + esc(app.href) + '">نسخ الرابط</button></p>';
        }
        if (isGroup && open) {
            if (kids.length) {
                sub = '<ul class="hub-sub">' + kids.map(function (kid, i) {
                    return rowHTML(kid, key + '.' + i, openKey);
                }).join('') + '</ul>' + kids.filter(function (kid) { return kid.note; }).map(function (kid) {
                    return '<p class="hub-note">' + esc(kid.note) + '</p>';
                }).join('');
            } else {
                sub = '<p class="hub-empty">لسه ما فيهوش حاجة هنا. أول ما يتضاف تطبيق في القسم ده هيظهر هنا.</p>';
            }
        }
        return '<li class="hub-item">' + body + sub + '</li>';
    }

    function render() {
        var m = /^#g-([\d.]+)$/.exec(location.hash);
        var openKey = m ? m[1] : null;
        root.innerHTML =
            '<section class="hub-head">' + rose() +
                '<p class="hub-head-count">' + esc(countLabel(apps.length)) + '</p>' +
                '<h1 class="hub-head-title">App Hub</h1>' +
                '<p class="hub-head-sub">كل تطبيقاتك في شاشة واحدة. دوسي على السهم يفتح اللي جوه، ودوسي على التطبيق نفسه يفتح.</p>' +
            '</section>' +
            '<h2 class="hub-label">تطبيقاتك</h2>' +
            '<ul class="hub-list">' + apps.map(function (app, i) { return rowHTML(app, String(i), openKey); }).join('') + '</ul>' +
            '<footer class="hub-footer">آخر تحديث: الخميس ١٠ ديسمبر ٢٠٢٦ · نسخة 20261210 — لو مش شايفة آخر تطبيق، اقفلي الصفحة وافتحيها تاني.</footer>';

        Array.prototype.forEach.call(root.querySelectorAll('[data-copy]'), function (el) {
            el.addEventListener('click', function (ev) {
                ev.preventDefault(); ev.stopPropagation();
                var url = el.getAttribute('data-copy');
                var done = function () { el.textContent = 'اتنسخ'; setTimeout(function () { el.textContent = 'نسخ الرابط' }, 1800) };
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(url).then(done).catch(function () { window.prompt('انسخي الرابط:', url) });
                } else { window.prompt('انسخي الرابط:', url) }
            });
        });

        Array.prototype.forEach.call(root.querySelectorAll('[data-key]'), function (el) {
            el.addEventListener('click', function (ev) {
                var href = el.getAttribute('data-href');
                var onChev = ev.target && ev.target.closest ? ev.target.closest('.hub-chev') : null;
                if (href && !onChev) {
                    window.open(href, '_blank', 'noopener');
                    return;
                }
                var key = el.getAttribute('data-key');
                location.hash = (location.hash === '#g-' + key) ? '' : ('g-' + key);
            });
        });
    }

    window.addEventListener('hashchange', render);
    render();

    if ('serviceWorker' in navigator) {
        window.addEventListener('load', function () {
            navigator.serviceWorker.register('./sw.js').catch(function () {});
        });
    }
})();
