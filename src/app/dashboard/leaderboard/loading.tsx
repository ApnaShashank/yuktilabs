export default function LeaderboardLoading() {
  return (
    <div className="space-y-8 max-w-6xl mx-auto animate-pulse">
      <div className="space-y-2">
        <div className="h-8 w-52 bg-surface rounded-xl" />
        <div className="h-4 w-96 bg-surface rounded-lg" />
      </div>
      <div className="bg-card border border-border-dark rounded-3xl overflow-hidden shadow-xl">
        <div className="bg-surface border-b border-border-dark px-6 py-4 grid grid-cols-12 gap-4">
          <div className="col-span-2 h-3 bg-card rounded" />
          <div className="col-span-6 h-3 bg-card rounded" />
          <div className="col-span-2 h-3 bg-card rounded ml-auto" />
          <div className="col-span-2 h-3 bg-card rounded ml-auto" />
        </div>
        <div className="divide-y divide-border-dark">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="px-6 py-4 grid grid-cols-12 items-center gap-4">
              <div className="col-span-2 h-4 w-8 bg-surface rounded" />
              <div className="col-span-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-surface shrink-0" />
                <div className="h-4 w-32 bg-surface rounded" />
              </div>
              <div className="col-span-2 h-4 w-16 bg-surface rounded ml-auto" />
              <div className="col-span-2 h-4 w-16 bg-surface rounded ml-auto" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
