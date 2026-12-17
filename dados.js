/* =========================================================
   DADOS DO SITE — GESSO CLAUDINHA (Claudinha Sancas)
   Aqui você troca textos, produtos, fotos e contatos.
   Depois de salvar, é só abrir o index.html de novo.

   Fonte dos dados: Instagram @gessoclaudinha, Linktree
   (linktr.ee/sancasclaudinha) e o catálogo da própria loja.
   Onde está escrito TROCAR, falta confirmar com a loja.
   ========================================================= */

const CONTATO = {
  nome: "Gesso Claudinha",
  nomeCurto: "Claudinha Sancas",

  // WhatsApp só com números: 55 + DDD + número
  whatsapp: "5521976176072",
  whatsappTexto: "(21) 97617-6072",

  telefone: "2133841297",
  telefoneTexto: "(21) 3384-1297",

  instagram: "gessoclaudinha",

  endereco: "Avenida Benedicto da Motta, 4",
  bairroCidade: "", // TROCAR: bairro e cidade (ex.: "Bairro — Rio de Janeiro, RJ")

  horario: [
    { dias: "Segunda a sexta", horas: "8h às 17h" },
    { dias: "Sábado", horas: "8h às 12h" }
  ],

  // Catálogo da loja (link público do próprio Linktree)
  catalogo: "https://drive.google.com/file/d/12nD4ZprTqNJMchFjxQFtpZVS0dCYnBwC/view",

  // Mensagem padrão do WhatsApp
  mensagemPadrao: "Olá! Vim pelo site e gostaria de fazer um orçamento."
};

/* ---------------------------------------------------------
   PRODUTOS
   - nome: aparece no cartão e vai na mensagem do WhatsApp
   - textura: desenho do cartão quando não tem foto
     (opções: parede3d, ondas, sanca, led, shiplap, tijolinho, painel, cimento)
   - foto: (opcional) caminho da foto, ex.: "galeria/sanca-1.jpg"
   - destaque: true deixa o cartão maior
--------------------------------------------------------- */
const PRODUTOS = [
  {
    nome: "Parede 3D",
    etiqueta: "Mais de 80 modelos",
    texto: "Placas de gesso com relevo para dar vida à parede da sala, do quarto ou da varanda. Chegam brancas e você pinta da cor que quiser.",
    detalhes: [
      "Pode colar em cima de piso, reboco, tinta ou parede de gesso",
      "Pinta com qualquer tinta e qualquer cor",
      "Limpa com vassoura, flanela ou pano úmido"
    ],
    textura: "parede3d",
    foto: "galeria/jantar-parede-3d-ondas.jpg",
    destaque: true
  },
  {
    nome: "Sancas de gesso",
    etiqueta: "Muitos modelos",
    texto: "Sancas e rebaixamento para o teto da sala, quarto e cozinha. Deixam o ambiente com acabamento bonito e escondem a luz.",
    detalhes: [
      "Vários desenhos e tamanhos",
      "Também temos placas 60x60 para rebaixamento de teto",
      "Mande a medida do cômodo e a gente calcula"
    ],
    textura: "sanca",
    foto: "galeria/jantar-rebaixamento-sanca.jpg",
    destaque: true
  },
  {
    nome: "Sanca com LED",
    etiqueta: "Luz indireta",
    texto: "Sanca com espaço para fita de LED. Luz suave no teto, do jeito que fica lindo à noite.",
    detalhes: [
      "Ótima para sala, quarto e escritório",
      "Pergunte também pela fita de LED e pelas lâmpadas"
    ],
    textura: "led",
    foto: "galeria/escritorio-sanca-led.jpg"
  },
  {
    nome: "Painel de TV",
    etiqueta: "Destaque na sala",
    texto: "Monte o painel atrás da TV com parede 3D, ripado ou sanca. A sala fica com cara de projeto.",
    detalhes: [
      "Escolha o modelo no catálogo e mande a medida da parede"
    ],
    textura: "painel",
    foto: "galeria/painel-tv-parede-3d.jpg"
  },
  {
    nome: "Tijolinho",
    etiqueta: "Parede rústica",
    texto: "Placas que imitam tijolinho à vista. Charme rústico sem a sujeira da obra.",
    detalhes: [
      "Pinta da cor que quiser: branco, cinza, terracota"
    ],
    textura: "tijolinho",
    foto: "galeria/entrada-tijolinho.jpg"
  },
  {
    nome: "Boiserie",
    etiqueta: "Molduras na parede",
    texto: "Molduras de gesso que formam quadros na parede. Deixam o ambiente clássico e elegante.",
    detalhes: [
      "Fica linda em quarto, sala e escritório",
      "Pinte junto com a parede ou de outra cor"
    ],
    textura: "painel",
    foto: "galeria/boiserie.jpg"
  },
  {
    nome: "Shiplap",
    etiqueta: "Ripas na parede",
    texto: "Placas que imitam ripas de madeira, em gesso. Visual moderno para parede de quarto, sala ou cabeceira.",
    detalhes: [
      "Chega branco, pronto para pintar"
    ],
    textura: "shiplap",
    foto: ""
  },
  {
    nome: "Peças de cimento",
    etiqueta: "Mais resistentes",
    texto: "Alguns modelos também saem em cimento, mais resistentes a batidas. Boa opção para áreas com movimento.",
    detalhes: [
      "As peças de cimento saem cinza",
      "Área externa: só em lugar com cobertura, como muro com beiral, e pintando com tinta impermeabilizante"
    ],
    textura: "cimento",
    foto: ""
  }
  // Fotos: tiradas do Instagram @gessoclaudinha (com autorização da loja).
  // TROCAR: o Instagram tem um destaque "Impermeável" e outro "Lâmpada Musical".
  // Se ainda vendem, copie um bloco acima e preencha.
];

/* ---------------------------------------------------------
   SIMULADOR "PINTE DO SEU JEITO"
   São só desenhos para dar ideia, não são os modelos exatos do catálogo.
   - textura: mesmas opções dos produtos
--------------------------------------------------------- */
const ESTILOS = [
  { nome: "Parede 3D",  textura: "parede3d" },
  { nome: "Ondas",      textura: "ondas" },
  { nome: "Ripado",     textura: "ripado" },
  { nome: "Shiplap",    textura: "shiplap" },
  { nome: "Tijolinho",  textura: "tijolinho" }
];

const TINTAS = [
  { nome: "Branco",          cor: "#F6F4F0" },
  { nome: "Areia",           cor: "#DCC9AE" },
  { nome: "Cinza cimento",   cor: "#A9A59E" },
  { nome: "Grafite",         cor: "#54575C" },
  { nome: "Verde sálvia",    cor: "#9DB096" },
  { nome: "Azul petróleo",   cor: "#4D7380" },
  { nome: "Terracota",       cor: "#C67A57" },
  { nome: "Rosa Claudinha",  cor: "#EBA9C6" }
];

/* ---------------------------------------------------------
   GALERIA DE OBRAS
   Fotos reais do Instagram @gessoclaudinha, na pasta galeria/.
   Para trocar: ponha a foto nova na pasta e mude o nome aqui.
   Se a foto não existir, aparece um quadro "foto em breve".
   - tipo: usado no filtro (use os mesmos nomes sempre)
--------------------------------------------------------- */
const GALERIA = [
  { foto: "galeria/quarto-sanca-led.jpg",            tipo: "Sancas",       legenda: "Quarto com sanca de LED e parede 3D de ondas" },
  { foto: "galeria/jantar-parede-3d-geometrica.jpg", tipo: "Parede 3D",    legenda: "Parede 3D geométrica na sala de jantar" },
  { foto: "galeria/painel-tv-parede-3d.jpg",         tipo: "Painel de TV", legenda: "Painel de TV com parede 3D e luz" },
  { foto: "galeria/boiserie.jpg",                    tipo: "Boiserie",     legenda: "Boiserie em sala de reunião" },
  { foto: "galeria/jantar-parede-3d-ondas.jpg",      tipo: "Parede 3D",    legenda: "Parede 3D de ondas na sala de jantar" },
  { foto: "galeria/escritorio-sanca-led.jpg",        tipo: "Sancas",       legenda: "Sanca com LED no escritório" },
  { foto: "galeria/cabeceira-ripada.jpg",            tipo: "Ripado",       legenda: "Cabeceira ripada no quarto" },
  { foto: "galeria/entrada-tijolinho.jpg",           tipo: "Tijolinho",    legenda: "Tijolinho branco na entrada" },
  { foto: "galeria/sala-tv-parede-3d.jpg",           tipo: "Painel de TV", legenda: "Sala com parede 3D atrás da TV" },
  { foto: "galeria/jantar-rebaixamento-sanca.jpg",   tipo: "Sancas",       legenda: "Rebaixamento com sanca e parede 3D" },
  { foto: "galeria/quarto-ripado-led.jpg",           tipo: "Ripado",       legenda: "Quarto com ripado e LED" },
  { foto: "galeria/quarto-bebe-boiserie.jpg",        tipo: "Boiserie",     legenda: "Quarto de bebê com boiserie" }
];

/* ---------------------------------------------------------
   PERGUNTAS FREQUENTES (do material da própria loja)
--------------------------------------------------------- */
const PERGUNTAS = [
  {
    p: "Vocês fazem a colocação?",
    r: "Não. Somos loja e fábrica, vendemos o material. Se precisar, indicamos gesseiros que compram com a gente."
  },
  {
    p: "Vocês fazem entrega?",
    r: "Não. Mandamos o orçamento com os valores para retirar na loja. Se preferir, você pode contratar o frete com pessoas de confiança que trabalham há anos com a gente."
  },
  {
    p: "Consigo colocar a parede 3D sozinho?",
    r: "Muitos clientes colocam sozinhos! Tem vídeos no YouTube explicando como fazer, e assim você economiza na mão de obra."
  },
  {
    p: "Como minha parede precisa estar?",
    r: "A parede 3D é bem prática: pode colar em cima de piso, reboco, tinta e também em parede de gesso."
  },
  {
    p: "Posso escolher a cor das peças?",
    r: "As peças vão brancas, porque o gesso é branco. Depois de colocar, você pinta da cor que quiser. As peças de cimento saem cinza."
  },
  {
    p: "Posso usar na área externa?",
    r: "Não indicamos em lugar que pega chuva direto. Em lugar com cobertura, como muro com beiral, dá para usar peças de cimento pintadas com tinta impermeabilizante."
  },
  {
    p: "Com que tinta eu pinto?",
    r: "Com qualquer tinta e de qualquer cor."
  },
  {
    p: "É fácil de limpar?",
    r: "Sim. Pode limpar com vassoura, flanela ou pano úmido."
  }
];
