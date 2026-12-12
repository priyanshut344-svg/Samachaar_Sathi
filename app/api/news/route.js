import { fetchNews, isValidCategory } from '@/lib/news';

// Lightweight proxy: keeps NEWSDATA_API_KEY on the server.
export async function GET(request) {
  const sp = new URL(request.url).searchParams;
  const category = sp.get('category') || 'home';
  const q = (sp.get('q') || '').trim();
  const page = (sp.get('page') || '').replace(/[^\w-]/g, '').slice(0, 100);
  if (!q && !isValidCategory(category)) return Response.json({ status: 'error' }, { status: 400 });
  try {
    const data = await fetchNews({ category, q, page });
    return Response.json(data, { headers: { 'Cache-Control': 'public, s-maxage=900, stale-while-revalidate=300' } });
  } catch (e) {
    if (e.message === 'no_key') return Response.json({ status: 'no_key' });
    if (e.message === 'rate_limited') return Response.json({ status: 'rate_limited' }, { status: 429 });
    return Response.json({ status: 'error' }, { status: 502 });
  }
}
