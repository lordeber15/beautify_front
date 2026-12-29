import { Wallet } from "@mercadopago/sdk-react";
import { Link } from "react-router-dom";
import "../../utils/mercadoPago";
import { getStored } from "../../utils/storage";
import { formatMoney } from "../../utils/format";
import styles from "./Payment.module.css";
import ui from "../../styles/ui.module.css";

//* Último paso antes de Mercado Pago, para el carrito y para las citas
export default function Payment({ color, title, detail, total, backTo, backText }) {
  const preferenceId = getStored("preference", null);
  return (
    <main className={styles.payment} style={{ background: color }}>
      <section className={styles.card}>
        <h1>{title}</h1>
        {detail && <p>{detail}</p>}
        <p className={styles.total}>{formatMoney(total)}</p>
        {preferenceId ? (
          <>
            <p>Terminarás el pago en Mercado Pago y volverás aquí.</p>
            <Wallet initialization={{ preferenceId: `${preferenceId}` }} />
          </>
        ) : (
          <p>Este pago ya no está disponible. Vuelve atrás para prepararlo otra vez.</p>
        )}
        <Link to={backTo} className={ui.secondary}>
          {backText}
        </Link>
      </section>
    </main>
  );
}
