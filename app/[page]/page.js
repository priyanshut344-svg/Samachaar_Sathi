import { notFound } from 'next/navigation';

const PAGES = {
  about: ['About Us', ['Samachaar Saathi is a news aggregator for Indian readers. We bring headlines from many publishers into one clean, readable front page.', 'We show headlines, short summaries and attribution only. Every story opens on the original publisher’s website, where the full article lives.']],
  contact: ['Contact', ['For feedback, corrections or takedown requests, write to us at the address below.', 'Email: contact@example.com (replace with your real address before launch).']],
  privacy: ['Privacy Policy', ['We do not require an account. Your saved articles and theme choice are stored only in your browser’s local storage and never sent to us.', 'Search terms are sent to our server and to NewsData.io to fetch results. Publisher sites you open have their own privacy policies. Replace this text with a reviewed policy before launch.']],
  terms: ['Terms and Conditions', ['Samachaar Saathi links to third-party articles and is not responsible for their content or accuracy. Headlines and summaries remain the property of their publishers.', 'Use of the site is at your own risk. Replace this text with reviewed terms before launch.']],
};

export function generateStaticParams() { return Object.keys(PAGES).map((page) => ({ page })); }
export const dynamicParams = false;
export function generateMetadata({ params }) { return { title: PAGES[params.page]?.[0] }; }

export default function Page({ params }) {
  const p = PAGES[params.page];
  if (!p) notFound();
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="font-serif font-black text-4xl">{p[0]}</h1>
      <div className="border-b-2 border-fg mt-4 mb-6" />
      {p[1].map((t, i) => <p key={i} className="font-serif text-lg leading-relaxed mb-4">{t}</p>)}
    </div>
  );
}
