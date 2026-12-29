import styles from "./FooterAll.module.css";
import { Link } from "react-router-dom";

export default function FooterAll() {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <p className={styles.goodbye}>Nos vemos en el salón.</p>
        <address className={styles.contact}>
          <a href="mailto:beautifyfinalproyect@gmail.com">
            beautifyfinalproyect@gmail.com
          </a>
          <a href="tel:+543794010000">+54 3794 010000</a>
        </address>
        <nav aria-label="Pie de página" className={styles.links}>
          <Link to="/products">Productos</Link>
          <Link to="/services">Servicios</Link>
          <Link to="/about">Nosotros</Link>
          <Link to="/contact">Contacto</Link>
        </nav>
      </div>
    </footer>
  );
}
