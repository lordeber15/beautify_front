import { Link } from "react-router-dom";
import ui from "../../styles/ui.module.css";

export default function NotFound() {
  return (
    <main className={ui.status}>
      <h1 className={ui.title}>Aquí no hay nada</h1>
      <p className={ui.lead}>
        La página que buscas no existe o cambió de dirección.
      </p>
      <div className={ui.actions}>
        <Link to="/home" className={ui.button}>
          Ir al inicio
        </Link>
        <Link to="/products" className={ui.secondary}>
          Ver productos
        </Link>
      </div>
    </main>
  );
}
