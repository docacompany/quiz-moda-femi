export default function ProgressBar({ progress }) {
  return (
    <div className="mb-8" aria-hidden="true">
      <div className="h-2 overflow-hidden rounded-full border border-white/10 bg-white/[0.075] shadow-inner">
        <div
          className="progress-energy relative h-full rounded-full bg-gradient-to-r from-doca-guava via-doca-sand to-doca-green transition-[width] duration-700 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
