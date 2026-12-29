import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import styles from "./Cart.module.css";
import ui from "../../styles/ui.module.css";
import AlertDialogSlide from "../../components/slideDialog/slideDialog";
import Nail from "../../components/nail/Nail";
import Stepper from "../../components/stepper/Stepper";
import askPreference from "../../request/preference";
import { getClient } from "../../request/clients";
import { showError } from "../../redux/actions";
import { cleanText, formatMoney } from "../../utils/format";
import { colorById } from "../../utils/muestrario";
import { getStoredCart, store } from "../../utils/storage";

//* el id 0 representa el saldo del cliente (negativo = a favor)
const BALANCE_ID = 0;

function Cart({ handleLoginClick }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.userData);
  const [cart, setCart] = useState(getStoredCart);
  const [balance, setBalance] = useState(0);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    if (!userData.email) return;
    getClient(userData.email).then((res) => setBalance(res?.data?.balance || 0));
  }, [userData.email]);

  const updateCart = (newCart) => {
    store("cart", newCart);
    setCart(newCart);
  };

  const products = cart.filter(({ id }) => id !== BALANCE_ID);
  const usesBalance = products.length !== cart.length;
  const subtotal = products.reduce(
    (sum, item) => sum + (item.price - item.discount) * item.quantity,
    0
  );
  const appliedBalance = usesBalance ? balance : 0;
  const total = subtotal + appliedBalance;

  const toggleBalance = () =>
    updateCart(
      usesBalance
        ? products
        : [
            ...products,
            {
              description: "Saldo",
              discount: 0,
              id: BALANCE_ID,
              image: "",
              name: "Saldo",
              price: balance,
              quantity: 1,
              state: true,
              stock: 1,
            },
          ]
    );

  const handleQuantity = (id, quantity) =>
    updateCart(
      cart.map((item) => (item.id === id ? { ...item, quantity } : item))
    );

  const handleDelete = () => {
    const rest = cart.filter(({ id }) => id !== itemToDelete.id);
    // sin productos tampoco queda nada donde usar el saldo
    updateCart(rest.some(({ id }) => id !== BALANCE_ID) ? rest : []);
    setItemToDelete(null);
  };

  const handleCheckOut = async () => {
    setPaying(true);
    localStorage.removeItem("preference");
    const items = cart.map((item) => ({
      title: item.name,
      quantity: item.quantity,
      unit_price: item.price - item.discount,
      id: item.id,
    }));
    const response = await askPreference([...items, userData.email]);
    setPaying(false);
    if (!response?.data?.id)
      return dispatch(
        showError({
          tittle: "No pudimos preparar el pago",
          message: "Tu carrito sigue guardado. Vuelve a intentarlo en un momento.",
        })
      );
    store("preference", response.data.id);
    // sin cita pendiente, la página de éxito sabe que se pagó el carrito
    store("appointment", {});
    navigate("/checkout");
  };

  if (!products.length)
    return (
      <main className={ui.status}>
        <h1 className={ui.title}>Tu carrito está vacío</h1>
        <p className={ui.lead}>
          {userData.id
            ? "Elige tus colores favoritos y vuelve aquí para pagar."
            : "Inicia sesión para ver lo que guardaste o elige algo nuevo."}
        </p>
        <div className={ui.actions}>
          <Link to="/products" className={ui.button}>
            Ver productos
          </Link>
          {!userData.id && (
            <button
              type="button"
              className={ui.secondary}
              onClick={handleLoginClick}
            >
              Iniciar sesión
            </button>
          )}
        </div>
      </main>
    );

  return (
    <main className={ui.page}>
      <h1 className={ui.title}>Tu carrito</h1>
      <div className={styles.cart}>
        <ul className={styles.items}>
          {products.map((item) => {
            const name = cleanText(item.name);
            const unit = item.price - item.discount;
            return (
              <li key={item.id}>
                <Link
                  to={`/detailProduct/${item.id}`}
                  aria-hidden="true"
                  tabIndex={-1}
                >
                  <Nail src={item.image} color={colorById(item.id)} />
                </Link>
                <div className={styles.detail}>
                  <Link to={`/detailProduct/${item.id}`}>{name}</Link>
                  <span className={ui.muted}>{formatMoney(unit)} cada uno</span>
                  <div className={styles.controls}>
                    <Stepper
                      label={`Cantidad de ${name}`}
                      value={item.quantity}
                      max={item.stock}
                      onChange={(quantity) => handleQuantity(item.id, quantity)}
                    />
                    <button
                      type="button"
                      className={ui.textButton}
                      aria-label={`Quitar ${name}`}
                      onClick={() => setItemToDelete(item)}
                    >
                      Quitar
                    </button>
                  </div>
                </div>
                <strong>{formatMoney(unit * item.quantity)}</strong>
              </li>
            );
          })}
        </ul>
        <aside className={styles.summary}>
          <h2>Resumen</h2>
          <dl>
            <dt>Productos</dt>
            <dd>{formatMoney(subtotal)}</dd>
            {usesBalance && (
              <>
                <dt>{balance < 0 ? "Saldo a favor" : "Saldo pendiente"}</dt>
                <dd>{formatMoney(balance)}</dd>
              </>
            )}
            <dt className={styles.total}>Total</dt>
            <dd className={styles.total}>{formatMoney(total)}</dd>
          </dl>
          {balance !== 0 && (
            <label className={styles.balance}>
              <input
                type="checkbox"
                checked={usesBalance}
                onChange={toggleBalance}
              />
              {balance < 0
                ? `Usar mi saldo a favor de ${formatMoney(-balance)}`
                : `Sumar mi saldo pendiente de ${formatMoney(balance)}`}
            </label>
          )}
          {total <= 0 && (
            <p className={styles.warning}>
              El total debe ser mayor que tu saldo. Agrega algún producto más.
            </p>
          )}
          <button
            type="button"
            className={styles.pay}
            disabled={total <= 0 || paying}
            onClick={handleCheckOut}
          >
            {paying ? "Preparando el pago…" : "Pagar con Mercado Pago"}
          </button>
        </aside>
      </div>
      <AlertDialogSlide
        openDialog={Boolean(itemToDelete)}
        handleCloseDialog={() => setItemToDelete(null)}
        yesCallback={handleDelete}
        questionText="¿Quitar este producto?"
        detail={cleanText(itemToDelete?.name)}
        yesText="Quitar"
      />
    </main>
  );
}

export default Cart;
