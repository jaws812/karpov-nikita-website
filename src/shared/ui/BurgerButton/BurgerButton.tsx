import css from './BurgerButton.module.scss'
import clsx from 'clsx'
import type { MouseEventHandler, Ref } from 'react'

interface BurgerButtonProps {
  isActive: boolean
  onClick: MouseEventHandler<HTMLButtonElement>
  ref: Ref<HTMLButtonElement>
}

const BurgerButton = (props: BurgerButtonProps) => {
  const { isActive, onClick, ref } = props

  const title = isActive ? 'Закрыть меню' : 'Открыть меню'

  return (
    <button
      className={clsx(css.burgerButton, isActive && css.isActive)}
      type='button'
      title={title}
      aria-label={title}
      aria-expanded={isActive}
      onClick={onClick}
      ref={ref}
    >
      <span className={css.line}></span>
      <span className={css.line}></span>
      <span className={css.line}></span>
    </button>
  )
}

export default BurgerButton
