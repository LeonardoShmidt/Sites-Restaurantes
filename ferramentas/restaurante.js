/*
  Gerencia as pastas de cada restaurante a partir do molde em /base.

  node ferramentas/restaurante.js novo <nome-da-pasta>
      cria restaurantes/<nome>/ com o molde, um config.js de exemplo e a pasta fotos/

  node ferramentas/restaurante.js sincronizar
      copia index.html, styles.css e main.js de /base para todas as pastas de restaurante
      (use depois de melhorar o molde; o config.js e as fotos de cada um não são tocados)
      e atualiza a página inicial (index.html da raiz) com a lista de restaurantes

  node ferramentas/restaurante.js liberar <nome-da-pasta>
      quando o restaurante aprovar: deixa o site dele aparecer no Google
      (por padrão todo site novo vem com "noindex", para não ser achado enquanto é proposta)
*/
const fs = require("fs");
const path = require("path");

const raiz = path.join(__dirname, "..");
const base = path.join(raiz, "base");
const pastaRest = path.join(raiz, "restaurantes");
const arquivosMolde = ["index.html", "styles.css", "main.js"];

const copiarMolde = (destino) =>
  arquivosMolde.forEach((f) => fs.copyFileSync(path.join(base, f), path.join(destino, f)));

/* Página inicial da raiz: lista os restaurantes com link para cada pasta.
   Lê nome, cidade e cor de fundo do config.js de cada um. */
function gerarIndice(nomes) {
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const itens = nomes.map((n) => {
    const cfg = fs.readFileSync(path.join(pastaRest, n, "config.js"), "utf8");
    const pega = (re, padrao) => (cfg.match(re) || [, padrao])[1];
    const nome = pega(/\bnome:\s*"([^"]+)"/, n);
    const cidade = pega(/\bcidade:\s*"([^"]+)"/, "");
    const cor = pega(/\bbg:\s*"(#[0-9A-Fa-f]{3,8})"/, "#1f2a22");
    const hero = pega(/\bhero:\s*"([^"]+)"/, "");
    const capa = hero && !/^https?:/.test(hero) ? `restaurantes/${n}/${hero}` : hero;
    return `    <a class="card" href="restaurantes/${n}/" style="--cor:${cor}">
      ${capa ? `<img src="${esc(capa)}" alt="" loading="lazy">` : ""}
      <span class="nome">${esc(nome)}</span>
      <span class="cidade">${esc(cidade)}</span>
    </a>`;
  }).join("\n");
  const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Sites de restaurantes</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Young+Serif&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet">
<style>
  /* Gerado por ferramentas/restaurante.js — não edite à mão */
  *{box-sizing:border-box}
  body{margin:0;background:#111613;color:#EEF2E4;font:16px/1.5 "DM Sans",system-ui,sans-serif;padding:clamp(32px,6vw,80px) clamp(16px,4vw,56px)}
  h1{font:400 clamp(2.2rem,5vw,3.4rem)/1.05 "Young Serif",Georgia,serif;margin:0 0 8px}
  p{margin:0 0 40px;opacity:.7;max-width:52ch}
  .grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:16px}
  .card{position:relative;display:flex;flex-direction:column;justify-content:end;min-height:340px;padding:20px;border-radius:6px;overflow:hidden;color:#fff;text-decoration:none;background:var(--cor)}
  .card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.55;transition:opacity .3s,scale .6s}
  .card::after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 40%,rgba(0,0,0,.7))}
  .card:hover img{opacity:.75;scale:1.03}
  .card:focus-visible{outline:2px solid #EEF2E4;outline-offset:3px}
  .nome,.cidade{position:relative;z-index:1}
  .nome{font:400 1.9rem/1.1 "Young Serif",Georgia,serif}
  .cidade{opacity:.8;font-size:.95rem}
</style>
</head>
<body>
  <h1>Sites de restaurantes</h1>
  <p>Escolha um restaurante para abrir o site.</p>
  <div class="grade">
${itens}
  </div>
</body>
</html>
`;
  fs.writeFileSync(path.join(raiz, "index.html"), html);
}

/* Remove o bloqueio de buscadores do index.html de uma pasta aprovada */
function tirarNoindex(destino) {
  const f = path.join(destino, "index.html");
  const h = fs.readFileSync(f, "utf8").replace(/<!-- Enquanto o site é só proposta[\s\S]*?<meta name="robots" content="noindex, nofollow">\n?/, "");
  fs.writeFileSync(f, h);
}

const [cmd, nome] = process.argv.slice(2);

if (cmd === "novo") {
  if (!nome || !/^[a-z0-9-]+$/.test(nome)) {
    console.error("Informe o nome da pasta só com letras minúsculas, números e hífens. Ex.: villa-maria");
    process.exit(1);
  }
  const destino = path.join(pastaRest, nome);
  if (fs.existsSync(destino)) {
    console.error(`A pasta restaurantes/${nome} já existe. Para atualizar o molde dela, use "sincronizar".`);
    process.exit(1);
  }
  fs.mkdirSync(path.join(destino, "fotos"), { recursive: true });
  copiarMolde(destino);
  fs.copyFileSync(path.join(base, "config.exemplo.js"), path.join(destino, "config.js"));
  console.log(`Criada restaurantes/${nome}/. Edite o config.js e coloque as fotos em fotos/.`);
} else if (cmd === "sincronizar") {
  const pastas = fs.readdirSync(pastaRest, { withFileTypes: true }).filter((d) => d.isDirectory());
  pastas.forEach((d) => {
    const destino = path.join(pastaRest, d.name);
    const liberado = fs.existsSync(path.join(destino, ".liberado"));
    copiarMolde(destino);
    if (liberado) tirarNoindex(destino);
  });
  gerarIndice(pastas.map((d) => d.name));
  console.log(`Molde atualizado em: ${pastas.map((d) => d.name).join(", ")}`);
  console.log("Página inicial (index.html da raiz) atualizada com a lista de restaurantes.");
} else if (cmd === "liberar") {
  const destino = path.join(pastaRest, nome || "");
  if (!nome || !fs.existsSync(destino)) {
    console.error("Informe uma pasta que exista em restaurantes/. Ex.: node ferramentas/restaurante.js liberar alecrim");
    process.exit(1);
  }
  fs.writeFileSync(path.join(destino, ".liberado"), "Site aprovado pelo restaurante: pode aparecer no Google.\n");
  tirarNoindex(destino);
  console.log(`restaurantes/${nome} agora pode aparecer no Google.`);
} else {
  console.log('Uso: node ferramentas/restaurante.js novo <nome>  |  node ferramentas/restaurante.js sincronizar');
}
