import styles from "./DashboardSkeleton.module.css"

export function DashboardSkeleton() {
  return (
    <div className={styles.wrapper}>
      <div
        className={`${styles.skeleton} ${styles.profile}`}
      />

      <div className={styles.kpiGrid}>
        {Array.from({
          length: 6,
        }).map((_, index) => (
          <div
            className={`${styles.skeleton} ${styles.kpi}`}
            key={`kpi-${index}`}
          />
        ))}
      </div>

      <div className={styles.chartGrid}>
        {Array.from({
          length: 4,
        }).map((_, index) => (
          <div
            className={`${styles.skeleton} ${styles.chart}`}
            key={`chart-${index}`}
          />
        ))}
      </div>
    </div>
  )
}