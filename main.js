(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

  var burger = $('#burger'), nav = $('#nav');
  function closeNav() { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () {
    var o = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', o ? 'true' : 'false');
  });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', closeNav); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });

  /* form pesanan -> WhatsApp */
  var cfg = { wa: '' };
  try { cfg = JSON.parse($('#cfg').textContent); } catch (e) {}
  var rows = $$('.row'), nama = $('#nama'), cat = $('#cat'), sum = $('#sum'), send = $('#send');
  var qty = {};
  rows.forEach(function (r) { qty[r.getAttribute('data-k')] = 0; });

  function items() {
    return rows.filter(function (r) { return qty[r.getAttribute('data-k')] > 0; }).map(function (r) {
      return { n: r.getAttribute('data-n'), q: qty[r.getAttribute('data-k')] };
    });
  }
  function render() {
    rows.forEach(function (r) { var k = r.getAttribute('data-k'); $('output', r).textContent = qty[k]; });
    var it = items();
    var lines = ['Halo Pecel Lele Sido Makmur, saya mau pesan:'];
    if (it.length) {
      it.forEach(function (i) { lines.push('- ' + i.n + ' x' + i.q); });
      sum.textContent = 'Pesanan: ' + it.map(function (i) { return i.n + ' x' + i.q; }).join(', ') + '.';
    } else {
      lines = ['Halo Pecel Lele Sido Makmur, saya ingin memesan. Boleh tahu menu dan harga hari ini?'];
      sum.textContent = 'Belum ada menu dipilih.';
    }
    if (nama.value.trim()) lines.push('Nama: ' + nama.value.trim());
    if (cat.value.trim()) lines.push('Catatan: ' + cat.value.trim());
    if (it.length) lines.push('Terima kasih.');
    send.setAttribute('href', 'https://wa.me/' + cfg.wa + '?text=' + encodeURIComponent(lines.join('\n')));
  }
  rows.forEach(function (r) {
    $$('.st', r).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = r.getAttribute('data-k'), d = parseInt(b.getAttribute('data-d'), 10);
        qty[k] = Math.max(0, Math.min(99, qty[k] + d)); render();
      });
    });
  });
  $$('[data-add]').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-add'); qty[k] = Math.min(99, qty[k] + 1); render();
      var old = b.innerHTML; b.classList.add('is-added'); b.textContent = 'Ditambahkan: ' + qty[k];
      setTimeout(function () { b.classList.remove('is-added'); b.innerHTML = old; }, 1400);
    });
  });
  nama.addEventListener('input', render); cat.addEventListener('input', render);
  $('#form').addEventListener('submit', function (e) { e.preventDefault(); });
  render();
})();
