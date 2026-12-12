// NewsData.io utilities. fetchNews() runs on the server only (reads the secret key).
// getNews() is the browser-side helper that talks to our /api/news proxy.
const BASE = 'https://newsdata.io/api/1/latest';
const LANGUAGES = 'en'; // e.g. 'en,hi' to include Hindi

export const CATEGORIES = [
  { slug: 'home', label: 'Home', href: '/' },
  { slug: 'india', label: 'India', href: '/category/india' },
  { slug: 'world', label: 'World', href: '/category/world' },
  { slug: 'politics', label: 'Politics', href: '/category/politics' },
  { slug: 'business', label: 'Business', href: '/category/business' },
  { slug: 'technology', label: 'Technology', href: '/category/technology' },
  { slug: 'sports', label: 'Sports', href: '/category/sports' },
  { slug: 'entertainment', label: 'Entertainment', href: '/category/entertainment' },
  { slug: 'education', label: 'Education', href: '/category/education' },
  { slug: 'health', label: 'Health', href: '/category/health' },
];

// Our category -> NewsData.io query parameters
const MAP = {
  home: { category: 'top', country: 'in' },
  latest: { country: 'in' },
  india: { category: 'domestic', country: 'in' },
  world: { category: 'world' },
  politics: { category: 'politics', country: 'in' },
  business: { category: 'business', country: 'in' },
  technology: { category: 'technology', country: 'in' },
  sports: { category: 'sports', country: 'in' },
  entertainment: { category: 'entertainment', country: 'in' },
  education: { category: 'education', country: 'in' },
  health: { category: 'health', country: 'in' },
};
export const isValidCategory = (s) => Object.prototype.hasOwnProperty.call(MAP, s);

const LABELS = { domestic: 'India', top: 'Top Story', world: 'World' };
const clean = (v) => (typeof v === 'string' && v.trim() && !/ONLY AVAILABLE IN/i.test(v) ? v.trim() : '');

export function normalize(a) {
  const title = clean(a.title);
  const link = clean(a.link);
  if (!title || !link) return null;
  const cat = Array.isArray(a.category) ? a.category[0] : a.category;
  const desc = clean(a.description);
  return {
    id: a.article_id || link,
    title,
    link,
    description: desc.length > 220 ? desc.slice(0, 217).trimEnd() + '…' : desc,
    image: clean(a.image_url),
    source: clean(a.source_name) || clean(a.source_id) || 'Unknown source',
    category: LABELS[cat] || (cat ? cat[0].toUpperCase() + cat.slice(1) : 'News'),
    date: a.pubDate ? new Date(a.pubDate.replace(' ', 'T') + 'Z').toISOString() : null,
  };
}

export function dedupe(list) {
  const seen = new Set();
  return list.filter((a) => {
    const k = a.link.split('?')[0] + '|' + a.title.toLowerCase().slice(0, 60);
    const t = a.title.toLowerCase().slice(0, 60);
    if (seen.has(k) || seen.has(t)) return false;
    seen.add(k); seen.add(t);
    return true;
  });
}

export function timeAgo(iso) {
  if (!iso) return '';
  const m = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 60000));
  if (m < 1) return 'Just now';
  if (m < 60) return `${m} min ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} hr ago`;
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

// ---- server ----
export async function fetchNews({ category = 'home', q = '', page = '' }) {
  const key = process.env.NEWSDATA_API_KEY;
  if (!key || key === 'your_api_key') throw new Error('no_key');
  const p = new URLSearchParams({ apikey: key, language: LANGUAGES, removeduplicate: '1' });
  if (q) p.set('q', q.slice(0, 100));
  else Object.entries(MAP[category] || MAP.home).forEach(([k, v]) => p.set(k, v));
  if (page) p.set('page', page);

  const res = await fetch(`${BASE}?${p}`, { next: { revalidate: 900 } }); // cache 15 min
  const json = await res.json().catch(() => ({}));
  if (res.status === 429) throw new Error('rate_limited');
  if (!res.ok || json.status !== 'success') throw new Error('error');
  return {
    status: 'ok',
    items: dedupe((json.results || []).map(normalize).filter(Boolean)),
    next: json.nextPage || null,
  };
}

// ---- client ----
const memo = new Map(); // url -> { t, promise }
export function getNews({ category = 'home', q = '', page = '' }) {
  const p = new URLSearchParams();
  if (q) p.set('q', q); else p.set('category', category);
  if (page) p.set('page', page);
  const url = `/api/news?${p}`;
  const hit = memo.get(url);
  if (hit && Date.now() - hit.t < 10 * 60 * 1000) return hit.promise;
  const promise = fetch(url)
    .then((r) => r.json().catch(() => ({ status: 'error' })))
    .then((j) => { if (j.status !== 'ok') throw new Error(j.status || 'error'); return j; })
    .catch((e) => { memo.delete(url); throw e; });
  memo.set(url, { t: Date.now(), promise });
  return promise;
}
