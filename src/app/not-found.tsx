import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main" className="container flex min-h-[75vh] flex-col items-start justify-center gap-6">
      <h1 className="text-5xl md:text-7xl">Page not found</h1>
      <p>This page doesn&apos;t exist or has moved.</p>
      <Link href="/" className="btn btn--primary">
        Back to home
      </Link>
    </main>
  );
}
