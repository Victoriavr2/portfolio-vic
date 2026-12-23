/*
  ====================================================
  SEUS VÍDEOS — é só editar este arquivo!
  ====================================================
  Para adicionar um vídeo novo, copie um bloco { ... }
  e cole dentro da lista, separado por vírgula.

  Campos:
    titulo     -> nome do vídeo
    descricao  -> frase curta (opcional)
    tag        -> categoria, ex: "Reels", "Evento", "Institucional" (opcional)
    tipo       -> "youtube" | "vimeo" | "arquivo"
    id         -> youtube: o código depois de v=  (ex: dQw4w9WgXcQ)
                  vimeo:   o número do link        (ex: 76979871)
                  arquivo: caminho do arquivo      (ex: "assets/videos/meu-video.mp4")
    capa       -> imagem de capa (opcional). Ex: "assets/capas/meu-video.jpg"
                  YouTube gera a capa sozinho.
    vertical   -> true se for vídeo em pé (Reels/Shorts/TikTok), senão pode omitir

  DICA: arquivos .mp4 pesados deixam o site lento e o GitHub limita
  arquivos a 100 MB. O ideal é subir no YouTube (como "não listado", se
  quiser) e usar o id aqui.
*/
const VIDEOS = [
  {
    titulo: "Meu primeiro vídeo",
    descricao: "Troque este exemplo pelo seu vídeo.",
    tag: "Exemplo",
    tipo: "youtube",
    id: "SUBSTITUA_PELO_ID"
  }
];
