import React from "react"

type SectionHeadingProps = {
  children: React.ReactNode
  level?: 1 | 2 | 3
  className?: string
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
  children,
  level = 2,
  className,
}) => {
  const tag = level === 1 ? "h1" : level === 2 ? "h2" : "h3"

  return (
    <{tag} className={`text-xl font-semibold text-primaryText mb-4 ${className}`}>
      {children}
    </{tag}>
  )
}

export { SectionHeading, type SectionHeadingProps }