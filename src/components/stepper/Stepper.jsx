import styles from "./Stepper.module.css";

export default function Stepper({ value, max, onChange, label = "Cantidad" }) {
  return (
    <div role="group" aria-label={label} className={styles.stepper}>
      <button
        type="button"
        aria-label="Quitar una unidad"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
      >
        −
      </button>
      <output>{value}</output>
      <button
        type="button"
        aria-label="Agregar una unidad"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  );
}
