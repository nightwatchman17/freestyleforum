import React from "react"

type ContainerProps = {
  className?: string
  fluid?: boolean
}

const Container: React.FC<ContainerProps> = ({
  className,
  fluid = false,
}) => {
  const maxWidth = fluid ? "100%" : "1280px"
  
  return (
    <div
      className={`max-w-${maxWidth} mx-auto px-4 ${className}`}
    />
  )
}

export default Container