import Link from "next/link";
import Container from "@/components/layout/Container";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-secondaryBg py-24 dark:bg-darkBackground">
      <Container className="max-w-lg text-center">
        <p className="font-mono text-sm font-semibold uppercase tracking-wider text-primaryBlue dark:text-blue-400">
          404 Error
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-primaryText dark:text-white">
          Page not found
        </h1>
        <p className="mt-4 text-base text-secondaryText dark:text-gray-300">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have been moved or removed.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/"
            className="rounded-md bg-primaryBlue px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-deepBlue"
          >
            Back to Home
          </Link>
          <Link
            href="/#courses"
            className="rounded-md border border-primaryBlue bg-white px-6 py-3 text-sm font-medium text-primaryBlue transition-colors hover:bg-lightBlue dark:border-blue-500 dark:bg-darkSurface dark:text-blue-400 dark:hover:bg-gray-800"
          >
            Browse Courses
          </Link>
        </div>
      </Container>
    </main>
  );
}
