function highlightHeadline(text, highlights) {
  const pattern = new RegExp(`(${highlights.map((item) => item.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');

  return text.split(pattern).map((part) => {
    const isHighlight = highlights.some((item) => item.toLowerCase() === part.toLowerCase());
    return { text: part, isHighlight };
  });
}

export default function StartScreen({ config, onStart }) {
  const { start } = config;
  const parts = highlightHeadline(start.headline, start.highlights);

  return (
    <main className="mx-auto grid min-h-dvh w-full max-w-6xl place-items-center px-5 py-12">
      <section className="w-full animate-fadeSlide">
        <div className="max-w-4xl">
          <div className="mb-7 inline-flex rounded-full border border-doca-sand/20 bg-white/[0.06] px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-doca-sand shadow-frost backdrop-blur-xl">
            {start.badge}
          </div>
          <h1 className="text-balance text-4xl font-extrabold leading-[1.03] text-white md:text-7xl">
            {parts.map((part, index) => (
              <span key={`${part.text}-${index}`} className={part.isHighlight ? 'headline-highlight' : ''}>
                {part.text}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-doca-gray/78 md:text-xl">
            {start.subheadline}
          </p>
          <button
            type="button"
            onClick={onStart}
            className="premium-button mt-9 h-14 min-w-64 rounded-[8px] bg-doca-guava px-7 text-base font-bold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-[#b7564d] focus:outline-none focus:ring-2 focus:ring-doca-sand/70"
          >
            {start.button}
          </button>
        </div>
      </section>
    </main>
  );
}
