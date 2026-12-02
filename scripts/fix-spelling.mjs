import fs from 'node:fs';

const files = [
  'pages/brand-assets.js',
  'pages/ai-workflow.js',
  'pages/design-systems.js',
  'pages/jusamazin.js',
  'pages/jusamazin/brand-guidelines.js',
  'pages/jusamazin/marketing.js',
  'index.html'
];

for (const f of files) {
  if (fs.existsSync(f)) {
    let content = fs.readFileSync(f, 'utf8');
    const matches = content.match(/Jus Amazin/g);
    if (matches) {
      content = content.replace(/Jus Amazin/g, "Jus'Amazin");
      fs.writeFileSync(f, content, 'utf8');
      console.log(`Replaced ${matches.length} occurrences in ${f}`);
    }
  }
}
