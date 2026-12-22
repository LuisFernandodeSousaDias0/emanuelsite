// Monta a página com o que está escrito em conteudo.js.
(() => {
  const C = CONTEUDO;
  const $ = (id) => document.getElementById(id);

  function criar(tag, classe, texto) {
    const el = document.createElement(tag);
    if (classe) el.className = classe;
    if (texto) el.textContent = texto;
    return el;
  }

  /* Tela inicial */
  const palavra = "PORTFOLIO";
  [...palavra].forEach((letra, i) => {
    const span = criar("span", "", letra);
    span.style.setProperty("--ate-centro", (palavra.length - 1) / 2 - i);
    $("titulo").append(span);
  });
  $("ano").textContent = C.ano;
  if ($("foto-inicial").getAttribute("src") !== C.foto) $("foto-inicial").src = C.foto;
  $("foto-inicial").alt = C.descricaoFoto;
  document.querySelectorAll("[data-nome]").forEach((el) => { el.textContent = C.nome; });
  document.title = `${C.nome} | Portfólio de videomaker`;

  /* Vídeos: rolar para baixo leva os vídeos para o lado */
  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Aceita links como instagram.com/reel/ABC/, /p/ABC/ e /usuario/reel/ABC/
  function codigoInstagram(link) {
    const achado = link.match(/^https?:\/\/(?:www\.)?instagram\.com\/(?:[^/]+\/)?(reels?|p|tv)\/([\w-]+)/i);
    return achado && { tipo: achado[1].toLowerCase() === "p" ? "p" : "reel", id: achado[2] };
  }

  // Barrinhas que mostram em qual item estamos e levam até ele
  function criarMarcas(quantas, nome, aoClicar) {
    return Array.from({ length: quantas }, (_, i) => {
      const marca = criar("button", "marca");
      marca.type = "button";
      marca.setAttribute("aria-label", `${nome} ${i + 1} de ${quantas}`);
      const trilho = criar("span");
      trilho.append(criar("i"));
      marca.append(trilho);
      marca.addEventListener("click", () => aoClicar(i));
      return marca;
    });
  }

  // Arrastar com o dedo ou o mouse para o lado: 1 = próximo, -1 = anterior
  function aoArrastar(el, acao) {
    let inicio = null;
    el.addEventListener("pointerdown", (e) => { inicio = e.clientX; });
    el.addEventListener("pointercancel", () => { inicio = null; });
    el.addEventListener("pointerup", (e) => {
      const distancia = inicio === null ? 0 : e.clientX - inicio;
      inicio = null;
      if (Math.abs(distancia) >= 40) acao(distancia < 0 ? 1 : -1);
    });
  }

  const secao = $("videos");
  const trilho = $("trilho");
  const quantos = C.videos.length;

  const paineis = C.videos.map((v) => {
    const el = criar("li", `painel ${v.formato === "horizontal" ? "horizontal" : "vertical"}`);
    const insta = codigoInstagram(v.video);
    let video = null;

    if (v.capa) {
      const fundo = criar("img", "painel-fundo");
      fundo.src = v.capa;
      fundo.alt = "";
      fundo.draggable = false; // senão o navegador arrasta a imagem em vez do trilho
      el.append(fundo);
    }
    if (v.video && !insta) {
      video = criar("video", "painel-video");
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "none";
      if (v.capa) video.poster = v.capa;
      el.append(video);
    } else if (v.capa) {
      const capa = criar("img", "painel-video");
      capa.src = v.capa;
      capa.alt = "";
      capa.draggable = false;
      el.append(capa);
    } else {
      el.append(criar("div", "painel-video painel-exemplo", v.video ? "Vídeo no Instagram" : "Exemplo: o vídeo entra aqui"));
    }

    const texto = criar("div", "painel-texto");
    texto.append(criar("h3", "", v.titulo), criar("p", "", v.tema));
    if (insta) {
      const link = criar("a", "", "Ver no Instagram");
      link.href = `https://www.instagram.com/${insta.tipo}/${insta.id}/`;
      link.target = "_blank";
      link.rel = "noopener";
      texto.append(link);
    }
    el.append(texto);
    return { el, video, arquivo: v.video };
  });
  trilho.append(...paineis.map((p) => p.el));
  secao.style.setProperty("--quantos", quantos);
  secao.hidden = quantos === 0;
  secao.classList.toggle("sem-movimento", semMovimento);

  const marcasVideo = criarMarcas(quantos, "Vídeo", irParaVideo);
  $("videos-controles").prepend(...marcasVideo);
  const temVideo = paineis.some((p) => p.video);
  $("videos-pausa").hidden = !temVideo;
  $("videos-som").hidden = !temVideo;

  let videoAtual = -1;
  let videosNaTela = false;
  let videosEmFoco = false;
  let videosPausados = semMovimento;
  let comSom = false; // começa mudo: os navegadores não deixam tocar som sem um clique

  function tocar(video) {
    video.play().catch((erro) => {
      // Alguns celulares só liberam o som vídeo a vídeo: nesse caso, segue mudo e o ícone avisa
      if (erro.name === "NotAllowedError" && comSom) {
        comSom = false;
        atualizarVideos();
      }
    });
  }

  // Só o vídeo da frente toca, e só ele e os vizinhos são carregados
  function atualizarVideos() {
    paineis.forEach(({ video, arquivo }, i) => {
      if (!video) return;
      if (videosNaTela && Math.abs(i - videoAtual) <= 1 && !video.src) {
        video.src = arquivo;
        video.preload = "auto";
      }
      const deveTocar = i === videoAtual && videosEmFoco && !videosPausados;
      video.muted = !comSom;
      if (deveTocar) tocar(video);
      else video.pause();
    });
    $("videos-pausa").classList.toggle("sim", !videosPausados);
    $("videos-pausa").setAttribute("aria-label", videosPausados ? "Continuar vídeo" : "Pausar vídeo");
    $("videos-som").classList.toggle("sim", comSom);
    $("videos-som").setAttribute("aria-label", comSom ? "Desligar o som" : "Ligar o som");
  }

  function marcarVideo(i) {
    if (i === videoAtual) return;
    videoAtual = i;
    marcasVideo.forEach((m, n) => m.setAttribute("aria-current", n === i));
    if (!semMovimento) paineis.forEach((p, n) => { p.el.inert = n !== i; });
    atualizarVideos();
  }

  // Quantos pixels de rolagem separam um vídeo do outro
  function passo() {
    return (secao.offsetHeight - $("videos-tela").offsetHeight) / Math.max(1, quantos - 1);
  }

  function irParaVideo(i, behavior = "smooth") {
    const destino = Math.min(quantos - 1, Math.max(0, i));
    if (semMovimento) trilho.scrollTo({ left: destino * trilho.clientWidth, behavior: "instant" });
    else scrollTo({ top: secao.offsetTop + destino * passo(), behavior });
  }

  // Cada vídeo descansa um pouco no centro antes de o próximo entrar
  function comDescanso(posicao) {
    const inteiro = Math.floor(posicao);
    const t = Math.min(1, Math.max(0, (posicao - inteiro - 0.15) / 0.7));
    return inteiro + t * t * (3 - 2 * t);
  }

  let mostrado = 0; // onde o trilho está agora, contando em vídeos
  let quadro = 0;
  let instante = 0;

  function mover(agora) {
    const alvo = comDescanso(Math.min(quantos - 1, Math.max(0, (scrollY - secao.offsetTop) / passo())));
    const tempo = Math.min(50, agora - instante);
    instante = agora;
    mostrado = videosNaTela ? mostrado + (alvo - mostrado) * (1 - Math.exp(-tempo / 70)) : alvo;
    const chegou = Math.abs(alvo - mostrado) < 0.0005;
    if (chegou) mostrado = alvo;
    trilho.style.transform = `translate3d(${-mostrado * 100}%, 0, 0)`;
    marcarVideo(Math.round(mostrado));
    quadro = chegou ? 0 : requestAnimationFrame(mover);
  }

  function pedirMovimento() {
    if (quadro) return;
    instante = performance.now();
    quadro = requestAnimationFrame(mover);
  }

  if (quantos) {
    if (semMovimento) {
      trilho.addEventListener("scroll", () => marcarVideo(Math.round(trilho.scrollLeft / trilho.clientWidth)), { passive: true });
      marcarVideo(0);
    } else {
      if (quantos > 1) {
        addEventListener("scroll", pedirMovimento, { passive: true });
        aoArrastar(trilho, (sentido) => irParaVideo(videoAtual + sentido));
        pedirMovimento();
      } else {
        marcarVideo(0);
      }
      // Ao girar o celular ou mudar a janela, continua no mesmo vídeo
      let largura = innerWidth;
      addEventListener("resize", () => {
        if (innerWidth === largura) return;
        largura = innerWidth;
        if (videosNaTela && quantos > 1) irParaVideo(videoAtual, "instant");
      });
    }
    new IntersectionObserver(([entrada]) => {
      videosNaTela = entrada.isIntersecting;
      videosEmFoco = entrada.intersectionRatio > 0.6; // saiu da maior parte da tela: para, e o som também
      atualizarVideos();
    }, { threshold: [0, 0.6, 0.65] }).observe($("videos-tela"));
  }
  $("videos-pausa").addEventListener("click", () => { videosPausados = !videosPausados; atualizarVideos(); });
  $("videos-som").addEventListener("click", () => {
    comSom = !comSom;
    if (comSom) videosPausados = false;
    atualizarVideos();
  });

  /* Quem sou eu? */
  const texto = C.sobre.trim() || "Exemplo: aqui entra a sua apresentação. Conte de onde você é, há quanto tempo filma e como começou.\n\nNo segundo parágrafo, diga que tipo de vídeo você gosta de fazer.";
  texto.split(/\n\s*\n/).forEach((p) => $("sobre-texto").append(criar("p", "", p)));

  /* Fotos que se alternam: sozinhas, com clique, arrastando com o dedo ou pelas marcas */
  const fotos = C.fotosSobre.map((f) => {
    const img = criar("img");
    img.src = f.arquivo;
    img.alt = f.descricao;
    img.draggable = false;
    return img;
  });
  $("fotos-pilha").append(...fotos);

  const marcas = criarMarcas(fotos.length, "Foto", (i) => { if (i !== atual) mostrar(i, i > atual ? 1 : -1); });
  $("fotos-controles").prepend(...marcas);

  let atual = -1;
  let contagem = null; // a barrinha enchendo; quando termina, vem a próxima foto
  let naTela = false;

  function atualizarContagem() {
    if (!contagem) return;
    if (semMovimento || !naTela) contagem.pause();
    else contagem.play();
  }

  function mostrar(i, sentido) {
    const antes = fotos[atual];
    atual = i;
    fotos.forEach((f, n) => {
      f.getAnimations().forEach((a) => a.cancel());
      f.classList.toggle("atual", n === i);
      f.classList.toggle("anterior", f === antes && n !== i);
      f.setAttribute("aria-hidden", n !== i);
      marcas[n].setAttribute("aria-current", n === i);
    });
    if (antes && !semMovimento) {
      const escondida = sentido > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)";
      fotos[i].animate(
        { clipPath: [escondida, "inset(0)"], transform: ["scale(1.12)", "none"] },
        { duration: 1000, easing: "cubic-bezier(.7, 0, .2, 1)" });
    }
    if (contagem) contagem.cancel();
    contagem = marcas[i].querySelector("i").animate(
      { transform: ["scaleX(0)", "scaleX(1)"] }, { duration: C.segundosPorFoto * 1000, fill: "forwards" });
    contagem.onfinish = () => mudar(1);
    atualizarContagem();
  }

  function mudar(sentido) {
    mostrar((atual + sentido + fotos.length) % fotos.length, sentido);
  }

  if (fotos.length) mostrar(0, 1);
  if (fotos.length < 2) {
    if (contagem) contagem.cancel();
    contagem = null;
    $("fotos-controles").hidden = true;
    $("fotos-proxima").hidden = true;
  }

  let arrastou = false;
  $("fotos-proxima").addEventListener("pointerdown", () => { arrastou = false; });
  aoArrastar($("fotos-proxima"), (sentido) => { arrastou = true; mudar(sentido); });
  $("fotos-proxima").addEventListener("click", (e) => {
    if (arrastou && e.detail) { arrastou = false; return; } // o arraste já trocou a foto
    mudar(1);
  });

  // Só conta o tempo quando as fotos estão aparecendo na tela
  new IntersectionObserver(([entrada]) => {
    naTela = entrada.isIntersecting;
    atualizarContagem();
  }, { threshold: 0.35 }).observe($("fotos"));

  /* CONFIRA: as faixas fecham como no cinema e abrem já no "Quem sou eu?" */
  let emTransicao = false;

  $("confira").addEventListener("click", async (e) => {
    if (semMovimento) return; // vai direto, sem animação
    e.preventDefault();
    if (emTransicao) return;
    emTransicao = true;

    const faixas = [...$("faixas").children];
    const fora = ["translateY(-100%)", "translateY(100%)"];
    const fechar = { duration: 850, easing: "cubic-bezier(.7, 0, .2, 1)", fill: "both" };
    $("faixas").classList.add("ativas");

    const saida = [
      ...[...$("titulo").children].map((letra) => letra.animate(
        { transform: ["none", `translateX(calc(${letra.style.getPropertyValue("--ate-centro")} * 7cqw))`] }, fechar)),
      $("foto-inicial").animate({ transform: ["none", "scale(1.12)"] }, fechar),
      ...faixas.map((f, i) => f.animate({ transform: [fora[i % 2], "none"] }, fechar)),
    ];
    await Promise.all(saida.map((a) => a.finished));

    $("sobre").scrollIntoView({ behavior: "instant" });
    history.pushState(null, "", "#sobre");
    $("sobre").focus({ preventScroll: true });

    const abrir = { duration: 950, delay: 120, easing: "cubic-bezier(.7, 0, .2, 1)", fill: "both" };
    const abertura = faixas.map((f, i) => f.animate({ transform: ["none", fora[i % 2]] }, abrir));
    [...document.querySelector(".sobre-conteudo").children].forEach((el, i) => {
      el.animate(
        { transform: ["translateY(3.5rem)", "none"], opacity: [0, 1] },
        { duration: 900, delay: 450 + i * 110, easing: "cubic-bezier(.2, .8, .2, 1)", fill: "backwards" });
    });
    await Promise.all(abertura.map((a) => a.finished));

    $("faixas").classList.remove("ativas");
    [...saida, ...abertura].forEach((a) => a.cancel()); // deixa a tela inicial como estava
    emTransicao = false;
  });

  /* Contato */
  function contato(nome, valor, link) {
    if (valor === null) return;
    if (!valor) {
      $("contato-links").append(criar("span", "pendente", `${nome}: falta preencher`));
      return;
    }
    const a = criar("a", "", nome);
    a.href = link;
    a.target = "_blank";
    a.rel = "noopener";
    $("contato-links").append(a);
  }
  const numero = C.whatsapp && C.whatsapp.replace(/\D/g, "");
  const usuario = C.instagram && C.instagram.replace(/^@/, "").trim();
  contato("Chamar no WhatsApp", numero, `https://wa.me/${numero}?text=${encodeURIComponent(C.mensagemWhatsapp)}`);
  contato("Instagram", usuario, `https://www.instagram.com/${encodeURIComponent(usuario || "")}/`);
})();
