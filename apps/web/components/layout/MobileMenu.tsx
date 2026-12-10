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
        aria-label={isOpen ? "Close menu" : "Open menu"}
        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-borderDefault bg-surface text-textSecondary transition-colors hover:text-textPrimary"
      >
        {isOpen ? (
          <CloseIcon className="h-5 w-5" />
        ) : (
          <MenuIcon className="h-5 w-5" />
        )}
      </button>

      {isOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-x-0 top-[72px] z-40 border-b border-borderDefault bg-bg/95 px-6 py-6 backdrop-blur-lg shadow-2xl"
        >
          <ul className="flex flex-col space-y-2">
            {items.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-base font-medium text-textSecondary transition-colors hover:bg-surfaceElevated hover:text-textPrimary"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 border-t border-borderDefault pt-5">
            <Link
              href="/join"
              onClick={() => setIsOpen(false)}
              className="btn-gradient flex w-full items-center justify-center rounded-[10px] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Enroll now
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
