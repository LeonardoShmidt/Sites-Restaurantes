/* ==========================================================
   CONFIG DO RESTAURANTE — edite só este arquivo para adaptar
   o site a um novo cliente. Cores ficam em styles.css (:root).
   ========================================================== */
window.SITE = {
  nome: "Alecrim",
  subtitulo: "bistrô de bairro",
  frase: "Cozinha de mercado, vinho em taça e uma mesa que ninguém tem pressa de levantar.",
  whatsapp: "5511999999999", // DDI + DDD + número, só dígitos
  whatsappMsg: "Olá! Gostaria de reservar uma mesa no Alecrim.",
  instagram: "alecrim.bistro",
  telefone: "(11) 99999-9999",
  endereco: "Rua das Laranjeiras, 214 — Centro",
  cidade: "Sua Cidade, SP",
  mapsQuery: "Praça da Sé, São Paulo",
  horarios: [
    ["Terça a quinta", "12h–15h · 19h–23h", [2, 3, 4]],
    ["Sexta e sábado", "12h–16h · 19h–00h", [5, 6]],
    ["Domingo", "12h–17h", [0]],
    ["Segunda", "Fechado", [1]]
  ],
  hero: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=2000&q=80",
  historia: {
    titulo: "Uma cozinha pequena, aberta para a rua.",
    texto: [
      "O Alecrim nasceu em 2016 numa esquina que já foi padaria. Mantivemos o balcão de mármore, o forno a lenha e o hábito de cumprimentar quem passa.",
      "O cardápio muda com a feira de sábado. O que chega bonito vira prato; o que não chega, espera a próxima estação."
    ],
    foto: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=1400&q=80",
    assinatura: "Chef Marina Duarte"
  },
  ambiente: [
    { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&q=80", legenda: "Salão principal, 42 lugares" },
    { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=80", legenda: "Balcão de mármore" },
    { src: "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=1200&q=80", legenda: "Adega com 80 rótulos" },
    { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1400&q=80", legenda: "Varanda para a rua" },
    { src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1200&q=80", legenda: "Cozinha aberta" }
  ],
  cardapio: {
    "Para começar": [
      ["Pão de fermentação natural", "manteiga de garrafa e flor de sal", "24"],
      ["Burrata da casa", "tomates assados, pesto de alecrim", "58"],
      ["Croquetes de costela", "maionese de alho negro", "42"],
      ["Carpaccio de abobrinha", "limão-siciliano, amêndoas, parmesão", "39"]
    ],
    "Pratos": [
      ["Risoto de cogumelos", "shiitake, shimeji e manteiga noisette", "86"],
      ["Peixe do dia na brasa", "purê de mandioquinha, beurre blanc", "98"],
      ["Bochecha braseada", "polenta mole e redução de vinho tinto", "92"],
      ["Nhoque de batata-doce", "sálvia, castanhas, queijo canastra", "74"]
    ],
    "Sobremesas": [
      ["Pudim de doce de leite", "calda de café", "32"],
      ["Torta basca", "frutas vermelhas", "36"],
      ["Sorvete de queijo", "goiabada cascão quente", "29"]
    ],
    "Vinhos & drinks": [
      ["Taça do dia", "branco, rosé ou tinto — pergunte ao salão", "34"],
      ["Negroni de alecrim", "gin, vermute, campari defumado", "42"],
      ["Garrafa da casa", "tinto argentino, malbec", "149"]
    ]
  },
  servicos: [
    ["Almoço executivo", "Entrada, prato e café de terça a sexta, servido em até 40 minutos."],
    ["Eventos privados", "Salão fechado para até 42 pessoas, com menu montado junto com a chef."],
    ["Harmonização", "Sequência de cinco tempos com vinhos escolhidos pela sommelière."],
    ["Pet friendly", "A varanda recebe cachorros, com água fresca e petisco da casa."],
    ["Delivery e retirada", "Pratos selecionados pelo iFood ou retirados no balcão."],
    ["Acessibilidade", "Entrada sem degraus, banheiro adaptado e cardápio em braille."]
  ]
};
