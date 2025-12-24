'use client';

import { forwardRef } from 'react'
import { Slot } from '@radix-ui/react-slot'

const base =
  'inline-flex items-center justify-center whitespace-nowrap rounded-full cursor-pointer px-12 py-4 ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'

const variants = {
  default: 'bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-white border-0 font-bold shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl',
  danger: 'border border-red-600/30 text-white bg-red-500 hover:bg-red-600 focus-visible:ring-red-600/40',
  outline: 'border-2 border-[var(--ghost)] border-opacity-40 font-bold transition-all duration-300 hover:shadow-xl',
  secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
  link: 'text-violet-600 underline-offset-4 hover:underline',
};

const sizes = {
  default: 'h-10 px-4 py-2',
  sm: 'h-9 px-3',
  lg: 'h-11 px-8',
  icon: 'h-10 w-10',
};

export const Button = forwardRef(
  (
    {
      className,
      variant = 'default',
      size = 'default',
      asChild = false,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : 'button'

    const classes = [
      base,
      variants[variant],
      sizes[size],
      className,
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <Comp ref={ref} className={classes} {...props} />
    )
  }
)

Button.displayName = 'Button'
