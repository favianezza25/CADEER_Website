(function () {
  'use strict';
  var NAV = [['index.html','Beranda'],['breeds.html','Jenis Kucing'],['health.html','Kesehatan'],['care.html','Perawatan'],['station.html','Stasiun CADEER'],['about.html','Tentang']];
  var D = window.CADEER_DATA, page = document.body.getAttribute('data-page');
  var $ = function (s) { return document.querySelector(s); };
  var brand = '<a class="brand" href="index.html"><img src="assets/images/mascot-cadeer.webp" alt="Maskot kucing CADEER" width="52" height="52"><span>CADEER<small>Cat Feeder</small></span></a>';
  var links = NAV.map(function (n) {
    return '<a href="' + n[0] + '"' + (n[0] === page ? ' aria-current="page"' : '') + '>' + n[1] + '</a>';
  }).join('');

  /* Header dan footer dipakai bersama oleh semua halaman */
  $('#site-header').innerHTML = '<a class="skip" href="#main">Langsung ke isi halaman</a><header class="site-header"><div class="container nav">' + brand +
    '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu">Menu</button><nav class="nav-links" id="menu" aria-label="Menu utama">' + links + '</nav><label class="theme-control"><span>Tampilan</span><select id="themeSelect" aria-label="Pilih mode tampilan"><option value="cerah">Cerah</option><option value="gelap">Gelap</option><option value="seimbang">Seimbang</option></select></label></div></header>';
  $('#site-footer').innerHTML = '<footer class="site-footer"><div class="container"><div class="foot-grid"><div>' + brand +
    '<p>Website edukasi tentang kesejahteraan kucing. Informasi bersifat umum dan tidak menggantikan pemeriksaan dokter hewan.</p></div>' +
    '<div class="links"><h2>Halaman</h2>' + links + '</div><div class="links"><h2>Lebih lanjut</h2><a href="care.html#daftar-cek">Daftar cek perawatan</a><a href="about.html#sumber">Sumber informasi</a></div></div>' +
    '<div class="foot-bottom">© ' + new Date().getFullYear() + ' CADEER. Seluruh hak cipta dilindungi.</div></div></footer>' +
    '<button class="to-top" type="button" aria-label="Kembali ke atas halaman">↑ Atas</button>';

  /* Pengubah mode tampilan: pilihan disimpan di perangkat pengunjung */
  var themeSelect = $('#themeSelect');
  var savedTheme = 'cerah';
  try { savedTheme = localStorage.getItem('cadeer-theme') || 'cerah'; } catch (e) {}
  if (['cerah', 'gelap', 'seimbang'].indexOf(savedTheme) < 0) savedTheme = 'cerah';
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeSelect.value = theme;
    try { localStorage.setItem('cadeer-theme', theme); } catch (e) {}
  }
  applyTheme(savedTheme);
  themeSelect.addEventListener('change', function () { applyTheme(themeSelect.value); });

  /* Menu ponsel */
  var btn = $('.menu-btn'), menu = $('#menu');
  function setMenu(open) { menu.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); btn.textContent = open ? 'Tutup' : 'Menu'; }
  btn.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* Tombol kembali ke atas */
  var top = $('.to-top');
  window.addEventListener('scroll', function () { top.classList.toggle('show', window.scrollY > 700); }, { passive: true });
  top.addEventListener('click', function () { window.scrollTo({ top: 0 }); });

  /* Gambar: coba file lokal, lalu cadangan data-remote, lalu kotak pengganti */
  function fix(img) {
    if (img.dataset.remote && !img.dataset.tried) { img.dataset.tried = 1; img.src = img.dataset.remote; return; }
    img.parentNode.classList.add('ph'); img.remove();
  }
  function checkImgs() {
    [].forEach.call(document.querySelectorAll('.media img'), function (i) { if (i.complete && !i.naturalWidth) fix(i); });
  }
  document.addEventListener('error', function (e) { if (e.target.tagName === 'IMG' && e.target.closest('.media')) fix(e.target); }, true);

  /* Daftar jenis kucing */
  var grid = $('#breedGrid');
  if (grid) {
    var q = $('#breedSearch'), f = $('#breedFilter'), cnt = $('#breedCount');
    var L = { short: 'Bulu pendek', long: 'Bulu panjang', special: 'Karakteristik khusus' };
    var draw = function () {
      var t = q.value.trim().toLowerCase(), k = f.value;
      var list = D.breeds.filter(function (b) {
        return (k === 'all' || b.coat === k) && (!t || (b.name + ' ' + b.summary).toLowerCase().indexOf(t) > -1);
      });
      grid.innerHTML = list.map(function (b) {
        return '<article class="card"><div class="media" data-label="Foto ' + b.name + '"><img src="assets/images/breeds/' + b.id + '.jpg" alt="' + b.alt + '" width="1200" height="900" loading="lazy"></div>' +
          '<div class="card-body"><span class="tag">' + L[b.coat] + '</span><h3>' + b.name + '</h3><p>' + b.summary + '</p><p><strong>Perlu diperhatikan:</strong> ' + b.care + '</p></div></article>';
      }).join('');
      cnt.textContent = list.length ? 'Menampilkan ' + list.length + ' dari ' + D.breeds.length + ' jenis kucing.' : 'Tidak ada jenis kucing yang cocok. Ubah kata kunci atau pilih "Semua jenis bulu".';
      checkImgs();
    };
    q.addEventListener('input', draw); f.addEventListener('change', draw); draw();
  }

  /* Kartu kesehatan */
  var hg = $('#healthGrid');
  if (hg) hg.innerHTML = D.health.map(function (h) {
    return '<article class="card"><div class="card-body"><h3>' + h.title + '</h3><p class="label">Tanda yang perlu diperhatikan</p><ul>' +
      h.signs.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul><p class="label">Pencegahan</p><p>' + h.prevent + '</p></div></article>';
  }).join('');

  /* Daftar sumber */
  [].forEach.call(document.querySelectorAll('[data-sources]'), function (el) {
    el.innerHTML = D.sources.map(function (s) {
      return '<li><a href="' + s.url + '" target="_blank" rel="noopener noreferrer">' + s.name + '<span class="sr"> (dibuka di tab baru)</span></a><span class="desc">' + s.desc + '</span></li>';
    }).join('');
  });

  /* Daftar cek perawatan */
  var cl = $('#careChecklist');
  if (cl) {
    cl.innerHTML = D.checklist.map(function (t, i) {
      return '<label class="check-row" for="c' + i + '"><input type="checkbox" id="c' + i + '"><span>' + t + '</span></label>';
    }).join('');
    var bar = $('#progressBar'), txt = $('#progressText'), boxes = [].slice.call(cl.querySelectorAll('input'));
    var upd = function () {
      var n = boxes.filter(function (b) { return b.checked; }).length;
      bar.style.width = (n / boxes.length * 100) + '%';
      txt.textContent = n + ' dari ' + boxes.length + ' kegiatan selesai' + (n === boxes.length ? '. Kerja bagus!' : '');
    };
    cl.addEventListener('change', upd);
    $('#resetChecklist').addEventListener('click', function () { boxes.forEach(function (b) { b.checked = false; }); upd(); });
    upd();
  }

  checkImgs();
  window.addEventListener('load', checkImgs);
})();
