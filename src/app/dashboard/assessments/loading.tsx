export default function AssessmentsLoading() {
  return (
    <div className="space-y-8 max-w-6xl mx-auto animate-pulse">
      <div className="space-y-2">
        <div className="h-8 w-56 bg-surface rounded-xl" />
        <div className="h-4 w-96 bg-surface rounded-lg" />
      </div>

      {/* Filter bar skeleton */}
      <div className="flex flex-col sm:flex-row items-center gap-4 justify-between bg-card border border-border-dark p-4 rounded-2xl">
        <div className="flex items-center gap-2">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-9 w-28 bg-surface rounded-xl" />
          ))}
        </div>
        <div className="h-10 w-full sm:w-72 bg-surface rounded-xl" />
      </div>

      {/* Cards grid skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="bg-card border border-border-dark rounded-3xl p-6 flex items-start gap-4 h-36">
            <div className="w-12 h-12 rounded-2xl bg-surface shrink-0" />
            <div className="flex-1 space-y-3">
              <div className="flex justify-between">
                <div className="h-4 w-20 bg-surface rounded-lg" />
                <div className="h-4 w-16 bg-surface rounded-lg" />
              </div>
              <div className="h-5 w-3/4 bg-surface rounded-xl" />
              <div className="h-8 bg-surface rounded-lg w-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
