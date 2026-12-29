import { getAuth, signOut } from "firebase/auth";
import { firebaseApp } from "../utils/firebaseConfig";
import { logout } from "../redux/actions";
import { postCart } from "../request/cart";
import { getStoredCart, getStoredUser } from "../utils/storage";

//* guarda el carrito en el servidor y cierra la sesión
const handleLogout = async (dispatch, navigate) => {
  const products = getStoredCart()
    .filter(({ id }) => id !== 0)
    .map(({ id, quantity }) => ({ id, quantity }));
  const userId = getStoredUser()?.id;
  if (userId) await postCart(userId, { products });
  // primero Firebase: si no, su sesión volvería a iniciar la de la tienda
  await signOut(getAuth(firebaseApp)).catch(() => {});
  localStorage.clear();
  dispatch(logout());
  navigate("/home");
};

export default handleLogout;
