import React from 'react'

const Card = ({ children, variant = 'default', className = '', ...props }) => {
  const variants = {
    default: 'bg-surface border border-gray-200 shadow-card',
    elevated: 'bg-surface border border-gray-200 shadow-hover'
  }
  
  return (
    <div className={`rounded-lg p-6 ${variants[variant]} ${className}`} {...props}>
      {children}
    </div>
  )
}

export default Card