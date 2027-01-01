import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { chromium } from 'playwright';

const DIST_DIR = path.resolve('dist');
const ROUTES = [
  '/pray/birkat-hatorah',
  '/pray/shema',
  '/pray/ashrei',
  '/pray/amidah',
  '/pray/aleinu',
  '/study/birkat-hatorah',
  '/study/shema',
  '/study/ashrei',
  '/study/amidah',
  '/study/aleinu',
  '/game/amidah',
  '/game/amidah-order',
  '/alef-bet',
  '/gemara',
  '/gemara/why-rain-is-power',
  '/gemara/careful-what-you-wish-for',
  '/kabbalah/shema',
  '/kabbalah/ashrei',
  '/kabbalah/hitbodedut',
  '/stats',
  '/settings',
];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.json': 'application/json',
  '.txt': 'text/plain',
  '.xml': 'application/xml',
  '.woff2': 'font/woff2',
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      let filePath = path.join(DIST_DIR, urlPath === '/' ? 'index.html' : urlPath);

      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        // SPA fallback to dist/index.html
        filePath = path.join(DIST_DIR, 'index.html');
      }

      const ext = path.extname(filePath);
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });

    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${port}` });
    });
  });
}

async function launchBrowser() {
  for (const opts of [{}, { channel: 'msedge' }, { channel: 'chrome' }]) {
    try {
      return await chromium.launch(opts);
    } catch {
      // try next browser channel
    }
  }

  try {
    const { default: sparticuz } = await import('@sparticuz/chromium');
    return await chromium.launch({
      executablePath: await sparticuz.executablePath(),
      args: sparticuz.args,
      headless: true,
    });
  } catch (err) {
    throw new Error(
      `No Chromium/Edge/Chrome browser found (and @sparticuz/chromium failed: ${err?.message || err}).`,
    );
  }
}

async function prerender() {
  const browser = await launchBrowser();
  const { server, baseUrl } = await startStaticServer();

  try {
    // Keep one page open: @sparticuz/chromium runs with --single-process, so closing the last page exits Chromium.
    const page = await browser.newPage();
    let pageErrors = [];
    let consoleErrors = [];

    page.on('pageerror', (err) => {
      pageErrors.push(err?.stack || err?.message || String(err));
    });
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });
    page.on('requestfailed', (req) => {
      if (req.url().startsWith(baseUrl)) {
        consoleErrors.push(`Request failed: ${req.url()} (${req.failure()?.errorText || 'unknown'})`);
      }
    });

    for (const route of ROUTES) {
      let html = null;
      let lastErr = null;

      for (let attempt = 1; attempt <= 2; attempt += 1) {
        pageErrors = [];
        consoleErrors = [];
        try {
          await page.goto(`${baseUrl}${route}`, { waitUntil: 'load', timeout: 20000 });
          await page.waitForSelector('#root > *', { timeout: 20000 });
          await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});
          html = await page.content();
          break;
        } catch (err) {
          lastErr = err;
          console.error(
            `Prerender attempt ${attempt} failed for ${route}:`,
            err?.message || err,
            ...(pageErrors.length ? ['\nPage errors:\n' + pageErrors.join('\n')] : []),
            ...(consoleErrors.length ? ['\nConsole errors:\n' + consoleErrors.join('\n')] : []),
          );
        }
      }

      if (!html) {
        throw lastErr || new Error(`Failed to pre-render ${route}`);
      }

      const outDir = path.join(DIST_DIR, route.slice(1));
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
      console.log(`Pre-rendered ${route}`);
    }
  } finally {
    await browser.close();
    server.close();
  }
}

prerender().catch((err) => {
  console.error(err);
  process.exit(1);
});
