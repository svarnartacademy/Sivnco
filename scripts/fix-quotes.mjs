import fs from 'node:fs';

const files = [
  'pages/ai-workflow.js',
  'pages/design-systems.js',
  'pages/jusamazin.js',
  'pages/jusamazin/marketing.js',
  'pages/jusamazin/brand-guidelines.js',
  'pages/brand-assets.js'
];

for (const f of files) {
  if (fs.existsSync(f)) {
    let content = fs.readFileSync(f, 'utf8');
    // Replace unescaped 'Jus'Amazin with 'Jus\'Amazin
    content = content.replace(/'Jus'Amazin/g, "'Jus\\'Amazin");
    // Also if inside JSX attributes or single-quoted props:
    content = content.replace(/name:\s*'Jus'Amazin/g, "name: 'Jus\\'Amazin");
    fs.writeFileSync(f, content, 'utf8');
    console.log('Fixed quotes in', f);
  }
}
