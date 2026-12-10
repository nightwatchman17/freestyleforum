import React from "react";
import Link from "next/link";
import Container from "@/components/layout/Container";
import { navigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";

type FooterProps = {
  className?: string;
};

export default function Footer({ className }: FooterProps) {
  const baseClasses =
    "bg-darkSurface text-gray-300 py-12 dark:bg-darkBackground dark:border-t dark:border-gray-800";

  return (
    <footer
      id="contact"
      className={className ? `${baseClasses} ${className}` : baseClasses}
      aria-label="Footer"
    >
      <Container>
        <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <span className="block text-xl font-bold text-white">
              {siteConfig.name}
            </span>
            <p className="mt-2 max-w-xs text-sm text-gray-400">
              {siteConfig.tagline}
            </p>
          </div>

          <div className="text-sm">
            <h3 className="mb-3 text-base font-semibold text-white">
              Quick Links
            </h3>
            <ul className="space-y-2 text-gray-400">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-sm">
            <h3 className="mb-3 text-base font-semibold text-white">
              Learning Resources
            </h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link
                  href="/#categories"
                  className="transition-colors hover:text-white"
                >
                  Learning Categories
                </Link>
              </li>
              <li>
                <Link
                  href="/#contests"
                  className="transition-colors hover:text-white"
                >
                  ICPC Preparation
                </Link>
              </li>
              <li>
                <Link
                  href="/#cta"
                  className="transition-colors hover:text-white"
                >
                  Get Started
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-gray-800 pt-6 md:flex-row md:items-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-xs text-gray-400">
            Built for problem solvers &amp; competitive programmers.
          </p>
        </div>
      </Container>
    </footer>
  );
}
