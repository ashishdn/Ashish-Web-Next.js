// Shown instantly while a projects page is loading, so clicks never feel stuck.
export default function ProjectsLoading() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 pt-32 pb-24" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading projects…</span>
      <div className="animate-pulse space-y-6">
        <div className="h-4 w-32 rounded-full bg-[var(--bg-card)]" />
        <div className="h-12 w-3/4 max-w-xl rounded-2xl bg-[var(--bg-card)]" />
        <div className="h-4 w-2/3 max-w-lg rounded-full bg-[var(--bg-card)]" />
        <div className="grid gap-6 pt-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="aspect-[4/3] rounded-3xl border border-[var(--border-default)] bg-[var(--bg-card)]" />
          ))}
        </div>
      </div>
    </div>
  );
}
