import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const { render, routes, domain, canonicalUrl, pageStructuredData } = await import(pathToFileURL(join(process.cwd(), '.server', 'entry-server.js')).href);
if (!domain.startsWith('https://')) throw new Error('Configurează domeniul HTTPS înainte de generarea paginilor SEO.');
const template = await readFile(join('dist', 'index.html'), 'utf8');
const escape = text => String(text).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const jsonForScript = value => JSON.stringify(value).replaceAll('<', '\\u003c');
for (const route of routes) {
  const html = render(route.path);
  const canonical = canonicalUrl(route.path);
  const schema = pageStructuredData(route.path);
  const schemaTag = schema.length ? `<script type="application/ld+json" id="page-schema">${jsonForScript(schema.length === 1 ? schema[0] : schema)}</script>` : '';
  const output = template
    .replace(/<title>.*?<\/title>/, `<title>${escape(route.title)} | Kartel GSM</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escape(route.description)}" />`)
    .replace('</head>', `<meta name="robots" content="index,follow" /><meta property="og:title" content="${escape(route.title)} | Kartel GSM" /><meta property="og:description" content="${escape(route.description)}" /><meta property="og:type" content="website" /><meta property="og:url" content="${escape(canonical)}" /><link rel="canonical" href="${escape(canonical)}" />${schemaTag}</head>`)
    .replace('<div id="root"></div>', `<div id="root" data-route="${escape(route.path)}">${html}</div>`);
  if (route.path === '/') await writeFile(join('dist', 'index.html'), output);
  else {
    const flat = join('dist', route.path.slice(1) + '.html');
    const nested = join('dist', route.path.slice(1), 'index.html');
    await mkdir(join(flat, '..'), { recursive: true });
    await mkdir(join(nested, '..'), { recursive: true });
    await writeFile(flat, output);
    await writeFile(nested, output);
  }
}
const notFound = template
  .replace(/<title>.*?<\/title>/, '<title>Pagina nu a fost găsită | Kartel GSM</title>')
  .replace(/<meta name="description" content="[^"]*"\s*\/>/, '<meta name="description" content="Pagina căutată nu există. Revino la pagina principală sau explorează serviciile." />')
  .replace('</head>', '<meta name="robots" content="noindex,follow" /></head>')
  .replace('<div id="root"></div>', `<div id="root" data-route="/404">${render('/pagina-inexistenta')}</div>`);
await writeFile(join('dist', '404.html'), notFound);
const base = domain.replace(/\/$/, '');
if (base) {
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(route => `<url><loc>${escape(canonicalUrl(route.path))}</loc></url>`).join('')}</urlset>`;
  await writeFile(join('dist', 'sitemap.xml'), sitemap);
  await writeFile(join('dist', 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
} else await writeFile(join('dist', 'robots.txt'), 'User-agent: *\nAllow: /\n');
console.log(`Prerendered ${routes.length} routes${base ? ' and sitemap' : '; sitemap awaits configured domain'}.`);
