import { forwardRef } from 'react'

const LiquidGlassButton = forwardRef(function LiquidGlassButton(
  {
    as = 'button',
    href,
    variant = 'accent',
    size = 'large',
    className = '',
    children,
    type = 'button',
    ...props
  },
  ref,
) {
  const Component = href ? 'a' : as
  const componentProps = href ? { href } : { type }

  return (
    <Component
      ref={ref}
      className={`liquid-glass-button liquid-glass-button--${variant} liquid-glass-button--${size} ${className}`.trim()}
      {...componentProps}
      {...props}
    >
      <span className="liquid-glass-button__surface" aria-hidden="true" />
      <span className="liquid-glass-button__shine" aria-hidden="true" />
      <span className="liquid-glass-button__content">{children}</span>
    </Component>
  )
})

LiquidGlassButton.displayName = 'LiquidGlassButton'

export { LiquidGlassButton }
