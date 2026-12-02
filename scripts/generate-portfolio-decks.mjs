import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const DECKS = [
  { role: 'art', file: 'H_P_Shivaraj_Portfolio_Art_Direction.pdf' },
  { role: 'packaging', file: 'H_P_Shivaraj_Portfolio_Packaging_Lead.pdf' },
  { role: 'visual', file: 'H_P_Shivaraj_Portfolio_Brand_Visual_Design.pdf' }
];

const OUT_DIR = 'public/decks';
fs.mkdirSync(OUT_DIR, { recursive: true });

async function isPortOpen(port) {
  return new Promise((resolve) => {
    const req = http.get(`http://localhost:${port}/deck?role=packaging`, (res) => {
      resolve(res.statusCode === 200 || res.statusCode === 304);
    });
    req.on('error', () => resolve(false));
    req.setTimeout(1500, () => {
      req.destroy();
      resolve(false);
    });
  });
}

(async () => {
  let serverProcess = null;
  const PORT = 3100;

  const alreadyRunning = await isPortOpen(PORT);
  if (!alreadyRunning) {
    console.log(`Starting Next.js production server on port ${PORT}...`);
    serverProcess = spawn('npx.cmd', ['next', 'start', '-p', String(PORT)], {
      shell: true,
      stdio: 'inherit'
    });

    // Wait until server is listening
    let attempts = 0;
    while (attempts < 20) {
      await new Promise((r) => setTimeout(r, 1000));
      if (await isPortOpen(PORT)) {
        console.log(`Next.js server is ready on http://localhost:${PORT}`);
        break;
      }
      attempts++;
    }
  } else {
    console.log(`Next.js server already running on port ${PORT}`);
  }

  console.log('Launching Chromium for PDF deck generation...');
  const browser = await chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true
  });

  for (const item of DECKS) {
    const url = `http://localhost:${PORT}/deck?role=${item.role}`;
    console.log(`Exporting ${item.file} from ${url}...`);

    const page = await browser.newPage({
      viewport: { width: 1920, height: 1080 },
      deviceScaleFactor: 1
    });

    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(2000);

    const pdfPath = path.join(OUT_DIR, item.file);
    await page.pdf({
      path: pdfPath,
      printBackground: true,
      preferCSSPageSize: true
    });

    const stats = fs.statSync(pdfPath);
    const mb = (stats.size / (1024 * 1024)).toFixed(2);
    console.log(`✓ Generated ${item.file} (${mb} MB) [Target: < 12 MB]`);

    if (stats.size > 12 * 1024 * 1024) {
      console.warn(`WARNING: ${item.file} exceeds 12 MB limit!`);
    }

    await page.close();
  }

  await browser.close();

  if (serverProcess) {
    console.log('Stopping Next.js server...');
    serverProcess.kill('SIGTERM');
  }

  console.log('Portfolio decks generated successfully in public/decks/');
})();
