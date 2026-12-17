/* Monta o site a partir do dados.js. Não precisa mexer aqui. */
(function () {
  "use strict";

  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  function linkWhats(texto) {
    return "https://wa.me/" + CONTATO.whatsapp + "?text=" + encodeURIComponent(texto || CONTATO.mensagemPadrao);
  }
  function msgProduto(nome) {
    return "Olá! Vim pelo site e gostaria de um orçamento de: " + nome + ".";
  }
  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- contato ---------- */
  $$("[data-whats]").forEach(function (a) { a.href = linkWhats(); });
  $$("[data-instagram]").forEach(function (a) { a.href = "https://www.instagram.com/" + CONTATO.instagram + "/"; });
  $$("[data-catalogo]").forEach(function (a) {
    if (CONTATO.catalogo) { a.href = CONTATO.catalogo; }
    else { a.href = "#produtos"; a.removeAttribute("target"); }
  });
  $("#whatsTexto").textContent = "WhatsApp " + CONTATO.whatsappTexto;
  var fone = $("#foneLink");
  if (CONTATO.telefone) { fone.href = "tel:+55" + CONTATO.telefone; fone.textContent = "Telefone " + CONTATO.telefoneTexto; }
  else { fone.parentNode.remove(); }

  var end = CONTATO.endereco + (CONTATO.bairroCidade ? " — " + CONTATO.bairroCidade : "");
  $("#endereco").textContent = end;
  $("#linkMapa").href = "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Claudinha Sancas " + end);

  $("#horario").innerHTML = CONTATO.horario.map(function (h) {
    return "<li><span>" + esc(h.dias) + "</span><b>" + esc(h.horas) + "</b></li>";
  }).join("");
  $("#ano").textContent = new Date().getFullYear();

  /* ---------- produtos ---------- */
  function arte(p) {
    if (p.foto) return '<img src="' + esc(p.foto) + '" alt="' + esc(p.nome) + '" loading="lazy">';
    return '<div class="tx tx-' + esc(p.textura || "parede3d") + '"></div>';
  }
  var lista = $("#listaProdutos");
  lista.innerHTML = PRODUTOS.map(function (p, i) {
    return '<button class="cartao' + (p.destaque ? " cartao-destaque" : "") + '" data-i="' + i + '">' +
      '<span class="cartao-arte">' + arte(p) + '<span class="cartao-num">' + String(i + 1).padStart(2, "0") + '</span></span>' +
      '<span class="cartao-corpo">' +
        (p.etiqueta ? '<span class="cartao-etiqueta">' + esc(p.etiqueta) + '</span>' : "") +
        '<span class="cartao-nome">' + esc(p.nome) + '</span>' +
        '<span class="cartao-texto">' + esc(p.texto) + '</span>' +
        '<span class="cartao-acao">Ver e pedir orçamento <i>→</i></span>' +
      '</span></button>';
  }).join("");

  /* ---------- janelas ---------- */
  var ultimoFoco = null;
  function abrir(j) {
    ultimoFoco = document.activeElement;
    j.hidden = false;
    document.body.classList.add("sem-rolagem");
    requestAnimationFrame(function () { j.classList.add("aberta"); });
    var f = $(".janela-fechar", j); if (f) f.focus();
  }
  function fechar(j) {
    j.classList.remove("aberta");
    document.body.classList.remove("sem-rolagem");
    setTimeout(function () { j.hidden = true; }, 200);
    if (ultimoFoco) ultimoFoco.focus();
  }
  $$(".janela").forEach(function (j) {
    $$("[data-fechar]", j).forEach(function (b) { b.addEventListener("click", function () { fechar(j); }); });
  });

  var jp = $("#janelaProduto");
  lista.addEventListener("click", function (e) {
    var c = e.target.closest(".cartao"); if (!c) return;
    var p = PRODUTOS[+c.getAttribute("data-i")];
    $("#jpArte").innerHTML = arte(p);
    $("#jpEtiqueta").textContent = p.etiqueta || "";
    $("#jpNome").textContent = p.nome;
    $("#jpTexto").textContent = p.texto;
    $("#jpDetalhes").innerHTML = (p.detalhes || []).map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("");
    $("#jpBotao").href = linkWhats(msgProduto(p.nome));
    abrir(jp);
  });

  /* ---------- galeria ---------- */
  var gal = $("#galeria");
  var tipos = ["Todas"];
  GALERIA.forEach(function (g) { if (tipos.indexOf(g.tipo) < 0) tipos.push(g.tipo); });
  $("#filtros").innerHTML = tipos.map(function (t, i) {
    return '<button class="filtro' + (i === 0 ? " ativo" : "") + '" data-tipo="' + esc(t) + '" aria-pressed="' + (i === 0) + '">' + esc(t) + "</button>";
  }).join("");

  var texturaTipo = { "Parede 3D": "parede3d", "Sancas": "sanca", "Shiplap": "shiplap", "Tijolinho": "tijolinho" };
  gal.innerHTML = GALERIA.map(function (g, i) {
    return '<figure class="obra" data-tipo="' + esc(g.tipo) + '" data-i="' + i + '">' +
      '<button class="obra-botao" aria-label="Ampliar: ' + esc(g.legenda) + '">' +
        '<img src="' + esc(g.foto) + '" alt="' + esc(g.legenda) + '" loading="lazy">' +
        '<span class="obra-vazia"><span class="tx tx-' + (texturaTipo[g.tipo] || "ondas") + '"></span><em>Foto em breve</em></span>' +
      '</button>' +
      '<figcaption><b>' + esc(g.tipo) + '</b> ' + esc(g.legenda) + '</figcaption></figure>';
  }).join("");

  $$(".obra img", gal).forEach(function (img) {
    var fig = img.closest(".obra");
    function ok() { fig.classList.add("tem-foto"); }
    function erro() { fig.classList.add("sem-foto"); img.remove(); }
    if (img.complete) { (img.naturalWidth ? ok : erro)(); }
    else { img.addEventListener("load", ok); img.addEventListener("error", erro); }
  });

  $("#filtros").addEventListener("click", function (e) {
    var b = e.target.closest(".filtro"); if (!b) return;
    var t = b.getAttribute("data-tipo");
    $$(".filtro").forEach(function (x) { x.classList.toggle("ativo", x === b); x.setAttribute("aria-pressed", x === b); });
    $$(".obra", gal).forEach(function (o) { o.hidden = !(t === "Todas" || o.getAttribute("data-tipo") === t); });
  });

  var jf = $("#janelaFoto"), atual = 0, modoFoto = "galeria";
  function visiveisComFoto() {
    if (modoFoto === "catalogo") return $$(".modelo", $("#catGrade")).filter(function (o) { return !o.hidden; });
    return $$(".obra.tem-foto", gal).filter(function (o) { return !o.hidden; });
  }
  function mostrar(fig) {
    if (modoFoto === "catalogo") {
      var m = CATALOGO[+fig.getAttribute("data-i")];
      $("#fotoGrande").src = m.foto; $("#fotoGrande").alt = m.nome;
      $("#fotoLegenda").textContent = m.nome + (m.tam ? " · " + m.tam : "") + (m.preco ? " · R$ " + m.preco + " o " + m.unidade : "");
      return;
    }
    var g = GALERIA[+fig.getAttribute("data-i")];
    $("#fotoGrande").src = g.foto; $("#fotoGrande").alt = g.legenda;
    $("#fotoLegenda").textContent = g.tipo + " · " + g.legenda;
  }
  gal.addEventListener("click", function (e) {
    var fig = e.target.closest(".obra"); if (!fig) return;
    if (!fig.classList.contains("tem-foto")) {
      window.open(linkWhats("Olá! Vim pelo site e queria ver fotos de obras de " + fig.getAttribute("data-tipo") + "."), "_blank", "noopener");
      return;
    }
    modoFoto = "galeria";
    var v = visiveisComFoto(); atual = v.indexOf(fig); mostrar(fig); abrir(jf);
  });

  /* ---------- catálogo de parede 3D ---------- */
  var catGrade = $("#catGrade");
  if (catGrade && typeof CATALOGO !== "undefined") {
    var POR_VEZ = 12, mostrando = POR_VEZ, catTipo = "Todos", catBusca = "";
    var catTipos = ["Todos"];
    CATALOGO.forEach(function (m) { if (catTipos.indexOf(m.tipo) < 0) catTipos.push(m.tipo); });
    $("#catFiltros").innerHTML = catTipos.map(function (t, i) {
      return '<button class="filtro' + (i === 0 ? " ativo" : "") + '" data-tipo="' + esc(t) + '" aria-pressed="' + (i === 0) + '">' + esc(t) + "</button>";
    }).join("");
    $("#catAviso").textContent = CATALOGO.length + " modelos. Preços do catálogo de " + CATALOGO_DATA +
      ". Confirme o valor no WhatsApp antes de comprar.";

    catGrade.innerHTML = CATALOGO.map(function (m, i) {
      var info = [m.tam ? "Peça " + m.tam : "", m.pecas ? m.pecas + " peças por m²" : ""].filter(Boolean).join(" · ");
      return '<article class="modelo" data-i="' + i + '" data-tipo="' + esc(m.tipo) + '">' +
        '<button class="modelo-foto" type="button" aria-label="Ver foto maior: ' + esc(m.nome) + '">' +
          '<img src="' + esc(m.foto) + '" alt="' + esc(m.nome) + '" loading="lazy"></button>' +
        '<div class="modelo-corpo">' +
          '<h3>' + esc(m.nome) + '</h3>' +
          (info ? '<p class="modelo-info">' + esc(info) + '</p>' : "") +
          (m.nota ? '<p class="modelo-nota">' + esc(m.nota) + '</p>' : "") +
          '<div class="modelo-pe">' +
            (m.preco ? '<p class="modelo-preco"><b>R$ ' + esc(m.preco) + '</b> o ' + esc(m.unidade) + '</p>' : '<p class="modelo-preco">Preço no WhatsApp</p>') +
            '<a class="modelo-whats" target="_blank" rel="noopener" href="' +
              esc(linkWhats("Olá! Vim pelo site e gostaria de um orçamento do " + m.nome + " do catálogo de parede 3D.")) +
              '" aria-label="Pedir orçamento do ' + esc(m.nome) + ' no WhatsApp"><svg class="ico" aria-hidden="true"><use href="#i-whats"/></svg> Orçamento</a>' +
          '</div>' +
        '</div></article>';
    }).join("");

    var catMais = $("#catMais");
    function filtrarCatalogo() {
      var achados = 0;
      $$(".modelo", catGrade).forEach(function (el) {
        var m = CATALOGO[+el.getAttribute("data-i")];
        var passa = catBusca
          ? (m.nome.replace(/\D/g, "") === catBusca || m.nome.toLowerCase().indexOf(catBusca) >= 0)
          : (catTipo === "Todos" || m.tipo === catTipo);
        if (passa) achados++;
        el.hidden = !passa || (!catBusca && achados > mostrando);
      });
      var total = $$(".modelo", catGrade).filter(function (el) {
        var m = CATALOGO[+el.getAttribute("data-i")];
        return catTipo === "Todos" || m.tipo === catTipo;
      }).length;
      catMais.parentNode.hidden = !!catBusca || mostrando >= total;
      catMais.textContent = "Ver mais modelos (" + (total - mostrando) + ")";
      $("#catVazio").hidden = achados > 0;
    }
    $("#catFiltros").addEventListener("click", function (e) {
      var b = e.target.closest(".filtro"); if (!b) return;
      catTipo = b.getAttribute("data-tipo"); mostrando = POR_VEZ;
      catBusca = ""; $("#catBusca").value = "";
      $$(".filtro", $("#catFiltros")).forEach(function (x) { x.classList.toggle("ativo", x === b); x.setAttribute("aria-pressed", x === b); });
      filtrarCatalogo();
    });
    $("#catBusca").addEventListener("input", function (e) {
      catBusca = e.target.value.trim().toLowerCase().replace(/^modelo\s*/, "");
      filtrarCatalogo();
    });
    catMais.addEventListener("click", function () {
      mostrando += 24; filtrarCatalogo();
    });
    catGrade.addEventListener("click", function (e) {
      var b = e.target.closest(".modelo-foto"); if (!b) return;
      modoFoto = "catalogo";
      var fig = b.closest(".modelo"), v = visiveisComFoto();
      atual = v.indexOf(fig); mostrar(fig); abrir(jf);
    });
    filtrarCatalogo();
  }
  function passar(d) {
    var v = visiveisComFoto(); if (!v.length) return;
    atual = (atual + d + v.length) % v.length; mostrar(v[atual]);
  }
  $("#fotoAnt").addEventListener("click", function () { passar(-1); });
  $("#fotoProx").addEventListener("click", function () { passar(1); });

  document.addEventListener("keydown", function (e) {
    var aberta = $(".janela.aberta"); if (!aberta) return;
    if (e.key === "Escape") fechar(aberta);
    if (aberta === jf && e.key === "ArrowLeft") passar(-1);
    if (aberta === jf && e.key === "ArrowRight") passar(1);
  });

  /* ---------- perguntas ---------- */
  $("#perguntas").innerHTML = PERGUNTAS.map(function (q) {
    return "<details><summary>" + esc(q.p) + "</summary><p>" + esc(q.r) + "</p></details>";
  }).join("");

  /* ---------- menu do celular ---------- */
  var btn = $("#menuAbrir"), menu = $("#menu");
  btn.addEventListener("click", function () {
    var a = menu.classList.toggle("aberto");
    btn.setAttribute("aria-expanded", a);
    btn.classList.toggle("x", a);
  });
  $$("a", menu).forEach(function (a) {
    a.addEventListener("click", function () { menu.classList.remove("aberto"); btn.classList.remove("x"); btn.setAttribute("aria-expanded", false); });
  });

  /* ---------- simulador de cor ---------- */
  if (typeof ESTILOS !== "undefined" && $("#estilos")) {
    var estiloAtual = ESTILOS[0], tintaAtual = TINTAS[0];
    var tx = $("#paredeTx"), tinta = $("#tinta");
    function atualizarPintura() {
      tx.className = "tx tx-" + estiloAtual.textura;
      tinta.style.backgroundColor = tintaAtual.cor;
      $("#corNome").textContent = tintaAtual.nome;
      $("#paredeTeste").setAttribute("aria-label", "Simulação: " + estiloAtual.nome + " pintada de " + tintaAtual.nome);
      $("#pinturaWhats").href = linkWhats("Olá! Vim pelo site e gostaria de um orçamento de " + estiloAtual.nome +
        ". Vou pintar de " + tintaAtual.nome + ".");
    }
    $("#estilos").innerHTML = ESTILOS.map(function (e, i) {
      return '<button class="estilo-btn' + (i === 0 ? " ativo" : "") + '" data-i="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(e.nome) + "</button>";
    }).join("");
    $("#amostras").innerHTML = TINTAS.map(function (t, i) {
      return '<button class="amostra' + (i === 0 ? " ativo" : "") + '" data-i="' + i + '" style="background:' + esc(t.cor) +
        '" aria-label="' + esc(t.nome) + '" title="' + esc(t.nome) + '" aria-pressed="' + (i === 0) + '"></button>';
    }).join("") +
      '<label class="amostra amostra-outra" title="Outra cor"><input type="color" id="outraCor" value="#9DB096" aria-label="Escolher outra cor"></label>';

    function marcar(grupo, alvo) {
      $$("button", grupo).forEach(function (b) { b.classList.toggle("ativo", b === alvo); b.setAttribute("aria-pressed", b === alvo); });
    }
    $("#estilos").addEventListener("click", function (e) {
      var b = e.target.closest(".estilo-btn"); if (!b) return;
      estiloAtual = ESTILOS[+b.getAttribute("data-i")]; marcar($("#estilos"), b); atualizarPintura();
    });
    $("#amostras").addEventListener("click", function (e) {
      var b = e.target.closest("button.amostra"); if (!b) return;
      tintaAtual = TINTAS[+b.getAttribute("data-i")]; marcar($("#amostras"), b);
      $(".amostra-outra").classList.remove("ativo"); atualizarPintura();
    });
    $("#outraCor").addEventListener("input", function (e) {
      tintaAtual = { nome: "cor escolhida " + e.target.value.toUpperCase(), cor: e.target.value };
      marcar($("#amostras"), null); $(".amostra-outra").classList.add("ativo"); atualizarPintura();
    });
    atualizarPintura();
  }

  /* ---------- aparecer ao rolar ---------- */
  var animar = $$(".titulo-secao, .cartao, .passos li, .sobre-grade > *, .perguntas details, .chamada-cartao, .contato-item, .obra, .revela");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (itens) {
      itens.forEach(function (it) {
        if (!it.isIntersecting) return;
        var el = it.target;
        el.classList.add("visivel"); io.unobserve(el);
        // depois que aparece, devolve o efeito normal de passar o mouse
        setTimeout(function () { el.classList.remove("revela", "visivel"); el.style.transitionDelay = ""; }, 1000);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    animar.forEach(function (el, i) {
      el.classList.add("revela");
      el.style.transitionDelay = (i % 3) * 80 + "ms";
      io.observe(el);
    });
  }

  /* ---------- topo com sombra ao rolar ---------- */
  var topo = $("#topo");
  function rolou() { topo.classList.toggle("rolou", window.scrollY > 10); }
  window.addEventListener("scroll", rolou, { passive: true }); rolou();
})();

/* Fotos de abertura e atalhos para o produto mostrado. */
(function () {
  const capa = document.querySelector('.foto-abertura');
  const [voltar, pausa, avancar] = capa.querySelectorAll('.navegar button');
  const etiquetas = capa.querySelectorAll('.etq');
  const legenda = capa.querySelector('.foto-selo b');
  const reduzir = matchMedia('(prefers-reduced-motion: reduce)');
  const cenas = [
    ['quarto-sanca-led', 'Quarto com LED', 'Sanca com LED', 'Parede 3D'],
    ['jantar-parede-3d-geometrica', 'Sala de jantar', 'Parede 3D'],
    ['painel-tv-parede-3d', 'Sala de TV', 'Painel de TV', 'Parede 3D'],
    ['boiserie', 'Sala de reunião', 'Boiserie']
  ].map(([arquivo, nome, ...produtos], i) => {
    const obra = GALERIA.find(g => g.foto.endsWith('/' + arquivo + '.jpg'));
    if (!obra) return null;
    const img = i ? new Image() : capa.querySelector('img');
    img.src = obra.foto;
    img.alt = obra.legenda;
    if (i) capa.insertBefore(img, etiquetas[0]);
    const marca = document.createElement('i');
    capa.querySelector('.indicadores').append(marca);
    return {img, marca, nome, produtos};
  }).filter(Boolean);

  let atual = 0, parado = reduzir.matches, visivel = false, timer;
  function programar() {
    clearTimeout(timer);
    capa.classList.toggle('pausada', parado || !visivel);
    pausa.textContent = parado ? '▶' : 'Ⅱ';
    pausa.setAttribute('aria-label', parado ? 'Reproduzir fotos' : 'Pausar fotos');
    if (!parado && visivel && !document.hidden)
      timer = setTimeout(() => exibir(1), 6500);
  }
  function exibir(passo) {
    atual = (atual + passo + cenas.length) % cenas.length;
    cenas.forEach(({img, marca}, i) => {
      img.classList.toggle('saindo', i !== atual && img.classList.contains('ativa'));
      img.classList.toggle('ativa', i === atual);
      img.setAttribute('aria-hidden', i !== atual);
      marca.classList.toggle('ativa', i === atual);
    });
    const cena = cenas[atual];
    legenda.textContent = cena.nome;
    etiquetas.forEach((botao, i) => {
      const produto = cena.produtos[i];
      const indice = PRODUTOS.findIndex(p => p.nome === produto);
      botao.hidden = indice < 0;
      botao.textContent = produto || '';
      botao.onclick = () => {
        parado = true;
        programar();
        document.querySelector('.cartao[data-i="' + indice + '"]').click();
      };
    });
    programar();
  }
  function manual(direcao) { parado = true; exibir(direcao); }
  voltar.onclick = () => manual(-1);
  avancar.onclick = () => manual(1);
  pausa.onclick = () => { parado = !parado; programar(); };
  let inicio;
  capa.onpointerdown = e => { inicio = e.clientX; };
  capa.onpointercancel = () => { inicio = null; };
  capa.onpointerup = e => {
    if (inicio != null && Math.abs(e.clientX - inicio) > 48)
      manual(e.clientX < inicio ? 1 : -1);
    inicio = null;
  };
  document.addEventListener('visibilitychange', programar);
  reduzir.addEventListener('change', () => { parado = reduzir.matches; programar(); });
  new IntersectionObserver(([entrada]) => {
    visivel = entrada.isIntersecting;
    programar();
  }, {threshold:.25}).observe(capa);
  exibir(0);

  new IntersectionObserver(([entrada]) => {
    document.querySelector('.whats-flutua').classList.toggle('recolhido', entrada.isIntersecting);
  }).observe(document.querySelector('.abertura'));

  const links = Array.from(document.querySelectorAll('#menu a'));
  function destacar() {
    const ativo = links.filter(a => document.querySelector(a.hash).getBoundingClientRect().top <= innerHeight * .4).pop();
    links.forEach(a => a.classList.toggle('ativa', a === ativo));
  }
  addEventListener('scroll', destacar, {passive:true});
  destacar();
})();
