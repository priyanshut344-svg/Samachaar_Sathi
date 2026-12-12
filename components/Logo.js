import Link from 'next/link';

export default function Logo({ size = 'lg' }) {
  return (
    <Link href="/" className="inline-block leading-none" aria-label="Samachaar Saathi home">
      <span className={`block font-serif font-black tracking-tight ${size === 'lg' ? 'text-3xl md:text-4xl' : 'text-2xl'}`}>Samachaar Saathi</span>
      <span className="mt-1 flex items-center gap-2">
        <span className="text-sm text-muted">समाचार साथी</span>
        <span className="flex h-[3px] w-14" aria-hidden="true">
          <span className="flex-1 bg-saffron" /><span className="flex-1 bg-rule" /><span className="flex-1 bg-india" />
        </span>
      </span>
    </Link>
  );
}
