import { type ComponentProps } from 'preact'
import * as styles from './link.styles'
import type { ResetClassNameProp } from '../../types/jsx/retype-class-name-prop.type'
import { cn } from '../../utils/styles/cn.util'

type LinkProps = ResetClassNameProp<ComponentProps<'a'>>
function Link({ className = '', ...otherProps }: LinkProps) {
  return <a className={cn(styles.root(), className)} {...otherProps} />
}

export { Link }
