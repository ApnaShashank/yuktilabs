export default function AchievementsLoading() {
  return (
    <div className="space-y-8 max-w-6xl mx-auto animate-pulse">
      <div className="space-y-2">
        <div className="h-8 w-64 bg-surface rounded-xl" />
        <div className="h-4 w-96 bg-surface rounded-lg" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="bg-card border border-border-dark rounded-3xl p-6 h-56 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-surface" />
              <div className="space-y-2">
                <div className="h-5 w-32 bg-surface rounded-lg" />
                <div className="h-8 bg-surface rounded-lg w-full" />
              </div>
            </div>
            <div className="pt-3 border-t border-border-dark flex justify-between">
              <div className="h-3 w-12 bg-surface rounded" />
              <div className="h-3 w-20 bg-surface rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
