import { type IconItemsType, svgItems } from './icons'

interface IconProps {
  className?: string
  name: keyof IconItemsType
  size?: number
}

const Icon = (props: IconProps) => {
  const { className, name, size = 24 } = props
  const { draw, viewBox } = svgItems[name]

  return (
    <svg
      className={className}
      viewBox={viewBox}
      width={size}
      height={size}
      fill='none'
      stroke='currentColor'
      aria-hidden='true'
    >
      {draw}
    </svg>
  )
}

export default Icon
