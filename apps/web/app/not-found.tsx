import Link from "next/link";
import Container from "@/components/layout/Container";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center py-24">
      <Container className="max-w-lg text-center">
        <p className="font-mono text-sm font-semibold uppercase tracking-wider text-accent">
          404 Error
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-textPrimary">
          Page not found
        </h1>
        <p className="mt-4 text-base text-textSecondary">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It may
          have been moved or removed.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/"
            className="btn-gradient rounded-[10px] px-6 py-3 text-sm font-semibold text-white"
          >
            Back to Home
          </Link>
          <Link
            href="/courses"
            className="rounded-[10px] border border-borderDefault bg-surface px-6 py-3 text-sm font-medium text-textPrimary transition-colors hover:bg-surfaceElevated"
          >
            Browse Courses
          </Link>
        </div>
      </Container>
    </main>
  );
}
