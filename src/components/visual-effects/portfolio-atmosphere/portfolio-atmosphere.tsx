import styles from "./portfolio-atmosphere.module.css";

export function PortfolioAtmosphere() {
  return (
    <div aria-hidden="true" className={styles.root}>
      <div className={styles.baseWash} />
      <div className={styles.topHighlight} />
    </div>
  );
}
