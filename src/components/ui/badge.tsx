import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-bold tracking-wide',
  {
    variants: {
      variant: {
        default: 'bg-brand text-white',
        secondary: 'bg-brand-light text-brand-dark',
        outline: 'border border-border text-ink-muted',
        success: 'bg-success-light text-success',
        warning: 'bg-warning-light text-warning',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
