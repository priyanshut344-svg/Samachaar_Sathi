'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Bookmark, Moon, Search, Sun, X } from 'lucide-react';
import Logo from './Logo';
import Ticker from './Ticker';
import { CATEGORIES } from '@/lib/news';
import { useApp } from './Providers';

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { dark, toggleTheme, bookmarks } = useApp();
  const [date, setDate] = useState('');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setDate(new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
  }, []);

  const submit = (e) => {
    e.preventDefault();
    if (!q.trim()) return;
    router.push('/search?q=' + encodeURIComponent(q.trim()));
    setOpen(false);
  };
  const active = (c) => (c.slug === 'home' ? pathname === '/' : pathname === c.href);
  const btn = 'p-2 hover:bg-soft';

  return (
    <header className="border-b border-rule">
      <div className="h-1 flex" aria-hidden="true"><span className="flex-1 bg-saffron" /><span className="flex-1 bg-bg" /><span className="flex-1 bg-india" /></div>
      <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between gap-4">
        <Logo />
        <div className="hidden lg:block text-sm text-muted">{date}</div>
        <div className="flex items-center gap-1">
          <form onSubmit={submit} className="hidden md:flex items-center border border-rule">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search news" aria-label="Search news"
              className="bg-transparent px-3 py-1.5 text-sm w-48 outline-none placeholder:text-muted" />
            <button className={btn} aria-label="Search"><Search size={18} /></button>
          </form>
          <button className={`${btn} md:hidden`} onClick={() => setOpen(!open)} aria-label="Toggle search">{open ? <X size={20} /> : <Search size={20} />}</button>
          <button className={btn} onClick={toggleTheme} aria-label="Toggle dark mode">{dark ? <Sun size={20} /> : <Moon size={20} />}</button>
          <Link href="/bookmarks" className={`${btn} relative`} aria-label="Saved articles">
            <Bookmark size={20} />
            {bookmarks.length > 0 && <span className="absolute -top-0.5 -right-0.5 bg-breaking text-white text-[10px] min-w-4 h-4 px-1 flex items-center justify-center">{bookmarks.length}</span>}
          </Link>
        </div>
      </div>
      {open && (
        <form onSubmit={submit} className="md:hidden px-4 pb-3 flex border-t border-rule pt-3 gap-2">
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search news" aria-label="Search news"
            className="flex-1 bg-transparent border border-rule px-3 py-2 text-sm outline-none" />
          <button className="px-4 bg-fg text-bg text-sm">Search</button>
        </form>
      )}
      <nav aria-label="Categories" className="border-t border-rule">
        <ul className="mx-auto max-w-7xl px-2 flex overflow-x-auto scrollbar-none">
          {CATEGORIES.map((c) => (
            <li key={c.slug} className="shrink-0">
              <Link href={c.href} aria-current={active(c) ? 'page' : undefined}
                className={`block px-3 py-3 text-sm font-medium border-b-2 ${active(c) ? 'border-breaking text-breaking' : 'border-transparent hover:border-rule'}`}>
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <Ticker />
    </header>
  );
}
