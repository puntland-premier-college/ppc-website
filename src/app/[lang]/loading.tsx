export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="flex min-h-[50vh] items-center justify-center">
      <span className="size-10 animate-spin rounded-full border-[3px] border-navy-100 border-t-orange-500" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
