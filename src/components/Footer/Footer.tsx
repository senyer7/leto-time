import styles from "./Footer.module.css";
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.copyright}>
        &copy; 2026{" "}
        <span className={styles.author}>
          <a
            href="https://senyer7.ru"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ступников Арсений Сергеевич
          </a>
        </span>
        . Все права защищены.
      </p>
      <div className={styles.link}>
        <a
          href="https://github.com/senyer7/leto-time"
          target="_blank"
          rel="noopener noreferrer"
        >
          Исходный код на GitHub
        </a>
        <div className={styles.link}>
          <a
            href="https://www.figma.com/design/BARaraF5ltSY5P5yFCVFHq/Leto-time?node-id=0-1&t=fSpE19wVwm77Qwzc-1"
            target="_blank"
            rel="noopener noreferrer"
          >
            Дизайн на Figma
          </a>
        </div>
      </div>
    </footer>
  );
}
