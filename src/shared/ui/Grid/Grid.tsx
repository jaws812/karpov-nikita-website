import css from './Grid.module.scss'
import clsx from 'clsx'
import { Children, type ReactNode } from 'react'

interface GridProps {
  children: ReactNode[]
  columns?: 1 | keyof typeof columnsClasses
  gap?: keyof typeof gapClasses
  isFirstWide?: boolean
  collapseAt?: keyof typeof collapseClasses
}

const gapClasses = { md: css.mdGap, lg: css.lgGap }
const columnsClasses = { 2: css.grid2, 4: css.grid4 }
const collapseClasses = {
  mobileS: css.collapseMobileS,
}

const Grid = (props: GridProps) => {
  const { children, columns = 2, gap, isFirstWide, collapseAt } = props

  return (
    <ul
      className={clsx(
        css.grid,
        gap && gapClasses[gap],
        columns !== 1 && columnsClasses[columns],
        collapseAt && collapseClasses[collapseAt],
      )}
    >
      {Children.map(children, (child, index) => (
        <li
          className={clsx(
            css.item,
            isFirstWide && index === 0 && css.firstItemWide,
          )}
          key={index}
        >
          {child}
        </li>
      ))}
    </ul>
  )
}

export default Grid
