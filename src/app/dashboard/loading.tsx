export default function DashboardLoading() {
  return (
    <div className="space-y-8 max-w-6xl mx-auto animate-pulse">
      
      {/* Welcome Banner Skeleton */}
      <div className="bg-card border border-border-dark rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3">
          <div className="h-8 w-72 bg-surface rounded-xl" />
          <div className="h-4 w-96 bg-surface rounded-lg" />
        </div>
        <div className="h-11 w-32 bg-surface rounded-2xl shrink-0" />
      </div>

      {/* Bento Grid Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-card border border-border-dark rounded-3xl p-6 space-y-4">
          <div className="h-5 w-40 bg-surface rounded-lg" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-surface rounded-2xl p-4 h-20" />
            ))}
          </div>
        </div>
        <div className="bg-surface rounded-3xl h-48" />
        
        <div className="md:col-span-2 bg-card border border-border-dark rounded-3xl p-6 space-y-4">
          <div className="h-5 w-48 bg-surface rounded-lg" />
          <div className="h-6 bg-surface rounded-lg w-full" />
          <div className="grid gap-1.5 h-6" style={{ gridTemplateColumns: "repeat(25, minmax(0, 1fr))" }}>
            {[...Array(25)].map((_, i) => (
              <div key={i} className="h-full rounded-md bg-surface" />
            ))}
          </div>
        </div>
        <div className="bg-card border border-border-dark rounded-3xl p-6 space-y-3">
          <div className="h-5 w-32 bg-surface rounded-lg" />
          <div className="h-10 bg-surface rounded-xl" />
          <div className="h-10 bg-surface rounded-xl" />
        </div>
      </div>

      {/* Recommendations Skeleton */}
      <div className="space-y-4">
        <div className="h-7 w-56 bg-surface rounded-xl" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-card border border-border-dark rounded-3xl p-6 space-y-3 h-48">
              <div className="h-4 w-24 bg-surface rounded-lg" />
              <div className="h-6 w-40 bg-surface rounded-xl" />
              <div className="h-12 bg-surface rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
