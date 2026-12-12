import CategoryFeed from '@/components/CategoryFeed';
import { Empty } from '@/components/States';

export const metadata = { title: 'Search' };
export default function Page({ searchParams }) {
  const q = (searchParams?.q || '').toString().trim();
  if (!q) return <div className="mx-auto max-w-7xl px-4 py-8"><Empty title="Search the news" hint="Type a keyword in the search box above." /></div>;
  return <CategoryFeed key={q} category="latest" q={q} title={`Results for “${q}”`} />;
}
