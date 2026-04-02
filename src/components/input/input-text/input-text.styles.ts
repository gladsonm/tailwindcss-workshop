import { cva } from 'cva'

const root = cva(
  `
    h-9
    rounded-md
    border
    border-input-border
    px-3
    text-sm
    shadow-input
    transition-all
    outline-none
    placeholder:text-placeholder
    required:border-l-3
    required:valid:border-l-primary
    required:invalid:border-l-destructive
    focus-visible:border-ring
    focus-visible:ring
  `,
  {
    variants: {
      size: {
        sm: `
          h-8
          px-2
          text-xs
        `,
        md: `
          h-9
          px-3
          text-sm
        `,
        lg: `
          h-10
          px-4
          text-base
        `,
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
)

export { root }
