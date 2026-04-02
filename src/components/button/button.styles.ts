import { cva } from 'cva'

const root = cva(
  `
    inline-flex
    shrink-0
    items-center
    justify-center
    gap-2
    rounded-md
    text-sm
    font-medium
    whitespace-nowrap
    transition-all
    outline-none
    select-none
    focus-visible:border-ring
    focus-visible:ring
    focus-visible:ring-ring/25
    disabled:cursor-not-allowed
    disabled:opacity-50
    aria-invalid:border-destructive
    aria-invalid:ring-destructive/20
    [&_svg]:pointer-events-none
    [&_svg]:shrink-0
  `,
  {
    variants: {
      variant: {
        primary: `
          border
          border-primary
          bg-primary
          text-primary-foreground
          shadow-xs
          hover:bg-primary/90
        `,
        default: `
          border
          bg-secondary
          text-secondary-foreground
          shadow-xs
          hover:bg-secondary/80
        `,
        // focus-visible:ring-destructive/20
        destructive: `
          border
          border-destructive
          bg-destructive
          text-destructive-foreground
          shadow-xs
          hover:bg-destructive/90
        `,
        // focus-visible:ring-contrast/20
        contrast: `
          border
          border-contrast
          bg-contrast
          text-contrast-foreground
          shadow-xs
          hover:bg-contrast/90
        `,
        outline: `
          border
          bg-background
          shadow-xs
          hover:bg-accent
          hover:text-accent-foreground
        `,
        ghost: `
          hover:bg-accent
          hover:text-accent-foreground
        `,
        link: `
          text-primary
          underline-offset-4
          hover:underline
        `,
      },
      size: {
        '2xs': `
          h-6
          gap-1.5
          rounded-xs
          px-2
          text-xs
          has-[svg]:px-2
        `,
        xs: `
          h-7
          gap-1.5
          px-3
          has-[svg]:px-2.5
        `,
        sm: `
          h-8
          gap-1.5
          px-3
          has-[svg]:px-2.5
        `,
        default: `
          h-9
          px-4
          py-2
          has-[svg]:px-3
        `,
        lg: `
          h-10
          px-6
          has-[svg]:px-4
        `,
        'icon-xs': 'size-7',
        'icon-sm': 'size-8',
        icon: 'size-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export { root }
