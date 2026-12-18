// Runs after every build (npm run build). Reads every page in dist/ and stops with
// an error if visitors would see a production note or internal remark: photo editing,
// blurring, AI images, drafts, placeholders, and so on. Add words to the list if needed.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const banned = [
  /retouch/i, /flout/i, /illustration/i, /\bIA\b/, /générée? par/i, /intelligence artificielle/i,
  /photo apsca/i, /aperçu/i, /\bTODO\b/i, /à compléter/i, /à confirmer/i, /à valider/i,
  /placeholder/i, /lorem/i, /\bmodèle\b/i, /brouillon/i, /\bClaude\b/, /\bdraft\b/i,
  /cliquez sur une photo/i, /application email/i, /exemple\.org/i, /upscal/i, /esrgan/i,
];

const pages = [];
const walk = (d) => readdirSync(d).forEach((f) => {
  const p = join(d, f);
  if (statSync(p).isDirectory()) walk(p);
  else if (f.endsWith('.html')) pages.push(p);
});
walk('dist');

// Keep only what a visitor can see or hear: text, alt, title, aria-label, placeholder, image file names.
const visible = (html) => {
  const attrs = [...html.matchAll(/\s(?:alt|title|aria-label|placeholder|content)="([^"]*)"/g)].map((m) => m[1]);
  const files = [...html.matchAll(/\s(?:src|href)="([^"]*\.(?:webp|jpe?g|png|pdf))"/g)].map((m) => m[1]);
  const text = html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, '\n');
  return [...text.split('\n'), ...attrs, ...files].map((t) => t.trim()).filter(Boolean);
};

const problems = [];
for (const p of pages) {
  for (const t of visible(readFileSync(p, 'utf8'))) {
    const re = banned.find((r) => r.test(t));
    if (re) problems.push(`${p.replace(/^dist\//, '')} : « ${t.slice(0, 140)} »`);
  }
}
if (problems.length) {
  console.error('\nTexte à ne pas publier trouvé sur le site :\n' + [...new Set(problems)].join('\n') + '\n');
  process.exit(1);
}
console.log(`Vérification du texte : ${pages.length} pages, rien à signaler.`);
