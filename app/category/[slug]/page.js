import { notFound } from 'next/navigation';
import CategoryFeed from '@/components/CategoryFeed';
import { CATEGORIES } from '@/lib/news';

export function generateMetadata({ params }) {
  const c = CATEGORIES.find((x) => x.slug === params.slug);
  return { title: c ? c.label : 'Not found' };
}
export default function Page({ params }) {
  const c = CATEGORIES.find((x) => x.slug === params.slug && x.slug !== 'home');
  if (!c) notFound();
  return <CategoryFeed category={c.slug} title={c.label} />;
}
