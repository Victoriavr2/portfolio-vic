(function () {
  "use strict";

  document.getElementById("ano").textContent = new Date().getFullYear();

  const grade = document.getElementById("gradeVideos");
  const modal = document.getElementById("modal");
  const player = document.getElementById("modalPlayer");
  const mTitulo = document.getElementById("modalTitulo");
  const mDesc = document.getElementById("modalDesc");
  let ultimoFoco = null;

  function capaDe(v) {
    if (v.capa) return v.capa;
    if (v.tipo === "youtube") return "https://i.ytimg.com/vi/" + encodeURIComponent(v.id) + "/hqdefault.jpg";
    return "";
  }

  function criarCard(v, i) {
    const b = document.createElement("button");
    b.className = "card";
    b.type = "button";
    b.dataset.i = i;

    const capa = document.createElement("div");
    capa.className = "card__capa" + (v.vertical ? " vertical" : "");
    const url = capaDe(v);
    if (url) capa.style.backgroundImage = "url('" + url.replace(/'/g, "%27") + "')";
    const play = document.createElement("span");
    play.className = "card__play";
    play.textContent = "▶";
    play.setAttribute("aria-hidden", "true");
    capa.appendChild(play);

    const info = document.createElement("div");
    info.className = "card__info";
    const h = document.createElement("h3");
    h.textContent = v.titulo;
    info.appendChild(h);
    if (v.descricao) {
      const p = document.createElement("p");
      p.textContent = v.descricao;
      info.appendChild(p);
    }
    if (v.tag) {
      const t = document.createElement("span");
      t.className = "card__tag";
      t.textContent = v.tag;
      info.appendChild(t);
    }

    b.append(capa, info);
    b.setAttribute("aria-label", "Assistir: " + v.titulo);
    b.addEventListener("click", () => abrir(v, b));
    return b;
  }

  function montarPlayer(v) {
    player.classList.toggle("vertical", !!v.vertical);
    player.innerHTML = "";
    let el;
    if (v.tipo === "youtube") {
      el = document.createElement("iframe");
      el.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.id) + "?autoplay=1&rel=0";
    } else if (v.tipo === "vimeo") {
      el = document.createElement("iframe");
      el.src = "https://player.vimeo.com/video/" + encodeURIComponent(v.id) + "?autoplay=1";
    } else {
      el = document.createElement("video");
      el.src = v.id;
      el.controls = true;
      el.autoplay = true;
      el.playsInline = true;
      if (v.capa) el.poster = v.capa;
    }
    if (el.tagName === "IFRAME") {
      el.allow = "autoplay; fullscreen; picture-in-picture";
      el.allowFullscreen = true;
      el.title = v.titulo;
    }
    player.appendChild(el);
  }

  function abrir(v, origem) {
    ultimoFoco = origem;
    montarPlayer(v);
    mTitulo.textContent = v.titulo;
    mDesc.textContent = v.descricao || "";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal__fechar").focus();
  }

  function fechar() {
    modal.hidden = true;
    player.innerHTML = ""; // para o vídeo
    document.body.style.overflow = "";
    if (ultimoFoco) ultimoFoco.focus();
  }

  modal.addEventListener("click", (e) => { if (e.target.hasAttribute("data-fechar")) fechar(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) fechar(); });

  const lista = (typeof VIDEOS !== "undefined" ? VIDEOS : []).filter((v) => v && v.id && v.id !== "SUBSTITUA_PELO_ID");
  if (!lista.length) {
    const p = document.createElement("p");
    p.className = "vazio";
    p.textContent = "Em breve, novos vídeos por aqui ✦";
    grade.appendChild(p);
  } else {
    lista.forEach((v, i) => grade.appendChild(criarCard(v, i)));
  }
})();

// Estrelinhas: surgem quando aparecem na tela
(function () {
  const itens = document.querySelectorAll(".faisca");
  if (!("IntersectionObserver" in window)) {
    itens.forEach((e) => e.classList.add("visivel"));
    return;
  }
  const obs = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visivel");
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  itens.forEach((e) => obs.observe(e));
})();

// Formação: clicar abre o cartão e desfoca o outro
(function () {
  const grade = document.querySelector(".formacao__cards");
  if (!grade) return;
  const cursos = Array.from(grade.querySelectorAll(".curso"));

  function limpar() {
    cursos.forEach((c) => {
      c.classList.remove("ativo");
      c.querySelector(".curso__topo").setAttribute("aria-expanded", "false");
      c.querySelector(".curso__detalhe").inert = true;
    });
    grade.classList.remove("tem-selecao");
  }

  function selecionar(alvo) {
    const eraAtivo = alvo.classList.contains("ativo");
    limpar();
    if (eraAtivo) return;
    alvo.classList.add("ativo");
    alvo.querySelector(".curso__topo").setAttribute("aria-expanded", "true");
    alvo.querySelector(".curso__detalhe").inert = false;
    grade.classList.add("tem-selecao");
  }

  limpar();
  cursos.forEach((c) => c.querySelector(".curso__topo").addEventListener("click", () => selecionar(c)));
  document.addEventListener("click", (e) => { if (!e.target.closest(".curso")) limpar(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") limpar(); });
})();
