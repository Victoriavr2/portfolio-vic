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
    if (nome === 'design') montarCaderno();
    if (nome === 'videos') { montarMural(); telaVideos.scrollTop = 0; }
  }
  function voltarInicio() {
    fecharVideo(); fecharLightbox();
    body.classList.remove('em-design', 'em-videos');
    body.classList.add('home');
    pastaBtns.forEach(function (b) { b.classList.remove('sel'); });
    telaDesign.hidden = true; telaVideos.hidden = true;
  }
  pastaBtns.forEach(function (b) { b.addEventListener('click', function () { abrirPasta(b.dataset.pasta); }); });
  $('#btn-inicio').addEventListener('click', voltarInicio);

  /* ============================================================
     CADERNO
     ============================================================ */
  var caixa = $('#livro-caixa'), livro, capa, marcadores, pgEsq, pgDir, atual = 0, virando = false, aberto = false;

  function paginaEsq(p) {
    var pg = el('div', 'pagina esq'), c = el('div', 'conteudo');
    c.appendChild(el('h2', 'p-titulo', esc(p.titulo)));
    c.appendChild(el('p', 'p-desc', '<span>' + esc(p.descricao) + '</span>'));
    c.appendChild(el('div', 'p-rodape', '<span>' + esc(p.tipo) + '</span><span>' + esc(p.ano) + '</span>'));
    pg.appendChild(c); return pg;
  }
  function paginaDir(p, interativa) {
    var pg = el('div', 'pagina dir'), c = el('div', 'conteudo'), q = el('div', 'p-quadro');
    var i = 0, img = el('img'); img.alt = p.titulo; img.src = p.imagens[0];
    q.appendChild(img);
    if (interativa) {
      img.addEventListener('click', function () { abrirLightbox(p.imagens[i]); });
      if (p.imagens.length > 1) {
        var s = el('div', 'p-setas', '<button type="button" aria-label="Anterior"><span class="material-symbols-outlined">chevron_left</span></button><span>1/' + p.imagens.length + '</span><button type="button" aria-label="Próxima"><span class="material-symbols-outlined">chevron_right</span></button>');
        var bs = s.querySelectorAll('button'), t = s.querySelector('span:nth-child(2)');
        function ir(d) { i = (i + d + p.imagens.length) % p.imagens.length; img.src = p.imagens[i]; t.textContent = (i + 1) + '/' + p.imagens.length; }
        bs[0].addEventListener('click', function () { ir(-1); });
        bs[1].addEventListener('click', function () { ir(1); });
        q.appendChild(s);
      }
    }
    c.appendChild(q); pg.appendChild(c); return pg;
  }
  /* encolhe a descrição até caber na página (textos longos) */
  function ajustarTextos() {
    if (!livro) return;
    livro.querySelectorAll('.p-desc').forEach(function (d) {
      var span = d.firstChild, bh = caixa.clientHeight, max = bh * 0.03, min = bh * 0.016, f = max;
      d.style.fontSize = f + 'px';
      while (span.offsetHeight > d.clientHeight - 4 && f > min) { f -= 0.5; d.style.fontSize = f + 'px'; }
    });
  }
  window.addEventListener('resize', ajustarTextos);
   
  function montarCaderno() {
    atual = 0; aberto = false; virando = false;
    caixa.innerHTML = '';
    livro = el('div', 'livro fechado');
    livro.appendChild(Object.assign(el('img', 'livro-aberto'), { src: 'assets/conteudos/livro-aberto.png', alt: '' }));
    pgEsq = el('div'); pgDir = el('div');
    pgEsq.style.cssText = pgDir.style.cssText = 'position:absolute;inset:0;pointer-events:none';
    pgDir.style.pointerEvents = 'none';
    livro.appendChild(pgEsq); livro.appendChild(pgDir);

    capa = el('div', 'capa', '<div class="capa-frente"><img alt="Abrir caderno"></div><div class="capa-verso"></div>');
    capa.querySelector('img').src = CFG.capaCaderno;
    capa.addEventListener('click', abrirCaderno);
    livro.appendChild(capa);

    marcadores = el('div', 'marcadores');
    D.designs.forEach(function (p, i) {
      var f = el('button', 'fita', esc(p.marcador || p.titulo));
      f.type = 'button'; f.style.setProperty('--cor', p.fita || '#8fb4d9');
      f.style.setProperty('--rot', (i % 2 ? 1.5 : -1.5) + 'deg');
      f.addEventListener('click', function () { irPara(i); });
      marcadores.appendChild(f);
    });
    livro.appendChild(marcadores);
    caixa.appendChild(livro);
    caixa.appendChild(el('div', 'dica-capa', 'clique no caderno para abrir'));
    renderPaginas(atual);
  }
  function renderPaginas(i) {
    var p = D.designs[i];
    pgEsq.innerHTML = ''; pgDir.innerHTML = '';
    var e = paginaEsq(p), d = paginaDir(p, true);
    e.style.pointerEvents = 'auto'; d.style.pointerEvents = 'auto';
    pgEsq.appendChild(e); pgDir.appendChild(d);
    marcadores.querySelectorAll('.fita').forEach(function (f, k) { f.classList.toggle('ativa', k === i); });
   ajustarTextos();
  }
  function abrirCaderno() {
    if (aberto) return; aberto = true;
    capa.classList.add('aberta'); livro.classList.remove('fechado');
    setTimeout(function () { capa.classList.add('sumiu'); }, 700);
  }
  function irPara(i) {
    if (virando || i === atual) return;
    var prox = i > atual, velho = D.designs[atual], novo = D.designs[i];
    virando = true;
    var folha = el('div', 'folha ' + (prox ? 'prox' : 'ant'));
    var frente = el('div', 'face frente'), verso = el('div', 'face verso');
    if (prox) { frente.appendChild(paginaDir(velho, false)); verso.appendChild(paginaEsq(novo)); }
    else { frente.appendChild(paginaEsq(velho)); verso.appendChild(paginaDir(novo, false)); }
    folha.appendChild(frente); folha.appendChild(verso);
    livro.appendChild(folha);
    // o lado que a folha revela já troca por baixo; o outro troca no fim
    var novaD = paginaDir(novo, true), novaE = paginaEsq(novo);
    novaD.style.pointerEvents = novaE.style.pointerEvents = 'auto';
    if (prox) { pgDir.innerHTML = ''; pgDir.appendChild(novaD); }
    else { pgEsq.innerHTML = ''; pgEsq.appendChild(novaE); }
    atual = i; ajustarTextos();
   marcadores.querySelectorAll('.fita').forEach(function (f, k) { f.classList.toggle('ativa', k === i); });
    var anim = folha.animate(
      [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(' + (prox ? -180 : 180) + 'deg)' }],
      { duration: 650, easing: 'cubic-bezier(.55,.05,.25,1)', fill: 'forwards' });
    anim.onfinish = function () {
      if (prox) { pgEsq.innerHTML = ''; pgEsq.appendChild(novaE); }
      else { pgDir.innerHTML = ''; pgDir.appendChild(novaD); }
      ajustarTextos(); folha.remove(); virando = false;
    };
  }

  /* lightbox */
  var lb = $('#lightbox'), lbImg = $('img', lb);
  function abrirLightbox(src) { lbImg.src = src; lb.hidden = false; }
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

  var vm = $('#vmodal'), vmConteudo = $('.vm-conteudo', vm), vmQuadro = $('#vm-quadro'), vmMais = $('#vm-mais');
  var vidAtual = -1;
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
    $('#vm-x').style.display = CFG.botaoFechar ? '' : 'none';
    vmMais.innerHTML = '';
    if (CFG.maisVideos) {
      D.videos.forEach(function (o, k) {
        if (k === i) return;
        var b = el('button'); b.type = 'button';
        b.appendChild(thumbEl(o)); b.appendChild(el('small', '', esc(o.titulo)));
        b.addEventListener('click', function () { abrirVideo(k); });
        vmMais.appendChild(b);
      });
    }
    vm.hidden = false;
  }
  function fecharVideo() { vm.hidden = true; vmQuadro.innerHTML = ''; vidAtual = -1; }
  $('#vm-x').addEventListener('click', fecharVideo);
  $('.vm-fundo', vm).addEventListener('click', fecharVideo);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (!lb.hidden) fecharLightbox(); else if (!vm.hidden) fecharVideo(); }
    if (body.classList.contains('em-design') && aberto && !virando) {
      if (e.key === 'ArrowRight' && atual < D.designs.length - 1) irPara(atual + 1);
      if (e.key === 'ArrowLeft' && atual > 0) irPara(atual - 1);
    }
  });
})();
