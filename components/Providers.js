'use client';
import { createContext, useContext, useEffect, useState } from 'react';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

export default function Providers({ children }) {
  const [dark, setDark] = useState(false);
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'));
    try { setBookmarks(JSON.parse(localStorage.getItem('ss_bookmarks') || '[]')); } catch {}
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try { localStorage.setItem('ss_theme', next ? 'dark' : 'light'); } catch {}
  };
  const toggleBookmark = (a) => {
    setBookmarks((prev) => {
      const next = prev.some((b) => b.id === a.id) ? prev.filter((b) => b.id !== a.id) : [a, ...prev];
      try { localStorage.setItem('ss_bookmarks', JSON.stringify(next)); } catch {}
      return next;
    });
  };
  const isBookmarked = (a) => bookmarks.some((b) => b.id === a.id);

  return <Ctx.Provider value={{ dark, toggleTheme, bookmarks, toggleBookmark, isBookmarked }}>{children}</Ctx.Provider>;
}
