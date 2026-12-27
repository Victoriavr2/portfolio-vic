/* ============================================================
   CONTEÚDOS — AQUI VOCÊ EDITA TUDO (textos, imagens, vídeos)
   ============================================================ */
window.CONTEUDOS = {

  /* ---------- opções gerais ---------- */
  config: {
    // Como trocar de vídeo quando um já está aberto (pode ligar os dois):
    botaoFechar: true,   // true = mostra o "X" para fechar e escolher outro
    maisVideos: true,    // true = mostra os outros vídeos numa faixa embaixo do player
    capaCaderno: 'assets/conteudos/caderno-capa.png' // troque pela SUA capa (png ou jpg)
  },

  /* ---------- PASTA "design": um item = uma página dupla do caderno ----------
     titulo     : título grande, verde
     descricao  : texto do meio da página
     tipo       : texto do canto inferior esquerdo (ex.: "Projeto faculdade")
     ano        : texto do canto inferior direito
     imagens    : lista de imagens (jpg/png). Se tiver mais de uma, aparecem setinhas
     fita       : cor da fita adesiva (marcador) na borda do caderno
     marcador   : (opcional) nome curto que aparece na fita; se vazio usa o título
  */
  designs: [
    {
      titulo: 'SafeFork',
      descricao: 'Descrição do projeto. Conte aqui, em poucas linhas, o que era o desafio, o que você fez e o resultado.',
      tipo: 'Projeto faculdade',
      ano: '2026',
      imagens: ['assets/designs/safefork-1.jpg'],
      fita: '#8fb4d9'
    },
    {
      titulo: 'Projeto 2',
      descricao: 'Descrição do segundo projeto.',
      tipo: 'Projeto faculdade',
      ano: '2026',
      imagens: ['assets/designs/projeto-2.jpg'],
      fita: '#b9a3d6'
    },
    {
      titulo: 'Projeto 3',
      descricao: 'Descrição do terceiro projeto.',
      tipo: 'Projeto pessoal',
      ano: '2025',
      imagens: ['assets/designs/projeto-3.jpg'],
      fita: '#e7b3b8'
    }
  ],

  /* ---------- PASTA "vídeos" ----------
     titulo   : aparece em cima do vídeo aberto e na legenda
     ano      : canto superior direito do vídeo aberto
     tipo     : 'youtube' | 'vimeo' | 'arquivo'
     id       : id do vídeo (youtube/vimeo) OU caminho do .mp4 (arquivo)
     thumb    : (opcional) imagem de capa. No YouTube é automática.
     vertical : true se o vídeo for em pé (9:16)
  */
  videos: [
    { titulo: 'Título do vídeo 1', ano: '2026', tipo: 'youtube', id: 'dQw4w9WgXcQ' },
    { titulo: 'Título do vídeo 2', ano: '2026', tipo: 'youtube', id: 'dQw4w9WgXcQ', vertical: true },
    { titulo: 'Título do vídeo 3', ano: '2025', tipo: 'youtube', id: 'dQw4w9WgXcQ' },
    { titulo: 'Título do vídeo 4', ano: '2025', tipo: 'youtube', id: 'dQw4w9WgXcQ', vertical: true },
    { titulo: 'Título do vídeo 5', ano: '2025', tipo: 'youtube', id: 'dQw4w9WgXcQ' },
    { titulo: 'Título do vídeo 6', ano: '2024', tipo: 'youtube', id: 'dQw4w9WgXcQ' }
  ]
};
