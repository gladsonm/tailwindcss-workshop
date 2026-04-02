import { type ComponentProps } from 'preact'
import { cn } from '../../utils/styles/cn.util'
import * as styles from './button.styles'
import type { VariantProps } from 'cva'

type ButtonVariants = VariantProps<typeof styles.root>

type ButtonProps = Omit<ComponentProps<'button'>, 'size'> &
  ButtonVariants & { className?: string }

function Button({
  className = '',
  variant = 'default',
  size = 'default',
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(styles.root({ variant, size }), className)}
      {...props}
    />
  )
}

export { Button }
