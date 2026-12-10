"use client";

import { useEffect } from "react";
import Container from "@/components/layout/Container";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-secondaryBg py-24 dark:bg-darkBackground">
      <Container className="max-w-lg text-center">
        <p className="font-mono text-sm font-semibold uppercase tracking-wider text-primaryBlue dark:text-blue-400">
          Unexpected Error
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-primaryText dark:text-white">
          Something went wrong
        </h1>
        <p className="mt-4 text-base text-secondaryText dark:text-gray-300">
          An unexpected error occurred while loading this page. Please try again.
        </p>
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={reset}
            className="cursor-pointer rounded-md bg-primaryBlue px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-deepBlue"
          >
            Try Again
          </button>
        </div>
      </Container>
    </main>
  );
}
