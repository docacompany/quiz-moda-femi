export default function OptionButton({ option, selected, onClick, index = 0 }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`option-enter group min-h-16 w-full rounded-[8px] border px-5 py-4 text-left text-base font-semibold transition duration-300 md:text-lg ${
        selected
          ? 'selected-option border-doca-sand bg-doca-sand text-doca-black shadow-active'
          : 'border-white/12 bg-white/[0.055] text-doca-gray hover:-translate-y-0.5 hover:border-doca-guava/80 hover:bg-white/[0.095] hover:shadow-glow'
      }`}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <span className="flex items-center gap-3">
        <span
          className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border transition ${
            selected ? 'border-doca-black bg-doca-green' : 'border-white/30 bg-white/5 group-hover:border-doca-guava'
          }`}
        >
          <span className={`h-2.5 w-2.5 rounded-full ${selected ? 'bg-doca-sand' : 'bg-transparent'}`} />
        </span>
        {option}
      </span>
    </button>
  );
}
