import css from './HoverGlowButton.module.scss'
import { type ComponentProps, type MouseEvent, useRef } from 'react'
import Button from '@/shared/ui/Button'
import clsx from 'clsx'

type HoverGlowButtonProps = ComponentProps<typeof Button> & {
  glowColor?: string
  backgroundColor?: string
  textColor?: string
  hoverTextColor?: string
}

const HoverGlowButton = (props: HoverGlowButtonProps) => {
  const {
    children,
    className,
    glowColor = 'var(--color-green-2)',
    backgroundColor = 'var(--color-black)',
    textColor = 'var(--color-white)',
    hoverTextColor = 'var(--color-white)',
    ...rest
  } = props

  const ref = useRef<HTMLButtonElement | HTMLAnchorElement | null>(null)

  const isDisabled = rest.href === undefined && rest.disabled

  const handleMouseMove = (
    e: MouseEvent<HTMLButtonElement | HTMLAnchorElement>,
  ) => {
    if (!ref.current) {
      return
    }
    const rect = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--glow-x', `${e.clientX - rect.left}px`)
    ref.current.style.setProperty('--glow-y', `${e.clientY - rect.top}px`)
  }

  const styleVars: Record<string, string> = {
    '--glow-color': glowColor,
    '--glow-bg': backgroundColor,
    '--glow-text': textColor,
    '--glow-text-hover': hoverTextColor,
  }

  return (
    <Button
      {...rest}
      className={clsx(
        className,
        css.hoverGlowButton,
        isDisabled && css.disabled,
      )}
      ref={(element: HTMLButtonElement | HTMLAnchorElement | null) => {
        ref.current = element
      }}
      style={styleVars}
      onMouseMove={handleMouseMove}
    >
      <span className={css.glow} aria-hidden='true' />
      <span className={css.content}>{children}</span>
    </Button>
  )
}

export default HoverGlowButton
