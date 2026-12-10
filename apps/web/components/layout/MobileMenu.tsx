"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { NavItem } from "@/config/navigation";
import { CloseIcon, MenuIcon } from "@/components/common/Icons";
import { Button } from "@/components/common/Button";

type MobileMenuProps = {
  items: NavItem[];
};

export function MobileMenu({ items }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex items-center justify-center rounded-lg p-2 text-textSecondary transition-colors hover:bg-surfaceSubtle hover:text-textPrimary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        {isOpen ? (
          <CloseIcon className="h-6 w-6" />
        ) : (
          <MenuIcon className="h-6 w-6" />
        )}
      </button>

      {isOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-x-0 top-16 z-40 border-b border-borderDefault bg-surface px-4 py-6 shadow-xl"
        >
          <div className="flex flex-col space-y-2">
            {items.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-3 py-2 text-base font-medium text-textSecondary transition-colors hover:bg-accentSoft hover:text-accent"
              >
                {item.name}
              </Link>
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-3 border-t border-borderDefault pt-4">
            <Button
              href="/#cta"
              variant="outline"
              className="w-full"
            >
              Login
            </Button>
            <Button
              href="/#courses"
              variant="primary"
              className="w-full"
            >
              Get Started
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
