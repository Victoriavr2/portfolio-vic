# Portfólio Criativo · Victória Resende

Site estático (HTML + CSS + JS puro, sem build) com a mesma estética do portfólio em PDF.

## Estrutura

```
index.html        -> conteúdo (capa, sobre mim, formação, experiência, habilidades, idiomas, vídeos)
css/style.css     -> cores, fontes e layout
js/videos.js      -> LISTA DOS SEUS VÍDEOS (o arquivo que você mais vai editar)
js/main.js        -> lógica dos cards e do player
assets/           -> fotos, ícones e (opcional) vídeos/capas
```

## Como adicionar um vídeo

Abra `js/videos.js`, copie um bloco `{ ... }` e preencha. O jeito mais leve é subir o vídeo no YouTube e usar o `id` (o código depois de `v=` no link).

## Rodar localmente

Basta abrir `index.html` no navegador, ou:

```bash
python3 -m http.server 8000
```

## Publicar na Vercel

1. Suba esta pasta para um repositório no GitHub.
2. Na Vercel: **Add New → Project** e importe o repositório.
3. Framework Preset: **Other**. Deixe Build Command e Output Directory vazios.
4. **Deploy**. A cada `git push` o site atualiza sozinho.

## Fontes

Suez One, Caveat e Schoolbell (Google Fonts), as mesmas do PDF.
