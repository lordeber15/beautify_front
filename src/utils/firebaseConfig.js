import { initializeApp } from "firebase/app";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
} from "firebase/auth";
import { postFindOrCreate } from "../request/clients";
import { setUserInfoAction, showError } from "../redux/actions";
import { roleFor } from "./roles";
import { getStoredCart, store } from "./storage";
import { getCart } from "../request/cart";

const firebaseConfig = {
  apiKey: "AIzaSyAACot6qy29p4K1ra6oQ_1CGVjDTbe0dsw",
  authDomain: "beautify-386112.firebaseapp.com",
  projectId: "beautify-386112",
  storageBucket: "beautify-386112.appspot.com",
  messagingSenderId: "147710965841",
  appId: "1:147710965841:web:a513945b789016403ee070",
};

// Initialize Firebase
export const firebaseApp = initializeApp(firebaseConfig);

const auth = getAuth(firebaseApp);
export const googleProvider = new GoogleAuthProvider();

const storage = getStorage(firebaseApp);

export const createUserWithMail = async (username, password) => {
  return await createUserWithEmailAndPassword(auth, username, password);
};

export const singUpWithMail = async (username, password) => {
  return await signInWithEmailAndPassword(auth, username, password);
};

const IMAGE_TYPES = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

//* Valida la imagen, la sube con un nombre único y devuelve su url.
//* Si algo falla lanza un error con el texto para mostrar
export const uploadImage = async (file) => {
  if (!IMAGE_TYPES[file.type])
    throw new Error("Usa una imagen JPG, PNG o WebP.");
  if (file.size > MAX_IMAGE_SIZE)
    throw new Error("La imagen debe pesar menos de 5 MB.");
  try {
    const imageRef = ref(
      storage,
      `images/${crypto.randomUUID()}.${IMAGE_TYPES[file.type]}`
    );
    await uploadBytes(imageRef, file, { contentType: file.type });
    return await getDownloadURL(imageRef);
  } catch (error) {
    console.log(error.message);
    throw new Error("No pudimos subir la imagen. Vuelve a intentarlo.");
  }
};

export const loginWithGoogleFirebase = async (usuarioFirebase, dispatch) => {
  // recibe el usuario de google y lo busca/crea en la bdd
  const response = await postFindOrCreate({
    email: usuarioFirebase.email,
    fullName: usuarioFirebase.displayName,
    phone: usuarioFirebase.phoneNumber,
    image: usuarioFirebase.image || null,
  });
  if (!response) {
    dispatch(
      showError({
        tittle: "No pudimos entrar con Google",
        message: "Vuelve a intentarlo en un momento.",
      })
    );
    return;
  }
  const dbClient = response.data;
  if (dbClient.banned) {
    dispatch(
      showError({
        tittle: "Tu cuenta está suspendida",
        message: "Escríbenos si crees que es un error.",
      })
    );
    return;
  }

  const userData = {
    id: dbClient.id,
    name: dbClient.fullName,
    email: usuarioFirebase.email,
    rol: roleFor(usuarioFirebase.email),
  };
  store("userData", userData);
  // lo que ya había en el carrito local tiene prioridad sobre el guardado
  if (!getStoredCart().length)
    store("cart", (await getCart(userData.id))?.data || []);

  dispatch(setUserInfoAction(userData));
  return userData;
};
