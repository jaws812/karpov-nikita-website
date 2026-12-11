import type { IconItemsType } from '@/shared/ui/Icon/icons'

export interface ContactType {
  telegram: {
    link: string
    name: keyof IconItemsType
    iconSize: number
  }
  email: {
    link: string
    name: keyof IconItemsType
    iconSize: number
  }
  document: {
    link: string
    name: keyof IconItemsType
    iconSize: number
  }
  github: {
    link: string
    name: keyof IconItemsType
    iconSize: number
  }
}

export interface MenuType {
  label: string
  href: string
}
