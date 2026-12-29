/* ============================================================
   CONTEÚDOS — comportamento (você não precisa mexer aqui;
   os textos/imagens/vídeos ficam em js/conteudos-dados.js)
   ============================================================ */
(function () {
  'use strict';
  var D = window.CONTEUDOS, CFG = D.config;
  var body = document.body;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : s; return d.innerHTML; }

  var telaDesign = $('#tela-design'), telaVideos = $('#tela-videos');
  var pastaBtns = document.querySelectorAll('.pasta');

  /* ---------------- navegação entre pastas ---------------- */
  function abrirPasta(nome) {
    body.classList.remove('home', 'em-design', 'em-videos');
    body.classList.add('em-' + nome);
    pastaBtns.forEach(function (b) { b.classList.toggle('sel', b.dataset.pasta === nome); });
    telaDesign.hidden = nome !== 'design';
    telaVideos.hidden = nome !== 'videos';
    if (nome === 'design') montarGrade();
    if (nome === 'videos') { montarMural(); telaVideos.scrollTop = 0; }
  }
  function voltarInicio() {
    fecharVideo(); fecharLightbox(); telaDesign.innerHTML = ''; if (btnGrade) { btnGrade.remove(); btnGrade = null; }
    body.classList.remove('em-design', 'em-videos');
    body.classList.add('home');
    pastaBtns.forEach(function (b) { b.classList.remove('sel'); });
    telaDesign.hidden = true; telaVideos.hidden = true;
  }
  pastaBtns.forEach(function (b) { b.addEventListener('click', function () { abrirPasta(b.dataset.pasta); }); });

  /* ============================================================
     DESIGN: grade de polaroids  →  folha de caderno + imagem
     ============================================================ */
  var CORES_PINO = ['#e8782a', '#4d7a3a', '#5b9bd5', '#e58fa0', '#e6c34a', '#9b7fd1'];
  var btnGrade = null;

  /* texto da descrição: aceita [texto](https://link), links soltos https://... e quebra de linha (\n) */
  function formatarTexto(t) {
    return esc(t).replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s<]+)/g, function (m, rotulo, url1, url2) {
      var url = url1 || url2;
      return '<a href="' + url + '" target="_blank" rel="noopener">' + (rotulo || url2) + '</a>';
    }).replace(/\n/g, '<br>');
  }

  function capaDe(p) { return p.capa || p.imagens[0]; }

  function montarGrade() {
    telaDesign.innerHTML = '';
    if (btnGrade) { btnGrade.remove(); btnGrade = null; }
    var g = el('div', 'grade'), fios = el('div', 'grade-fios');
    D.designs.forEach(function (p, i) {
      var b = el('button', 'polaroid'); b.type = 'button';
      b.style.setProperty('--rot', ((i % 3) - 1) * 1.8 + (i % 2 ? .6 : -.6) + 'deg');
      b.style.setProperty('--pino', p.pino || CORES_PINO[i % CORES_PINO.length]);
      b.style.setProperty('--prot', (i % 2 ? 6 : -6) + 'deg');
      var foto = el('span', 'foto'); foto.style.backgroundImage = 'url("' + capaDe(p) + '")';
      b.appendChild(el('span', 'pino')); b.appendChild(foto);
      b.appendChild(el('span', 'nome', esc(p.marcador || p.titulo)));
      b.addEventListener('click', function () { abrirProjeto(i); });
      fios.appendChild(b);
    });
    g.appendChild(fios); telaDesign.appendChild(g);
  }

  function abrirProjeto(i) {
    var p = D.designs[i];
    telaDesign.innerHTML = '';
    var det = el('div', 'detalhe');
    var f = el('div', 'folha-cad');
    f.appendChild(el('div', 'espiral'));
    f.appendChild(el('h2', '', esc(p.titulo)));
    f.appendChild(el('div', 'desc', '<span>' + formatarTexto(p.descricao) + '</span>'));
    f.appendChild(el('div', 'rodape', '<span>' + esc(p.tipo) + '</span><span>' + esc(p.ano) + '</span>'));
    det.appendChild(f);

    var wrap = el('div', 'det-img'), k = 0, img = el('img');
    img.alt = p.titulo; img.src = p.imagens[0];
    img.addEventListener('click', function () { abrirLightbox(p.imagens[k]); });
    wrap.appendChild(el('span', 'fitinha a')); wrap.appendChild(img); wrap.appendChild(el('span', 'fitinha b'));
    if (p.imagens.length > 1) {
      var s = el('div', 'det-setas', '<button type="button" aria-label="Anterior"><span class="material-symbols-outlined">chevron_left</span></button><span>1/' + p.imagens.length + '</span><button type="button" aria-label="Próxima"><span class="material-symbols-outlined">chevron_right</span></button>');
      var bs = s.querySelectorAll('button'), t = s.querySelector('span:nth-child(2)');
      var ir = function (d) { k = (k + d + p.imagens.length) % p.imagens.length; img.src = p.imagens[k]; t.textContent = (k + 1) + '/' + p.imagens.length; };
      bs[0].addEventListener('click', function () { ir(-1); });
      bs[1].addEventListener('click', function () { ir(1); });
      wrap.appendChild(s);
    }
    det.appendChild(wrap); telaDesign.appendChild(det);

    btnGrade = el('button', 'btn-canto dir', 'ver todos os projetos'); btnGrade.type = 'button';
    btnGrade.addEventListener('click', montarGrade);
    telaDesign.appendChild(btnGrade);
    ajustarTexto();
  }

  /* encolhe a descrição até caber na folha (textos longos) */
  function ajustarTexto() {
    var d = $('.folha-cad .desc'); if (!d) return;
    var span = d.firstChild, f = Math.min(26, Math.max(15, window.innerWidth * 0.0165)), min = 11;
    d.style.fontSize = f + 'px';
    while (span.offsetHeight > d.clientHeight - 2 && f > min) { f -= 0.5; d.style.fontSize = f + 'px'; }
  }
  window.addEventListener('resize', ajustarTexto);

  /* lightbox */
  var lb = $('#lightbox'), lbImg = $('img', lb);
  function abrirLightbox(src) {
    lbImg.className = ''; lbImg.src = src; lb.hidden = false; lb.scrollTop = 0;
    lbImg.onload = function () { lbImg.className = lbImg.naturalHeight / lbImg.naturalWidth > 1.7 ? 'alta' : ''; };
  }
  function fecharLightbox() { lb.hidden = true; }
  lb.addEventListener('click', fecharLightbox);

  /* ============================================================
     VÍDEOS
     ============================================================ */
  function thumbUrl(v) {
    if (v.thumb) return v.thumb;
    if (v.tipo === 'youtube') return 'https://img.youtube.com/vi/' + v.id + '/hqdefault.jpg';
    return null;
  }
  function thumbEl(v) {
    var t = el('span', 'thumb'), u = thumbUrl(v);
    if (u) t.style.backgroundImage = 'url("' + u + '")'; else t.classList.add('sem');
    t.appendChild(el('span', 'play', '<span class="material-symbols-outlined">play_circle</span>'));
    return t;
  }
  function montarMural() {
    var m = $('#mural'); m.innerHTML = '';
    var n = window.innerWidth <= 520 ? 1 : window.innerWidth <= 820 ? 2 : 3, cols = [];
    for (var c = 0; c < n; c++) { var col = el('div', 'mural-col'); cols.push(col); m.appendChild(col); }
    D.videos.forEach(function (v, i) {
      var b = el('button', 'item-video' + (v.vertical ? ' vertical' : '')); b.type = 'button';
      var f = el('span', 'filme' + (v.vertical ? ' v' : '')); f.appendChild(thumbEl(v));
      b.appendChild(f); b.appendChild(el('span', 'legenda', esc(v.titulo)));
      b.addEventListener('click', function () { abrirVideo(i); });
      cols[i % n].appendChild(b);   // ordem da esquerda p/ direita
    });
  }

  var vm = $('#vmodal'), vmConteudo = $('.vm-conteudo', vm), vmQuadro = $('#vm-quadro');
  var vmAnt = $('#vm-ant'), vmProx = $('#vm-prox'), vidAtual = -1;
  function player(v) {
    var h;
    if (v.tipo === 'youtube') h = '<iframe src="https://www.youtube.com/embed/' + v.id + '?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>';
    else if (v.tipo === 'vimeo') h = '<iframe src="https://player.vimeo.com/video/' + v.id + '?autoplay=1" allow="autoplay; fullscreen" allowfullscreen></iframe>';
    else h = '<video src="' + v.id + '" controls autoplay playsinline></video>';
    return h;
  }
  function abrirVideo(i) {
    var v = D.videos[i]; vidAtual = i;
    $('#vm-titulo').textContent = v.titulo; $('#vm-ano').textContent = v.ano;
    vmConteudo.classList.toggle('vertical', !!v.vertical);
    vmQuadro.innerHTML = '';
    var t = thumbEl(v); t.addEventListener('click', function () { vmQuadro.innerHTML = player(v); });
    var f = el('div', 'filme' + (v.vertical ? ' v' : '')); f.appendChild(t); vmQuadro.appendChild(f);
    vmAnt.hidden = i === 0;                      // primeiro vídeo: sem seta para a esquerda
    vmProx.hidden = i === D.videos.length - 1;   // último vídeo: sem seta para a direita
    vm.hidden = false; body.classList.add('video-aberto');
  }
  function fecharVideo() { vm.hidden = true; body.classList.remove('video-aberto'); vmQuadro.innerHTML = ''; vidAtual = -1; }
  $('#vm-x').addEventListener('click', fecharVideo);
  $('#vm-todos').addEventListener('click', fecharVideo);
  $('.vm-fundo', vm).addEventListener('click', fecharVideo);
  vmAnt.addEventListener('click', function () { if (vidAtual > 0) abrirVideo(vidAtual - 1); });
  vmProx.addEventListener('click', function () { if (vidAtual < D.videos.length - 1) abrirVideo(vidAtual + 1); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (!lb.hidden) fecharLightbox(); else if (!vm.hidden) fecharVideo(); }
    if (!vm.hidden) {
      if (e.key === 'ArrowLeft' && vidAtual > 0) abrirVideo(vidAtual - 1);
      if (e.key === 'ArrowRight' && vidAtual < D.videos.length - 1) abrirVideo(vidAtual + 1);
    }
  });
})();
