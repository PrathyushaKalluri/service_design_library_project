/* Shared step-by-step engine for the prototypes. Vanilla JS.
   Flow.start({ steps: [{ key, label, where, device, before, after, html(st), show(root, st, api) }], reset(), hash(h, api) }) */
(function () {
  'use strict';
  function $(s, r) { return (r || document).querySelector(s); }
  window.esc = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  window.reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.Flow = { start: function (cfg) {
    var steps = cfg.steps, idx = 0, st = cfg.reset(), timers = [];
    var back = $('#fl-back'), count = $('#fl-count'), bar = $('#fl-bar span'), where = $('#fl-where'),
      dev = $('#fl-device'), scr = $('#fl-screen'), ba = $('#fl-ba'), live = $('#fl-live');
    var api = {
      st: function () { return st; },
      go: go,
      every: function (fn, ms) { timers.push(setInterval(fn, ms)); },
      rerender: function () { render(false); }
    };

    function find(key) { for (var i = 0; i < steps.length; i++) if (steps[i].key === key) return i; return -1; }

    function render(focus) {
      timers.forEach(clearInterval); timers = [];
      var s = steps[idx], n = steps.length;
      count.innerHTML = 'Step ' + (idx + 1) + ' of ' + n + '<span>' + esc(s.label) + '</span>';
      bar.style.width = ((idx + 1) / n * 100) + '%';
      back.setAttribute('aria-disabled', idx === 0 ? 'true' : 'false');
      where.textContent = s.where;
      dev.className = 'device ' + (s.device || 'phone');
      scr.innerHTML = s.html(st);
      var b = typeof s.before === 'function' ? s.before(st) : s.before,
        a = typeof s.after === 'function' ? s.after(st) : s.after;
      ba.innerHTML = '<p class="b"><b>Before</b>' + esc(b) + '</p><p class="a"><b>After</b>' + esc(a) + '</p>';
      if (s.show) s.show(scr, st, api);
      if (focus) {
        var h = scr.querySelector('h2');
        if (h) { h.setAttribute('tabindex', '-1'); h.focus(); }
        live.textContent = 'Step ' + (idx + 1) + ' of ' + n + ': ' + s.label;
      }
    }

    function go(to) {
      if (to === 'next') idx = Math.min(idx + 1, steps.length - 1);
      else if (to === 'restart') { idx = 0; st = cfg.reset(); }
      else { var i = find(to); if (i >= 0) idx = i; }
      render(true);
    }

    scr.addEventListener('click', function (e) {
      var t = e.target.closest('[data-go],[data-set]');
      if (!t) return;
      var form = t.closest('form');
      if (form && t.hasAttribute('data-go')) {
        if (!form.checkValidity()) { form.reportValidity(); return; }
        Array.prototype.forEach.call(form.elements, function (el) { if (el.name) st[el.name] = el.value; });
      }
      if (t.hasAttribute('data-set')) t.getAttribute('data-set').split(',').forEach(function (p) {
        var kv = p.split(':'); st[kv[0]] = kv[1] === 'true' ? true : kv[1] === 'false' ? false : kv[1];
      });
      if (t.hasAttribute('data-go')) go(t.getAttribute('data-go'));
      else render(true);
      e.preventDefault();
    });
    scr.addEventListener('submit', function (e) {
      e.preventDefault();
      var b = e.target.querySelector('[data-go]');
      if (b) b.click();
    });

    back.addEventListener('click', function () { if (idx > 0) { idx--; render(true); } });

    var more = $('#fl-more'), bts = $('#fl-bts');
    more.addEventListener('click', function () {
      var open = bts.hidden;
      bts.hidden = !open;
      more.setAttribute('aria-expanded', String(open));
      more.textContent = open ? 'Hide behind the scenes' : 'Behind the scenes';
      if (open) bts.scrollIntoView({ behavior: window.reduced ? 'auto' : 'smooth', block: 'start' });
    });

    function fromHash() { if (cfg.hash) cfg.hash(location.hash.slice(1), api, function (key, set) { st = cfg.reset(); for (var k in set) st[k] = set[k]; idx = Math.max(0, find(key)); render(false); }); }
    window.addEventListener('hashchange', fromHash);
    render(false);
    fromHash();
  } };
})();
