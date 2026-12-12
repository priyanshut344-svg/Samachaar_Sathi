import Link from 'next/link';
import Logo from './Logo';

export default function Footer() {
  const links = [['About Us', '/about'], ['Contact', '/contact'], ['Privacy Policy', '/privacy'], ['Terms and Conditions', '/terms']];
  return (
    <footer className="border-t-2 border-fg mt-20">
      <div className="mx-auto max-w-7xl px-4 py-10 flex flex-col md:flex-row gap-8 justify-between">
        <div>
          <Logo size="sm" />
          <p className="mt-3 text-sm text-muted font-serif italic">Desh Duniya Ki Har Khabar, Ek Saath.</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {links.map(([l, h]) => <li key={h}><Link href={h} className="hover:underline">{l}</Link></li>)}
        </ul>
      </div>
      <div className="border-t border-rule text-xs text-muted">
        <p className="mx-auto max-w-7xl px-4 py-4">© {new Date().getFullYear()} Samachaar Saathi. Headlines and summaries belong to their publishers; every story links to the original source. News data from NewsData.io.</p>
      </div>
    </footer>
  );
}
