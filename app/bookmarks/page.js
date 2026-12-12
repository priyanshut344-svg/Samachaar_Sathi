'use client';
import ArticleCard from '@/components/ArticleCard';
import { Empty } from '@/components/States';
import { useApp } from '@/components/Providers';

export default function Page() {
  const { bookmarks } = useApp();
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="font-serif font-black text-3xl md:text-4xl">Saved articles</h1>
      <p className="text-muted mt-1">Stored in this browser only.</p>
      <div className="border-b-2 border-fg mt-4 mb-8" />
      {bookmarks.length === 0
        ? <Empty title="Nothing saved yet" hint="Tap the bookmark icon on any story to keep it here." />
        : <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">{bookmarks.map((a) => <ArticleCard key={a.id} a={a} />)}</div>}
    </div>
  );
}
