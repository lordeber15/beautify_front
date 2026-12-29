import { useState } from "react";
import Payment from "../../components/payment/Payment";
import { getStoredCart } from "../../utils/storage";

export default function Checkout() {
  const [cart] = useState(getStoredCart);
  const total = cart.reduce(
    (sum, item) => sum + (item.price - item.discount) * item.quantity,
    0
  );
  return (
    <Payment
      color="var(--rosa)"
      title="Tu compra"
      total={total}
      backTo="/cart"
      backText="Volver al carrito"
    />
  );
}
