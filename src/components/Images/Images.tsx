import sun from "../../assets/sun.png";
import cloud from "../../assets/cloud.png";
import styles from "./Images.module.css";
export default function Images() {
  return (
    <>
      <div className={styles.Images}>
        <img
          draggable={false}
          src={cloud}
          alt="Облако"
          className={styles.ImageCloud}
        />
        <img
          draggable={false}
          src={sun}
          alt="Солнце"
          className={styles.ImageSun}
        />
      </div>
    </>
  );
}
