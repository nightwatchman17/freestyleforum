import React from "react";

export function Chip({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full border border-borderStrong bg-surface/80 px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider text-textSecondary ${className}`}
    >
      <span
        className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]"
        aria-hidden="true"
      />
      <span>{children}</span>
    </p>
  );
}
