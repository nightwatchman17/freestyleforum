import React from "react"
import Link from "next/link"
import Container from "./Container"
import { SectionHeading } from "../common/SectionHeading"

type FooterProps = {
  className?: string
}

const Footer: React.FC<FooterProps> = ({ className }) => {
  const baseClasses = "bg-gray-900 text-gray-300 py-12"

  return (
    <footer
      id="contact"
      className={className ? `${baseClasses} ${className}` : baseClasses}
      aria-label="Footer"
    >
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div>
            <span className="block text-xl font-bold text-white">freestyleforum</span>
            <span className="block text-sm text-gray-400 mt-1">
              Think. Code. Compete. Grow.
            </span>
          </div>

          <div className="text-sm text-gray-400">
            <SectionHeading level={3} className="!text-white text-base">
              Quick Links
            </SectionHeading>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-gray-200 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#courses" className="hover:text-gray-200 transition-colors">
                  Courses
                </Link>
              </li>
              <li>
                <Link href="/#problem-solving" className="hover:text-gray-200 transition-colors">
                  Problem Solving
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-gray-200 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-gray-200 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="text-sm text-gray-400">
            <SectionHeading level={3} className="!text-white text-base">
              Learning Resources
            </SectionHeading>
            <ul className="space-y-2">
              <li>
                <Link href="/#categories" className="hover:text-gray-200 transition-colors">
                  Learning Categories
                </Link>
              </li>
              <li>
                <Link href="/#contests" className="hover:text-gray-200 transition-colors">
                  ICPC Preparation
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between pt-6 border-t border-gray-800">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} freestyleforum. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="/#cta" className="hover:text-gray-200 transition-colors" aria-label="Twitter">
              Twitter
            </Link>
            <Link href="/#cta" className="hover:text-gray-200 transition-colors" aria-label="GitHub">
              GitHub
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
