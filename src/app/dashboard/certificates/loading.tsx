export default function CertificatesLoading() {
  return (
    <div className="space-y-8 max-w-6xl mx-auto animate-pulse">
      <div className="space-y-2">
        <div className="h-8 w-52 bg-surface rounded-xl" />
        <div className="h-4 w-80 bg-surface rounded-lg" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-card border border-border-dark rounded-3xl p-6 space-y-4 h-44">
            <div className="flex justify-between items-center">
              <div className="h-5 w-20 bg-surface rounded-full" />
              <div className="h-4 w-36 bg-surface rounded-lg" />
            </div>
            <div className="h-6 w-3/4 bg-surface rounded-xl" />
            <div className="flex gap-4">
              <div className="h-4 w-28 bg-surface rounded-lg" />
              <div className="h-4 w-24 bg-surface rounded-lg" />
            </div>
            <div className="pt-2 border-t border-border-dark flex justify-end">
              <div className="h-9 w-36 bg-surface rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
