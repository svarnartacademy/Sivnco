import http from 'node:http';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const ROUTES = [
  '/',
  '/work',
  '/resume',
  '/deck?role=packaging',
  '/contact',
  '/campaigns',
  '/jusamazin/desi-energy-bar',
  '/jusamazin/core-packaging',
  '/jusamazin/gifting',
  '/in-house-designs',
  '/artist-educator'
];

const VIEWPORTS = [
  { name: 'Desktop (1440x900)', width: 1440, height: 900 },
  { name: 'Mobile (390x844)', width: 390, height: 844 }
];

async function isPortOpen(port) {
  return new Promise((resolve) => {
    const req = http.get(`http://localhost:${port}/`, (res) => {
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

    let attempts = 0;
    while (attempts < 20) {
      await new Promise((r) => setTimeout(r, 1000));
      if (await isPortOpen(PORT)) {
        console.log(`Next.js server ready on http://localhost:${PORT}`);
        break;
      }
      attempts++;
    }
  }

  const browser = await chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true
  });

  let totalFailures = 0;

  for (const vp of VIEWPORTS) {
    console.log(`\n========================================`);
    console.log(`AUDIT: Testing ${vp.name}`);
    console.log(`========================================`);

    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1
    });

    for (const route of ROUTES) {
      const page = await context.newPage();
      const consoleErrors = [];
      const failedRequests = [];

      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          // Ignore favicon / analytics or benign hydration warnings if any
          const text = msg.text();
          if (!text.includes('net::ERR_ABORTED') && !text.includes('favicon')) {
            consoleErrors.push(text);
          }
        }
      });

      page.on('requestfailed', (req) => {
        const url = req.url();
        // Ignore aborted video streams or non-critical tracking
        if (!url.endsWith('.mp4') && !url.includes('favicon')) {
          failedRequests.push(`${req.method()} ${url} (${req.failure()?.errorText})`);
        }
      });

      const url = `http://localhost:${PORT}${route}`;
      try {
        await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
        await page.evaluate(() => document.fonts.ready);
        // Scroll down slightly to trigger any lazy loaders/animations
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
        await page.waitForTimeout(500);
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(300);

        // 1. Horizontal overflow check
        const overflow = await page.evaluate(() => {
          const docEl = document.documentElement;
          const body = document.body;
          const scrollW = Math.max(docEl.scrollWidth, body.scrollWidth);
          const clientW = window.innerWidth;
          const hasOverflow = scrollW > clientW + 1; // 1px threshold for subpixel rounding
          return { hasOverflow, scrollW, clientW };
        });

        // 2. Broken images check
        const brokenImages = await page.evaluate(() => {
          const imgs = Array.from(document.querySelectorAll('img'));
          return imgs
            .filter((img) => {
              // Ignore zero-dimension SVG or icons if naturalWidth is 0 but complete is true and not broken
              return img.complete && img.naturalWidth === 0 && img.src && !img.src.startsWith('data:image/svg+xml');
            })
            .map((img) => img.src);
        });

        // 3. Trapped opacity check (elements stuck at opacity 0 that are visible in layout)
        const trappedElements = await page.evaluate(() => {
          const els = Array.from(document.querySelectorAll('main *, section *, [data-storyboard] *'));
          const trapped = [];
          for (const el of els) {
            const style = window.getComputedStyle(el);
            if (style.opacity === '0' && style.display !== 'none' && style.visibility !== 'hidden') {
              const rect = el.getBoundingClientRect();
              if (rect.width > 20 && rect.height > 20 && rect.top < window.innerHeight) {
                trapped.push(el.tagName + (el.className ? '.' + el.className.split(' ').join('.') : ''));
              }
            }
          }
          return trapped.slice(0, 5); // top 5
        });

        // 4. Report
        const errors = [];
        if (overflow.hasOverflow) {
          errors.push(`Horizontal overflow: scrollWidth=${overflow.scrollW}px > clientWidth=${overflow.clientW}px (+${overflow.scrollW - overflow.clientW}px)`);
        }
        if (brokenImages.length > 0) {
          errors.push(`Broken images (${brokenImages.length}): ${brokenImages.join(', ')}`);
        }
        if (consoleErrors.length > 0) {
          errors.push(`Console errors (${consoleErrors.length}): ${consoleErrors.join(' | ')}`);
        }
        if (trappedElements.length > 0) {
          errors.push(`Trapped opacity:0 elements: ${trappedElements.join(', ')}`);
        }

        if (errors.length === 0) {
          console.log(`  ✓ ${route.padEnd(30)} [PASS]`);
        } else {
          totalFailures++;
          console.log(`  ✗ ${route.padEnd(30)} [FAIL]`);
          errors.forEach((err) => console.log(`     - ${err}`));
        }
      } catch (err) {
        totalFailures++;
        console.log(`  ✗ ${route.padEnd(30)} [CRASH] ${err.message}`);
      } finally {
        await page.close();
      }
    }
    await context.close();
  }

  await browser.close();

  if (serverProcess) {
    serverProcess.kill('SIGTERM');
  }

  console.log(`\n========================================`);
  console.log(`AUDIT COMPLETE: ${totalFailures === 0 ? 'ALL CHECKS PASSED (0 ERRORS)' : `${totalFailures} FAILURES DETECTED`}`);
  console.log(`========================================\n`);

  process.exit(totalFailures === 0 ? 0 : 1);
})();
