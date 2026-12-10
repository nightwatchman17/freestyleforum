import React from "react"

type ContainerProps = {
  className?: string
  fluid?: boolean
  children?: React.ReactNode
}

const Container: React.FC<ContainerProps> = ({
  className,
  fluid = false,
  children,
}) => {
  const widthClass = fluid ? "max-w-full" : "max-w-7xl"
  const baseClasses = `${widthClass} mx-auto px-4`

  return (
    <div className={className ? `${baseClasses} ${className}` : baseClasses}>
      {children}
    </div>
  )
}

export default Container
