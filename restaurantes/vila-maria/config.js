/* Villa Maria Bar & Grill — Jaguariúna/SP
   Fontes: prints do Instagram @villamariabaregrill, resumo do cardápio de delivery (bsfood)
   informações passadas pelo cliente e cardápio digital oficial com preços (Cardapio_Villa_Maria_Bar_e_Grill.docx, dez/2026).
   Fotos: recortadas dos prints do Instagram, em baixa resolução. Trocar pelas originais.
   Tudo que estiver escrito "PENDENTE" precisa ser confirmado com a casa antes de publicar. */
window.SITE = {
  tema: {
    bg: "#16120F", bg2: "#241B15", texto: "#F3E9DA",
    papel: "#2C211A", papelTexto: "#F3E9DA",
    acento: "#E8A33D", acentoHover: "#F2B95B", acentoTexto: "#16120F", detalhe: "#D2452B",
    display: "Alfa Slab One", displayPeso: 400, corpo: "Barlow",
    rotulo: "Barlow Condensed", rotuloCaixaAlta: true, rotuloTamanho: 1.2, raio: "4px",
    fontes: "family=Alfa+Slab+One&family=Barlow:wght@400;500;600&family=Barlow+Condensed:wght@500;600",
    tracking: "-0.01em", caixaAlta: true
  },
  fundoAmbiente: ["fotos/tirando-chopp.jpg", "fotos/area-externa.jpg", "fotos/entrada.jpg"],
  nome: "Villa Maria",
  nomeEmLinhas: true,
  subtitulo: "bar & grill em Jaguariúna",
  frase: "Chopp gelado, drink bem feito, cerveja do jeito certo. Só falta você.",
  whatsapp: "5519989267357",
  whatsappMsg: "Olá! Vi o site do Villa Maria e quero fazer um pedido.",
  instagram: "villamariabaregrill",
  ifood: "https://www.ifood.com.br/delivery/jaguariuna-sp/villa-maria-bar-e-grill-chacara-primavera/",
  telefone: "(19) 98926-7357",
  endereco: "Av. Emílio Marconato, 653",
  cidade: "Jaguariúna, SP · CEP 13916-140",
  mapsQuery: "Avenida Emílio Marconato, 653, Jaguariúna - SP, 13916-140",
  textos: {
    pular: "Pular para o cardápio",
    navCasa: "A casa",
    navAmbiente: "O lugar",
    navVisite: "Onde fica",
    botaoNav: "Pedir",
    botaoWa: "Pedir pelo WhatsApp",
    tituloAmbiente: "O lugar",
    tituloServicos: "Pra ficar ou pra levar",
    tituloVisite: "Chega aí"
  },
  // Fonte: Instagram (Almoço: Ter a Sex 11h às 15h · Noite: Qua a Sáb 16h às 00h). Domingo veio das informações do cliente.
  horarios: [
    ["Terça", "11h–15h", [2]],
    ["Quarta a sexta", "11h–15h · 16h–00h", [3, 4, 5]],
    ["Sábado", "16h–00h", [6]],
    ["Domingo", "11h–16h", [0]],
    ["Segunda", "Fechado", [1]]
  ],
  hero: "fotos/area-externa.jpg",
  heroAlt: "Área externa do Villa Maria, com mesas de madeira sob guarda-sóis e árvores",
  historia: {
    titulo: "O sabor da costela que Jaguariúna conhece.",
    texto: [
      "Comida de boteco, chopp na torre e carne na chapa. O Villa Maria fica na Avenida Emílio Marconato, em Jaguariúna, com mesa na área externa, debaixo dos guarda-sóis e das árvores, e balcão com chopp tirado na hora.",
      "Da cozinha saem a costela defumada na lenha de laranjeira, picanha Angus, torresmo de rolo, os pratos da Vovó Ivone e da Vovó Nirda e porções pra dividir. Pra comer em casa, o pedido é pelo WhatsApp ou pelo iFood."
    ],
    foto: "fotos/placa.jpg",
    fotoAlt: "Placa de madeira entalhada com o nome Villa Maria Bar & Grill",
    assinatura: "Bar & Grill"
  },
  pratosTitulo: "Na chapa",
  pratos: [
    { src: "fotos/torresmo.jpg", nome: "Torresmo de Rolo", desc: "Crocante, com o molho da casa." },
    { src: "fotos/costela-mandioca.jpg", nome: "Carne na tábua", desc: "Com mandioca frita, vinagrete e farofa." },
    { src: "fotos/chapa-fritas.jpg", nome: "Na chapa de ferro", desc: "Carne com alho dourado por cima e batata frita." },
    { src: "fotos/tirando-chopp.jpg", nome: "Chopp na torre", desc: "Tirado na hora, na caneca gelada." }
  ],
  cardapio: {
    "À la carte": [
      ["Picanha Angus no Alho", "arroz, feijão, farofa de bacon no alho-poró, batata ou mandioca frita e salada", "R$ 84"],
      ["Bife Ancho com Bacon", "arroz, feijão, farofa de bacon no alho-poró, mandioca ou batata frita e salada", "R$ 76"],
      ["Costela Bovina Defumada na Lenha de Laranjeira", "arroz, feijão, vinagrete, farofa de bacon com alho-poró, mandioca ou batata frita e salada", "R$ 74"],
      ["Torresmo de Rolo", "arroz, feijão, ovo, couve, banana frita e salada", "R$ 68"],
      ["Parmegiana de Filé Mignon", "arroz, batata ou mandioca frita e salada", "R$ 68"],
      ["Baião de Dois", "prato tradicional à la carte", "R$ 68"],
      ["Costelinha de Porco ao Molho Barbecue", "arroz, feijão, batata e salada", "R$ 67"],
      ["Filé de Tilápia Grelhada na Manteiga", "arroz, feijão, batata ou mandioca frita, farofa de bacon no alho-poró e salada", "R$ 66"],
      ["Parmegiana de Tilápia", "arroz, batata ou mandioca frita e salada", "R$ 66"],
      ["Canelonni da Vovó Ivone", "presunto e queijo. Arroz branco e salada da casa", "R$ 64"],
      ["Nhoque da Vovó Nirda", "catupiry e alho-poró. Arroz branco e salada da casa", "R$ 64"],
      ["Sacotinni do Villa", "calabresa e mussarela. Arroz branco e salada da casa", "R$ 64"],
      ["Parmegiana de Filé de Frango", "arroz, batata ou mandioca frita e salada", "R$ 59"]
    ],
    "Porções": [
      ["Picanha do Chef", "com pão francês", "R$ 120"],
      ["Costelão Defumado na Lenha de Laranjeira", "com mandioca cozida na manteiga de garrafa", "R$ 74"],
      ["Isca de Tilápia", "com molho de alho", "R$ 69"],
      ["Torresmo de Rolo", "duas unidades", "R$ 68"],
      ["Mineirinho do Villa", "pão de queijo recheado de costela defumada e requeijão, com vinagrete da casa", "R$ 68"],
      ["Bolinho de Costela Defumada", "com molho da casa", "R$ 66"],
      ["Pastel", "sabores do dia, consulte as opções", "R$ 66"],
      ["Costelinha de Porco ao Molho Barbecue", "com batata ou mandioca frita", "R$ 62"],
      ["Batata Frita com Queijo e Bacon", "com molho de alho", "R$ 59"],
      ["Bolinho de Feijoada", "com molho de pimenta do Villa", "R$ 58"],
      ["Mandioca Frita", "com molho da casa", "R$ 54"],
      ["Bolinho de Palmito", "vegano, com molho de alho", "R$ 52"],
      ["Pimenta Dedo-de-Moça Recheada", "calabresa com gorgonzola ou carne seca com requeijão, com molho da casa", "R$ 48"],
      ["Dadinho de Berinjela", "vegano, com molho de alho", "R$ 48"]
    ],
    // P = marmitex pequena, M = média
    "Marmitex": [
      ["Picanha Angus", "normal ou no alho. Arroz, feijão, farofa de bacon no alho-poró e mandioca ou batata frita", "M R$ 39"],
      ["Isca de Picanha", "arroz, feijão, farofa de bacon no alho-poró e mandioca ou batata frita", "M R$ 36"],
      ["Bife Ancho com Bacon", "arroz, feijão, farofa de bacon no alho-poró e mandioca ou batata frita", "M R$ 35"],
      ["Costela Bovina Defumada", "arroz, feijão, farofa de bacon no alho-poró e mandioca ou batata frita", "M R$ 35"],
      ["Filé de Costela Angus no Alho", "arroz, feijão, farofa de bacon no alho-poró e mandioca ou batata frita", "M R$ 33"],
      ["Alcatra Acebolada", "arroz, feijão, farofa de bacon e alho-poró e batata ou mandioca", "M R$ 32"],
      ["Bife a Cavalo Angus Acebolado", "arroz, feijão, ovo, cebola, farofa de bacon no alho-poró e mandioca ou batata frita", "M R$ 29"],
      ["Calabresa Acebolada", "arroz, feijão, farofa de alho-poró e bacon e mandioca", "M R$ 26"],
      ["Parmegiana de Filé Mignon", "arroz, feijão e mandioca ou batata frita", "P R$ 30\nM R$ 32"],
      ["Parmegiana de Tilápia", "arroz, feijão e mandioca ou batata frita", "P R$ 30\nM R$ 32"],
      ["Filé de Tilápia à Milanesa", "arroz, feijão, legumes salteados, farofa de bacon no alho-poró e mandioca ou batata frita", "P R$ 28\nM R$ 30"],
      ["Filé de Tilápia Grelhada na Manteiga", "arroz, feijão, legumes salteados e farofa de bacon no alho-poró", "M R$ 30"],
      ["Parmegiana de Frango", "arroz, feijão e mandioca ou batata frita", "P R$ 27\nM R$ 29"],
      ["Filé de Frango à Milanesa", "arroz, feijão, legumes, farofa e mandioca (na pequena, batata ou mandioca)", "P R$ 25\nM R$ 27"],
      ["Filé de Frango Grelhado", "arroz, feijão, legumes salteados e farofa de bacon no alho-poró", "P R$ 25\nM R$ 27"]
    ],
    "Especiais e fitness": [
      ["Torresmo de Rolo", "marmitex média. Arroz, feijão, couve e banana frita", "R$ 35"],
      ["Costelinha Suína com Molho Barbecue", "marmitex média. Arroz, feijão e mandioca ou batata frita", "R$ 30"],
      ["Leitoa à Pururuca", "marmitex média. Arroz, feijão, farofa de bacon com alho-poró e mandioca frita", "R$ 22"],
      ["Fitness: Tilápia Grelhada na Manteiga", "arroz, legumes salteados e salada da casa", "R$ 30"],
      ["Fitness: Filé de Frango Grelhado à Parmegiana", "molho natural de tomate, arroz, legumes salteados e salada da casa", "R$ 28"],
      ["Salada da Casa", "alface, tomate e cebola", "R$ 10"]
    ],
    "Sobremesas": [
      ["Cheesecake de Frutas Vermelhas", "fatia", "R$ 29"],
      ["Pudim do Villa", "porção individual", "R$ 28"],
      ["Torta Holandesa", "fatia", "R$ 26"],
      ["Stikadinho ou Sonho de Valsa", "unidade", "R$ 5"],
      ["Bis", "consulte os sabores", "R$ 5"],
      ["Trident", "consulte os sabores", "R$ 4"]
    ],
    "Bebidas": [
      ["Chopp", "na torre tem Heineken, Brahma e Antarctica"],
      ["Drinks", "drink bem feito, pra acompanhar o chopp"],
      ["Cerveja Brahma", "lata 350 ml", "R$ 6"],
      ["Cerveja Budweiser Long Neck", "normal ou zero, 330 ml", "R$ 14"],
      ["Cerveja Corona Long Neck", "330 ml", "R$ 16"],
      ["Cerveja Stella Artois Sem Glúten Long Neck", "330 ml", "R$ 16"],
      ["Suco Natural de Laranja", "copo ou garrafa", "R$ 16"],
      ["Água sem gás ou com gás", "garrafa 500 ml", "R$ 8"],
      ["Refrigerante lata", "350 ml: Guaraná, Guaraná Zero, Sprite, Fanta Uva, Fanta Laranja, Tônica", "R$ 9"],
      ["H2OH! Limão ou Limoneto", "garrafa 500 ml", "R$ 10"],
      ["Refrigerante 2 litros", "Soda ou Sukita", "R$ 15"],
      ["Guaraná 2 litros", "", "R$ 17"]
    ]
  },
  notaCardapio: "Valores do cardápio digital oficial, sujeitos a alteração nos apps de entrega. Pedidos pelo WhatsApp e pelo iFood.",
  servicos: [
    ["Mesa na área externa", "Pra ficar: mesa ao ar livre, debaixo dos guarda-sóis e das árvores."],
    ["Pedido pelo WhatsApp", "Fala direto com a casa no (19) 98926-7357."],
    ["iFood", "O pedido também sai pelo app do iFood."],
    ["Marmitex", "Pequena, média, fitness, especialidades da casa e salada, de R$ 10 a R$ 39."]
  ],
  ambiente: [
    { src: "fotos/area-externa.jpg", legenda: "Área externa" },
    { src: "fotos/entrada.jpg", legenda: "A entrada" },
    { src: "fotos/chopp-torneiras.jpg", legenda: "A torre de chopp" },
    { src: "fotos/placa.jpg", legenda: "A placa" }
  ]
};
