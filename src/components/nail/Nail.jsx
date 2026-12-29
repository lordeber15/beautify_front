import { useEffect, useState } from "react";
import styles from "./Nail.module.css";

//* La forma de uña del muestrario. "product" deja el producto sobre blanco para no
//* alterar sus tonos; "photo" llena la uña con la foto. Sin imagen queda el color.
export default function Nail({
  src,
  alt = "",
  color,
  focus,
  type = "product",
  className = "",
}) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);

  return (
    <span
      className={`${styles.nail} ${styles[type]} ${className}`}
      style={{ background: color }}
    >
      <span className={styles.inner}>
        {type === "product" && (failed || !src) && (
          <span className={styles.missing}>Sin foto</span>
        )}
        {src && !failed && (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            style={{ objectPosition: focus }}
            onError={() => setFailed(true)}
          />
        )}
      </span>
    </span>
  );
}
