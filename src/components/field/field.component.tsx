import { type ComponentProps } from 'preact'
import * as styles from './field.styles'
import type { ResetClassNameProp } from '../../types/jsx/retype-class-name-prop.type'
import { cn } from '../../utils/styles/cn.util'

type FieldProps = ResetClassNameProp<ComponentProps<'div'>>
function Field({ className = '', ...otherProps }: FieldProps) {
  return <div className={cn(styles.root(), className)} {...otherProps} />
}

type FieldLabelProps = ResetClassNameProp<ComponentProps<'label'>>
function FieldLabel({ className = '', ...otherProps }: FieldLabelProps) {
  return <label className={cn(styles.label(), className)} {...otherProps} />
}

export { Field, FieldLabel }
