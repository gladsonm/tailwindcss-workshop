import type { ComponentProps } from 'preact'

/**
 * Resets built-in type of `ComponentProps.className` property as `string`.
 *
 * @example
 *   import type { ComponentProps } from 'preact'
 *
 *   type FancyButtonProps = ResetClassNameProp<ComponentProps<'button'>>
 *
 * @see
 * {@link ComponentProps}
 */
type ResetClassNameProp<T> = Omit<T, 'className'> & {
  className?: string
}

export type { ResetClassNameProp }
