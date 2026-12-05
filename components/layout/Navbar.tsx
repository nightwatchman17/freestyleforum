import React from "react"
import Logo from "./Logo"
import Container from "./Container"
import { navigation } from "../../config/navigation"
import { Badge } from "../common/Badge"

type NavbarProps = {
  className?: string
}

const Navbar: React.FC<NavbarProps> = ({ className }) => {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-border/50"
      aria-label="Main navigation"
    >
      <Container fluid>
        <div className="flex items-center justify-between h-16">
          <Logo />
          
          <div className="hidden md:block">
            <div className="flex gap-8">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-secondaryText hover:text-primaryBlue transition-colors"
                  aria-label={item.name}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Badge>Free</Badge>
            <a href="/login" className="text-primaryBlue hover:text-deepBlue transition-colors font-medium">
              Login
            </a>
            <a href="/get-started" className="bg-primaryBlue text-white px-4 py-2 rounded hover:bg-deepBlue transition-colors">
              Get Started
            </a>
          </div>
        </div>
      </Container>
    </nav>
  )
}

export default Navbar