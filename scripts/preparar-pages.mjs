// Ajusta o resultado do build para o GitHub Pages, sem tocar no código do site.
// Uso: node scripts/preparar-pages.mjs <pasta> [base]
import { copyFileSync, existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [pasta, baseBruta = ''] = process.argv.slice(2);
const base = baseBruta.replace(/\/+$/, '');

// Endereço desconhecido: o Pages entrega 404.html, e o site leva a pessoa a /links.
copyFileSync(join(pasta, 'index.csr.html'), join(pasta, '404.html'));

// /links.html ao lado de /links/ faz /links abrir sem redirecionar para /links/.
for (const item of readdirSync(pasta, { withFileTypes: true })) {
  const pagina = join(pasta, item.name, 'index.html');
  if (item.isDirectory() && existsSync(pagina)) copyFileSync(pagina, join(pasta, `${item.name}.html`));
}

// Só no endereço de teste (site em subpasta): corrige os caminhos que partem da
// raiz e pede ao Google para não indexar. No domínio próprio, nada disso roda.
if (base) {
  const arquivos = readdirSync(pasta, { recursive: true }).filter((a) => /\.(html|js|css)$/.test(a));
  for (const arquivo of arquivos) {
    const caminho = join(pasta, arquivo);
    let texto = readFileSync(caminho, 'utf8')
      .replace(/(?:\.\/)?(?:\.\.\/)+assets\//g, `${base}/assets/`)
      .replace(/(["'`(=])\/(assets\/|favico\.ico|(?:livro|gestao-de-tarefas)(?=["'`]))/g, `$1${base}/$2`);
    if (arquivo.endsWith('.html')) {
      texto = texto
        .replace(/<meta name="robots"[^>]*>/g, '')
        .replace('</head>', '<meta name="robots" content="noindex"></head>');
    }
    writeFileSync(caminho, texto);
  }
}
