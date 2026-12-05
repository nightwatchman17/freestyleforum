import React from "react"
import Container from "./Container"
import { SectionHeading } from "../common/SectionHeading"

type FooterProps = {
  className?: string
}

const Footer: React.FC<FooterProps> = ({ className }) => {
  return (
    <footer
      className="bg-gray-900 text-gray-300 py-12"
      aria-label="Footer"
    >
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
          <div>
            <span className="text-xl font-bold text-white">freestyleforum</span>
            <span className="text-sm opacity-60">Think. Code. Compete. Grow.</span>
          </div>
          
          <div className="text-sm opacity-60">
            <SectionHeading level={3}>Quick Links</SectionHeading>
            <ul className="space-y-2">
              <li>
                <a href="/" className="hover:text-gray-200 transition-colors">Home</a>
              </li>
              <li>
                <a href="/courses" className="hover:text-gray-200 transition-colors">Courses</a>
              </li>
              <li>
                <a href="/problem-solving" className="hover:text-gray-200 transition-colors">Problem Solving</a>
              </li>
              <li>
                <a href="/about" className="hover:text-gray-200 transition-colors">About Us</a>
              </li>
              <li>
                <a href="/contact" className="hover:text-gray-200 transition-colors">Contact</a>
              </li>
            </ul>
          </div>
          
          <div className="text-sm opacity-60">
            <SectionHeading level={3}>Learning Resources</SectionHeading>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-gray-200 transition-colors">Documentation</a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-200 transition-colors">API Reference</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between pt-6 border-t border-border/50">
          <p className="text-sm opacity-50">
            © {new Date().getFullYear()} freestyleforum. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gray-200 transition-colors" aria-label="Twitter">
              Twitter
            </a>
            <a href="#" className="hover:text-gray-200 transition-colors" aria-label="GitHub">
              GitHub
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}

export default Footer