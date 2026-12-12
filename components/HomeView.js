'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import ArticleCard from './ArticleCard';
import { ErrorBox, SampleBanner, Skeleton } from './States';
import { useNews } from '@/lib/useNews';

const SECTIONS = [
  ['india', 'India News'], ['world', 'World News'], ['technology', 'Technology'],
  ['business', 'Business'], ['sports', 'Sports'], ['entertainment', 'Entertainment'],
];

function Heading({ title, href }) {
  return (
    <div className="flex items-end justify-between border-b-2 border-fg pb-2 mb-6">
      <h2 className="font-serif font-black text-2xl">{title}</h2>
      {href && <Link href={href} className="text-sm font-medium hover:underline">View all</Link>}
    </div>
  );
}

// Sections load only when scrolled near, to save API credits.
function Section({ slug, title }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { rootMargin: '300px' });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={ref} className="mt-14 min-h-40">
      <Heading title={title} href={`/category/${slug}`} />
      {seen && <SectionBody slug={slug} />}
    </section>
  );
}
function SectionBody({ slug }) {
  const n = useNews({ category: slug });
  if (n.loading) return <Skeleton count={4} />;
  if (n.error) return <ErrorBox code={n.error} onRetry={n.reload} />;
  return <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">{n.items.slice(0, 4).map((a) => <ArticleCard key={a.id} a={a} />)}</div>;
}

export default function HomeView() {
  const top = useNews({ category: 'home' });
  const latest = useNews({ category: 'latest' });
  const hero = top.items.find((a) => a.image) || top.items[0];
  const headlines = top.items.filter((a) => a !== hero).slice(0, 6);
  const shown = new Set(top.items.map((a) => a.title.toLowerCase().slice(0, 60)));
  const feed = latest.items.filter((a) => !shown.has(a.title.toLowerCase().slice(0, 60)));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {top.sample && <SampleBanner />}
      {top.loading ? <Skeleton count={3} /> : top.error ? <ErrorBox code={top.error} onRetry={top.reload} /> : hero && (
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 lg:pr-8 lg:border-r border-rule"><ArticleCard a={hero} variant="feature" /></div>
          <aside className="lg:col-span-4">
            <h2 className="font-serif font-black text-xl border-b-2 border-fg pb-2">Top headlines</h2>
            {headlines.map((a) => <ArticleCard key={a.id} a={a} variant="compact" />)}
          </aside>
        </div>
      )}

      <section className="mt-14">
        <Heading title="Latest news" />
        {latest.loading ? <Skeleton /> : latest.error && !feed.length ? <ErrorBox code={latest.error} onRetry={latest.reload} /> : (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">{feed.map((a) => <ArticleCard key={a.id} a={a} />)}</div>
            {latest.error && <div className="mt-6"><ErrorBox code={latest.error} onRetry={latest.loadMore} /></div>}
            {latest.next && !latest.error && (
              <div className="text-center mt-10">
                <button onClick={latest.loadMore} disabled={latest.loadingMore} className="px-6 py-2.5 border border-fg text-sm font-medium hover:bg-soft disabled:opacity-50">
                  {latest.loadingMore ? 'Loading…' : 'Load more'}
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {SECTIONS.map(([slug, title]) => <Section key={slug} slug={slug} title={title} />)}
    </div>
  );
}
