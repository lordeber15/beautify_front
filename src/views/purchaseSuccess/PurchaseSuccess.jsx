import { useEffect } from "react";
import { Link } from "react-router-dom";
import { deleteCart } from "../../request/cart";
import { getStored, getStoredUser, store } from "../../utils/storage";
import ui from "../../styles/ui.module.css";

function PurchaseSuccess() {
  useEffect(() => {
    // el pago ya se registró: se vacía el carrito, salvo que se haya pagado una cita
    if (!getStored("appointment", {}).paid) {
      const clientId = getStoredUser()?.id;
      if (clientId) deleteCart(clientId);
      store("cart", []);
    }
    store("appointment", {});
    localStorage.removeItem("preference");
  }, []);

  return (
    <main style={{ background: "var(--menta)" }}>
      <div className={ui.status}>
        <h1 className={ui.title}>Pago recibido</h1>
        <p className={ui.lead}>
          Gracias por elegirnos. El detalle ya está en tu historial.
        </p>
        <div className={ui.actions}>
          <Link to="/userHistory" className={ui.button}>
            Ver mi historial
          </Link>
          <Link to="/home" className={ui.secondary}>
            Ir al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}

export default PurchaseSuccess;
