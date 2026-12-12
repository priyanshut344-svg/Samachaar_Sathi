'use client';
import { useEffect, useState } from 'react';
import { getNews, dedupe } from './news';

const sampleItems = () =>
  Array.from({ length: 8 }, (_, i) => ({
    id: 'sample-' + i, title: `Sample headline ${i + 1}`,
    description: 'Sample content. Add NEWSDATA_API_KEY to .env.local to see live news.',
    link: 'https://newsdata.io', image: '', source: 'Sample', category: 'Sample', date: null,
  }));

export function useNews({ category = 'home', q = '' } = {}) {
  const [s, setS] = useState({ items: [], next: null, loading: true, loadingMore: false, error: null, sample: false });
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let live = true;
    setS({ items: [], next: null, loading: true, loadingMore: false, error: null, sample: false });
    getNews({ category, q })
      .then((d) => live && setS({ items: d.items, next: d.next, loading: false, loadingMore: false, error: null, sample: false }))
      .catch((e) => {
        if (!live) return;
        if (e.message === 'no_key') setS({ items: sampleItems(), next: null, loading: false, loadingMore: false, error: null, sample: true });
        else setS((x) => ({ ...x, loading: false, error: e.message }));
      });
    return () => { live = false; };
  }, [category, q, tick]);

  const loadMore = async () => {
    if (!s.next || s.loadingMore) return;
    setS((x) => ({ ...x, loadingMore: true, error: null }));
    try {
      const d = await getNews({ category, q, page: s.next });
      setS((x) => ({ ...x, items: dedupe([...x.items, ...d.items]), next: d.next, loadingMore: false }));
    } catch (e) {
      setS((x) => ({ ...x, loadingMore: false, error: e.message }));
    }
  };
  return { ...s, loadMore, reload: () => setTick((t) => t + 1) };
}
