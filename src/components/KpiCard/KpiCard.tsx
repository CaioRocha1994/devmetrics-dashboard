import type { IconType } from "react-icons"

import styles from "./KpiCard.module.css"

interface KpiCardProps {
  title: string
  value: string | number
  description: string
  icon: IconType
}

export function KpiCard({
  title,
  value,
  description,
  icon: Icon,
}: KpiCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.icon}>
        <Icon aria-hidden="true" />
      </div>

      <div>
        <p className={styles.title}>
          {title}
        </p>

        <strong className={styles.value}>
          {value}
        </strong>

        <p className={styles.description}>
          {description}
        </p>
      </div>
    </article>
  )
}