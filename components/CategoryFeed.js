'use client';
import ArticleCard from './ArticleCard';
import { Empty, ErrorBox, SampleBanner, Skeleton } from './States';
import { useNews } from '@/lib/useNews';

export default function CategoryFeed({ category, q = '', title, subtitle }) {
  const n = useNews({ category, q });
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="font-serif font-black text-3xl md:text-4xl">{title}</h1>
      {subtitle && <p className="text-muted mt-1">{subtitle}</p>}
      <div className="border-b-2 border-fg mt-4 mb-8" />
      {n.sample && <SampleBanner />}
      {n.loading ? <Skeleton /> : (
        <>
          {n.items.length === 0 && !n.error && <Empty title="No stories found" hint="Try a different keyword or category." />}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {n.items.map((a) => <ArticleCard key={a.id} a={a} />)}
          </div>
          {n.error && <div className="mt-8"><ErrorBox code={n.error} onRetry={n.items.length ? n.loadMore : n.reload} /></div>}
          {n.next && !n.error && (
            <div className="text-center mt-10">
              <button onClick={n.loadMore} disabled={n.loadingMore} className="px-6 py-2.5 border border-fg text-sm font-medium hover:bg-soft disabled:opacity-50">
                {n.loadingMore ? 'Loading…' : 'Load more'}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
