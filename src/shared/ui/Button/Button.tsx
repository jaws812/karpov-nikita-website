import css from './Button.module.scss'
import clsx from 'clsx'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'

interface ButtonDefaultProps {
  children: ReactNode
  className?: string
  isSmall?: boolean
  isWide?: boolean
}

type LinkProps = ButtonDefaultProps & {
  href: string
} & Omit<ComponentPropsWithoutRef<'a'>, 'children' | 'className' | 'href'>

type ButtonProps = ButtonDefaultProps & {
  href?: never
  type?: 'button' | 'submit' | 'reset'
} & Omit<ComponentPropsWithoutRef<'button'>, 'children' | 'className' | 'type'>

const Button = (props: LinkProps | ButtonProps) => {
  const { children, className, isWide, isSmall, ...rest } = props

  const generalClass = clsx(
    css.button,
    className,
    isWide && css.buttonWide,
    isSmall && css.buttonSmall,
  )

  if (rest.href !== undefined) {
    return (
      <a className={generalClass} {...rest}>
        {children}
      </a>
    )
  } else {
    const { type = 'button', ...buttonRest } = rest

    return (
      <button className={generalClass} type={type} {...buttonRest}>
        {children}
      </button>
    )
  }
}

export default Button
