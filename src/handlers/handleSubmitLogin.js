import { sendEmailVerification } from "firebase/auth";
import { createUserWithMail, singUpWithMail } from "../utils/firebaseConfig";
import { createNewClient, getClient } from "../request/clients";
import { getCart } from "../request/cart";
import { setUserInfoAction, showError } from "../redux/actions";
import { ADMIN, roleFor } from "../utils/roles";
import { store } from "../utils/storage";

const MESSAGES = {
  "auth/wrong-password": "El correo o la contraseña no coinciden.",
  "auth/user-not-found": "El correo o la contraseña no coinciden.",
  "auth/invalid-credential": "El correo o la contraseña no coinciden.",
  "auth/email-already-in-use": "Ya hay una cuenta con ese correo. Inicia sesión.",
  "auth/too-many-requests": "Hubo demasiados intentos. Espera unos minutos.",
  "auth/network-request-failed": "No hay conexión. Revisa tu internet.",
};
const DEFAULT_MESSAGE = "No pudimos entrar. Vuelve a intentarlo en un momento.";

//* Inicia sesión o crea la cuenta. Devuelve el texto del error, si lo hay.
//* Al guardar el usuario en el estado, la página de acceso redirige sola
const handleSubmitLogin = async ({ name, email, password }, creatingAccount, dispatch) => {
  try {
    if (creatingAccount) {
      const { user } = await createUserWithMail(email, password);
      await sendEmailVerification(user).catch(() => {});
      const created = await createNewClient({ fullName: name, email });
      if (!created?.data) return DEFAULT_MESSAGE;

      const userData = {
        id: created.data.id,
        name: created.data.fullName,
        email,
        rol: roleFor(email),
      };
      store("userData", userData);
      store("cart", []);
      dispatch(setUserInfoAction(userData));
      return;
    }

    const { user } = await singUpWithMail(email, password);
    const client = (await getClient(email))?.data;
    if (!client) return DEFAULT_MESSAGE;
    if (client.banned)
      return "Tu cuenta está suspendida. Escríbenos si crees que es un error.";

    const userData = {
      id: client.id,
      name: client.fullName,
      email,
      rol: roleFor(email),
    };
    // el servidor sólo acepta administradores con el correo verificado
    if (userData.rol === ADMIN && !user.emailVerified) {
      await sendEmailVerification(user).catch(() => {});
      dispatch(
        showError({
          tittle: "Verifica tu correo",
          message:
            "Te enviamos un enlace. Ábrelo y vuelve a iniciar sesión para usar el panel.",
        })
      );
    }

    store("userData", userData);
    store("cart", (await getCart(userData.id))?.data || []);
    dispatch(setUserInfoAction(userData));
  } catch (error) {
    console.log(error.message);
    return MESSAGES[error.code] || DEFAULT_MESSAGE;
  }
};

export default handleSubmitLogin;
