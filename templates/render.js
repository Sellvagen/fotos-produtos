// Uso: node render.js posts.json
// Cada post no JSON: { "template": "balao|passo|detalhes", "out": "nome.png", ...campos }
// Campos viram {{campo}} dentro do HTML do template. Imagens: caminho relativo a esta pasta.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const dir = __dirname;
const posts = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const outDir = path.join(dir, 'out');
fs.mkdirSync(outDir, { recursive: true });

(async () => {
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const p of posts) {
    let html = fs.readFileSync(path.join(dir, p.template + '.html'), 'utf8');
    html = html.replace(/<!--if:(\w+)-->([\s\S]*?)<!--\/if-->/g, (m, k, inner) => (p[k] ? inner : ''));
    html = html.replace(/\{\{(\w+)\}\}/g, (m, k) => (p[k] !== undefined ? p[k] : ''));
    const tmp = path.join(dir, '_render_' + p.template + '.html');
    fs.writeFileSync(tmp, html);
    await page.goto('file://' + tmp, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(outDir, p.out), clip: { x: 0, y: 0, width: 1080, height: 1350 } });
    fs.unlinkSync(tmp);
    console.log('ok', p.out);
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
