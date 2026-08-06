export default function SettingsLoading() {
  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-pulse">
      <div className="space-y-2">
        <div className="h-8 w-32 bg-surface rounded-xl" />
        <div className="h-4 w-72 bg-surface rounded-lg" />
      </div>
      {[...Array(6)].map((_, i) => (
        <div key={i} className="bg-card border border-border-dark rounded-3xl p-6 space-y-5">
          <div className="h-5 w-40 bg-surface rounded-lg" />
          <div className="space-y-4">
            {[...Array(3)].map((_, j) => (
              <div key={j} className="space-y-1.5">
                <div className="h-3 w-24 bg-surface rounded" />
                <div className="h-11 bg-surface rounded-2xl w-full" />
              </div>
            ))}
          </div>
          <div className="flex justify-end">
            <div className="h-10 w-32 bg-surface rounded-2xl" />
          </div>
        </div>
      ))}
    </div>
  );
}
