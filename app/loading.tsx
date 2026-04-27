export default function Loading() {
  return (
    <div className="container-width py-24">
      <div className="h-10 w-64 animate-pulse rounded bg-surface" />
      <div className="mt-4 h-4 w-full max-w-xl animate-pulse rounded bg-surface" />
      <div className="mt-2 h-4 w-full max-w-md animate-pulse rounded bg-surface" />
    </div>
  );
}
