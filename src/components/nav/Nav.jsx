import styles from "./Nav.module.css";
import logo from "../../assets/images/logo-beautify-1063x1063.png";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";

function Nav({ handleLoginClick, handleDetailClick }) {
  const userData = useSelector((state) => state.userData);

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <NavLink to="/home" className={styles.logo} aria-label="Beautify, inicio">
          <img src={logo} alt="" />
        </NavLink>
        <nav aria-label="Principal" className={styles.links}>
          <NavLink to="/home">Inicio</NavLink>
          <NavLink to="/products">Productos</NavLink>
          <NavLink to="/services">Servicios</NavLink>
        </nav>
        <div className={styles.icons}>
          <button
            type="button"
            aria-label={userData.id ? "Mi cuenta" : "Iniciar sesión"}
            onClick={userData.id ? handleDetailClick : handleLoginClick}
          >
            <PersonOutlineIcon />
          </button>
          <NavLink to="/cart" aria-label="Carrito">
            <ShoppingBagOutlinedIcon />
          </NavLink>
        </div>
      </div>
    </header>
  );
}

export default Nav;
