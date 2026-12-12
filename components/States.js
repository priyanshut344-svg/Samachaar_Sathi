export const Skeleton = ({ count = 6 }) => (
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8" aria-busy="true" aria-label="Loading news">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="animate-pulse">
        <div className="aspect-[3/2] bg-soft" /><div className="h-3 w-16 bg-soft mt-4" />
        <div className="h-5 bg-soft mt-3" /><div className="h-5 w-3/4 bg-soft mt-2" /><div className="h-3 w-1/2 bg-soft mt-4" />
      </div>
    ))}
  </div>
);

const MSG = {
  rate_limited: 'The free NewsData.io limit has been reached for now. Try again in a few minutes.',
  error: 'We couldn’t load the news. Check your connection and try again.',
};

export const ErrorBox = ({ code, onRetry }) => (
  <div role="alert" className="border border-rule p-6 text-center">
    <p>{MSG[code] || MSG.error}</p>
    {onRetry && <button onClick={onRetry} className="mt-3 px-4 py-2 border border-fg text-sm hover:bg-soft">Try again</button>}
  </div>
);

export const Empty = ({ title, hint }) => (
  <div className="border border-rule p-10 text-center">
    <p className="font-serif text-xl font-bold">{title}</p>
    {hint && <p className="mt-2 text-muted text-sm">{hint}</p>}
  </div>
);

export const SampleBanner = () => (
  <p className="border border-saffron bg-soft text-sm px-4 py-2 mb-6">
    Showing sample content. Add <code>NEWSDATA_API_KEY</code> to <code>.env.local</code> and restart the server to load live news.
  </p>
);
