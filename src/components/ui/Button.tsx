'use client'

import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  children: React.ReactNode
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', href, className, children, ...props }, ref) => {
    const base = cn(
      'inline-flex items-center justify-center font-medium rounded-full transition-all duration-300',
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      size === 'sm' && 'px-5 py-2 text-sm gap-1.5',
      size === 'md' && 'px-7 py-3 text-base gap-2',
      size === 'lg' && 'px-9 py-4 text-lg gap-2.5',
      variant === 'primary' && 'bg-gradient-gold text-white hover:shadow-lg hover:shadow-gold/30 active:scale-[0.98]',
      variant === 'secondary' && 'bg-white text-rose border-2 border-rose/20 hover:border-rose/40 hover:bg-cream',
      variant === 'outline' && 'bg-transparent text-white border-2 border-white/30 hover:border-white/60 hover:bg-white/10',
      variant === 'ghost' && 'text-rose hover:bg-rose/5',
      className
    )

    const content = children

    if (href) {
      return (
        <a href={href} className={base}>
          {content}
        </a>
      )
    }

    return (
      <button ref={ref} className={base} {...props}>
        {content}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button
