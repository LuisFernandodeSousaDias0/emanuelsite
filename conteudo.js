/*
  ESTE É O ÚNICO ARQUIVO QUE VOCÊ PRECISA EDITAR NO DIA A DIA.
  Troque só o que está entre aspas "assim". Não apague vírgulas nem chaves.
  Depois salve e atualize a página no navegador.
*/
const CONTEUDO = {
  nome: "Emanuel",
  ano: "2027",

  // Fotos do Emanuel tiradas do portfólio antigo, passadas para os tons de marrom da paleta.
  // Foto grande da tela inicial. Coloque a nova na pasta "fotos" e troque o nome aqui.
  foto: "fotos/emanuel-1.jpg",
  // Descrição da foto para quem não enxerga, por exemplo "Emanuel segurando a câmera".
  descricaoFoto: "Emanuel de camiseta branca e óculos claros, olhando para o lado",

  // Texto do "Quem sou eu?". Enquanto estiver vazio (""), aparece um texto de exemplo.
  // Para mais de um parágrafo, use crases no lugar das aspas (`texto`) e pule uma linha entre eles.
  sobre: `Sou o Emanuel. Nasci e cresci no interior de Minas e me mudei para a capital para estudar e crescer na profissão.

Trabalho com publicidade há 3 anos, como videomaker, designer e social media. Hoje gravo e edito vídeos para restaurantes, profissionais e eventos.`,

  // Fotos que se alternam ao lado do "Quem sou eu?". Pode ter 3, mais ou menos.
  // Ao clicar em CONFIRA, a foto inicial vira a primeira desta lista. Fica melhor se for a mesma.
  fotosSobre: [
    { arquivo: "fotos/emanuel-1.jpg", descricao: "Emanuel de camiseta branca e óculos claros, olhando para o lado" },
    { arquivo: "fotos/emanuel-2.jpg", descricao: "Emanuel sentado em um banco alto, com a mão na cabeça" },
    { arquivo: "fotos/emanuel-3.jpg", descricao: "Emanuel sentado com um notebook no colo, em um estúdio" },
  ],
  segundosPorFoto: 5,

  // O link curto do WhatsApp OU só números, com 55 + DDD + número (55DDNNNNNNNNN).
  // A mensagem pronta abaixo só funciona com o número. No link curto, ela é definida no próprio WhatsApp.
  whatsapp: "https://wa.me/message/CRZVYTB3N5WYP1",
  mensagemWhatsapp: "Oi, Emanuel! Vi seu site e quero um orçamento.",

  // Só o nome de usuário, sem @. Se ele não quiser Instagram, troque por: instagram: null,
  instagram: "oemanuzi",

  // Lista do "O que eu faço". Para tirar a parte inteira, deixe assim: servicos: [],
  servicos: [
    { nome: "Vídeos para empresas", texto: "Restaurantes, clínicas e profissionais que querem mostrar o que fazem." },
    { nome: "Eventos", texto: "O dia do evento e os bastidores, da gravação à edição." },
    { nome: "Redes sociais", texto: "Vídeos em pé, com legenda, prontos para postar." },
    { nome: "Design", texto: "Marcas, posts e embalagens." },
  ],

  // ANTES DE PUBLICAR: peça autorização à cliente para usar a frase e o nome dela.
  // Para esconder, deixe a frase vazia: frase: ""
  depoimento: {
    frase: "Eu amei o vídeo. Parabéns! Você será a minha pessoa daqui pra frente!",
    autor: "Rachel Patrocínio, cliente",
  },

  // Trabalhos de design. Para tirar a parte inteira, deixe assim: design: [],
  design: [
    { titulo: "Gaia", tipo: "Marca", arquivo: "fotos/design-gaia.jpg", descricao: "Marca Gaia aplicada em cartão, camiseta e outdoor" },
    { titulo: "Fantasminha Enaldinho", tipo: "Embalagem", arquivo: "fotos/design-enaldinho.jpg", descricao: "Caixa vermelha da linha Fantasminha, do youtuber Enaldinho" },
    { titulo: "Hamburgueria", tipo: "Post para redes sociais", arquivo: "fotos/design-burguer.jpg", descricao: "Post com um hambúrguer e a frase: quem prova, pede mais" },
    { titulo: "Bloom Festival", tipo: "Marca", arquivo: "fotos/design-bloom.jpg", descricao: "Marca do Bloom Festival em laranja e preto" },
  ],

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
    { titulo: "Batizado", tema: "Família", formato: "vertical", video: "videos/batizado.mp4", capa: "fotos/capa-batizado.jpg" },
    { titulo: "Mídia kit Dra. Débora 2", tema: "Mídia kit", formato: "vertical", video: "videos/debora-2.mp4", capa: "fotos/capa-debora-2.jpg" },
    { titulo: "Rachel Patrocínio: bastidores", tema: "Bastidores", formato: "vertical", video: "videos/rachel-bastidores.mp4", capa: "fotos/capa-rachel-bastidores.jpg" },
    { titulo: "Branding", tema: "Conteúdo para redes sociais", formato: "vertical", video: "videos/branding.mp4", capa: "fotos/capa-branding.jpg" },
  ],
};
