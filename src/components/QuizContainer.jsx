import LoadingState from './LoadingState';
import ProgressBar from './ProgressBar';
import QuizStep from './QuizStep';

export default function QuizContainer({
  config,
  stepIndex,
  answers,
  error,
  submitError,
  submitting,
  onSelect,
  onTextChange,
  onTextSubmit,
  onBack,
}) {
  const step = config.steps[stepIndex];
  const progress = config.visualProgressByStep[stepIndex] || 0;

  return (
    <main className="mx-auto grid min-h-dvh w-full max-w-4xl place-items-center px-5 py-10">
      <div className="quiz-card animate-cardFloat w-full rounded-[8px] border border-white/12 bg-[#1e1e1e]/68 p-5 shadow-frost backdrop-blur-2xl md:p-9">
        <ProgressBar progress={progress} />
        <QuizStep
          key={step.id}
          step={step}
          value={answers[step.id]}
          onSelect={onSelect}
          onTextChange={(value) => onTextChange(step, value)}
          onTextSubmit={(event) => onTextSubmit(event, step)}
          error={error}
          submitting={submitting}
          isLast={stepIndex === config.steps.length - 1}
        />

        {submitError ? (
          <div className="mt-5 rounded-[8px] border border-doca-guava/40 bg-doca-guava/15 px-4 py-3 text-sm font-semibold text-doca-sand">
            {submitError}
          </div>
        ) : null}

        {submitting ? <div className="mt-5"><LoadingState /></div> : null}

        {stepIndex > 0 ? (
          <button
            type="button"
            onClick={onBack}
            disabled={submitting}
            className="mt-7 text-sm font-bold uppercase tracking-[0.24em] text-doca-sand/70 transition hover:text-doca-sand disabled:opacity-50"
          >
            Voltar
          </button>
        ) : null}
      </div>
    </main>
  );
}
