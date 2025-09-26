import React, { ReactNode } from 'react'

type WidgetVariant = 'default' | 'primary' | 'secondary'

type WidgetSize = 'small' | 'medium' | 'large'

interface WidgetProps {
  variant?: WidgetVariant
  size?: WidgetSize
  children: ReactNode
  className?: string;
}

const variantClass: Record<WidgetVariant, string> = {
  default: 'bg-white border rounded-2xl p-4',
  primary: 'bg-[#455a4d] border-blue-500 rounded-2xl p-4',
  secondary: 'bg-gray-100 border-gray-400 rounded-2xl p-4',
}

const sizeClass: Record<WidgetSize, string> = {
  small: 'p-2 w-32 h-22',
  medium: 'p-2 w-48 h-28',
  large: 'p-2 w-64 h-44',
}

function Widget({ variant = 'default', size = 'medium', children, className }: WidgetProps) {
  return (
    <div className={`${variantClass[variant]} ${sizeClass[size]}${className ? ` ${className}` : ''}`}>
      {children}
    </div>
  )
}

export default Widget