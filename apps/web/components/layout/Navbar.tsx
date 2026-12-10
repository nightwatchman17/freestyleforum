import React from "react";
import Link from "next/link";
import Logo from "@/components/layout/Logo";
import Container from "@/components/layout/Container";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { navigation } from "@/config/navigation";

type NavbarProps = {
  className?: string;
};

export default function Navbar({ className }: NavbarProps) {
  const baseClasses =
    "fixed top-0 left-0 right-0 z-50 border-b border-border/70 bg-white/90 backdrop-blur-md";

  return (
    <header className={className ? `${baseClasses} ${className}` : baseClasses}>
      <nav aria-label="Main navigation">
        <Container>
          <div className="flex h-16 items-center justify-between gap-4">
            <Link href="/" aria-label="freestyleforum home">
              <Logo />
            </Link>

            <div className="hidden md:flex md:items-center md:gap-7">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium text-secondaryText transition-colors hover:text-primaryBlue"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="hidden md:flex md:items-center md:gap-4">
              <Link
                href="/#cta"
                className="text-sm font-medium text-primaryBlue transition-colors hover:text-deepBlue"
              >
                Login
              </Link>
              <Link
                href="/#courses"
                className="rounded-md bg-primaryBlue px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-deepBlue"
              >
                Get Started
              </Link>
            </div>

            <MobileMenu items={navigation} />
          </div>
        </Container>
      </nav>
    </header>
  );
}
