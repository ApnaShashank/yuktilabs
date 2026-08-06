export default function AssessmentDetailLoading() {
  return (
    <main className="min-h-screen bg-dark py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8 animate-pulse">
        <div className="h-4 w-28 bg-card rounded-lg" />
        <div className="bg-card border border-border-dark rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border-dark pb-6">
            <div className="space-y-3">
              <div className="h-5 w-24 bg-surface rounded-full" />
              <div className="h-8 w-72 bg-surface rounded-xl" />
            </div>
            <div className="h-12 w-40 bg-surface rounded-2xl shrink-0" />
          </div>
          <div className="space-y-2">
            <div className="h-4 w-40 bg-surface rounded" />
            <div className="h-16 bg-surface rounded-xl w-full" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-surface border border-border-dark rounded-2xl h-24" />
            ))}
          </div>
          <div className="space-y-3">
            <div className="h-4 w-32 bg-surface rounded" />
            <div className="flex flex-wrap gap-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-8 w-32 bg-surface rounded-full" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
