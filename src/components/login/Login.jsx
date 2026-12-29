import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";
import { getAuth, signInWithPopup } from "firebase/auth";
import { googleProvider } from "../../utils/firebaseConfig";
import handleSubmitLogin from "../../handlers/handleSubmitLogin";
import validateCreateUser from "../../utils/validateCreateUser";
import { ADMIN } from "../../utils/roles";
import Field from "../field/Field";
import PasswordSecurity from "./passwordSecurity/PasswordSecurity";
import photo from "../../assets/images/acceso.webp";
import GoogleIcon from "../../assets/images/GoogleIconColored.png";
import styles from "./Login.module.css";
import ui from "../../styles/ui.module.css";

const POPUP_CLOSED = ["auth/popup-closed-by-user", "auth/cancelled-popup-request"];

const Login = () => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const userData = useSelector((store) => store.userData);
  const [creatingAccount, setCreatingAccount] = useState(false);
  const [userInfo, setUserInfo] = useState({ name: "", email: "", password: "" });
  const [showErrors, setShowErrors] = useState(false);
  const [failure, setFailure] = useState("");
  const [sending, setSending] = useState(false);

  if (userData.id)
    return (
      <Navigate
        to={userData.rol === ADMIN ? "/dashboardAdmin" : state?.from || "/home"}
        replace
      />
    );

  const errors = validateCreateUser(userInfo, creatingAccount);
  const fieldProps = (name) => ({
    name,
    value: userInfo[name],
    error: showErrors ? errors[name] : "",
    onChange: (e) => setUserInfo({ ...userInfo, [name]: e.target.value }),
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setShowErrors(true);
    setFailure("");
    if (Object.values(errors).some(Boolean)) return;
    setSending(true);
    const message = await handleSubmitLogin(userInfo, creatingAccount, dispatch);
    if (!message) return;
    setFailure(message);
    setSending(false);
  };

  //* App detecta la sesión de Google, crea el usuario y esta página redirige
  const loginWithGoogle = async () => {
    setFailure("");
    try {
      await signInWithPopup(getAuth(), googleProvider);
    } catch (error) {
      console.log(error.message);
      if (!POPUP_CLOSED.includes(error.code))
        setFailure("No pudimos conectar con Google. Vuelve a intentarlo.");
    }
  };

  const switchMode = () => {
    setCreatingAccount(!creatingAccount);
    setShowErrors(false);
    setFailure("");
  };

  return (
    <main className={styles.login}>
      <div className={styles.photo}>
        <img src={photo} alt="" width="800" height="1000" />
      </div>
      <div className={styles.side}>
        <form className={styles.form} noValidate onSubmit={handleSubmit}>
          <h1>{creatingAccount ? "Crea tu cuenta" : "Hola de nuevo"}</h1>
          <p className={ui.lead}>
            {creatingAccount
              ? "Guarda tus favoritos y lleva la cuenta de tus citas."
              : "Entra para reservar, comprar y guardar tus favoritos."}
          </p>
          {creatingAccount && (
            <Field label="Nombre" autoComplete="name" {...fieldProps("name")} />
          )}
          <Field
            label="Correo electrónico"
            type="email"
            autoComplete="email"
            placeholder="nombre@correo.com"
            {...fieldProps("email")}
          />
          <div>
            <Field
              label="Contraseña"
              type="password"
              autoComplete={creatingAccount ? "new-password" : "current-password"}
              hint={creatingAccount ? "Al menos 6 caracteres." : ""}
              {...fieldProps("password")}
            />
            {creatingAccount && <PasswordSecurity password={userInfo.password} />}
          </div>
          {failure && (
            <p role="alert" className={ui.error}>
              {failure}
            </p>
          )}
          <button type="submit" className={ui.button} disabled={sending}>
            {sending
              ? "Un momento…"
              : creatingAccount
              ? "Crear cuenta"
              : "Iniciar sesión"}
          </button>
          <button
            type="button"
            className={ui.secondary}
            disabled={sending}
            onClick={loginWithGoogle}
          >
            <img src={GoogleIcon} alt="" width="22" height="22" />
            Continuar con Google
          </button>
          <p>
            {creatingAccount ? "¿Ya tienes cuenta? " : "¿Es tu primera vez? "}
            <button type="button" className={ui.textButton} onClick={switchMode}>
              {creatingAccount ? "Inicia sesión" : "Crea tu cuenta"}
            </button>
          </p>
        </form>
      </div>
    </main>
  );
};

export default Login;
