export default function LoadingState({ message = 'Enviando diagnóstico...' }) {
  return (
    <div className="flex items-center gap-3 rounded-[8px] border border-doca-sand/20 bg-doca-sand/10 px-4 py-3 text-sm font-semibold text-doca-sand">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-doca-sand/30 border-t-doca-sand" />
      {message}
    </div>
  );
}
