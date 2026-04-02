import { type ComponentProps } from 'preact'
import { cn } from '../../../utils/styles/cn.util'
import * as styles from './input-text.styles'
import type { VariantProps } from 'cva'

type InputVariants = VariantProps<typeof styles.root>

type InputTextProps = Omit<ComponentProps<'input'>, 'size'> &
  InputVariants & { className?: string }

function InputText({
  className = '',
  size = 'md',
  type = 'text',
  ...props
}: InputTextProps) {
  return (
    <input
      type={type}
      className={cn(styles.root({ size }), className)}
      {...props}
    />
  )
}

export { InputText }
