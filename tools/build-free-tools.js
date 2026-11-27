// Builds the free tools section (/tools/) from the static pages in free-tools/.
// free-tools/index.html -> OUT/tools/index.html, free-tools/<slug>.html -> OUT/tools/<slug>.html.
// Links to guides that aren't published yet (dated after today, same rule as build-guides.js) are handled so they
// never 404: a guide card (an <a data-guide="slug">) is dropped, and an inline link becomes plain text.
// Returns [url, lastmod] pairs for sitemap.xml. Usage from a build script: require('./build-free-tools.js')(OUT)
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), SRC = path.join(ROOT, 'free-tools'), GUIDES = path.join(ROOT, 'content/guides');
const SITE = 'https://gambitschool.com';

const today = () => process.env.GUIDES_TODAY || new Date().toISOString().slice(0, 10);

// lastmod: today if the file has uncommitted changes (or isn't tracked yet), else the date of its last commit
function lastmod(file) {
  try {
    const rel = path.relative(ROOT, file);
    if (execFileSync('git', ['status', '--porcelain', '--', rel], { cwd: ROOT, encoding: 'utf8' }).trim()) return today();
    return execFileSync('git', ['log', '-1', '--format=%cs', '--', rel], { cwd: ROOT, encoding: 'utf8' }).trim() || today();
  } catch { return fs.statSync(file).mtime.toISOString().slice(0, 10); }
}

function liveGuides() {
  const live = new Set(), t = today();
  if (!fs.existsSync(GUIDES)) return live;
  for (const f of fs.readdirSync(GUIDES)) {
    if (!f.endsWith('.md')) continue;
    const m = fs.readFileSync(path.join(GUIDES, f), 'utf8').match(/^date:\s*(\d{4}-\d{2}-\d{2})/m);
    if (m && m[1] <= t) live.add(f.slice(0, -3));
  }
  return live;
}

function unpublishedGuidesOut(html, live) {
  // guide cards: <a href="/guides/x" data-guide="x">...</a>
  html = html.replace(/<a href="\/guides\/([a-z0-9-]+)" data-guide="\1">[\s\S]*?<\/a>/g, (m, slug) => live.has(slug) ? m : '');
  // inline links in the article: keep the words, drop the link
  html = html.replace(/<a href="\/guides\/([a-z0-9-]+)">([\s\S]*?)<\/a>/g, (m, slug, text) => live.has(slug) ? m : text);
  // a "Read next" band with no cards left goes too
  html = html.replace(/<section class="band"><div class="wrap">\s*<span class="kick">Free guides<\/span>\s*<h2>Read next<\/h2>\s*<div class="guides"><\/div>\s*<\/div><\/section>/g, '');
  return html;
}

module.exports = function buildFreeTools(OUT) {
  const dest = path.join(OUT, 'tools'), live = liveGuides(), urls = [];
  fs.mkdirSync(dest, { recursive: true });
  const files = fs.readdirSync(SRC).filter(f => f.endsWith('.html')).sort((a, b) => (a === 'index.html' ? -1 : b === 'index.html' ? 1 : a.localeCompare(b)));
  for (const f of files) {
    const src = path.join(SRC, f);
    fs.writeFileSync(path.join(dest, f), unpublishedGuidesOut(fs.readFileSync(src, 'utf8'), live));
    urls.push([`${SITE}/tools/${f === 'index.html' ? '' : f.replace(/\.html$/, '')}`, lastmod(src)]);
  }
  return urls;
};

if (require.main === module) {   // node tools/build-free-tools.js <outDir>: build on its own and list the URLs
  const out = process.argv[2] || path.join(ROOT, 'dist');
  for (const [u, d] of module.exports(out)) console.log(d, u);
}
