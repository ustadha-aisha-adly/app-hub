(function () {
    var ICONS = {
        quran: '<path d="M12 7.2C9.6 5.6 6.6 5.4 4 6.3v11.4c2.6-.9 5.6-.7 8 .9 2.4-1.6 5.4-1.8 8-.9V6.3c-2.6-.9-5.6-.7-8 .9z"/><path d="M12 7.2v11.4"/>',
        clock: '<circle cx="12" cy="12" r="8.2"/><path d="M12 7.4V12l3.2 2"/>',
        layers: '<path d="M12 3.5 20.5 8 12 12.5 3.5 8z"/><path d="M4 12.2 12 16.5l8-4.3"/><path d="M4 16.2 12 20.5l8-4.3"/>',
        pen: '<path d="M4 20l1-4.2L15.6 5.2a2 2 0 012.8 0l.4.4a2 2 0 010 2.8L8.2 19z"/><path d="M14.4 6.4l3.2 3.2"/>',
        book: '<path d="M4.5 5h6.2a2 2 0 012 2v12a2.4 2.4 0 00-2.4-2.4H4.5z"/><path d="M19.5 5h-6.2a2 2 0 00-2 2v12a2.4 2.4 0 012.4-2.4h5.8z"/>',
        star: '<path d="M12 4l2.5 5.1 5.6.8-4 3.9.9 5.5-5-2.6-5 2.6.9-5.5-4-3.9 5.6-.8z"/>',
        grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'
    };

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

    function tile(app, index) {
        var isGroup = Array.isArray(app.children);
        var kids = app.children || [];
        var live = app.status !== 'soon' && (isGroup || !!app.href);
        var tag = isGroup
            ? '<span class="hub-tag' + (kids.length ? ' is-group' : '') + '">' + esc(kids.length ? countLabel(kids.length) : 'قريب') + '</span>'
            : (live ? '' : '<span class="hub-tag">قريب</span>');
        var inner =
            '<span class="hub-iconwrap">' + icon(app.icon) + '</span>' +
            '<span class="hub-name">' + esc(app.name) + '</span>' +
            (app.detail ? '<span class="hub-detail">' + esc(app.detail) + '</span>' : '') +
            tag;

        if (isGroup) {
            return '<button type="button" class="hub-tile" data-group="' + index + '">' + inner + '</button>';
        }
        if (live && app.href) {
            return '<a class="hub-tile" href="' + esc(app.href) + '" target="_blank" rel="noopener noreferrer">' + inner + '</a>';
        }
        return '<div class="hub-tile is-soon">' + inner + '</div>';
    }

    function notesHTML(list) {
        return list.filter(function (a) { return a.note; }).map(function (a) {
            return '<div class="hub-note"><p class="hub-note-title">' + esc(a.name) + '</p><p class="hub-note-text">' + esc(a.note) + '</p></div>';
        }).join('');
    }

    function home() {
        return '<section class="hub-hero">' +
                '<h1 class="hub-title">App Hub</h1>' +
                '<p class="hub-count">' + esc(countLabel(apps.length)) + '</p>' +
                '<p class="hub-hero-title">كل تطبيقاتك في شاشة واحدة</p>' +
                '<p class="hub-hero-text">دوسي على التطبيق يفتح لوحده في تاب جديد.</p>' +
            '</section>' +
            '<h2 class="hub-label">تطبيقاتك</h2>' +
            '<div class="hub-grid">' + apps.map(tile).join('') + '</div>' +
            notesHTML(apps) +
            '<footer class="hub-footer">اللينكات الجاهزة فتحت النهاردة، الجمعة ٤ ديسمبر ٢٠٢٦. اللي عليه «قريب» لسه ما اتنشرش.</footer>';
    }

    function group(app) {
        var kids = app.children || [];
        var body = kids.length
            ? '<div class="hub-grid">' + kids.map(tile).join('') + '</div>' + notesHTML(kids)
            : '<div class="hub-empty">' +
                '<span class="hub-iconwrap">' + icon(app.icon) + '</span>' +
                '<p class="hub-empty-title">لسه ما فيهوش حاجة هنا</p>' +
                '<p class="hub-empty-text">أول ما يتضاف تطبيق في القسم ده هيظهر في الشاشة دي.</p>' +
              '</div>';
        return '<button type="button" class="hub-back" data-back>' +
                '<svg class="hub-back-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9 6l6 6-6 6"/></svg>' +
                'رجوع</button>' +
            '<h1 class="hub-title-dark">' + esc(app.name) + '</h1>' +
            '<p class="hub-count-dark">' + esc(kids.length ? countLabel(kids.length) : 'قريب') + '</p>' +
            body;
    }

    function render() {
        var m = /^#g-(\d+)$/.exec(location.hash);
        var index = m ? parseInt(m[1], 10) : -1;
        var app = index >= 0 ? apps[index] : null;

        if (app && Array.isArray(app.children)) {
            root.innerHTML = group(app);
        } else {
            root.innerHTML = home();
        }
        window.scrollTo(0, 0);
        bind();
    }

    function bind() {
        Array.prototype.forEach.call(root.querySelectorAll('[data-group]'), function (el) {
            el.addEventListener('click', function () {
                location.hash = 'g-' + el.getAttribute('data-group');
            });
        });
        var back = root.querySelector('[data-back]');
        if (back) {
            back.addEventListener('click', function () {
                if (history.length > 1) history.back();
                else location.hash = '';
            });
        }
    }

    window.addEventListener('hashchange', render);
    render();

    if ('serviceWorker' in navigator) {
        window.addEventListener('load', function () {
            navigator.serviceWorker.register('./sw.js').catch(function () {});
        });
    }
})();
