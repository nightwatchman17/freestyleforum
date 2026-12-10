import React from "react";
import Link from "next/link";
import Logo from "@/components/layout/Logo";
import Container from "@/components/layout/Container";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { navigation } from "@/config/navigation";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-borderDefault bg-bg/80 backdrop-blur-md transition-colors duration-200">
      <nav aria-label="Primary navigation">
        <Container className="max-w-[1180px]">
          <div className="flex h-[72px] items-center justify-between gap-4">
            <Link href="/" aria-label="Freestyle Forum home">
              <Logo />
            </Link>

            <div className="hidden items-center gap-7 md:flex">
              <ul className="flex items-center gap-7">
                {navigation.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm font-medium text-textSecondary transition-colors hover:text-textPrimary"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-3">
                <ThemeToggle />
                <Link
                  href="/join"
                  className="btn-gradient inline-flex items-center justify-center rounded-[10px] px-4 py-2 text-sm font-semibold text-white transition-all"
                >
                  Enroll now
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <ThemeToggle />
              <MobileMenu items={navigation} />
            </div>
          </div>
        </Container>
      </nav>
    </header>
  );
}
