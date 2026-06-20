export default function ThankYouPage({ config, answers }) {
  return (
    <main className="mx-auto min-h-dvh w-full max-w-5xl px-5 py-10 md:py-16">
      <section className="quiz-card animate-fadeSlide rounded-[8px] border border-white/12 bg-[#1e1e1e]/68 p-5 shadow-frost backdrop-blur-2xl md:p-10">
        <div className="mb-8 inline-flex rounded-full border border-doca-sand/20 bg-doca-sand/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.26em] text-doca-sand">
          Diagnóstico recebido
        </div>
        <h1 className="max-w-4xl text-balance text-3xl font-bold leading-tight text-white md:text-5xl">
          {config.thankYou.title}
        </h1>

        <div className="mt-10">
          <h2 className="text-2xl font-bold text-doca-sand">{config.thankYou.summaryTitle}</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {config.steps.map((step) => (
              <article
                key={step.id}
                className="rounded-[8px] border border-white/10 bg-white/[0.055] p-4 backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-doca-sand/30"
              >
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-doca-sand/55">{step.label}</p>
                <p className="mt-2 text-lg font-semibold text-white">{answers[step.id]}</p>
              </article>
            ))}
          </div>
        </div>

        <p className="mt-8 max-w-3xl text-lg leading-8 text-doca-gray/78">
          {config.thankYou.finalMessage}
        </p>
      </section>
    </main>
  );
}
