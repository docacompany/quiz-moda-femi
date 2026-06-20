import { formatPhone } from '../utils/formatPhone';

export default function TextInputStep({ step, value, onChange, onSubmit, error, submitting, isLast }) {
  const handleChange = (event) => {
    const nextValue = step.type === 'phone' ? formatPhone(event.target.value) : event.target.value;
    onChange(nextValue);
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <input
        value={value || ''}
        onChange={handleChange}
        placeholder={step.placeholder}
        inputMode={step.type === 'phone' ? 'tel' : 'text'}
        className="h-16 w-full rounded-[8px] border border-white/12 bg-white/[0.07] px-5 text-lg font-semibold text-doca-gray outline-none transition placeholder:text-doca-sand/35 focus:-translate-y-0.5 focus:border-doca-sand focus:bg-white/[0.105] focus:shadow-active"
      />
      {error ? <p className="text-sm font-semibold text-doca-sand">{error}</p> : null}
      <button
        type="submit"
        disabled={submitting}
        className="premium-button h-14 w-full rounded-[8px] bg-doca-guava px-6 text-base font-bold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-[#b7564d] disabled:cursor-wait disabled:opacity-70"
      >
        {submitting ? 'Enviando diagnóstico...' : isLast ? 'Finalizar diagnóstico' : 'Continuar'}
      </button>
    </form>
  );
}
