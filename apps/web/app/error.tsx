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
    <main className="flex min-h-screen items-center justify-center py-24">
      <Container className="max-w-lg text-center">
        <p className="font-mono text-sm font-semibold uppercase tracking-wider text-accent">
          Unexpected Error
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-textPrimary">
          Something went wrong
        </h1>
        <p className="mt-4 text-base text-textSecondary">
          An unexpected error occurred while loading this page. Please try
          again.
        </p>
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={reset}
            className="btn-gradient cursor-pointer rounded-[10px] px-6 py-3 text-sm font-semibold text-white"
          >
            Try Again
          </button>
        </div>
      </Container>
    </main>
  );
}
