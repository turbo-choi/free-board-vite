import { cva, type VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'react'

import { cn } from '@/lib/utils'

const badgeVariants = cva('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold tracking-[-0.01em]', {
  variants: {
    variant: {
      default: 'bg-[hsl(var(--green-light))] text-[hsl(var(--starbucks-green))]',
      secondary: 'bg-secondary text-secondary-foreground',
      outline: 'border border-border text-foreground',
      destructive: 'bg-destructive/25 text-destructive',
      success: 'bg-[hsl(var(--green-light))] text-primary',
      warning: 'border border-[hsl(var(--gold))] bg-[hsl(var(--gold-lightest))] text-[hsl(var(--gold))]',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export interface BadgeProps extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}
