/*
  ESTE É O ÚNICO ARQUIVO QUE VOCÊ PRECISA EDITAR NO DIA A DIA.
  Troque só o que está entre aspas "assim". Não apague vírgulas nem chaves.
  Depois salve e atualize a página no navegador.
*/
const CONTEUDO = {
  nome: "Emanuel",
  ano: "2027",

  // A foto atual é só uma referência: troque antes de publicar o site.
  // Foto grande da tela inicial. Coloque a nova na pasta "fotos" e troque o nome aqui.
  foto: "fotos/foto-inicial.jpg",
  // Descrição da foto para quem não enxerga, por exemplo "Emanuel segurando a câmera".
  descricaoFoto: "",

  // Texto do "Quem sou eu?". Enquanto estiver vazio (""), aparece um texto de exemplo.
  // Para mais de um parágrafo, use crases no lugar das aspas (`texto`) e pule uma linha entre eles.
  sobre: "",

  // Fotos que se alternam ao lado do "Quem sou eu?". Pode ter 3, mais ou menos.
  // As atuais são só referência: troque antes de publicar o site.
  fotosSobre: [
    { arquivo: "fotos/sobre-1.jpg", descricao: "" },
    { arquivo: "fotos/sobre-2.jpg", descricao: "" },
    { arquivo: "fotos/sobre-3.jpg", descricao: "" },
  ],
  segundosPorFoto: 5,

  // Só números, com 55 + DDD + número. Exemplo de formato: 55DDNNNNNNNNN
  whatsapp: "",
  mensagemWhatsapp: "Oi! Vi seu portfólio e quero conversar sobre um vídeo.",

  // Só o nome de usuário, sem @. Se ele não quiser Instagram, troque por: instagram: null,
  instagram: "",

  /*
    VÍDEOS. Cada bloco { ... } é um vídeo em tela cheia, e a ordem aqui é a ordem no site.
      titulo:  nome que aparece sobre o vídeo
      tema:    linha menor embaixo do nome
      formato: "vertical" (em pé, como Reels) ou "horizontal" (deitado)
      video:   "videos/nome-do-arquivo.mp4"  OU  o link do post no Instagram
      capa:    imagem que aparece antes de o vídeo tocar e preenche o fundo
    Enquanto "video" estiver vazio, o site mostra um espaço de exemplo.
  */
  videos: [
    { titulo: "Gaulês Restaurante", tema: "Restaurante", formato: "vertical", video: "videos/gaules.mp4", capa: "fotos/capa-gaules.jpg" },
    { titulo: "Mídia kit Dra. Débora 1", tema: "Mídia kit", formato: "vertical", video: "videos/debora-1.mp4", capa: "fotos/capa-debora-1.jpg" },
    { titulo: "Rachel Patrocínio: evento Faby Soutto Major", tema: "Evento", formato: "vertical", video: "videos/rachel-evento.mp4", capa: "fotos/capa-rachel-evento.jpg" },
    { titulo: "Mídia kit Dra. Débora 2", tema: "Mídia kit", formato: "vertical", video: "videos/debora-2.mp4", capa: "fotos/capa-debora-2.jpg" },
    { titulo: "Rachel Patrocínio: bastidores", tema: "Bastidores", formato: "vertical", video: "videos/rachel-bastidores.mp4", capa: "fotos/capa-rachel-bastidores.jpg" },
  ],
};
