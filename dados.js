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
   CATÁLOGO DE PAREDE 3D
   Tirado do PDF "Catálogo de 3D - Claudinha Sancas" (Google Drive da loja).
   Preços do catálogo com última edição em 02/10/2025.
   // TROCAR: quando a loja mudar os preços, atualize aqui e a data abaixo.
   - preco: valor em reais, sem "R$" (deixe "" para não mostrar preço)
   - unidade: "m²" ou "metro"
   - tam: tamanho da peça em cm
   - pecas: quantas peças vão em 1 m²
   - fotos na pasta catalogo/
--------------------------------------------------------- */
const CATALOGO_DATA = "outubro de 2025";

const CATALOGO = [
  { nome: "Ripado", tipo: "Frisos e ripados", foto: "catalogo/ripado.jpg", tam: "1 m x 35 cm", pecas: "2,88", preco: "48,00", unidade: "m²", nota: "Fica lindo como cabeceira ou painel de TV." },
  { nome: "Boiserie", tipo: "Frisos e ripados", foto: "catalogo/boiserie.jpg", tam: "", pecas: "", preco: "3,50", unidade: "metro", nota: "Frisos finos que deixam o ambiente clássico." },
  { nome: "Shiplap", tipo: "Frisos e ripados", foto: "catalogo/shiplap.jpg", tam: "1 m x 30 cm", pecas: "", preco: "48,00", unidade: "m²", nota: "Cola na horizontal ou na vertical. Imita madeira." },
  { nome: "Modelo 1", tipo: "Parede 3D", foto: "catalogo/modelo-01.jpg", tam: "28,5 x 28,5 cm", pecas: "12,3", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 2", tipo: "Parede 3D", foto: "catalogo/modelo-02.jpg", tam: "28,5 x 29 cm", pecas: "14", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 3", tipo: "Parede 3D", foto: "catalogo/modelo-03.jpg", tam: "40 x 40 cm", pecas: "6,5", preco: "40,00", unidade: "m²", nota: "" },
  { nome: "Modelo 4", tipo: "Parede 3D", foto: "catalogo/modelo-04.jpg", tam: "35 x 53 cm", pecas: "5,4", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 5", tipo: "Parede 3D", foto: "catalogo/modelo-05.jpg", tam: "29 x 29 cm", pecas: "12", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 6", tipo: "Parede 3D", foto: "catalogo/modelo-06.jpg", tam: "29 x 29 cm", pecas: "12", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 7", tipo: "Parede 3D", foto: "catalogo/modelo-07.jpg", tam: "29,5 x 29,5 cm", pecas: "12", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 12", tipo: "Parede 3D", foto: "catalogo/modelo-12.jpg", tam: "23 x 35 cm", pecas: "15", preco: "42,00", unidade: "m²", nota: "" },
  { nome: "Modelo 13", tipo: "Parede 3D", foto: "catalogo/modelo-13.jpg", tam: "29 x 29 cm", pecas: "12", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 14", tipo: "Parede 3D", foto: "catalogo/modelo-14.jpg", tam: "50 x 50 cm", pecas: "4", preco: "45,00", unidade: "m²", nota: "" },
  { nome: "Modelo 15", tipo: "Parede 3D", foto: "catalogo/modelo-15.jpg", tam: "28 x 27,5 cm", pecas: "13", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 16", tipo: "Parede 3D", foto: "catalogo/modelo-16.jpg", tam: "40 x 40 cm", pecas: "6,25", preco: "40,00", unidade: "m²", nota: "" },
  { nome: "Modelo 17", tipo: "Parede 3D", foto: "catalogo/modelo-17.jpg", tam: "38 x 34 cm", pecas: "10,6", preco: "40,00", unidade: "m²", nota: "" },
  { nome: "Modelo 18", tipo: "Parede 3D", foto: "catalogo/modelo-18.jpg", tam: "48 x 45 cm", pecas: "4,6", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 19", tipo: "Parede 3D", foto: "catalogo/modelo-19.jpg", tam: "29,5 x 29,5 cm", pecas: "12", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 20", tipo: "Parede 3D", foto: "catalogo/modelo-20.jpg", tam: "28,5 x 28,5 cm", pecas: "12", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 21", tipo: "Parede 3D", foto: "catalogo/modelo-21.jpg", tam: "39,5 x 39 cm", pecas: "6,5", preco: "40,00", unidade: "m²", nota: "" },
  { nome: "Modelo 23", tipo: "Parede 3D", foto: "catalogo/modelo-23.jpg", tam: "39 x 39 cm", pecas: "6,6", preco: "36,00", unidade: "m²", nota: "Muita gente usa como cabeceira, parece a cabeceira capitonê." },
  { nome: "Modelo 24", tipo: "Parede 3D", foto: "catalogo/modelo-24.jpg", tam: "35 x 35 cm", pecas: "8,2", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 25", tipo: "Parede 3D", foto: "catalogo/modelo-25.jpg", tam: "35 x 35 cm", pecas: "8,2", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 26", tipo: "Parede 3D", foto: "catalogo/modelo-26.jpg", tam: "39,5 x 39,5 cm", pecas: "6,5", preco: "35,00", unidade: "m²", nota: "" },
  { nome: "Modelo 27", tipo: "Parede 3D", foto: "catalogo/modelo-27.jpg", tam: "50 x 50 cm", pecas: "4", preco: "45,00", unidade: "m²", nota: "" },
  { nome: "Modelo 28", tipo: "Parede 3D", foto: "catalogo/modelo-28.jpg", tam: "35 x 35 cm", pecas: "8,2", preco: "35,00", unidade: "m²", nota: "Dá para montar de duas formas diferentes." },
  { nome: "Modelo 29", tipo: "Parede 3D", foto: "catalogo/modelo-29.jpg", tam: "29,5 x 29 cm", pecas: "12", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 30", tipo: "Parede 3D", foto: "catalogo/modelo-30.jpg", tam: "29,5 x 29 cm", pecas: "12", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 31", tipo: "Parede 3D", foto: "catalogo/modelo-31.jpg", tam: "23 x 23 cm", pecas: "19", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 32", tipo: "Parede 3D", foto: "catalogo/modelo-32.jpg", tam: "48 x 25 cm", pecas: "8,3", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 33", tipo: "Parede 3D", foto: "catalogo/modelo-33.jpg", tam: "15,5 x 28,5 cm", pecas: "35", preco: "45,00", unidade: "m²", nota: "" },
  { nome: "Modelo 34", tipo: "Parede 3D", foto: "catalogo/modelo-34.jpg", tam: "52 x 19,5 cm", pecas: "13,1", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 35", tipo: "Parede 3D", foto: "catalogo/modelo-35.jpg", tam: "80 x 20 cm", pecas: "8", preco: "55,00", unidade: "m²", nota: "" },
  { nome: "Modelo 36", tipo: "Parede 3D", foto: "catalogo/modelo-36.jpg", tam: "28 x 28 cm", pecas: "13", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 37", tipo: "Parede 3D", foto: "catalogo/modelo-37.jpg", tam: "40 x 40 cm", pecas: "6,5", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 38", tipo: "Parede 3D", foto: "catalogo/modelo-38.jpg", tam: "29 x 29,5 cm", pecas: "12", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 39", tipo: "Parede 3D", foto: "catalogo/modelo-39.jpg", tam: "30 x 30 cm", pecas: "12", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 40", tipo: "Parede 3D", foto: "catalogo/modelo-40.jpg", tam: "40 x 40 cm", pecas: "6,25", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 41", tipo: "Parede 3D", foto: "catalogo/modelo-41.jpg", tam: "50 x 50 cm", pecas: "4", preco: "48,00", unidade: "m²", nota: "" },
  { nome: "Modelo 42", tipo: "Parede 3D", foto: "catalogo/modelo-42.jpg", tam: "35 x 35 cm", pecas: "8,2", preco: "36,00", unidade: "m²", nota: "Dá para montar de duas formas diferentes." },
  { nome: "Modelo 43", tipo: "Parede 3D", foto: "catalogo/modelo-43.jpg", tam: "34,5 x 34,5 cm", pecas: "8,4", preco: "36,00", unidade: "m²", nota: "O mesmo modelo, colocado em posições diferentes." },
  { nome: "Modelo 44", tipo: "Parede 3D", foto: "catalogo/modelo-44.jpg", tam: "29 x 29 cm", pecas: "12", preco: "36,00", unidade: "m²", nota: "O mesmo modelo, colocado em posições diferentes." },
  { nome: "Modelo 45", tipo: "Parede 3D", foto: "catalogo/modelo-45.jpg", tam: "44 x 29 cm", pecas: "7,8", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 46", tipo: "Parede 3D", foto: "catalogo/modelo-46.jpg", tam: "50 x 50 cm", pecas: "4", preco: "48,00", unidade: "m²", nota: "" },
  { nome: "Modelo 47", tipo: "Parede 3D", foto: "catalogo/modelo-47.jpg", tam: "48 x 75 cm", pecas: "2,8", preco: "45,00", unidade: "m²", nota: "" },
  { nome: "Modelo 48", tipo: "Parede 3D", foto: "catalogo/modelo-48.jpg", tam: "49 x 40 cm", pecas: "5,1", preco: "45,00", unidade: "m²", nota: "" },
  { nome: "Modelo 49", tipo: "Parede 3D", foto: "catalogo/modelo-49.jpg", tam: "49 x 49 cm", pecas: "4,2", preco: "45,00", unidade: "m²", nota: "" },
  { nome: "Modelo 50", tipo: "Parede 3D", foto: "catalogo/modelo-50.jpg", tam: "40 x 40 cm", pecas: "6,4", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 51", tipo: "Parede 3D", foto: "catalogo/modelo-51.jpg", tam: "29 x 29 cm", pecas: "12", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 52", tipo: "Parede 3D", foto: "catalogo/modelo-52.jpg", tam: "50 x 50 cm", pecas: "4", preco: "48,00", unidade: "m²", nota: "" },
  { nome: "Modelo 53", tipo: "Parede 3D", foto: "catalogo/modelo-53.jpg", tam: "49 x 50 cm", pecas: "4", preco: "45,00", unidade: "m²", nota: "" },
  { nome: "Modelo 54", tipo: "Parede 3D", foto: "catalogo/modelo-54.jpg", tam: "49 x 37,5 cm", pecas: "5,5", preco: "40,00", unidade: "m²", nota: "" },
  { nome: "Modelo 55", tipo: "Parede 3D", foto: "catalogo/modelo-55.jpg", tam: "34,5 x 34,5 cm", pecas: "8,4", preco: "42,00", unidade: "m²", nota: "" },
  { nome: "Modelo 57", tipo: "Parede 3D", foto: "catalogo/modelo-57.jpg", tam: "39 x 34 cm", pecas: "15,2", preco: "40,00", unidade: "m²", nota: "" },
  { nome: "Modelo 58", tipo: "Parede 3D", foto: "catalogo/modelo-58.jpg", tam: "40 x 35 cm", pecas: "14,5", preco: "40,00", unidade: "m²", nota: "" },
  { nome: "Modelo 59", tipo: "Parede 3D", foto: "catalogo/modelo-59.jpg", tam: "49 x 32 cm", pecas: "12", preco: "40,00", unidade: "m²", nota: "Também fica bonito com o desenho incompleto." },
  { nome: "Modelo 60", tipo: "Parede 3D", foto: "catalogo/modelo-60.jpg", tam: "29 x 26 cm", pecas: "18", preco: "40,00", unidade: "m²", nota: "" },
  { nome: "Modelo 63", tipo: "Parede 3D", foto: "catalogo/modelo-63.jpg", tam: "28 x 28 cm", pecas: "13", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 64", tipo: "Parede 3D", foto: "catalogo/modelo-64.jpg", tam: "33 x 30 cm", pecas: "12", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 65", tipo: "Parede 3D", foto: "catalogo/modelo-65.jpg", tam: "40 x 16 cm", pecas: "25,3", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 66", tipo: "Parede 3D", foto: "catalogo/modelo-66.jpg", tam: "50 x 50 cm", pecas: "4", preco: "45,00", unidade: "m²", nota: "Muita gente usa como cabeceira, parece a cabeceira capitonê." },
  { nome: "Modelo 67", tipo: "Parede 3D", foto: "catalogo/modelo-67.jpg", tam: "29 x 44 cm", pecas: "8", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 68", tipo: "Parede 3D", foto: "catalogo/modelo-68.jpg", tam: "39 x 55 cm", pecas: "5,1", preco: "48,00", unidade: "m²", nota: "" },
  { nome: "Modelo 69", tipo: "Parede 3D", foto: "catalogo/modelo-69.jpg", tam: "18,5 x 29 x 49 cm", pecas: "8,6", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 70", tipo: "Parede 3D", foto: "catalogo/modelo-70.jpg", tam: "30,5 x 44,5 cm", pecas: "7,4", preco: "35,00", unidade: "m²", nota: "" },
  { nome: "Modelo 71", tipo: "Tijolinho", foto: "catalogo/modelo-71.jpg", tam: "39 x 29,5 cm", pecas: "8,7", preco: "36,00", unidade: "m²", nota: "Tijolinhos grudados formando uma peça." },
  { nome: "Modelo 72", tipo: "Tijolinho", foto: "catalogo/modelo-72.jpg", tam: "6 x 19 cm", pecas: "95", preco: "45,00", unidade: "m²", nota: "Cada peça é um tijolinho solto." },
  { nome: "Modelo 73", tipo: "Tijolinho", foto: "catalogo/modelo-73.jpg", tam: "49 x 45 cm", pecas: "4,6", preco: "48,00", unidade: "m²", nota: "Tijolinhos grudados e maiores." },
  { nome: "Modelo 74", tipo: "Parede 3D", foto: "catalogo/modelo-74.jpg", tam: "30 x 29,5 cm", pecas: "12", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 75", tipo: "Parede 3D", foto: "catalogo/modelo-75.jpg", tam: "35 x 35 cm", pecas: "22", preco: "40,00", unidade: "m²", nota: "" },
  { nome: "Modelo 76", tipo: "Parede 3D", foto: "catalogo/modelo-76.jpg", tam: "19 x 19 x 38 cm", pecas: "21", preco: "48,00", unidade: "m²", nota: "Tem muitas formas de montar." },
  { nome: "Modelo 77", tipo: "Parede 3D", foto: "catalogo/modelo-77.jpg", tam: "39 x 39 cm", pecas: "6,6", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 78", tipo: "Parede 3D", foto: "catalogo/modelo-78.jpg", tam: "39 x 39 cm", pecas: "6,6", preco: "40,00", unidade: "m²", nota: "" },
  { nome: "Modelo 79", tipo: "Parede 3D", foto: "catalogo/modelo-79.jpg", tam: "39 x 39 cm", pecas: "6,6", preco: "40,00", unidade: "m²", nota: "" },
  { nome: "Modelo 80", tipo: "Parede 3D", foto: "catalogo/modelo-80.jpg", tam: "31 x 39,5 cm", pecas: "8,2", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 81", tipo: "Parede 3D", foto: "catalogo/modelo-81.jpg", tam: "40 x 40 cm", pecas: "6,25", preco: "40,00", unidade: "m²", nota: "" },
  { nome: "Modelo 82", tipo: "Parede 3D", foto: "catalogo/modelo-82.jpg", tam: "34 x 34 cm", pecas: "8,7", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 83", tipo: "Parede 3D", foto: "catalogo/modelo-83.jpg", tam: "30 x 30 cm", pecas: "12", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 84", tipo: "Parede 3D", foto: "catalogo/modelo-84.jpg", tam: "50 x 50 cm", pecas: "4", preco: "45,00", unidade: "m²", nota: "" },
  { nome: "Modelo 85", tipo: "Parede 3D", foto: "catalogo/modelo-85.jpg", tam: "39,5 x 40 cm", pecas: "6,4", preco: "36,00", unidade: "m²", nota: "" },
  { nome: "Modelo 86", tipo: "Parede 3D", foto: "catalogo/modelo-86.jpg", tam: "30 x 44 cm", pecas: "7,6", preco: "40,00", unidade: "m²", nota: "" },
  { nome: "Modelo 87", tipo: "Parede 3D", foto: "catalogo/modelo-87.jpg", tam: "24 x 48 x 21,5 cm", pecas: "13", preco: "45,00", unidade: "m²", nota: "" },
  { nome: "Modelo 88", tipo: "Parede 3D", foto: "catalogo/modelo-88.jpg", tam: "40 x 40 cm", pecas: "6,5", preco: "40,00", unidade: "m²", nota: "" }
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
