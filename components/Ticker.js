'use client';
import { useNews } from '@/lib/useNews';

export default function Ticker() {
  const { items, sample } = useNews({ category: 'home' });
  if (!items.length) return <div className="h-9 border-t border-rule" />;
  const list = items.slice(0, 10);
  const row = (suffix) => list.map((a) => (
    <a key={a.id + suffix} href={a.link} target="_blank" rel="noopener noreferrer" className="px-5 text-sm whitespace-nowrap hover:underline">{a.title}</a>
  ));
  return (
    <div className="border-t border-rule flex items-center bg-soft">
      <span className="bg-breaking text-white text-xs font-bold tracking-wide px-3 h-9 flex items-center shrink-0">{sample ? 'SAMPLE' : 'BREAKING'}</span>
      <div className="ticker overflow-hidden flex-1 h-9 flex items-center">
        <div className="ticker-track">{row('a')}<span aria-hidden="true" className="flex">{row('b')}</span></div>
      </div>
    </div>
  );
}
