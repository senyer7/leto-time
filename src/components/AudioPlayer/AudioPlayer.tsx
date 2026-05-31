import { useEffect, useRef, useState } from "react";
import styles from "./AudioPlayer.module.css";

export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [showMessage, setShowMessage] = useState(true);

  useEffect(() => {
    const tryPlay = async () => {
      try {
        if (audioRef.current) {
          await audioRef.current.play();
          setShowMessage(false);
        }
      } catch {
        console.log("Нужно взаимодействие с пользователем");
      }
    };

    tryPlay();

    const enableSound = () => {
      if (audioRef.current && audioRef.current.paused) {
        audioRef.current.play();
        setShowMessage(false);
      }
      document.removeEventListener("click", enableSound);
      document.removeEventListener("touchstart", enableSound);
    };

    document.addEventListener("click", enableSound);
    document.addEventListener("touchstart", enableSound);

    return () => {
      document.removeEventListener("click", enableSound);
      document.removeEventListener("touchstart", enableSound);
    };
  }, []);

  return (
    <>
      <audio ref={audioRef} loop>
        <source src="/music/1.mp3" type="audio/mpeg" />
      </audio>
      {showMessage && (
        <div className={styles.message}>
          нажмите в любом месте, чтобы включить звук часов.
        </div>
      )}
    </>
  );
}
