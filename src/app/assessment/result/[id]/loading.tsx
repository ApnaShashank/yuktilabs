export default function ResultLoading() {
  return (
    <main className="min-h-screen bg-dark py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-xl bg-card border border-border-dark rounded-3xl p-6 sm:p-10 space-y-8 text-center animate-pulse">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-20 h-20 rounded-3xl bg-surface" />
          <div className="space-y-2">
            <div className="h-5 w-32 bg-surface rounded-full mx-auto" />
            <div className="h-8 w-56 bg-surface rounded-xl mx-auto" />
            <div className="h-4 w-72 bg-surface rounded mx-auto" />
          </div>
        </div>
        <div className="bg-surface border border-border-dark rounded-2xl p-6 grid grid-cols-2 gap-4">
          <div className="h-16 bg-card rounded-xl" />
          <div className="h-16 bg-card rounded-xl" />
        </div>
        <div className="space-y-3">
          <div className="h-12 bg-surface rounded-2xl w-full" />
          <div className="h-12 bg-surface rounded-2xl w-full" />
        </div>
      </div>
    </main>
  );
}
