import styles from "./TimerItem.module.css";

interface TimerItemProps {
  value: number;
  label: string;
}

export default function TimerItem({ value, label }: TimerItemProps) {
  // разбиваем число на отдельные цифры
  const formattedValue = value.toString().padStart(2, "0");
  const digits = formattedValue.split(""); // ['0', '5'] например

  return (
    <div className={styles.TimerItem}>
      <div className={styles.digitsContainer}>
        {digits.map((digit, index) => (
          <div key={index} className={styles.box}>
            <span className={styles.value}>{digit}</span>
          </div>
        ))}
      </div>
      <span className={styles.label}>{label}</span>
    </div>
  );
}
