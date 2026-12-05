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
  const maxWidth = fluid ? "100%" : "1280px"
  
  return (
    <div
      className={`max-w-${maxWidth} mx-auto px-4 ${className}`}
    >
      {children}
    </div>
  )
}

export default Container