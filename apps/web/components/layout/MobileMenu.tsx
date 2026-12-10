"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { NavItem } from "@/config/navigation";
import { CloseIcon, MenuIcon } from "@/components/common/Icons";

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
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex items-center justify-center rounded-md p-2 text-secondaryText transition-colors hover:bg-subtleBg hover:text-primaryText dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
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
          className="fixed inset-x-0 top-16 z-40 border-b border-border bg-white px-4 py-6 shadow-lg dark:border-gray-800 dark:bg-darkBackground"
        >
          <div className="flex flex-col space-y-3">
            {items.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-md px-3 py-2 text-base font-medium text-secondaryText transition-colors hover:bg-lightBlue hover:text-primaryBlue dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-blue-400"
              >
                {item.name}
              </Link>
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-3 border-t border-border pt-4 dark:border-gray-800">
            <Link
              href="/#cta"
              onClick={() => setIsOpen(false)}
              className="rounded-md border border-primaryBlue px-4 py-2.5 text-center text-sm font-medium text-primaryBlue transition-colors hover:bg-lightBlue dark:border-blue-500 dark:text-blue-400 dark:hover:bg-gray-800"
            >
              Login
            </Link>
            <Link
              href="/#courses"
              onClick={() => setIsOpen(false)}
              className="rounded-md bg-primaryBlue px-4 py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-deepBlue"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
