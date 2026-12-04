import type { ProjectType } from '@/entities/project/model/types'

export const projectItems: ProjectType[] = [
  {
    type: 'Портфолио',
    year: '2026',
    title: 'Сайт-портфолио на React',
    description: [
      'Архитектура по Feature-Sliced Design: слои, публичные API слайсов, данные отделены от компонентов',
      'Адаптивная верстка по макету на CSS-модулях; интерактив на состоянии и эффектах React',
      'Настроены ESLint, Stylelint и Prettier',
    ],
    tools: ['React', 'Vite', 'SCSS', 'CSS Modules', 'FSD'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/jaws812/karpov-nikita-website',
      },
    ],
  },
  {
    type: 'Пет-проект',
    year: '2026',
    title: 'Приложение для заметок',
    description: [
      'Создание, редактирование и удаление заметок с валидацией; поиск с подсветкой совпадений, фильтр по статусу, сортировка по приоритету',
      'Роутер без библиотек на History API; состояние на useReducer и контексты',
      'Своя обертка над fetch с обработкой ошибок, экраны загрузки и ошибки с повтором, анимации появления и удаления без библиотек',
    ],
    tools: ['React', 'Vite', 'SCSS', 'CSS Modules', 'FSD'],
    note: 'Интерфейс упрощен',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/jaws812/notes-app',
      },
    ],
  },
  {
    type: 'Поддержка',
    year: '2026',
    title: 'Сайт строительной компании на Vue',
    description: [
      'Доработки готового проекта: новые блоки, правки верстки и стилей, подключение соцсетей, настройка SMTP',
      'Контент приходит из headless CMS Directus через API',
    ],
    tools: ['Vue', 'Directus', 'HTML', 'CSS'],
  },
  {
    type: 'Коммерческий сайт',
    year: '2026',
    title: 'Многостраничный сайт стоматологической клиники',
    description: [
      'Единственный frontend-разработчик на проекте',
      'Верстка по макету из Figma и адаптив: около 45 страниц на 10+ шаблонах — услуги, врачи, отзывы, лицензии, акции, цены',
      'Интеграция верстки в CMS: PHP-шаблоны страниц и материалов',
    ],
    tools: ['HTML', 'CSS', 'Bootstrap', 'jQuery', 'PHP', 'Diafan'],
  },
  {
    type: 'Коммерческий сайт',
    year: '2026',
    title: 'Перенос сайта сервисной компании на новую CMS',
    description: [
      'Перенос с WordPress на Diafan: главная, страницы услуг, вакансий и контактов, юридические страницы',
      'Перенос форм заявок; работа на закрытом тестовом домене до переключения',
    ],
    tools: ['HTML', 'CSS', 'Bootstrap', 'jQuery', 'PHP', 'Diafan'],
  },
]
