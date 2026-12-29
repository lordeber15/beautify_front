import axios from "axios";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { firebaseApp } from "./firebaseConfig";

axios.defaults.baseURL =
  import.meta.env.VITE_API_URL || "https://beautify-backend-czwb.onrender.com";

const auth = getAuth(firebaseApp);
// al recargar la página, Firebase tarda un momento en recuperar la sesión
const authReady = new Promise((resolve) => {
  const unsubscribe = onAuthStateChanged(auth, () => {
    unsubscribe();
    resolve();
  });
});

// envía la identidad del usuario al backend; nunca a URLs de otros dominios
axios.interceptors.request.use(async (config) => {
  if (/^(https?:)?\/\//i.test(config.url)) return config;
  await authReady;
  const token = await auth.currentUser?.getIdToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
