import styles from "./LoadingTab.module.css";

const LoadingTab = () => {
  return (
    <svg
      className={styles.loader}
      viewBox="0 0 384 384"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        className={styles.active}
        pathLength="360"
        fill="transparent"
        strokeWidth={32}
        cx={192}
        cy={192}
        r={176}
      />

      <circle
        className={styles.track}
        pathLength="360"
        fill="transparent"
        strokeWidth={32}
        cx={192}
        cy={192}
        r={176}
      />
    </svg>
  );
};

export default LoadingTab;