import "./App.css";
import { Navigate, Route, Routes, useLocation, useNavigate, useNavigationType } from "react-router-dom";
import Home from "./views/home/Home";
import About from "./views/about/About";
import Cart from "./views/cart/Cart";
import Products from "./views/products/Products";
import Services from "./views/services/Services";
import DetailProduct from "./views/detailProduct/DetailProduct";
import DetailUser from "./views/detailUser/DetailUser";
import Nav from "./components/nav/Nav";
import { useDispatch, useSelector } from "react-redux";
import {
  addAppointment,
  getAllCategories,
  getAllProducts,
  setUserInfoAction,
} from "./redux/actions";
import useGetProducts from "./hooks/useGetProducts";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import useGetCategories from "./hooks/useGetCategories";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { loginWithGoogleFirebase } from "./utils/firebaseConfig";
import Login from "./components/login/Login";
import ProtectedRoute from "./components/protectedRoute/ProtectedRoute";
import { CLIENT, ADMIN, INVITED } from "./utils/roles";
import AlertWarning from "./components/AlertWarning/AlertWarning";
import PurchaseSuccess from "./views/purchaseSuccess/PurchaseSuccess";
import Loading from "./views/loading/Loading";
import Favorites from "./views/favorites/Favorites";
import Checkout from "./views/Checkout/Checkout";
import PurchaseError from "./views/purchaseError/PurchaseError";
import ContactForm from "./views/contactForm/contactForm";
import FooterAll from "./components/footerAll/FooterAll";
import NotFound from "./components/notFound/NotFound";
import DetailService from "./views/detailService/DetailService";
import UserHistory from "./views/userHistory/UserHistory";

import CheckoutAppointment from "./views/checkoutAppointment/CheckoutAppointment";
import AppointmentSuccess from "./views/appointmentSuccess/AppointmentSuccess";

import NavAdmin from "./components/navAdmin/NavAdmin";

// el panel sólo se descarga cuando alguien entra en él
const DashboardAdmin = lazy(() => import("./views/dashboardAdmin/DashboardAdmin"));
const NewProduct = lazy(() => import("./views/newProduct/NewProduct"));
const Clients = lazy(() => import("./views/clients/Clients"));
const Appointments = lazy(() => import("./views/appointments/Appointments"));
const ServicesControl = lazy(() => import("./views/Services Control/ServicesControl"));
const Professionals = lazy(() => import("./views/Professionals/Professionals"));
const ProductsAdmin = lazy(() => import("./views/ProductsAdmin/ProductsAdmin"));
const ProductDetailAdmin = lazy(() => import("./views/ProductDetailAdmin/ProductsDetailAdmin"));
const NewProfessional = lazy(() => import("./views/newProfessional/NewProfessional"));
const Sales = lazy(() => import("./views/Sales/Sales"));

function App() {
  const locationNow = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [products] = useGetProducts();
  const [categories] = useGetCategories();
  const errorState = useSelector((state) => state.errorState);
  const appointment = useSelector((state) => state.appointment);

  // sirve para mostrar y ocultar el panel de la cuenta
  const [detailVisible, setDetailVisible] = useState(false);

  const auth = getAuth();
  const loginInProgress = useRef(false);
  const userData = useSelector((state) => state.userData);
  const isAdminPath = locationNow.pathname.startsWith("/dashboardAdmin");

  // lleva al acceso y recuerda a dónde volver
  const handleLoginClick = () =>
    navigate("/login", { state: { from: locationNow.pathname + locationNow.search } });

  // al entrar en otra página se empieza por arriba; al volver atrás, no
  const navigationType = useNavigationType();
  useEffect(() => {
    if (navigationType !== "POP") window.scrollTo(0, 0);
  }, [locationNow.pathname, navigationType]);

  const handleDetailClick = () => setDetailVisible(!detailVisible);

  useEffect(() => {
    dispatch(getAllCategories(categories));
    dispatch(getAllProducts(products));
  }, [dispatch, products, categories]);

  // este useEffect trae la info del usuario desde el local Storage al estado global y setea los appointment si existen
  useEffect(() => {
    if (!userData.id) {
      const userInfo = JSON.parse(localStorage.getItem("userData")) || {
        id: null,
        name: null,
        email: null,
        rol: INVITED,
      };
      dispatch(setUserInfoAction(userInfo));
    }
    if (!appointment) {
      const appointmentInfo = JSON.parse(localStorage.getItem("appointment"));
      if (appointmentInfo) dispatch(addAppointment(appointmentInfo));
    }
  }, [dispatch]);

  // esta función se ejecuta cuando detecta un cambio en el usuario de firebase
  useEffect(() => onAuthStateChanged(auth, async (usuarioFirebase) => {
    // las tres condiciones: hubo un cambio en la auth, el usuario recibido es de google, antes no había usuario logueado
    // la intención de estas condiciones es que sólo se ejecute la función cuando el usuario esté logueándose con Google
    if (
      usuarioFirebase &&
      usuarioFirebase.displayName &&
      !userData.email &&
      !loginInProgress.current
    ) {
      loginInProgress.current = true;
      try {
        await loginWithGoogleFirebase(usuarioFirebase, dispatch);
      } catch (error) {
        console.log(error.message);
      } finally {
        loginInProgress.current = false;
      }
    }
  }), [auth, userData.email, dispatch]);

  return (
    <div className={isAdminPath ? "App admin" : "App"}>
      {isAdminPath ? (
        <NavAdmin />
      ) : (
        <Nav
          handleLoginClick={handleLoginClick}
          handleDetailClick={handleDetailClick}
        />
      )}
      {errorState.tittle && (
        <AlertWarning
          tittleAlert={errorState.tittle}
          messageAlert={errorState.message}
        />
      )}
      {userData.id && (
        <DetailUser
         
          detailVisible={detailVisible}
          handleDetailClick={() => setDetailVisible(false)}
        />
      )}

      <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/loading" element={<Loading />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/cart" element={<Cart handleLoginClick={handleLoginClick} />} />
        <Route path="/products" element={<Products />} />
        <Route
          path="/services"
          element={<Services handleLoginClick={handleLoginClick} />}
        />
        <Route path="/detailService/:id" element={<DetailService />} />
        <Route
          path="/detailProduct/:id"
          element={<DetailProduct handleLoginClick={handleLoginClick} />}
        />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/contact" element={<ContactForm />} />

        {/* Rutas solo para ADMIN */}
        <Route
          element={
            <ProtectedRoute
              isAllowed={
                JSON.parse(localStorage.getItem("userData"))?.rol === ADMIN
              }
            />
          }
        >
          <Route path="/dashboardAdmin" element={<DashboardAdmin />} />
          <Route path="/dashboardAdmin/newProduct" element={<NewProduct />} />
          <Route path="/dashboardAdmin/clients" element={<Clients />} />
          <Route
            path="/dashboardAdmin/appointments"
            element={<Appointments />}
          />
          <Route
            path="/dashboardAdmin/services_control"
            element={<ServicesControl />}
          />
          <Route
            path="/dashboardAdmin/professionals"
            element={<Professionals />}
          />
          <Route
            path="/dashboardAdmin/products_control"
            element={<ProductsAdmin />}
          />
          <Route
            path="dashboardAdmin/products_control/:id"
            element={<ProductDetailAdmin />}
          />
          <Route
            path="/dashboardAdmin/newProfessional"
            element={<NewProfessional />}
          />
          <Route path="/dashboardAdmin/sales" element={<Sales />} />
        </Route>
        {/* Rutas para CLIENT Y ADMIN*/}
        <Route
          element={
            <ProtectedRoute
              isAllowed={
                JSON.parse(localStorage.getItem("userData"))?.rol === ADMIN ||
                JSON.parse(localStorage.getItem("userData"))?.rol === CLIENT
              }
            />
          }
        >
          <Route path="/purchaseError" element={<PurchaseError />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/purchaseSuccess" element={<PurchaseSuccess />} />
          <Route path="/userHistory" element={<UserHistory />} />
          <Route
            path="/checkoutAppointment"
            element={<CheckoutAppointment />}
          />
          <Route path="/appointmentSuccess" element={<AppointmentSuccess />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
      </Suspense>
      {!isAdminPath && locationNow.pathname !== "/login" && <FooterAll />}
    </div>
  );
}

export default App;
