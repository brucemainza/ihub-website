#!/usr/bin/env node
/**
 * Serves the built site (out/) to phones and laptops on the same network, for presenting.
 *
 *   npm run present          build, then serve on port 3000
 *   PORT=4000 npm run present
 *
 * It prints the address on this network and a QR code to scan, and saves the QR code as
 * out-qr.png. Pages are served with clean addresses (/research-analytics finds
 * research-analytics.html, as on Netlify) and compressed, so phones load them quickly.
 * No dependencies beyond Node and the qrcode package.
 */
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { networkInterfaces } from 'node:os';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { createGzip } from 'node:zlib';
import QRCode from 'qrcode';

const ROOT = resolve('out');
const PORT = Number(process.env.PORT) || 3000;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
};
const COMPRESSIBLE = new Set(['.html', '.css', '.js', '.json', '.svg', '.txt', '.xml', '.webmanifest']);

if (!existsSync(join(ROOT, 'index.html'))) {
  console.error('No build found in out/. Run "npm run build" first (or use "npm run present").');
  process.exit(1);
}

/** Finds the file for a request path, the way Netlify does: exact file, then .html, then index.html. */
function locate(pathname) {
  const clean = normalize(decodeURIComponent(pathname)).replace(/^([/\\])+/, '');
  const base = join(ROOT, clean);
  if (!base.startsWith(ROOT + sep) && base !== ROOT) return null;
  for (const candidate of [base, `${base}.html`, join(base, 'index.html')]) {
    if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
  }
  return null;
}

/** Files Next.js exports without an extension, and what they are. */
function typeOf(file) {
  if (file.endsWith('opengraph-image')) return 'image/png';
  return TYPES[extname(file)] ?? 'application/octet-stream';
}

const server = createServer((request, response) => {
  const { pathname } = new URL(request.url ?? '/', 'http://localhost');
  let file = locate(pathname);
  let status = 200;
  if (!file) {
    file = join(ROOT, '404.html');
    status = 404;
  }
  const extension = extname(file);
  const headers = {
    'Content-Type': typeOf(file),
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': pathname.startsWith('/_next/static/') ? 'public, max-age=31536000, immutable' : 'no-cache',
  };
  const gzip = COMPRESSIBLE.has(extension) && /\bgzip\b/.test(request.headers['accept-encoding'] ?? '');
  if (gzip) {
    headers['Content-Encoding'] = 'gzip';
    headers.Vary = 'Accept-Encoding';
  }
  response.writeHead(status, headers);
  if (request.method === 'HEAD') return response.end();
  const stream = createReadStream(file);
  (gzip ? stream.pipe(createGzip({ level: 6 })) : stream).pipe(response);
});

/** This machine's address on the local network (Wi-Fi or Ethernet), skipping virtual adapters. */
function lanAddress() {
  const skip = /(vethernet|virtual|vmware|vbox|wsl|docker|tailscale|zerotier|loopback|hyper-v)/i;
  const found = [];
  for (const [name, addresses] of Object.entries(networkInterfaces())) {
    for (const address of addresses ?? []) {
      if (address.family !== 'IPv4' || address.internal || address.address.startsWith('169.254.')) continue;
      found.push({ name, address: address.address, preferred: !skip.test(name) && /(wi-?fi|wlan|ethernet|en\d|eth\d)/i.test(name) });
    }
  }
  found.sort((a, b) => Number(b.preferred) - Number(a.preferred));
  return found[0]?.address ?? 'localhost';
}

server.listen(PORT, '0.0.0.0', async () => {
  const url = `http://${lanAddress()}:${PORT}/`;
  console.log('\n  IDA website, served from this computer\n');
  console.log(`  On this computer:   http://localhost:${PORT}/`);
  console.log(`  On your phone:      ${url}   (same Wi-Fi network)\n`);
  console.log(await QRCode.toString(url, { type: 'terminal', small: true }));
  await QRCode.toFile('out-qr.png', url, { width: 720, margin: 2 });
  console.log('  QR code also saved as out-qr.png. Press Ctrl+C to stop.\n');
});
