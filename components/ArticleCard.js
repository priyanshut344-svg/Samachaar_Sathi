'use client';
import { useState } from 'react';
import { Bookmark } from 'lucide-react';
import { timeAgo } from '@/lib/news';
import { useApp } from './Providers';

function Img({ src, className }) {
  const [ok, setOk] = useState(true);
  if (!src || !ok) return null;
  // Plain <img>: publisher image hosts vary, so next/image domain config is not practical.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setOk(false)} className={`object-cover bg-soft ${className}`} />;
}

function Meta({ a }) {
  return (
    <div className="flex items-center gap-3 text-xs text-muted">
      <span className="font-semibold text-fg truncate">{a.source}</span>
      {a.date && <time dateTime={a.date}>{timeAgo(a.date)}</time>}
    </div>
  );
}

function Save({ a }) {
  const { isBookmarked, toggleBookmark } = useApp();
  const on = isBookmarked(a);
  return (
    <button onClick={() => toggleBookmark(a)} aria-pressed={on} aria-label={on ? 'Remove bookmark' : 'Bookmark article'} className="p-1 -m-1 text-muted hover:text-fg shrink-0">
      <Bookmark size={18} fill={on ? 'currentColor' : 'none'} />
    </button>
  );
}

export default function ArticleCard({ a, variant = 'card' }) {
  const link = { href: a.link, target: '_blank', rel: 'noopener noreferrer' };

  if (variant === 'feature') {
    return (
      <article>
        {a.image && <a {...link} tabIndex={-1} aria-hidden="true"><Img src={a.image} className="w-full aspect-[16/9]" /></a>}
        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm font-semibold text-breaking">{a.category}</span><Save a={a} />
        </div>
        <h2 className="font-serif font-bold text-3xl md:text-4xl leading-tight mt-1"><a {...link} className="hover:underline">{a.title}</a></h2>
        {a.description && <p className="mt-3 text-lg text-muted font-serif leading-relaxed">{a.description}</p>}
        <div className="mt-3"><Meta a={a} /></div>
      </article>
    );
  }

  if (variant === 'compact') {
    return (
      <article className="flex gap-3 py-3 border-b border-rule last:border-0">
        <div className="flex-1 min-w-0">
          <h3 className="font-serif font-bold leading-snug"><a {...link} className="hover:underline">{a.title}</a></h3>
          <div className="mt-1"><Meta a={a} /></div>
        </div>
        <Img src={a.image} className="w-20 h-20 shrink-0" />
      </article>
    );
  }

  return (
    <article className="flex flex-col">
      {a.image && <a {...link} tabIndex={-1} aria-hidden="true"><Img src={a.image} className="w-full aspect-[3/2]" /></a>}
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs font-semibold text-breaking">{a.category}</span><Save a={a} />
      </div>
      <h3 className="font-serif font-bold text-xl leading-snug mt-1"><a {...link} className="hover:underline">{a.title}</a></h3>
      {a.description && <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-3">{a.description}</p>}
      <div className="mt-auto pt-3"><Meta a={a} /></div>
    </article>
  );
}
