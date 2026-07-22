import { readFileSync, writeFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

// Repo-relative paths (see preview/README.md for how to produce the inputs).
const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = join(HERE, '..')
const OUT = join(HERE, 'whatahotel-homes.html')

let html = readFileSync(join(HERE, 'landing.html'), 'utf8')
const CSS_FILE = process.env.CSS_FILE || join(ROOT, 'dist/static/tailwind.css')
const css = readFileSync(CSS_FILE, 'utf8')
const appjs = readFileSync(join(ROOT, 'public/static/app.js'), 'utf8')
const props = JSON.parse(readFileSync(join(HERE, 'props.json'), 'utf8')).results.map((p) => {
  // The preview uses gradient placeholders, so the external image URL is unused.
  const { image, ...rest } = p
  return rest
})

// --- 1. Extract body inner content (artifact wrapper supplies html/head/body). ---
let body = html.match(/<body[^>]*>([\s\S]*)<\/body>/)[1]

// --- 2. Swap CSP-blocked Unsplash photos for on-brand gradient placeholders. ---
const GRADS = [
  'linear-gradient(135deg,#26433a,#3f6b5c)',
  'linear-gradient(135deg,#b07a52,#d8a878)',
  'linear-gradient(135deg,#3a5a78,#6f96b3)',
  'linear-gradient(135deg,#7a5b8a,#a98bbb)',
  'linear-gradient(135deg,#a15c4a,#cf8e6f)',
  'linear-gradient(135deg,#4a6a55,#86a882)',
  'linear-gradient(135deg,#2f3a4a,#5a6b80)',
  'linear-gradient(135deg,#8a6d3b,#c2a15f)',
]
const PIXEL =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
let gi = 0
body = body.replace(/src="https:\/\/images\.unsplash\.com\/[^"]*"/g, () => {
  const g = GRADS[gi++ % GRADS.length]
  return `src="${PIXEL}" style="background:${g}"`
})

// --- 3. Neutralize the click-to-load YouTube embed (external, CSP-blocked). ---
body = body.replace(/data-video="[^"]*"/, 'data-video=""')

// --- 4. Drop the external <script src="/static/app.js">; we inline our own. ---
body = body.replace(/<script src="\/static\/app\.js"><\/script>/, '')

// --- 5. Property modal markup (cards open this instead of navigating). ---
const modal = `
<div id="prop-modal" class="fixed inset-0 z-50 hidden items-start justify-center overflow-y-auto bg-ink/70 p-4 sm:p-8 backdrop-blur">
  <div class="relative my-4 w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl">
    <button id="modal-close" aria-label="Close" class="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-xl text-ink shadow hover:bg-sand">&times;</button>
    <div id="modal-hero" class="relative h-56 w-full sm:h-72"></div>
    <div class="p-6 sm:p-8" id="modal-body"></div>
  </div>
</div>`

// --- 6. Inline app logic: data, filter behavior, modal + residential inventory. ---
const script = `
<script>
window.__PROPS__ = ${JSON.stringify(props)};
window.__GRADS__ = ${JSON.stringify(GRADS)};
</script>
<script>${appjs}</script>
<script>
(function () {
  var PROPS = window.__PROPS__, GRADS = window.__GRADS__;
  var bySlug = {}; PROPS.forEach(function (p, i) { p._g = GRADS[i % GRADS.length]; bySlug[p.slug] = p; });

  var RESIDENTIAL = ['residence','villa','home','apartment','condo','estate','cottage','bungalow','townhome','townhouse','penthouse','suite with kitchen'];
  function isResidential(n){ n = n.toLowerCase(); return RESIDENTIAL.some(function(k){ return n.indexOf(k) !== -1; }); }
  function inventory(p){
    var b = p.startingFromUSD;
    var all = [
      {name:'Standard King Room', sleeps:2, priceUSD:Math.round(b*0.55), size:'42 m²'},
      {name:'Junior Suite', sleeps:2, priceUSD:Math.round(b*0.72), size:'58 m²'},
      {name:'One-Bedroom Residence', sleeps:3, priceUSD:b, size:'95 m²'},
      {name:p.bedrooms+'-Bedroom '+p.types[0], sleeps:p.bedrooms*2, priceUSD:Math.round(b*1.9), size:'210 m²'},
      {name:'Penthouse with Kitchen', sleeps:p.bedrooms*2+2, priceUSD:Math.round(b*2.6), size:'320 m²'},
      {name:'Executive Suite with Kitchen', sleeps:4, priceUSD:Math.round(b*1.35), size:'120 m²'}
    ];
    var res = all.filter(function(r){ return isResidential(r.name); });
    return { residential: res, hidden: all.length - res.length };
  }

  var modal = document.getElementById('prop-modal');
  var heroEl = document.getElementById('modal-hero');
  var bodyEl = document.getElementById('modal-body');

  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

  function openProp(slug){
    var p = bySlug[slug]; if (!p) return;
    var inv = inventory(p);
    heroEl.style.background = p._g;
    heroEl.innerHTML =
      '<div class="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent"></div>' +
      '<div class="absolute bottom-0 p-6 text-white">' +
        '<div class="flex flex-wrap gap-2">' + p.types.map(function(t){ return '<span class="rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur">'+esc(t)+'</span>'; }).join('') + '</div>' +
        '<h2 class="mt-2 font-display text-3xl">' + esc(p.name) + '</h2>' +
        '<p class="mt-1 text-white/85">' + esc(p.hotel) + ' · ' + esc(p.city) + ', ' + esc(p.country) + '</p>' +
      '</div>';

    var rooms = inv.residential.map(function(r){
      return '<div class="flex flex-wrap items-center justify-between gap-3 p-4">' +
        '<div><h4 class="font-display text-lg">'+esc(r.name)+'</h4><p class="mt-0.5 text-sm text-black/50">Sleeps '+r.sleeps+' · '+r.size+'</p></div>' +
        '<div class="flex items-center gap-4"><div class="text-right"><div class="font-display text-xl text-forest">$'+r.priceUSD+'</div><div class="text-xs text-black/40">/ night</div></div>' +
        '<button class="book-btn rounded-full bg-clay px-4 py-2 text-sm font-semibold text-white hover:bg-clay/90" data-track="book_click" data-property="'+esc(p.name)+'" data-room="'+esc(r.name)+'">Book</button></div></div>';
    }).join('');

    bodyEl.innerHTML =
      '<p class="text-lg text-black/70">' + esc(p.blurb) + '</p>' +
      '<div class="mt-4 flex flex-wrap gap-2">' +
        '<span class="rounded-full bg-sand px-3 py-1.5 text-sm">'+p.bedrooms+' bedrooms</span>' +
        p.features.map(function(f){ return '<span class="rounded-full bg-sand px-3 py-1.5 text-sm">'+esc(f)+'</span>'; }).join('') +
      '</div>' +
      '<div class="mt-6 flex flex-wrap items-center justify-between gap-3">' +
        '<h3 class="font-display text-2xl">Available residences</h3>' +
        (inv.hidden > 0 ? '<span class="rounded-full bg-forest/10 px-3 py-1.5 text-xs font-medium text-forest">'+inv.hidden+' standard room'+(inv.hidden>1?'s':'')+' hidden — residential only</span>' : '') +
      '</div>' +
      '<div class="mt-4 divide-y divide-black/5 overflow-hidden rounded-2xl border border-black/5">' + rooms + '</div>' +
      '<p class="mt-3 text-xs text-black/40">Rates are simulated for this preview. Wire a live inventory feed in production.</p>';

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }
  function closeProp(){ modal.classList.add('hidden'); modal.classList.remove('flex'); document.body.style.overflow = ''; }

  // Intercept card navigation -> open modal.
  document.addEventListener('click', function (e) {
    var card = e.target.closest('.property-card, a[href^="/property/"]');
    if (card) {
      var href = card.getAttribute('href') || '';
      var slug = href.replace('/property/', '');
      if (slug) { e.preventDefault(); openProp(slug); }
    }
  }, true);

  document.getElementById('modal-close').addEventListener('click', closeProp);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeProp(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeProp(); });

  // Video: no external embed in the preview.
  var vf = document.getElementById('video-frame');
  if (vf) {
    var clone = vf.cloneNode(true); vf.parentNode.replaceChild(clone, vf);
    clone.addEventListener('click', function () {
      clone.innerHTML = '<div class="absolute inset-0 flex items-center justify-center bg-ink/70 text-center text-white/80"><div><div class="font-display text-2xl">Video preview</div><p class="mt-2 text-sm">External embeds are disabled in this sandboxed preview.</p></div></div>';
    });
  }
})();
</script>`

const content = `<style>\n${css}\n</style>\n${body}\n${modal}\n${script}\n`
writeFileSync(OUT, content)
console.log('wrote', OUT, content.length, 'bytes')
