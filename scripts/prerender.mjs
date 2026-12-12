import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const { render, routes, domain } = await import(pathToFileURL(join(process.cwd(), '.server', 'entry-server.js')).href);
const template = await readFile(join('dist', 'index.html'), 'utf8');
const escape = text => String(text).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
for (const route of routes) {
  const html = render(route.path);
  const canonical = domain ? `<link rel="canonical" href="${escape(domain.replace(/\/$/, '') + route.path)}" />` : '';
  const output = template
    .replace(/<title>.*?<\/title>/, `<title>${escape(route.title)} | Kartel GSM</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escape(route.description)}" />`)
    .replace('</head>', `<meta name="robots" content="${route.noindex ? 'noindex,follow' : 'index,follow'}" /><meta property="og:title" content="${escape(route.title)} | Kartel GSM" /><meta property="og:description" content="${escape(route.description)}" />${canonical}</head>`)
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
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.filter(route => !route.noindex).map(route => `<url><loc>${escape(base + route.path)}</loc></url>`).join('')}</urlset>`;
  await writeFile(join('dist', 'sitemap.xml'), sitemap);
  await writeFile(join('dist', 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
} else await writeFile(join('dist', 'robots.txt'), 'User-agent: *\nAllow: /\n');
console.log(`Prerendered ${routes.length} routes${base ? ' and sitemap' : '; sitemap awaits configured domain'}.`);
