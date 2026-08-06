export default function ProfileLoading() {
  return (
    <div className="space-y-8 max-w-6xl mx-auto animate-pulse">
      <div className="space-y-2">
        <div className="h-8 w-40 bg-surface rounded-xl" />
        <div className="h-4 w-80 bg-surface rounded-lg" />
      </div>
      
      {/* Profile card skeleton */}
      <div className="bg-card border border-border-dark rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center gap-6">
        <div className="w-24 h-24 rounded-3xl bg-surface shrink-0" />
        <div className="flex-1 space-y-4">
          <div className="space-y-2">
            <div className="h-7 w-48 bg-surface rounded-xl" />
            <div className="h-4 w-72 bg-surface rounded-lg" />
          </div>
          <div className="h-4 w-40 bg-surface rounded-lg" />
        </div>
        <div className="flex gap-3 shrink-0">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="w-28 h-20 bg-surface rounded-2xl" />
          ))}
        </div>
      </div>

      {/* History skeleton */}
      <div className="space-y-4">
        <div className="h-7 w-48 bg-surface rounded-xl" />
        <div className="bg-card border border-border-dark rounded-3xl overflow-hidden divide-y divide-border-dark">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="p-5 flex justify-between items-center">
              <div className="space-y-2">
                <div className="h-5 w-48 bg-surface rounded-lg" />
                <div className="h-3 w-32 bg-surface rounded" />
              </div>
              <div className="flex items-center gap-4">
                <div className="h-8 w-16 bg-surface rounded-lg" />
                <div className="h-7 w-20 bg-surface rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
