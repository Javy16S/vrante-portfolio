import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const htmlPath = path.join(distDir, 'index.html');

const failures = [];

if (!fs.existsSync(htmlPath)) {
  console.error('FAIL: dist/index.html does not exist. Run npm run build first.');
  process.exit(1);
}

const html = fs.readFileSync(htmlPath, 'utf8');
const cssFiles = fs
  .readdirSync(path.join(distDir, '_astro'))
  .filter((f) => f.endsWith('.css'))
  .map((f) => fs.readFileSync(path.join(distDir, '_astro', f), 'utf8'))
  .join('\n');

// 1. Verify Vrante brand presence & zero unauthorized third-party brand leaks
if (!html.includes('Vrante')) {
  failures.push('Missing brand name "Vrante" in built HTML.');
}

const forbiddenLeaks = [
  'Pere i Pepa',
  'Poliesportiu Monòver',
  'Poliesportiu Monovar',
  'Nou Racó',
  'Peluquería RS',
  'IR Studio',
];
for (const leak of forbiddenLeaks) {
  if (html.toLowerCase().includes(leak.toLowerCase())) {
    failures.push(`Forbidden legacy or unauthorized third-party reference found: "${leak}"`);
  }
}

// 2. Verify all 4 themes exist in CSS and HTML triggers
for (const theme of ['studio', 'raul', 'brasa', 'club']) {
  if (!cssFiles.includes(`data-theme="${theme}"`) && !cssFiles.includes(`data-theme=${theme}`)) {
    failures.push(`Missing CSS theme definition for data-theme="${theme}".`);
  }
  if (!html.includes(`data-theme-trigger="${theme}"`)) {
    failures.push(`Missing interactive trigger for theme "${theme}".`);
  }
}

// 3. Verify legal transparency badges
if (!html.includes('Cliente Real')) {
  failures.push('Missing "Cliente Real" label for Raúl Martínez FT.');
}
if (!html.includes('Demo de Sector')) {
  failures.push('Missing "Demo de Sector" label for anonymized concept demos.');
}

// 4. Verify live client URL and WhatsApp CTA
if (!html.includes('https://raulmartinezft.es')) {
  failures.push('Missing live URL https://raulmartinezft.es.');
}
if (!html.includes('https://wa.me/34722184575')) {
  failures.push('Missing WhatsApp link https://wa.me/34722184575.');
}
if (html.includes('607956826') || html.includes('607 956 826')) {
  failures.push('Found outdated phone number 607956826 in built HTML.');
}

// 5. Verify every local image src resolves inside dist/
const imgMatches = [...html.matchAll(/src="(\/assets\/[^"]+)"/g)];
if (imgMatches.length === 0) {
  failures.push('No /assets/ images found in rendered HTML.');
}
for (const match of imgMatches) {
  const rel = match[1].replace(/^\//, '');
  const full = path.join(distDir, rel);
  if (!fs.existsSync(full)) {
    failures.push(`Broken image asset in dist: ${match[1]}`);
  }
}

if (failures.length > 0) {
  console.error('PORTFOLIO INTEGRITY CHECK FAILED:');
  for (const f of failures) console.error(' -', f);
  process.exit(1);
}

console.log(`PASS: Vrante portfolio integrity verified (${imgMatches.length} image refs, 4 themes, 0 unauthorized brand leaks).`);
