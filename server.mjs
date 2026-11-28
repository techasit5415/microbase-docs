import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve } from 'node:path';

const DIST_DIR = resolve('dist');
const HOST = process.env.HOST || '0.0.0.0';
const PORT = Number(process.env.PORT || 4321);

const MIME = {
	'.html': 'text/html; charset=utf-8',
	'.css': 'text/css; charset=utf-8',
	'.js': 'text/javascript; charset=utf-8',
	'.mjs': 'text/javascript; charset=utf-8',
	'.json': 'application/json; charset=utf-8',
	'.xml': 'application/xml; charset=utf-8',
	'.svg': 'image/svg+xml',
	'.png': 'image/png',
	'.jpg': 'image/jpeg',
	'.jpeg': 'image/jpeg',
	'.webp': 'image/webp',
	'.ico': 'image/x-icon',
	'.woff': 'font/woff',
	'.woff2': 'font/woff2',
	'.txt': 'text/plain; charset=utf-8',
	'.pf_fragment': 'application/octet-stream',
	'.pf_index': 'application/octet-stream',
	'.pf_meta': 'application/octet-stream',
	'.pagefind': 'application/octet-stream',
	'.wasm': 'application/wasm',
};

function resolveFile(urlPath) {
	let decoded = '/';
	try {
		decoded = decodeURIComponent(urlPath.split('?')[0]);
	} catch {
		return null;
	}
	const safePath = normalize(decoded).replace(/^(\.\.[/\\])+/, '');
	let candidate = resolve(DIST_DIR, '.' + safePath);
	if (!candidate.startsWith(DIST_DIR)) return null;

	if (existsSync(candidate) && statSync(candidate).isDirectory()) {
		candidate = join(candidate, 'index.html');
	}
	if (existsSync(candidate) && statSync(candidate).isFile()) {
		return candidate;
	}
	const withIndex = join(candidate, 'index.html');
	if (existsSync(withIndex) && statSync(withIndex).isFile()) {
		return withIndex;
	}
	return null;
}

const server = createServer((req, res) => {
	const method = req.method || 'GET';
	if (method !== 'GET' && method !== 'HEAD') {
		res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
		res.end('Method Not Allowed');
		return;
	}

	const filePath = resolveFile(req.url || '/');
	const is404 = !filePath;
	const target = filePath || join(DIST_DIR, '404.html');

	if (!existsSync(target)) {
		res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
		res.end('Not Found');
		return;
	}

	const ext = extname(target).toLowerCase();
	const isImmutable = (req.url || '').startsWith('/_astro/');
	const headers = {
		'Content-Type': MIME[ext] || 'application/octet-stream',
		'Cache-Control': isImmutable ? 'public, max-age=31536000, immutable' : 'public, max-age=300',
		'X-Content-Type-Options': 'nosniff',
	};

	res.writeHead(is404 ? 404 : 200, headers);
	if (method === 'HEAD') {
		res.end();
		return;
	}
	createReadStream(target).pipe(res);
});

server.listen(PORT, HOST, () => {
	console.log(`Microbase Docs listening on http://${HOST}:${PORT}`);
});
