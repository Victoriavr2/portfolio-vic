/* ============================================================
   MÚSICA DE FUNDO — página de conteúdos
   - toca em loop, baixinho, assim que a página abre
   - o navegador pode bloquear o som automático: nesse caso ela
     começa no primeiro clique/toque do visitante
   - fica em silêncio enquanto um vídeo está aberto e volta quando ele fecha
   - botão de som (liga/desliga) no canto superior direito
   ============================================================ */
(function () {
  'use strict';

  var CONFIG = {
    arquivo: 'assets/audio/musica.mp3',   // troque pelo nome da SUA música
    volume: 0.3                           // 0 = mudo, 1 = máximo (0.2 a 0.4 fica discreto)
  };

  var body = document.body;
  var audio = new Audio(CONFIG.arquivo);
  audio.loop = true; audio.volume = 0; audio.preload = 'auto';
  window.musicaConteudos = audio;

  var mudo = false;
  try { mudo = localStorage.getItem('musica-conteudos') === 'mudo'; } catch (e) {}
  var videoAberto = false, esperandoGesto = false, fadeId = 0;

  /* botão de som */
  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'btn-som';
  btn.innerHTML = '<span class="material-symbols-outlined"></span>';
  document.body.appendChild(btn);
  var icone = btn.firstChild;
  function pintaBotao() {
    icone.textContent = mudo ? 'volume_off' : 'volume_up';
    btn.setAttribute('aria-label', mudo ? 'Ligar música' : 'Desligar música');
    btn.title = mudo ? 'Ligar música' : 'Desligar música';
    btn.classList.toggle('mudo', mudo);
  }
  pintaBotao();

  /* sobe/desce o volume suavemente; ao chegar em 0 pausa */
  function fade(alvo, ms) {
    var id = ++fadeId, ini = audio.volume, t0 = performance.now();
    (function passo(t) {
      if (id !== fadeId) return;
      var k = Math.min(1, (t - t0) / ms);
      audio.volume = Math.max(0, Math.min(1, ini + (alvo - ini) * k));
      if (k < 1) requestAnimationFrame(passo);
      else if (alvo === 0) audio.pause();
    })(t0);
  }
  function devePausar() { return mudo || videoAberto || document.hidden; }

  function tocar() {
    if (devePausar()) return;
    var p = audio.play();
    if (p && p.then) {
      p.then(function () { fade(CONFIG.volume, 1200); })
       .catch(function () { aguardarGesto(); });   // navegador bloqueou o som automático
    } else { fade(CONFIG.volume, 1200); }
  }
  function aguardarGesto() {
    if (esperandoGesto) return; esperandoGesto = true;
    var ev = ['pointerdown', 'keydown', 'touchstart'];
    function go() { ev.forEach(function (n) { document.removeEventListener(n, go, true); }); esperandoGesto = false; tocar(); }
    ev.forEach(function (n) { document.addEventListener(n, go, true); });
  }
  function silenciar() { fade(0, 500); }

  btn.addEventListener('click', function () {
    mudo = !mudo;
    try { localStorage.setItem('musica-conteudos', mudo ? 'mudo' : 'ligado'); } catch (e) {}
    pintaBotao();
    if (mudo) silenciar(); else tocar();
  });

  /* vídeo aberto (a página marca o <body> com a classe "video-aberto") */
  new MutationObserver(function () {
    var aberto = body.classList.contains('video-aberto');
    if (aberto === videoAberto) return;
    videoAberto = aberto;
    if (aberto) silenciar(); else tocar();
  }).observe(body, { attributes: true, attributeFilter: ['class'] });

  /* aba escondida = pausa */
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) silenciar(); else tocar();
  });

  /* se o arquivo não existir, some o botão e não faz nada */
  audio.addEventListener('error', function () { btn.hidden = true; });

  tocar();
})();
