import styles from '../styles/Luz.module.css';

// Usamos props para controlar a cor e se a luz está acesa ou apagada
export default function Luz({ color = 'red', isOn = false }) {
  // A classe CSS muda dinamicamente baseada nas props
  const lightClasses = `${styles.light} ${styles[color]} ${isOn ? styles.on : ''}`;

  return <div className={lightClasses}></div>;
}