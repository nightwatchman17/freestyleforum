import React from "react"
import Link from "next/link"
import Logo from "./Logo"
import Container from "./Container"
import { navigation } from "../../config/navigation"

type NavbarProps = {
  className?: string
}

const Navbar: React.FC<NavbarProps> = ({ className }) => {
  const baseClasses =
    "fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-border/50"

  return (
    <nav
      className={className ? `${baseClasses} ${className}` : baseClasses}
      aria-label="Main navigation"
    >
      <Container fluid>
        <div className="flex items-center justify-between h-16">
          <Link href="/" aria-label="freestyleforum home">
            <Logo />
          </Link>

          <div className="hidden md:block">
            <div className="flex gap-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-secondaryText hover:text-primaryBlue transition-colors"
                  aria-label={item.name}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/#cta"
              className="text-primaryBlue hover:text-deepBlue transition-colors font-medium"
            >
              Login
            </Link>
            <Link
              href="/#courses"
              className="bg-primaryBlue text-white px-4 py-2 rounded hover:bg-deepBlue transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </Container>
    </nav>
  )
}

export default Navbar
