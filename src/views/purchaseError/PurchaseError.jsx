import { Link } from "react-router-dom";
import ui from "../../styles/ui.module.css";

function PurchaseError() {
  return (
    <main style={{ background: "var(--durazno)" }}>
      <div className={ui.status}>
        <h1 className={ui.title}>El pago no se completó</h1>
        <p className={ui.lead}>
          Mercado Pago no lo aprobó. Tu carrito sigue guardado: puedes volver a
          intentarlo o usar otro medio de pago.
        </p>
        <div className={ui.actions}>
          <Link to="/cart" className={ui.button}>
            Volver al carrito
          </Link>
          <Link to="/products" className={ui.secondary}>
            Ver productos
          </Link>
        </div>
      </div>
    </main>
  );
}

export default PurchaseError;
