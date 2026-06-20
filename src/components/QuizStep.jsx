import OptionButton from './OptionButton';
import TextInputStep from './TextInputStep';

export default function QuizStep({
  step,
  value,
  onSelect,
  onTextChange,
  onTextSubmit,
  error,
  submitting,
  isLast,
}) {
  return (
    <section key={step.id} className="animate-fadeSlide">
      <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-doca-guava">Diagnóstico comercial</p>
      <h2 className="mb-7 text-balance text-3xl font-bold leading-tight text-white md:text-5xl">
        {step.question}
      </h2>

      {step.type === 'single_choice' ? (
        <div className="space-y-3">
          {step.options.map((option, index) => (
            <OptionButton
              key={option}
              option={option}
              index={index}
              selected={value === option}
              onClick={() => onSelect(step, option)}
            />
          ))}
          {error ? <p className="pt-2 text-sm font-semibold text-doca-sand">{error}</p> : null}
        </div>
      ) : (
        <TextInputStep
          step={step}
          value={value}
          onChange={onTextChange}
          onSubmit={onTextSubmit}
          error={error}
          submitting={submitting}
          isLast={isLast}
        />
      )}
    </section>
  );
}
