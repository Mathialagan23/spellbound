import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-width py-24">
      <p className="text-sm text-text-muted">404</p>
      <h1 className="heading-display mt-3 text-5xl">Page Not Found</h1>
      <p className="mt-4 text-sm text-text-muted">The page you are looking for does not exist.</p>
      <Link href="/" className="mt-6 inline-flex rounded-full border border-accent px-5 py-2 text-sm text-accent">
        Back to Home
      </Link>
    </div>
  );
}
