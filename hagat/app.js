(function () {
'use strict';

/* ============================================================
   حاجات مهمة — كل حاجة في مكانها.
   كل البيانات بتتخزن على الجهاز نفسه (IndexedDB)، مفيش أي حاجة
   بتتبعت لأي سيرفر. الصور والـ PDF بتتخزن كملفات على المتصفح.
   ============================================================ */

var app = document.getElementById('app');
var sheetWrap = document.getElementById('sheet');
var toastEl = document.getElementById('toast');

/* ---------------- helpers ---------------- */
function $(s, r) { return (r || document).querySelector(s); }
function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastEl._t);
  toastEl._t = setTimeout(function () { toastEl.hidden = true; }, 2600);
}
function pad(n) { return (n < 10 ? '0' : '') + n; }
function dateStr(d) {
  d = d || new Date();
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
}
function niceDate(iso) {
  try {
    var d = new Date(iso);
    return ar(d.getDate()) + '/' + ar(d.getMonth() + 1) + '/' + ar(d.getFullYear());
  } catch (e) { return ''; }
}
function sizeTxt(b) {
  if (!b) return '';
  if (b >= 1048576) return ar((b / 1048576).toFixed(b >= 10485760 ? 0 : 1)) + ' ميجا';
  return ar(Math.max(1, Math.round(b / 1024))) + ' كيلو';
}
function timeTxt(t) {
  var p = String(t || '').split(':');
  var h = parseInt(p[0], 10), m = parseInt(p[1], 10);
  if (isNaN(h)) return '';
  var suffix = h < 12 ? 'ص' : 'م';
  var hh = h % 12; if (hh === 0) hh = 12;
  return ar(hh) + ':' + ar(pad(isNaN(m) ? 0 : m)) + ' ' + suffix;
}

/* ---------------- icons ---------------- */
var P = {
  phone: '<path d="M6.6 4.2c.5-.5 1.3-.5 1.8 0l1.9 1.9c.5.5.5 1.3 0 1.8l-.9.9c-.3.3-.3.7-.1 1 .8 1.2 1.9 2.3 3.1 3.1.3.2.7.2 1-.1l.9-.9c.5-.5 1.3-.5 1.8 0l1.9 1.9c.5.5.5 1.3 0 1.8l-1 1c-.7.7-1.7 1-2.7.8C10.9 16.2 7.8 13.1 6.6 8.9c-.3-1 .1-2 .8-2.7z"/>',
  files: '<path d="M13.5 3.5H7a2 2 0 00-2 2v13a2 2 0 002 2h10a2 2 0 002-2V9z"/><path d="M13.5 3.5V9H19"/>',
  rx: '<path d="M6 3.5h8.5a4.5 4.5 0 010 9H6z"/><path d="M6 3.5v17"/><path d="M13.5 12.5L20 20.5"/><path d="M20 12.5l-6.5 8"/>',
  pill: '<rect x="3.2" y="9.4" width="17.6" height="5.2" rx="2.6" transform="rotate(-40 12 12)"/><path d="M9.2 9.2l5.6 5.6"/>',
  plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
  back: '<path d="M9 5l7 7-7 7"/>',
  trash: '<path d="M4 7h16"/><path d="M9.5 7V4.5h5V7"/><path d="M6.5 7l.9 12.2a1.6 1.6 0 001.6 1.5h6a1.6 1.6 0 001.6-1.5L17.5 7"/>',
  edit: '<path d="M4 20l1-4.2L15.6 5.2a2 2 0 012.8 0l.4.4a2 2 0 010 2.8L8.2 19z"/><path d="M14.4 6.4l3.2 3.2"/>',
  doc: '<path d="M13.5 3.5H7a2 2 0 00-2 2v13a2 2 0 002 2h10a2 2 0 002-2V9z"/><path d="M13.5 3.5V9H19"/><path d="M8.5 13h7"/><path d="M8.5 16.5h5"/>',
  img: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M4.5 17.5l5-4.5 4 3.5 2.5-2 3.5 3"/>',
  camera: '<path d="M4 8.5h3l1.4-2h7.2L17 8.5h3a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1v-9a1 1 0 011-1z"/><circle cx="12" cy="13.5" r="3.4"/>',
  save: '<path d="M5 4.5h11l3 3v12H5z"/><path d="M8.5 4.5v5h7v-5"/><path d="M8.5 19.5v-6h7v6"/>',
  back2: '<path d="M5 12h14"/><path d="M12 5l-7 7 7 7"/>',
  zoom: '<circle cx="11" cy="11" r="6.4"/><path d="M15.8 15.8L20 20"/><path d="M8.6 11h4.8"/><path d="M11 8.6v4.8"/>'
};
function ic(name, cls) {
  return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (P[name] || P.files) + '</svg>';
}
var ROSE = '<svg class="decor" viewBox="0 0 160 160" aria-hidden="true" focusable="false">' +
  '<g transform="translate(96 54)">' +
  [0, 72, 144, 216, 288].map(function (d) { return '<path d="M0 0C10-14 30-14 44 0 30 14 10 14 0 0Z" transform="rotate(' + d + ') scale(0.62)" fill="#f8bfd4" opacity="0.9"/>'; }).join('') +
  '<circle r="6" fill="#f5d76e"/><circle r="2.4" fill="#d6408f"/></g>' +
  '<g transform="translate(44 104) scale(0.8)">' +
  [20, 100, 180, 260].map(function (d) { return '<path d="M0 0C10-14 30-14 44 0 30 14 10 14 0 0Z" transform="rotate(' + d + ') scale(0.5)" fill="#fde7ef" opacity="0.95"/>'; }).join('') +
  '<circle r="4.5" fill="#f0a050"/></g>' +
  '<path d="M96 60C86 84 68 96 44 104" stroke="#9a4fd0" stroke-width="1.6" fill="none" opacity="0.5"/></svg>';

/* ---------------- back to the hub ---------------- */
var HUB = 'https://ustadha-aisha-adly.github.io/app-hub/';
function hubChip(extra) {
  return '<a class="hubchip' + (extra ? ' ' + extra : '') + '" href="' + HUB + '" aria-label="رجوع للهب">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h13"/><path d="M12 5l7 7-7 7"/></svg>' +
    '<span>الهب</span></a>';
}

/* ---------------- storage ---------------- */
var DB_NAME = 'hagat', DB_VER = 1, dbp = null;
function db() {
  if (dbp) return dbp;
  dbp = new Promise(function (res, rej) {
    var r = indexedDB.open(DB_NAME, DB_VER);
    r.onupgradeneeded = function () {
      var d = r.result;
      if (!d.objectStoreNames.contains('numbers')) d.createObjectStore('numbers', { keyPath: 'id', autoIncrement: true });
      if (!d.objectStoreNames.contains('docs')) d.createObjectStore('docs', { keyPath: 'id', autoIncrement: true });
      if (!d.objectStoreNames.contains('meds')) d.createObjectStore('meds', { keyPath: 'id', autoIncrement: true });
    };
    r.onsuccess = function () { res(r.result); };
    r.onerror = function () { rej(r.error); };
  });
  return dbp;
}
function tx(store, mode) {
  return db().then(function (d) { return d.transaction(store, mode).objectStore(store); });
}
function req(r) {
  return new Promise(function (res, rej) {
    r.onsuccess = function () { res(r.result); };
    r.onerror = function () { rej(r.error); };
  });
}
function all(store) { return tx(store, 'readonly').then(function (s) { return req(s.getAll()); }); }
function get(store, id) { return tx(store, 'readonly').then(function (s) { return req(s.get(id)); }); }
function put(store, rec) { return tx(store, 'readwrite').then(function (s) { return req(s.put(rec)); }); }
function del(store, id) { return tx(store, 'readwrite').then(function (s) { return req(s.delete(id)); }); }
function count(store) { return tx(store, 'readonly').then(function (s) { return req(s.count()); }); }

/* ---------------- sections ---------------- */
var SEC = {
  numbers: { title: 'أرقام مهمة', icon: 'phone', sub: 'اسم ورقم وملاحظة، وزرار اتصال على طول.', empty: 'لسه مفيش أرقام. دوسي «إضافة رقم» تحت واكتبي الاسم والرقم.' },
  papers: { title: 'أوراق وملفات مهمة', icon: 'files', kind: 'paper', sub: 'صور أو ملفات PDF محفوظة على جهازك.', empty: 'لسه مفيش أوراق. دوسي «إضافة ورقة» واختاري صورة أو PDF من الموبايل.' },
  rx: { title: 'روشتات', icon: 'rx', kind: 'rx', sub: 'صور روشتات الدكتور، محفوظة ومرتبة.', empty: 'لسه مفيش روشتات. دوسي «إضافة روشتة» وصوّريها أو اختاريها من الصور.' },
  meds: { title: 'علاجات', icon: 'pill', sub: 'اسم الدواء والجرعة ومواعيده.', empty: 'لسه مفيش علاجات. دوسي «إضافة علاج» واكتبي الاسم والجرعة والمواعيد.' }
};
var ORDER = ['numbers', 'papers', 'rx', 'meds'];

/* ---------------- urls for blobs ---------------- */
var urls = [];
function objURL(blob) { var u = URL.createObjectURL(blob); urls.push(u); return u; }
function freeURLs() { urls.forEach(function (u) { try { URL.revokeObjectURL(u); } catch (e) {} }); urls = []; }

/* ---------------- router ---------------- */
function route() {
  var h = (location.hash || '#/').replace(/^#/, '');
  var m = /^\/sec\/([a-z]+)$/.exec(h);
  var v = /^\/doc\/(\d+)$/.exec(h);
  freeURLs();
  if (m && SEC[m[1]]) { renderSection(m[1]); }
  else if (v) { renderDoc(parseInt(v[1], 10)); }
  else { renderHome(); }
}
window.addEventListener('hashchange', route);

/* ---------------- home ---------------- */
function tileHTML(key, n) {
  var s = SEC[key];
  var meta = n > 0 ? (ar(n) + (n === 1 ? ' حاجة' : ' حاجات')) : 'فاضي';
  return '<a class="tile" href="#/sec/' + key + '">' +
    '<span class="ico">' + ic(s.icon) + '</span>' +
    '<span class="nm">' + esc(s.title) + '</span>' +
    '<span class="mt' + (n > 0 ? ' has' : '') + '">' + esc(meta) + '</span>' +
    '</a>';
}
function renderHome() {
  Promise.all([count('numbers'), all('docs'), count('meds')]).then(function (r) {
    var papers = r[1].filter(function (d) { return d.kind !== 'rx'; }).length;
    var rxs = r[1].filter(function (d) { return d.kind === 'rx'; }).length;
    var counts = { numbers: r[0], papers: papers, rx: rxs, meds: r[2] };
    app.innerHTML =
      '<div class="homebar">' + hubChip() + '</div>' +
      '<header class="hero">' + ROSE +
        '<h1>حاجات مهمة</h1>' +
        '<p>كل حاجة مش عارفة تحطيها فين، تروح هنا. اختاري القسم.</p>' +
      '</header>' +
      '<div class="wrap">' +
        '<div class="tiles">' + ORDER.map(function (k) { return tileHTML(k, counts[k]); }).join('') + '</div>' +
        '<section class="backup">' +
          '<b>نسخة احتياطية</b>' +
          '<p>كل حاجة محفوظة على الموبايل نفسه. لو مسحتي بيانات المتصفح أو مسحتي التطبيق، البيانات هتتمسح معاها. احفظي نسخة من وقت للتاني في مكان تاني (الدرايف أو أي حاجة).</p>' +
          '<div class="btns">' +
            '<button class="btn primary" id="exp">' + ic('save') + ' احفظي نسخة</button>' +
            '<button class="btn ghost" id="imp">' + ic('back2') + ' رجّعي نسخة</button>' +
          '</div>' +
          '<input type="file" id="impfile" accept="application/json,.json" hidden>' +
        '</section>' +
        '<p class="foot" id="foot"></p>' +
      '</div>';

    $('#exp').addEventListener('click', exportAll);
    $('#imp').addEventListener('click', function () { $('#impfile').click(); });
    $('#impfile').addEventListener('change', function (e) {
      var f = e.target.files && e.target.files[0];
      if (f) importAll(f);
      e.target.value = '';
    });

    if (navigator.storage && navigator.storage.estimate) {
      navigator.storage.estimate().then(function (est) {
        $('#foot').textContent = 'المساحة المستخدمة على الجهاز: ' + sizeTxt(est.usage || 0) + '. التطبيق شغال من غير نت.';
      }).catch(function () {});
    }
  });
}

/* ---------------- section ---------------- */
function renderSection(key) {
  var s = SEC[key];
  var load = key === 'numbers' ? all('numbers')
    : key === 'meds' ? all('meds')
    : all('docs').then(function (d) { return d.filter(function (x) { return (x.kind === 'rx') === (key === 'rx'); }); });

  load.then(function (items) {
    if (key === 'numbers') items.sort(function (a, b) { return (b.created || '').localeCompare(a.created || ''); });
    if (key === 'meds') items.sort(function (a, b) { return ((a.times || [])[0] || '99').localeCompare((b.times || [])[0] || '99'); });
    if (key !== 'numbers' && key !== 'meds') items.sort(function (a, b) { return (b.created || '').localeCompare(a.created || ''); });

    var addLabel = key === 'numbers' ? 'إضافة رقم' : key === 'papers' ? 'إضافة ورقة' : key === 'rx' ? 'إضافة روشتة' : 'إضافة علاج';

    app.innerHTML =
      '<div class="topbar">' +
        '<button class="iconbtn" id="back" aria-label="رجوع">' + ic('back') + '</button>' +
        '<h2>' + esc(s.title) + '</h2>' +
        hubChip() +
      '</div>' +
      '<div class="wrap">' +
        '<p class="sec-head">' + esc(s.sub) + '</p>' +
        (items.length ? '<ul class="list">' + items.map(function (it) { return rowHTML(key, it); }).join('') + '</ul>'
                      : '<div class="empty">' + esc(s.empty) + '</div>') +
      '</div>' +
      '<div class="addbar"><button id="add">' + ic('plus') + ' ' + esc(addLabel) + '</button></div>';

    $('#back').addEventListener('click', function () { location.hash = '#/'; });
    $('#add').addEventListener('click', function () { openForm(key, null); });

    app.querySelectorAll('[data-edit]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        var id = parseInt(el.getAttribute('data-edit'), 10);
        get(key === 'numbers' ? 'numbers' : key === 'meds' ? 'meds' : 'docs', id).then(function (rec) { if (rec) openForm(key, rec); });
      });
    });
    app.querySelectorAll('[data-del]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        var id = parseInt(el.getAttribute('data-del'), 10);
        if (confirm('متأكدة تمسحي الحاجة دي؟')) {
          del(key === 'numbers' ? 'numbers' : key === 'meds' ? 'meds' : 'docs', id).then(function () {
            toast('اتمسحت'); route();
          });
        }
      });
    });
    app.querySelectorAll('[data-open]').forEach(function (el) {
      el.addEventListener('click', function () { location.hash = '#/doc/' + el.getAttribute('data-open'); });
    });
  });
}

function rowHTML(key, it) {
  if (key === 'numbers') {
    var tel = String(it.phone || '').replace(/[^\d+]/g, '');
    return '<li class="row">' +
      '<div class="grow">' +
        '<span class="t">' + esc(it.name) + '</span>' +
        '<span class="s ltr">' + esc(it.phone) + '</span>' +
        (it.note ? '<span class="s">' + esc(it.note) + '</span>' : '') +
      '</div>' +
      '<div class="acts">' +
        (tel ? '<a class="mini call" href="tel:' + esc(tel) + '" aria-label="اتصال">' + ic('phone') + '</a>' : '') +
        '<button class="mini" data-edit="' + it.id + '" aria-label="تعديل">' + ic('edit') + '</button>' +
        '<button class="mini" data-del="' + it.id + '" aria-label="مسح">' + ic('trash') + '</button>' +
      '</div></li>';
  }
  if (key === 'meds') {
    var times = (it.times || []).map(function (t) { return '<span class="chip">' + esc(timeTxt(t)) + '</span>'; }).join('');
    return '<li class="row">' +
      '<div class="grow">' +
        '<span class="t">' + esc(it.name) + '</span>' +
        (it.dose ? '<span class="s">الجرعة: ' + esc(it.dose) + '</span>' : '') +
        (it.note ? '<span class="s">' + esc(it.note) + '</span>' : '') +
        (times ? '<span class="timechips">' + times + '</span>' : '') +
      '</div>' +
      '<div class="acts">' +
        '<button class="mini" data-edit="' + it.id + '" aria-label="تعديل">' + ic('edit') + '</button>' +
        '<button class="mini" data-del="' + it.id + '" aria-label="مسح">' + ic('trash') + '</button>' +
      '</div></li>';
  }
  var isImg = (it.mime || '').indexOf('image/') === 0;
  var thumb = isImg && it.blob ? '<img src="' + objURL(it.blob) + '" alt="">' : ic(isImg ? 'img' : 'doc');
  var meta = [niceDate(it.created), sizeTxt(it.size)].filter(Boolean).join(' · ');
  return '<li class="row">' +
    '<button class="thumb" data-open="' + it.id + '" aria-label="فتح">' + thumb + '</button>' +
    '<div class="grow" data-open="' + it.id + '" role="button" tabindex="0">' +
      '<span class="t">' + esc(it.title) + '</span>' +
      (it.note ? '<span class="s">' + esc(it.note) + '</span>' : '') +
      '<span class="s">' + esc(meta) + '</span>' +
    '</div>' +
    '<div class="acts">' +
      '<button class="mini" data-edit="' + it.id + '" aria-label="تعديل">' + ic('edit') + '</button>' +
      '<button class="mini" data-del="' + it.id + '" aria-label="حذف">' + ic('trash') + '</button>' +
    '</div></li>';
}

/* ---------------- document viewer ---------------- */
function renderDoc(id) {
  get('docs', id).then(function (d) {
    if (!d) { location.hash = '#/'; return; }
    var isImg = (d.mime || '').indexOf('image/') === 0;
    var u = objURL(d.blob);
    var body = isImg
      ? '<img src="' + u + '" alt="">'
      : '<iframe src="' + u + '" title="' + esc(d.title) + '"></iframe>';
    var v = document.createElement('div');
    v.className = 'viewer';
    v.innerHTML =
      '<div class="vbar">' +
        '<button class="iconbtn" id="vback" aria-label="رجوع">' + ic('back') + '</button>' +
        '<span class="nm">' + esc(d.title) + '</span>' +
        (isImg ? '<button class="iconbtn" id="vzoom" aria-label="تكبير">' + ic('zoom') + '</button>' : '') +
        '<button class="iconbtn" id="vdel" aria-label="مسح">' + ic('trash') + '</button>' +
        hubChip() +
      '</div>' +
      '<div class="vbody">' + body + '</div>';
    document.body.appendChild(v);
    if (isImg) {
      $('#vzoom', v).addEventListener('click', function () {
        var b = $('.vbody', v);
        b.classList.toggle('zoomed');
        this.setAttribute('aria-pressed', b.classList.contains('zoomed') ? 'true' : 'false');
      });
    }
    $('#vback', v).addEventListener('click', function () { v.remove(); location.hash = '#/sec/' + (d.kind === 'rx' ? 'rx' : 'papers'); });
    $('#vdel', v).addEventListener('click', function () {
      if (confirm('متأكدة تمسحي «' + d.title + '»؟')) {
        del('docs', id).then(function () { v.remove(); toast('اتمسحت'); location.hash = '#/sec/' + (d.kind === 'rx' ? 'rx' : 'papers'); });
      }
    });
  });
}

/* ---------------- forms ---------------- */
function closeSheet() { sheetWrap.hidden = true; sheetWrap.innerHTML = ''; }
function openForm(key, rec) {
  var isNew = !rec;
  rec = rec || {};
  var title = isNew
    ? (key === 'numbers' ? 'رقم جديد' : key === 'papers' ? 'ورقة جديدة' : key === 'rx' ? 'روشتة جديدة' : 'علاج جديد')
    : (key === 'numbers' ? 'تعديل الرقم' : key === 'papers' ? 'تعديل الورقة' : key === 'rx' ? 'تعديل الروشتة' : 'تعديل العلاج');

  var body = '';
  if (key === 'numbers') {
    body =
      '<div class="field"><label for="f-name">الاسم</label><input id="f-name" type="text" autocomplete="off" value="' + esc(rec.name || '') + '" placeholder="مثال: دكتور أحمد"></div>' +
      '<div class="field"><label for="f-phone">الرقم</label><input id="f-phone" type="tel" inputmode="tel" autocomplete="off" value="' + esc(rec.phone || '') + '" placeholder="01xxxxxxxxx"></div>' +
      '<div class="field"><label for="f-note">ملاحظة (اختياري)</label><textarea id="f-note" placeholder="مثال: دكتور الأسنان، المواعيد بعد العصر">' + esc(rec.note || '') + '</textarea></div>';
  } else if (key === 'meds') {
    body =
      '<div class="field"><label for="f-name">اسم الدواء</label><input id="f-name" type="text" autocomplete="off" value="' + esc(rec.name || '') + '" placeholder="مثال: لاميكتال"></div>' +
      '<div class="field"><label for="f-dose">الجرعة</label><input id="f-dose" type="text" autocomplete="off" value="' + esc(rec.dose || '') + '" placeholder="مثال: قرص مرتين في اليوم"></div>' +
      '<div class="field"><label>المواعيد</label><div id="times"></div>' +
        '<div class="timerow"><input id="f-time" type="time"><button class="btn" id="addtime" type="button">' + ic('plus') + ' ضيفي</button></div>' +
        '<p class="hint">ضيفي كل موعد لوحده (صباح، بعد الغدا، بالليل).</p>' +
      '</div>' +
      '<div class="field"><label for="f-note">ملاحظة (اختياري)</label><textarea id="f-note" placeholder="مثال: بعد الأكل، لمدة شهر">' + esc(rec.note || '') + '</textarea></div>';
  } else {
    body =
      '<div class="field"><label>الملف</label>' +
        '<button class="picker" id="pick" type="button">' + ic('camera') + ' <span id="picktxt">' + (rec.blob ? 'تغيير الملف' : 'اختاري صورة أو PDF') + '</span></button>' +
        '<input id="f-file" type="file" accept="image/*,application/pdf" hidden>' +
        '<div class="picked" id="picked"></div>' +
      '</div>' +
      '<div class="field"><label for="f-title">العنوان</label><input id="f-title" type="text" autocomplete="off" value="' + esc(rec.title || '') + '" placeholder="مثال: تحاليل الدم"></div>' +
      '<div class="field"><label for="f-note">ملاحظة (اختياري)</label><textarea id="f-note" placeholder="مثال: من دكتورة سارة، شهر ١٢">' + esc(rec.note || '') + '</textarea></div>';
  }

  sheetWrap.hidden = false;
  sheetWrap.innerHTML =
    '<div class="sheet" role="dialog" aria-modal="true">' +
      '<div class="grab"></div>' +
      '<h3>' + esc(title) + '</h3>' +
      body +
      '<div class="sheet-acts">' +
        '<button class="btn primary" id="save">' + ic('save') + ' حفظ</button>' +
        '<button class="btn ghost" id="cancel">إلغاء</button>' +
      '</div>' +
    '</div>';

  $('#cancel').addEventListener('click', closeSheet);
  sheetWrap.addEventListener('click', function (e) { if (e.target === sheetWrap) closeSheet(); });

  var picked = null;
  var times = (rec.times || []).slice();

  if (key === 'meds') {
    var paintTimes = function () {
      $('#times').innerHTML = times.length
        ? '<div class="timechips">' + times.map(function (t, i) {
            return '<span class="chip">' + esc(timeTxt(t)) + '<button type="button" data-t="' + i + '" aria-label="شيل">&times;</button></span>';
          }).join('') + '</div>'
        : '<p class="hint">لسه مفيش مواعيد.</p>';
      $('#times').querySelectorAll('[data-t]').forEach(function (b) {
        b.addEventListener('click', function () { times.splice(parseInt(b.getAttribute('data-t'), 10), 1); paintTimes(); });
      });
    };
    paintTimes();
    $('#addtime').addEventListener('click', function () {
      var v = $('#f-time').value;
      if (!v) { toast('اختاري الوقت الأول'); return; }
      if (times.indexOf(v) === -1) times.push(v);
      times.sort();
      $('#f-time').value = '';
      paintTimes();
    });
  }

  if (key === 'papers' || key === 'rx') {
    if (rec.blob) {
      var u = objURL(rec.blob);
      $('#picked').innerHTML = (rec.mime || '').indexOf('image/') === 0
        ? '<img src="' + u + '" alt="">'
        : '<span>' + esc(rec.filename || 'ملف PDF') + ' · ' + sizeTxt(rec.size) + '</span>';
    }
    $('#pick').addEventListener('click', function () { $('#f-file').click(); });
    $('#f-file').addEventListener('change', function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      picked = f;
      $('#picktxt').textContent = 'تغيير الملف';
      if ((f.type || '').indexOf('image/') === 0) {
        $('#picked').innerHTML = '<img src="' + URL.createObjectURL(f) + '" alt="">';
      } else {
        $('#picked').textContent = f.name + ' · ' + sizeTxt(f.size);
      }
      if (!$('#f-title').value.trim()) {
        $('#f-title').value = f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim();
      }
    });
  }

  setTimeout(function () {
    var first = $('#f-name') || $('#f-title') || $('#f-dose');
    if (first && isNew) { try { first.focus(); } catch (e) {} }
  }, 120);

  $('#save').addEventListener('click', function () {
    if (key === 'numbers') {
      var name = $('#f-name').value.trim(), phone = $('#f-phone').value.trim(), note = $('#f-note').value.trim();
      if (!name) { toast('اكتبي الاسم'); $('#f-name').focus(); return; }
      if (!phone) { toast('اكتبي الرقم'); $('#f-phone').focus(); return; }
      var n = { name: name, phone: phone, note: note, created: rec.created || new Date().toISOString() };
      if (rec.id) n.id = rec.id;
      put('numbers', n).then(function () { closeSheet(); toast('اتحفظ'); route(); });
      return;
    }
    if (key === 'meds') {
      var mname = $('#f-name').value.trim();
      if (!mname) { toast('اكتبي اسم الدواء'); $('#f-name').focus(); return; }
      var m = { name: mname, dose: $('#f-dose').value.trim(), note: $('#f-note').value.trim(), times: times, created: rec.created || new Date().toISOString() };
      if (rec.id) m.id = rec.id;
      put('meds', m).then(function () { closeSheet(); toast('اتحفظ'); route(); });
      return;
    }
    var t = $('#f-title').value.trim();
    var src = picked || rec.blob;
    if (!src) { toast('اختاري صورة أو PDF الأول'); return; }
    if (!t) { toast('اكتبي عنوان للورقة'); $('#f-title').focus(); return; }
    var recOut = { kind: key === 'rx' ? 'rx' : 'paper', title: t, note: $('#f-note').value.trim(), created: rec.created || new Date().toISOString() };
    if (rec.id) recOut.id = rec.id;
    var prep = picked ? shrink(picked) : Promise.resolve(null);
    prep.then(function (f) {
      if (f) {
        recOut.blob = f;
        recOut.mime = f.type || 'application/octet-stream';
        recOut.size = f.size;
        recOut.filename = f.name || 'ملف';
      } else {
        recOut.blob = rec.blob; recOut.mime = rec.mime; recOut.size = rec.size; recOut.filename = rec.filename;
      }
      return put('docs', recOut);
    }).then(function () { closeSheet(); toast('اتحفظ'); route(); })
      .catch(function () { toast('مش قادرة أحفظ الملف. جرّبي صورة أصغر.'); });
  });
}

/* compress a phone photo before storing it */
function shrink(file) {
  if ((file.type || '').indexOf('image/') !== 0) return Promise.resolve(file);
  return new Promise(function (res) {
    var done = false;
    function finish(v) { if (!done) { done = true; res(v); } }
    try {
      var img = new Image();
      var u = URL.createObjectURL(file);
      img.onload = function () {
        try {
          var max = 1800, w = img.naturalWidth, h = img.naturalHeight;
          var sc = Math.min(1, max / Math.max(w, h));
          var c = document.createElement('canvas');
          c.width = Math.round(w * sc); c.height = Math.round(h * sc);
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          c.toBlob(function (b) {
            URL.revokeObjectURL(u);
            if (b && b.size < file.size) {
              finish(new File([b], (file.name || 'صورة').replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' }));
            } else finish(file);
          }, 'image/jpeg', 0.82);
        } catch (e) { URL.revokeObjectURL(u); finish(file); }
      };
      img.onerror = function () { URL.revokeObjectURL(u); finish(file); };
      img.src = u;
    } catch (e) { finish(file); }
  });
}

/* ---------------- backup ---------------- */
function b64(blob) {
  return new Promise(function (res, rej) {
    var fr = new FileReader();
    fr.onload = function () { var s = String(fr.result); res(s.slice(s.indexOf(',') + 1)); };
    fr.onerror = rej;
    fr.readAsDataURL(blob);
  });
}
function fromB64(data, mime) {
  var bin = atob(data), len = bin.length, arr = new Uint8Array(len);
  for (var i = 0; i < len; i++) arr[i] = bin.charCodeAt(i);
  return new Blob([arr], { type: mime || 'application/octet-stream' });
}
function saveFile(blob, name) {
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
}
function exportAll() {
  toast('بجهز النسخة…');
  Promise.all([all('numbers'), all('meds'), all('docs')]).then(function (r) {
    var out = { app: 'حاجات مهمة', v: 1, at: new Date().toISOString(), numbers: r[0], meds: r[1], docs: [] };
    return r[2].reduce(function (p, d) {
      return p.then(function () {
        return b64(d.blob).then(function (data) {
          out.docs.push({ kind: d.kind, title: d.title, note: d.note, mime: d.mime, size: d.size, filename: d.filename, created: d.created, data: data });
        });
      });
    }, Promise.resolve()).then(function () { return out; });
  }).then(function (out) {
    var blob = new Blob([JSON.stringify(out)], { type: 'application/json' });
    saveFile(blob, 'نسخة-حاجات-مهمة-' + dateStr() + '.json');
    toast('النسخة جاهزة، اتنزلت على الجهاز');
  }).catch(function () { toast('مش قادرة أجهز النسخة'); });
}
function importAll(file) {
  file.text().then(function (txt) {
    var o = JSON.parse(txt);
    if (!o || (o.app !== 'حاجات مهمة' && !o.numbers && !o.meds && !o.docs)) throw new Error('bad');
    var added = 0, chain = Promise.resolve();
    (o.numbers || []).forEach(function (n) {
      chain = chain.then(function () {
        return put('numbers', { name: n.name, phone: n.phone, note: n.note || '', created: n.created || new Date().toISOString() }).then(function () { added++; });
      });
    });
    (o.meds || []).forEach(function (m) {
      chain = chain.then(function () {
        return put('meds', { name: m.name, dose: m.dose || '', note: m.note || '', times: m.times || [], created: m.created || new Date().toISOString() }).then(function () { added++; });
      });
    });
    (o.docs || []).forEach(function (d) {
      chain = chain.then(function () {
        return put('docs', { kind: d.kind === 'rx' ? 'rx' : 'paper', title: d.title, note: d.note || '', mime: d.mime, size: d.size, filename: d.filename, created: d.created || new Date().toISOString(), blob: fromB64(d.data, d.mime) }).then(function () { added++; });
      });
    });
    return chain.then(function () { toast('اتضاف ' + ar(added) + ' حاجة'); route(); });
  }).catch(function () { toast('الملف ده مش نسخة من التطبيق'); });
}

/* ---------------- boot ---------------- */
route();
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  });
}
})();
