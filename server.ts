import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const DIST_DIR = path.join(__dirname, 'dist');
const IS_PROD =
  process.env.NODE_ENV === 'production' ||
  (process.env.NODE_ENV !== 'development' && fs.existsSync(path.join(DIST_DIR, 'index.html')));

function setNoStoreHeaders(res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0');
  res.setHeader('CDN-Cache-Control', 'no-store');
  res.setHeader('Surrogate-Control', 'no-store');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
}

function getLiveBuildVersion() {
  try {
    const raw = fs.readFileSync(path.join(__dirname, 'public', 'version.json'), 'utf-8');
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.version === 'string' && parsed.version.trim()) {
      return parsed.version.trim();
    }
  } catch (_err) {}
  return String(Date.now());
}

function isHtmlNavigationRequest(req) {
  if (req.method !== 'GET' && req.method !== 'HEAD') return false;
  const pathname = req.path || '/';
  if (pathname === '/' || pathname === '/index.html') return true;
  if (pathname.startsWith('/@')) return false;
  // Never serve index.html for asset paths with file extensions (e.g., .js, .css, .json, .png)
  if (/\.[a-zA-Z0-9]+$/.test(pathname)) return false;
  const accept = String(req.headers.accept || '');
  return accept.includes('text/html') || accept.includes('*/*') || accept === '';
}

async function createApp() {
  const app = express();

  // Never allow stale browser/proxy caching of service worker, version beacon, or HTML entry
  app.use((req, res, next) => {
    const p = req.path || '/';
    if (p === '/' || p === '/index.html' || p === '/sw.js' || p === '/version.json') {
      setNoStoreHeaders(res);
    }
    next();
  });

  if (IS_PROD) {
    app.use(
      express.static(DIST_DIR, {
        index: false,
        etag: false,
        lastModified: false,
        setHeaders(res, filePath) {
          if (
            filePath.endsWith('index.html') ||
            filePath.endsWith('sw.js') ||
            filePath.endsWith('version.json') ||
            filePath.endsWith('manifest.json')
          ) {
            setNoStoreHeaders(res);
          } else if (filePath.includes(`${path.sep}assets${path.sep}`)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          }
        },
      })
    );

    app.use((req, res, next) => {
      if (!isHtmlNavigationRequest(req)) return next();
      setNoStoreHeaders(res);
      res.sendFile(path.join(DIST_DIR, 'index.html'), { etag: false, lastModified: false });
    });
  } else {
    // Pure Express dev serving — zero Vite HMR client injection, zero WebSocket reconnect loops
    const PUBLIC_DIR = path.join(__dirname, 'public');
    const SRC_DIR = path.join(__dirname, 'src');
    const THREE_DIR = path.join(__dirname, 'node_modules', 'three');
    const DEV_IMPORT_MAP =
      '<script type="importmap">{"imports":{"three":"/vendor/three/build/three.module.js","three/addons/":"/vendor/three/examples/jsm/"}}</script>\n  ';

    app.use('/vendor/three', express.static(THREE_DIR));

    app.use(
      express.static(PUBLIC_DIR, {
        index: false,
        etag: false,
        lastModified: false,
        setHeaders(res, filePath) {
          if (
            filePath.endsWith('sw.js') ||
            filePath.endsWith('version.json') ||
            filePath.endsWith('manifest.json')
          ) {
            setNoStoreHeaders(res);
          }
        },
      })
    );

    // Stamp current build version onto dreamscape module import so browsers never reuse stale ES modules
    app.get('/src/main.js', (_req, res) => {
      setNoStoreHeaders(res);
      const ver = encodeURIComponent(getLiveBuildVersion());
      let code = fs.readFileSync(path.join(SRC_DIR, 'main.js'), 'utf-8');
      code = code.replace(/(['"])\.\/dreamscape\.js\1/g, `$1./dreamscape.js?v=${ver}$1`);
      res.status(200).type('text/javascript; charset=utf-8').send(code);
    });

    app.use(
      '/src',
      express.static(SRC_DIR, {
        etag: false,
        lastModified: false,
        setHeaders(res) {
          setNoStoreHeaders(res);
        },
      })
    );

    app.get('/style.css', (_req, res) => {
      setNoStoreHeaders(res);
      res.type('text/css; charset=utf-8');
      res.sendFile(path.join(__dirname, 'style.css'), { etag: false, lastModified: false });
    });

    app.use((req, res, next) => {
      if (!isHtmlNavigationRequest(req)) return next();
      setNoStoreHeaders(res);
      const ver = encodeURIComponent(getLiveBuildVersion());
      const htmlPath = path.join(__dirname, 'index.html');
      let html = fs.readFileSync(htmlPath, 'utf-8');
      html = html.replace(/href="\.?\/style\.css"/, `href="./style.css?v=${ver}"`);
      if (/<script type="importmap" id="three-importmap">[\s\S]*?<\/script>/.test(html)) {
        html = html.replace(
          /<script type="importmap" id="three-importmap">[\s\S]*?<\/script>/,
          DEV_IMPORT_MAP.trim()
        );
        html = html.replace(
          /<script type="module" src="\.?\/src\/main\.js"><\/script>/,
          `<script type="module" src="./src/main.js?v=${ver}"></script>`
        );
      } else {
        html = html.replace(
          /<script type="module" src="\.?\/src\/main\.js"><\/script>/,
          `${DEV_IMPORT_MAP}<script type="module" src="./src/main.js?v=${ver}"></script>`
        );
      }
      res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' });
      if (req.method === 'HEAD') {
        res.end();
      } else {
        res.end(html);
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Dreamscape Live] Server listening on http://0.0.0.0:${PORT} (${IS_PROD ? 'production' : 'development'})`);
  });
}

createApp();
