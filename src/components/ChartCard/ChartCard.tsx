import type { ReactNode } from "react"

import styles from "./ChartCard.module.css"

interface ChartCardProps {
  title: string
  description: string
  children: ReactNode
}

export function ChartCard({
  title,
  description,
  children,
}: ChartCardProps) {
  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <h3>{title}</h3>

        <p>{description}</p>
      </header>

      <div className={styles.content}>
        {children}
      </div>
    </article>
  )
}