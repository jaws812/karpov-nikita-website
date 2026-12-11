import Button from '@/shared/ui/Button'
import Logo from '@/shared/ui/Logo'
import BurgerButton from '@/shared/ui/BurgerButton'
import { useEffect, useRef, useState } from 'react'
import { menu } from '@/shared/config/menu'
import { contacts } from '@/shared/config/contacts'
import css from './Header.module.scss'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const burgerRef = useRef<HTMLButtonElement | null>(null)
  const menuRef = useRef<HTMLElement | null>(null)
  const toggleMenu = () => {
    setIsOpen((prev) => !prev)
  }

  const closeMenu = () => {
    setIsOpen(false)
  }

  useEffect(() => {
    const main = document.querySelector('main')
    const footer = document.querySelector('footer')
    document.documentElement.classList.toggle('is-lock', isOpen)
    main?.toggleAttribute('inert', isOpen)
    footer?.toggleAttribute('inert', isOpen)

    if (isOpen) {
      menuRef.current?.querySelector('a')?.focus()
    }

    return () => {
      document.documentElement.classList.remove('is-lock')
      main?.removeAttribute('inert')
      footer?.removeAttribute('inert')
    }
  }, [isOpen])

  useEffect(() => {
    const laptopAboveQuery = window.matchMedia('(width > 1440px)')
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsOpen(false)
      }
    }
    laptopAboveQuery.addEventListener('change', handleBreakpointChange)

    return () => {
      laptopAboveQuery.removeEventListener('change', handleBreakpointChange)
    }
  }, [])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        burgerRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <header className={css.header}>
      <div className={`${css.wrapper} container`}>
        <div className={css.info} inert={isOpen}>
          <Logo />
          <div className={css.name}>Никита Карпов</div>
        </div>
        <dialog className={css.overlayMenuDialog} open={isOpen}>
          <nav className={css.menu} ref={menuRef}>
            <ul className={css.menuList}>
              {menu.map(({ label, href }) => (
                <li key={href}>
                  <a className={css.menuLink} href={href} onClick={closeMenu}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </dialog>
        <div className={css.action}>
          <div>
            <Button isSmall href={contacts.telegram.link} target='_blank'>
              Telegram
            </Button>
          </div>
        </div>
        <BurgerButton onClick={toggleMenu} isActive={isOpen} ref={burgerRef} />
      </div>
    </header>
  )
}

export default Header
