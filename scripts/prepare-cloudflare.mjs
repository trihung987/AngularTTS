import { copyFileSync, existsSync } from 'node:fs';

// Angular's server output names the browser shell index.csr.html.
// Cloudflare Workers static assets require index.html for SPA fallback.
const browserDirectory = new URL('../dist/projectDemoTTS/browser/', import.meta.url);
const clientIndex = new URL('index.csr.html', browserDirectory);
const staticIndex = new URL('index.html', browserDirectory);

if (existsSync(clientIndex)) {
  copyFileSync(clientIndex, staticIndex);
  console.log('Prepared Cloudflare SPA entry: dist/projectDemoTTS/browser/index.html');
} else if (!existsSync(staticIndex)) {
  throw new Error('No Angular browser index found. Run the Angular build before preparing Cloudflare assets.');
}
