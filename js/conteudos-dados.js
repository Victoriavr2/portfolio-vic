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
      descricao: 'SafeFork é um projeto que desenvolvi em grupo durante a faculdade, pensado para facilitar a vida de pessoas com alergias alimentares. \n\n Nossa missão foi criar uma plataforma que tornasse a alimentação mais segura e prazerosa para quem convive com restrições alimentares, oferecendo receitas adaptadas e filtradas de forma intuitiva, garantindo bem-estar e inclusão na gastronomia. \n\n   Com o SafeFork, o usuário pode explorar uma infinidade de receitas seguras, adaptadas às suas necessidades específicas, e viver uma experiência gastronômica completa. Tudo de forma simples e intuitiva, para que qualquer pessoa possa saborear suas refeições com confiança, sem preocupações. \n\n 🔗 Confira o protótipo completo: [safefork-pwa-1.vercel.app](https://safefork-pwa-1.vercel.app) ',
      tipo: 'Projeto faculdade',
      ano: '2026',
      imagens: ['assets/designs/safefork-1.jpg'],
      capa: 'assets/designs/safefork-capa.jpg',
      fita: '#8fb4d9'
    },
    {
      titulo: 'MIV - TECHIN',
      descricao: 'Manual de Identidade Visual da plataforma Techin. Plataforma pública e interativa desenvolvida como um projeto extensionista pelos alunos de Design de Mídias Digitais da FATEC Carapicuíba.',
      tipo: 'Projeto faculdade',
      ano: '2026',
      imagens: [
    'assets/designs/techin-1.jpg',
    'assets/designs/techin-2.jpg',
    'assets/designs/techin-3.jpg',
    'assets/designs/techin-4.jpg',
    'assets/designs/techin-5.jpg',
    'assets/designs/techin-6.jpg',
    'assets/designs/techin-7.jpg',
    'assets/designs/techin-8.jpg',
    'assets/designs/techin-9.jpg',
    'assets/designs/techin-10.jpg'
       ], 
    capa: 'assets/designs/logo techin.jpg',
    fita: '#b9a3d6'
    },
    {
      titulo: 'Site Tripé',
      descricao: 'Site de uma empresa fictícia de fotografia. 🔗 Confira o site completo: [tripestudio.vercel.app](https://tripestudio.vercel.app)',
      tipo: 'Projeto faculdade',
      ano: '2025',
      imagens: ['assets/designs/capasite-tripe.jpg'],
      capa: 'assets/designs/logo tripe.jpg',
      fita: '#e7b3b8'
    },
    {
      titulo: 'Site Jéssica Quintão',
      descricao: 'Site para uma empresa de fotografia. 🔗 Confira o site completo: [site-fotografa.vercel.app](https://site-fotografa.vercel.app)',
      tipo: 'Projeto faculdade/pessoal',
      ano: '2025',
      imagens: ['assets/designs/capa-jeh.jpg'],
      capa: 'assets/designs/logo jeh.jpg',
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
    { titulo: 'All the good times', ano: 'Jun 2026', tipo: 'youtube', id: 'allthegoodtimes', vertical: true },
    { titulo: '1, 2, 3 ... WHAT?', ano: 'nov 2025', tipo: 'youtube', id: 'onefiKG5gh8', vertical: true },
    { titulo: 'Dias comigo', ano: 'jun 2025', tipo: 'youtube', id: 'ynN9BIqrMzY', vertical: true },
    { titulo: 'Dias na fazenda', ano: 'jul 2024', tipo: 'youtube', id: 'VWC3OGEBNVs', vertical: true },
    { titulo: 'Recap agosto', ano: 'ago 2025', tipo: 'youtube', id: 'fuvJN6Ef1Ck', vertical: true },
    { titulo: 'Vlw 2023', ano: 'dez 2023', tipo: 'youtube', id: 'UotYor9L4BM', vertical: true },
  ]
};
