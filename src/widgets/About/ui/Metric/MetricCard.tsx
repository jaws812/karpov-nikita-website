import css from './Metric.module.scss'
import type { MetricItemType } from '../../model/types'

const MetricCard = (props: MetricItemType) => {
  const { title, subtitle, description } = props
  return (
    <div className={css.item}>
      <dt>{description}</dt>
      <dd className={css.itemDetail}>
        <span className={css.valueSubtitle}>{subtitle}</span>
        <span className={css.value}>{title}</span>
      </dd>
    </div>
  )
}

export default MetricCard
