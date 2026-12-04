import type { StackCardType } from '@/entities/stack/model/types'

export const stackItems: StackCardType[] = [
  {
    title: 'Верстка',
    property: [
      {
        title: 'HTML5',
        description: 'семантика',
      },
      {
        title: 'CSS3',
        description: 'grid, flex',
      },
      {
        title: 'SCSS',
        description: 'БЭМ, миксины',
      },
      {
        title: 'Bootstrap',
        description: 'сетка, компоненты',
      },
    ],
  },
  {
    title: 'Скрипты',
    property: [
      {
        title: 'JavaScript',
        description: 'ES6+',
      },
      {
        title: 'jQuery',
        description: 'ускорение и упрощение скриптов',
      },
      {
        title: 'Библиотеки',
        description: 'Swiper, Slick',
      },
      {
        title: 'React',
        description: 'хуки, контекст, FSD',
      },
    ],
  },
  {
    title: 'Бэкенд и CMS',
    property: [
      {
        title: 'PHP',
        description: 'базово',
      },
      {
        title: 'phpMyAdmin',
        description: 'базы данных',
      },
      {
        title: 'CMS',
        description: 'Diafan, WordPress, 1С-Битрикс',
      },
      {
        title: 'Хостинг',
        description: 'домены, управление DNS, VDS',
      },
    ],
  },
  {
    title: 'Инструменты',
    property: [
      {
        title: 'Git',
        description: 'коммиты, ветки',
      },
      {
        title: 'Vite, Minista',
        description: 'сборка',
      },
      {
        title: 'Figma',
        description: 'работа с макетом',
      },
      {
        title: 'DevTools | React DevTools',
        description: 'отладка',
      },
    ],
  },
]
