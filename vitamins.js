/* BébéSync v19: daily vitamins log (vitamin D, iron). A simple "given" mark per vitamin per day,
   shared with the family. Stored as ordinary events (type "vit", mkey "vitd" or "iron",
   mid = local day as yyyymmdd), so it syncs, queues offline, and prints in the PDF like any log.
   It records what the family did. It gives no dosing advice. */
(function () {
  var V = {
    he: { title: 'ויטמינים', vitd: 'ויטמין D', iron: 'ברזל', give: 'ניתן', undo: 'ביטול', notyet: 'עדיין לא ניתן', at: 'ניתן ב-{t}', by: 'ע"י {n}', extra: 'נרשם גם ע"י {n}', ev: 'ניתן ב-{t}', note: 'רישום בלבד של מה שניתן', close: 'סגירה' },
    en: { title: 'Vitamins', vitd: 'Vitamin D', iron: 'Iron', give: 'Given', undo: 'Undo', notyet: 'Not given yet', at: 'Given at {t}', by: 'by {n}', extra: 'Also logged by {n}', ev: 'Given at {t}', note: 'A record of what was given', close: 'Close' },
    es: { title: 'Vitaminas', vitd: 'Vitamina D', iron: 'Hierro', give: 'Dada', undo: 'Deshacer', notyet: 'Aún no dada', at: 'Dada a las {t}', by: 'por {n}', extra: 'También registrado por {n}', ev: 'Dada a las {t}', note: 'Solo un registro de lo dado', close: 'Cerrar' },
    ar: { title: 'الفيتامينات', vitd: 'فيتامين د', iron: 'الحديد', give: 'تم إعطاؤه', undo: 'تراجع', notyet: 'لم يُعطَ بعد', at: 'أُعطي الساعة {t}', by: 'بواسطة {n}', extra: 'سجّله أيضاً {n}', ev: 'أُعطي الساعة {t}', note: 'تسجيل لما أُعطي فقط', close: 'إغلاق' },
    ru: { title: 'Витамины', vitd: 'Витамин D', iron: 'Железо', give: 'Дано', undo: 'Отмена', notyet: 'Ещё не дано', at: 'Дано в {t}', by: '— {n}', extra: 'Также отметил(а) {n}', ev: 'Дано в {t}', note: 'Только запись того, что дано', close: 'Закрыть' },
    fr: { title: 'Vitamines', vitd: 'Vitamine D', iron: 'Fer', give: 'Donné', undo: 'Annuler', notyet: 'Pas encore donné', at: 'Donné à {t}', by: 'par {n}', extra: 'Aussi noté par {n}', ev: 'Donné à {t}', note: 'Simple suivi de ce qui a été donné', close: 'Fermer' }
  };
  var KEYS = ['vitd', 'iron'];
  var VIMG = function (px) { return '<img alt="" width="' + px + '" height="' + px + '" style="vertical-align:middle;border-radius:' + Math.round(px/4) + 'px" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNjAgMTYwIiB3aWR0aD0iMTYwIiBoZWlnaHQ9IjE2MCI+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9ImJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjRkZGMUUzIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRjhEOUM0Ii8+PC9saW5lYXJHcmFkaWVudD4KPGxpbmVhckdyYWRpZW50IGlkPSJnbGFzcyIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjAiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI0YyQjI1RSIvPjxzdG9wIG9mZnNldD0iLjU1IiBzdG9wLWNvbG9yPSIjRjdDNzdFIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRTM5QTQ1Ii8+PC9saW5lYXJHcmFkaWVudD4KPGxpbmVhckdyYWRpZW50IGlkPSJjYXAiIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIwIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNDNDY5NEEiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNBOTU1M0EiLz48L2xpbmVhckdyYWRpZW50Pgo8cmFkaWFsR3JhZGllbnQgaWQ9InN1biIgY3g9Ii41IiBjeT0iLjUiIHI9Ii41Ij48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNGRkUyOUEiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNGRkM5NUYiLz48L3JhZGlhbEdyYWRpZW50Pgo8L2RlZnM+CjxyZWN0IHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiByeD0iNDAiIGZpbGw9InVybCgjYmcpIi8+CjxnIHN0cm9rZT0iI0ZGQzk1RiIgc3Ryb2tlLXdpZHRoPSI1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9Ii45Ij4KPHBhdGggZD0iTTExMiAyMnYtOE0xMzAgMzBsNi02TTEzOCA0OGg4TTk0IDMwbC02LTYiLz48L2c+CjxjaXJjbGUgY3g9IjExNiIgY3k9IjQ2IiByPSIxNyIgZmlsbD0idXJsKCNzdW4pIi8+CjxlbGxpcHNlIGN4PSI4MCIgY3k9IjE0MCIgcng9IjM0IiByeT0iNSIgZmlsbD0iI0M0Njk0QSIgb3BhY2l0eT0iLjE4Ii8+CjxyZWN0IHg9IjUyIiB5PSI3NiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjYyIiByeD0iMTYiIGZpbGw9InVybCgjZ2xhc3MpIi8+CjxyZWN0IHg9IjUyIiB5PSI3NiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjYyIiByeD0iMTYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0Q4OEIzQSIgc3Ryb2tlLXdpZHRoPSIyIi8+CjxyZWN0IHg9IjYwIiB5PSI5NCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjMwIiByeD0iOCIgZmlsbD0iI0ZGRjhFRiIvPgo8cGF0aCBkPSJNODAgOThjLTQgNS03IDgtNyAxMmE3IDcgMCAwIDAgMTQgMGMwLTQtMy03LTctMTJ6IiBmaWxsPSIjRTg4NTVGIi8+CjxjaXJjbGUgY3g9Ijc4IiBjeT0iMTExIiByPSIyIiBmaWxsPSIjRkZGOEVGIiBvcGFjaXR5PSIuOCIvPgo8cGF0aCBkPSJNNjAgODRjMC00IDMtNiA2LTYiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9Ii41NSIgZmlsbD0ibm9uZSIvPgo8cmVjdCB4PSI2NiIgeT0iNjQiIHdpZHRoPSIyOCIgaGVpZ2h0PSIxNCIgcng9IjQiIGZpbGw9IiNGN0M3N0UiLz4KPHJlY3QgeD0iNjQiIHk9IjUwIiB3aWR0aD0iMzIiIGhlaWdodD0iMTYiIHJ4PSI3IiBmaWxsPSJ1cmwoI2NhcCkiLz4KPHBhdGggZD0iTTcyIDM2YzAtNiAxNi02IDE2IDB2MTRINzJ6IiBmaWxsPSJ1cmwoI2NhcCkiLz4KPHBhdGggZD0iTTMyIDcwbDMgNyA3IDMtNyAzLTMgNy0zLTctNy0zIDctM3oiIGZpbGw9IiNGRkI0OEYiLz4KPHBhdGggZD0iTTM2IDExMmwyIDUgNSAyLTUgMi0yIDUtMi01LTUtMiA1LTJ6IiBmaWxsPSIjRkZDOTVGIi8+CjxjaXJjbGUgY3g9IjEyNCIgY3k9IjEwNCIgcj0iNCIgZmlsbD0iI0ZGQjQ4RiIvPgo8L3N2Zz4K">'; };
  var ICON = { vitd: '☀️', iron: '🩸' };
  function L() { var e = document.getElementById('langSelect'); var v = (e && e.value) || 'he'; return V[v] ? v : 'he'; }
  function s() { return V[L()]; }
  window.BBVitL = function (key, ts) { var x = s(); return x[key] ? { t: x[key], e: x.ev.replace('{t}', hm(ts)) } : null; };
  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function p2(n) { return n < 10 ? '0' + n : '' + n; }
  function hm(ms) { var d = new Date(ms); return p2(d.getHours()) + ':' + p2(d.getMinutes()); }
  function fill(str, o) { return str.replace(/\{(\w)\}/g, function (_, k) { return o[k]; }); }
  function dayKey(ms) { var d = new Date(ms); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); }
  function who(by) { var x = String(by || ''), i = x.indexOf(':'); if (i > 0 && /^(mom|dad|grandma|grandpa|nanny|other)$/.test(x.slice(0, i))) x = x.slice(i + 1); return x; }

  /* today's entries per vitamin, oldest first */
  function today() {
    var list = (window.BBEv && BBEv.list()) || [], k = dayKey(Date.now()), out = { vitd: [], iron: [] };
    list.forEach(function (e) { if (e && e.type === 'vit' && e.mid === k && out[e.mkey]) out[e.mkey].push(e); });
    KEYS.forEach(function (q) { out[q].sort(function (a, b) { return a.at - b.at; }); });
    return out;
  }
  function give(key) {
    if (!window.BBEv) return;
    var now = Date.now();
    if (today()[key].length) return; /* already marked today: one tap never doubles */
    BBEv.push({ type: 'vit', text: s()[key], extra: fill(s().ev, { t: hm(now) }), mkey: key, mid: dayKey(now) });
    setTimeout(render, 150); setTimeout(render, 1200);
  }
  function undo(key) {
    var arr = today()[key]; if (!arr.length || !window.BBEv) return;
    var last = arr[arr.length - 1];
    BBEv.remove(last.id);
    setTimeout(render, 150); setTimeout(render, 1200);
  }
  function rows() {
    var t = s(), tdy = today(), h = '';
    KEYS.forEach(function (k) {
      var a = tdy[k], f = a[0], st;
      if (f) {
        st = '<span class="bv-ok">✓ ' + esc(fill(t.at, { t: hm(f.at) })) + (who(f.by) ? ' ' + esc(fill(t.by, { n: who(f.by) })) : '') + '</span>';
        if (a.length > 1) st += '<span class="bv-dup">' + esc(fill(t.extra, { n: who(a[1].by) || hm(a[1].at) })) + '</span>';
      } else st = '<span class="bv-no">' + esc(t.notyet) + '</span>';
      h += '<div class="bv-row"><div class="bv-n">' + ICON[k] + ' <b>' + esc(t[k]) + '</b>' + st + '</div>' +
        (f ? '<button type="button" class="bv-btn bv-undo" data-undo="' + k + '">' + esc(t.undo) + '</button>' : '<button type="button" class="bv-btn" data-give="' + k + '">' + esc(t.give) + '</button>') + '</div>';
    });
    return h + '<div class="bv-note">' + esc(t.note) + '</div>';
  }
  function bind(root) {
    Array.prototype.forEach.call(root.querySelectorAll('[data-give]'), function (b) { b.onclick = function () { give(b.getAttribute('data-give')); }; });
    Array.prototype.forEach.call(root.querySelectorAll('[data-undo]'), function (b) { b.onclick = function () { undo(b.getAttribute('data-undo')); }; });
  }

  var css = document.createElement('style');
  css.textContent = '#bvCard{background:#fff;border-radius:16px;padding:14px;margin:0 0 16px;box-shadow:0 2px 10px rgba(0,0,0,.05);border:1.5px solid #F1D9CC}' +
    '#bvCard h3,#bvModal h3{margin:0 0 8px;font-size:16px;color:#332C27}' +
    '.bv-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 0;border-top:1px solid #F4EAE2}.bv-row:first-of-type{border-top:0}' +
    '.bv-n{flex:1;font-size:15px;color:#332C27;line-height:1.5}.bv-n span{display:block;font-size:13px}.bv-ok{color:#2e7d32}.bv-no{color:#8a7f78}.bv-dup{color:#c0392b}' +
    '.bv-btn{min-height:44px;min-width:84px;padding:8px 16px;border:0;border-radius:12px;background:#D48C70;color:#fff;font-size:15px;font-weight:600;cursor:pointer;font-family:inherit}.bv-undo{background:#fff;color:#7A6F68;border:1.5px solid #E8B4A2;font-weight:500}' +
    '.bv-note{font-size:11px;color:#8a7f78;margin-top:6px}' +
    '#bvModal{display:none;position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:1200;align-items:flex-end;justify-content:center}#bvModal .bv-sheet{background:#fff;width:100%;max-width:480px;border-radius:20px 20px 0 0;padding:18px 16px 24px}' +
    '#bvModal .bv-x{display:block;width:100%;margin-top:10px;min-height:44px;border:0;background:none;color:#7A6F68;font-size:14px;cursor:pointer;font-family:inherit}' +
    '.action-btn.bv-tile{grid-column:1/-1;flex-direction:row;gap:10px;justify-content:flex-start;padding-inline-start:16px}';
  document.head.appendChild(css);

  function ensure() {
    if (document.getElementById('bvCard')) return;
    var anchor = document.getElementById('st-actions'); if (!anchor) return;
    var c = document.createElement('div'); c.id = 'bvCard';
    anchor.parentNode.insertBefore(c, anchor);
    var grid = document.querySelector('.action-grid');
    if (grid && !document.getElementById('bvTile')) {
      var b = document.createElement('button'); b.className = 'action-btn bv-tile'; b.id = 'bvTile'; b.type = 'button';
      b.innerHTML = '<span class="icon" style="background:none">' + VIMG(46) + '</span><span id="bvTileT"></span>'; b.onclick = openModal; grid.appendChild(b);
    }
    var m = document.createElement('div'); m.id = 'bvModal'; m.innerHTML = '<div class="bv-sheet"><h3 id="bvMT"></h3><div id="bvMB"></div><button type="button" class="bv-x" id="bvMX"></button></div>';
    document.body.appendChild(m);
    m.onclick = function (e) { if (e.target === m) closeModal(); };
    document.getElementById('bvMX').onclick = closeModal;
  }
  function openModal() { ensure(); document.getElementById('bvModal').style.display = 'flex'; render(); }
  function closeModal() { var m = document.getElementById('bvModal'); if (m) m.style.display = 'none'; }
  function render() {
    ensure();
    var c = document.getElementById('bvCard'); if (!c) return;
    var t = s();
    c.setAttribute('dir', (L() === 'he' || L() === 'ar') ? 'rtl' : 'ltr');
    c.innerHTML = '<h3 style="display:flex;align-items:center;gap:10px">' + VIMG(44) + '<span>' + esc(t.title) + '</span></h3>' + rows(); bind(c);
    var tt = document.getElementById('bvTileT'); if (tt) tt.textContent = t.title;
    var m = document.getElementById('bvModal');
    if (m) {
      document.getElementById('bvMT').innerHTML = '<span style="display:flex;align-items:center;gap:10px">' + VIMG(44) + '<span>' + esc(t.title) + '</span></span>'; document.getElementById('bvMX').textContent = t.close;
      m.querySelector('.bv-sheet').setAttribute('dir', (L() === 'he' || L() === 'ar') ? 'rtl' : 'ltr');
      if (m.style.display === 'flex') { var b = document.getElementById('bvMB'); b.innerHTML = rows(); bind(b); }
    }
  }
  window.BBVit = { render: render, today: today, give: give, undo: undo };
  setInterval(render, 5000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) render(); });
  setTimeout(render, 800); setTimeout(render, 2500);
  var _cl = window.changeLanguage;
  window.changeLanguage = function (l) { if (_cl) _cl.apply(this, arguments); render(); };
})();
