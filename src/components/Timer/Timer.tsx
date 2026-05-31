import { useEffect, useState } from "react";
import styles from "./Timer.module.css";
import TimerItem from "./TimerItem/TimerItem";

export default function Timer() {
  // Инициализация состояний для дней, часов, минут и секунд
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  // функция для обновления таймера
  const updateTimer = () => {
    const now = new Date();
    // 31 августа того же года (месяц 7, т.к. отсчёт с 0)
    const endOfSummer = new Date(now.getFullYear(), 7, 31, 23, 59, 59);
    const timeDifference = endOfSummer.getTime() - now.getTime();

    // на всякий случай избегаем отрицательных значений
    if (timeDifference < 0) {
      setDays(0);
      setHours(0);
      setMinutes(0);
      setSeconds(0);
      return;
    }

    const calculatedDays = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
    const calculatedHours = Math.floor(
      (timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    );
    const calculatedMinutes = Math.floor(
      (timeDifference % (1000 * 60 * 60)) / (1000 * 60),
    );
    const calculatedSeconds = Math.floor((timeDifference % (1000 * 60)) / 1000);

    setDays(calculatedDays);
    setHours(calculatedHours);
    setMinutes(calculatedMinutes);
    setSeconds(calculatedSeconds);
  };

  useEffect(() => {
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={styles.Timer}>
      <TimerItem value={days} label="дней" />
      <TimerItem value={hours} label="часов" />
      <TimerItem value={minutes} label="минут" />
      <TimerItem value={seconds} label="секунд" />
    </div>
  );
}
