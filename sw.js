const CACHE = 'campo-online-v286';
const FILES = ['./', './index.html', './app.html', './manifest.json', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png', './campina.webp', './jspdf.umd.min.js', './three.module.min.js', './three-extras.js', './qrcode.min.js', './jsQR.min.js', './turma-apps-script.gs', './tex.js', './katex/katex.min.js', './katex/katex.min.css', './katex/mhchem.min.js', './katex/fonts/KaTeX_AMS-Regular.woff2', './katex/fonts/KaTeX_Caligraphic-Bold.woff2', './katex/fonts/KaTeX_Caligraphic-Regular.woff2', './katex/fonts/KaTeX_Fraktur-Bold.woff2', './katex/fonts/KaTeX_Fraktur-Regular.woff2', './katex/fonts/KaTeX_Main-Bold.woff2', './katex/fonts/KaTeX_Main-BoldItalic.woff2', './katex/fonts/KaTeX_Main-Italic.woff2', './katex/fonts/KaTeX_Main-Regular.woff2', './katex/fonts/KaTeX_Math-BoldItalic.woff2', './katex/fonts/KaTeX_Math-Italic.woff2', './katex/fonts/KaTeX_SansSerif-Bold.woff2', './katex/fonts/KaTeX_SansSerif-Italic.woff2', './katex/fonts/KaTeX_SansSerif-Regular.woff2', './katex/fonts/KaTeX_Script-Regular.woff2', './katex/fonts/KaTeX_Size1-Regular.woff2', './katex/fonts/KaTeX_Size2-Regular.woff2', './katex/fonts/KaTeX_Size3-Regular.woff2', './katex/fonts/KaTeX_Size4-Regular.woff2', './katex/fonts/KaTeX_Typewriter-Regular.woff2', './aprofunda/fisica.js', './aprofunda/quimica.js', './aprofunda/biologia.js', './aprofunda/matematica.js', './aprofunda/historia.js', './aprofunda/geografia.js', './aprofunda/filosofia.js', './aprofunda/sociologia.js', './aprofunda/portugues.js', './aprofunda/ingles.js', './aprofunda/enem.js','./aprofunda/trilha.js', './aprofunda/livro-fisica.js','./aprofunda/livro-quimica.js','./aprofunda/livro-biologia.js','./aprofunda/livro-matematica.js','./aprofunda/livro-geografia.js','./aprofunda/livro-historia.js','./aprofunda/livro-sociologia.js','./aprofunda/livro-filosofia.js','./aprofunda/livro-portugues.js','./aprofunda/livro-artes.js','./aprofunda/livro-edfisica.js','./aprofunda/livro-ingles.js','./aprofunda/livro-espanhol.js', './aprofunda/espanhol.js', './aprofunda/artes.js', './aprofunda/edfisica.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.mode === 'navigate') {
    const key = url.pathname.endsWith('/') ? './index.html' : url.pathname;
    e.respondWith(fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(key, copy)); } return r; }).catch(() => caches.match(key).then(h => h || caches.match('./app.html'))));
    return;
  }
  if (url.origin === location.origin || url.hostname.endsWith('fonts.googleapis.com') || url.hostname.endsWith('fonts.gstatic.com')) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return r; })));
  }
});
