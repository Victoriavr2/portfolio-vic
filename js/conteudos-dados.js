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
      titulo: 'SafeFork - App Fictício',
      descricao: 'SafeFork é um projeto que desenvolvi em grupo durante a faculdade, pensado para facilitar a vida de pessoas com alergias alimentares. \n\n Nossa missão foi criar uma plataforma que tornasse a alimentação mais segura e prazerosa para quem convive com restrições alimentares, oferecendo receitas adaptadas e filtradas de forma intuitiva, garantindo bem-estar e inclusão na gastronomia. \n\n   Com o SafeFork, o usuário pode explorar uma infinidade de receitas seguras, adaptadas às suas necessidades específicas, e viver uma experiência gastronômica completa. Tudo de forma simples e intuitiva, para que qualquer pessoa possa saborear suas refeições com confiança, sem preocupações. \n\n 🔗 Confira o protótipo completo no Figma: [safefork-pwa-1.vercel.app](https://safefork-pwa-1.vercel.app) ',
      tipo: 'Projeto faculdade',
      ano: '2026',
      imagens: ['assets/designs/safefork-1.jpg'],
      capa: 'assets/designs/safefork-capa.png',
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
    { titulo: 'Viagem Pernambuco', ano: 'jul 2026', tipo: 'youtube', id: 'Swq7hmoUvl8' },
    { titulo: 'A vista de um binóculo', ano: 'nov 2026', tipo: 'youtube', id: 'vCfeTozkvyI', vertical: true },
    { titulo: 'Curta Metragem - Pontos & Vistas', ano: 'jun 2026', tipo: 'youtube', id: 'eCfJ8cce39A' },
    { titulo: 'Life Lately', ano: 'out 2026', tipo: 'youtube', id: '3GsITQlrviw', vertical: true },
    { titulo: 'Christmas Time', ano: 'dez 2026', tipo: 'youtube', id: '1jaaxmX9Vik', vertical: true },
    { titulo: 'Dia de Curau na casa do avô', ano: 'set 2025', tipo: 'youtube', id: 'KrUjj5Zq4AE', vertical: true },
    { titulo: 'Mini Vlog Maio', ano: 'mai 2025', tipo: 'youtube', id: 'G5Xwpy0Sydg', vertical: true },
    { titulo: 'Day by Day', ano: 'ago 2024', tipo: 'youtube', id: 'nfKYXhhZHf4', vertical: true },
     { titulo: 'Título do vídeo 6', ano: '2024', tipo: 'youtube', id: 'dQw4w9WgXcQ' }
  ]
};
