/* Alecrim Gastronomia — Jaguariúna/SP
   Fontes: perfil do Google, Instagram @alecrimjaguariuna e cardápio digital (dez/2026).
   Fotos: públicas do perfil do Google Maps. Confirmar com o dono o uso e trocar pelas oficiais se ele tiver. */
window.SITE = {
  tema: {
    bg: "#0F2219", bg2: "#173226", texto: "#EEF2E4",
    papel: "#163024", papelTexto: "#EEF2E4",
    acento: "#E3ECCB", acentoHover: "#F1F6E2", acentoTexto: "#0F2219", detalhe: "#E8957A",
    display: "Young Serif", displayPeso: 400, corpo: "DM Sans",
    fontes: "family=Young+Serif&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600",
    tracking: "-0.03em", caixaAlta: false
  },
  // Fotos do ambiente que ficam atrás da página, sob um véu verde, trocando conforme a rolagem
  fundoAmbiente: ["fotos/arvores.jpg", "fotos/jardim-entardecer.jpg", "fotos/salao-tronco.jpg", "fotos/area-externa.jpg", "fotos/buda-ig.jpg"],
  nome: "Alecrim",
  subtitulo: "almoço debaixo das árvores em Jaguariúna",
  frase: "Almoço debaixo das árvores, todos os dias. Buffet caprichado, cozinha japonesa feita na hora e espaço kids para a família inteira.",
  whatsapp: "5519994383351",
  whatsappMsg: "Olá! Vi o site do Alecrim e gostaria de mais informações.",
  instagram: "alecrimjaguariuna",
  telefone: "(19) 99438-3351",
  endereco: "R. Maria Ângela, 341 — Berlim",
  cidade: "Jaguariúna, SP",
  mapsQuery: "Alecrim Gastronomia, R. Maria Ângela, 341, Jaguariúna",
  preco: "R$ 40–60 por pessoa",
  avaliacao: { nota: "4,4", total: "1.102 avaliações no Google, 657 delas com 5 estrelas", frases: [
    { texto: "Uma grata surpresa num ambiente pra lá de acolhedor e delicioso! No meio de árvores frondosas e de um espaço muito grande e gostoso, passamos uma tarde deliciosa!", autor: "Marco Silvestrini", contexto: "5 estrelas no Google" },
    { texto: "Sempre sonhei com uma celebração mais intimista, familiar, em um ambiente acolhedor, cercado de verde e ao ar livre… e foi exatamente assim que aconteceu.", autor: "Cliente que celebrou o casamento no Alecrim", contexto: "5 estrelas no Google" },
    { texto: "Restaurante com ambiente muito agradável, bonito, aconchegante, limpo e organizado. Funcionários atenciosos.", autor: "Solange Maiol", contexto: "Local Guide, 5 estrelas no Google" },
    { texto: "Lugar lindo, a comida também é maravilhosa, fizemos o evento do outubro rosa lá. A equipe é excelente.", autor: "Desirée", contexto: "5 estrelas no Google" }
  ]},
  horarios: [
    ["Segunda a sexta", "11h–14h30", [1, 2, 3, 4, 5]],
    ["Sábados, domingos e feriados", "11h–15h", [0, 6]]
  ],
  hero: "fotos/salao-arvores.jpg",
  heroAlt: "Salão ao ar livre do Alecrim, com mesas sob a cobertura e árvores ao redor",
  historia: {
    titulo: "Um restaurante construído em volta das árvores.",
    texto: [
      "No Alecrim, as árvores chegaram primeiro. O salão foi erguido em volta delas: tem tronco atravessando a entrada, sombra sobre as mesas e um jardim com Budas de pedra entre as plantas.",
      "O buffet muda todo dia, com o trivial bem-feito, saladas, grelhados, mesa quente com caldos e sobremesas. Ao lado, a cozinha japonesa monta sushis, temakis, pokes e barcas na hora. Fica no Berlim, perto do centro, com vagas na rua e em frente, no Best Center."
    ],
    foto: "fotos/arvore-entrada.jpg",
    fotoAlt: "Tronco de árvore atravessando a entrada do restaurante",
    assinatura: "Sabor & conforto"
  },
  ambiente: [
    { src: "fotos/jardim-entardecer.jpg", legenda: "Mesas sob as árvores" },
    { src: "fotos/buffet-saladas.jpg", legenda: "O buffet" },
    { src: "fotos/espaco-kids.jpg", legenda: "Espaço kids" },
    { src: "fotos/area-externa.jpg", legenda: "Área externa" },
    { src: "fotos/salao-tronco.jpg", legenda: "O salão em volta das árvores" },
    { src: "fotos/jardim-buda.jpg", legenda: "O jardim" }
  ],
  pratosTitulo: "Da cozinha",
  pratos: [
    { src: "fotos/costela.jpg", nome: "Costela dos Deuses", desc: "Macia, suculenta e temperada na medida. Estrela do almoço de sábado." },
    { src: "fotos/sashimi-salmao.jpg", nome: "Sashimi de salmão", desc: "Cortes generosos de salmão fresco." },
    { src: "fotos/sushi.jpg", nome: "Uramaki de salmão", desc: "Montado na hora pelo sushiman." },
    { src: "fotos/tartare.jpg", nome: "Temaki", desc: "Cone crocante de alga com salmão e gergelim." },
    { src: "fotos/buffet-quente.jpg", nome: "Buffet do dia", desc: "Massas, grelhados e o trivial bem-feito, sempre quentes." },
    { src: "fotos/buffet-saladas.jpg", nome: "Saladas e frios", desc: "Uma bancada inteira de folhas, legumes e entradas." },
    { src: "fotos/torta-frutas.jpg", nome: "Torta de frutas vermelhas", desc: "Morango, mirtilo e amora sobre creme." },
    { src: "fotos/drink.jpg", nome: "Drinks da casa", desc: "Para acompanhar o almoço sem pressa." }
  ],
  cardapio: {
    "Buffet": [
      ["Self-service completo", "trivial apurado, grelhados, massas e saladas, todos os dias"],
      ["Churrasco especial", "nos dias de churrasco"],
      ["Mesa quente com caldos", "nos dias frios"],
      ["Sobremesas", "petit gâteau e doces da casa"]
    ],
    "Japonês": [
      ["Combinado salmão", "seleção de peças do sushiman"],
      ["Barca do rodízio", "para dividir na mesa"],
      ["Temaki", "salmão, hot roll ou kani"],
      ["Poke", "atum ou salmão, manga, arroz e vegetais frescos"]
    ],
    "Entradas": [
      ["Ceviche de salmão", "cítrico e fresco"],
      ["Carpaccio de salmão", "fatias finas com molho cítrico e shoyu"],
      ["Sunomono de kani", "pepino agridoce"],
      ["Burrata", "tomates e azeite"]
    ]
  },
  notaCardapio: "Também temos marmitas e porções individuais para pedir online. Consulte os preços pelo WhatsApp.",
  servicos: [
    ["Ao ar livre", "Mesas na sombra das árvores, com ventilação natural o ano inteiro."],
    ["Espaço kids", "Área para as crianças enquanto a família almoça com calma."],
    ["Pet friendly", "Seu cachorro é bem-vindo nas áreas externas."],
    ["Eventos sociais e corporativos", "Buffet completo, com mesa quente e cozinha japonesa, no restaurante ou no seu evento."],
    ["Marmitas", "Pedidos online no horário de funcionamento."]
  ]
};
