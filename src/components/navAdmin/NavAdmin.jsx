import { useDispatch } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import handleLogout from "../../handlers/handleLogout";
import styles from "./NavAdmin.module.css";

const LINKS = [
  ["Resumen", ""],
  ["Citas", "/appointments"],
  ["Clientes", "/clients"],
  ["Servicios", "/services_control"],
  ["Profesionales", "/professionals"],
  ["Productos", "/products_control"],
  ["Ventas", "/sales"],
];

export default function NavAdmin() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  return (
    <nav aria-label="Panel" className={styles.side}>
      <Link to="/dashboardAdmin" className={styles.brand}>
        Beautify
      </Link>
      <div className={styles.links}>
        {LINKS.map(([text, path]) => (
          <NavLink key={path} to={`/dashboardAdmin${path}`} end={!path}>
            {text}
          </NavLink>
        ))}
      </div>
      <div className={styles.exit}>
        <Link to="/home">Ver la tienda</Link>
        <button type="button" onClick={() => handleLogout(dispatch, navigate)}>
          Cerrar sesión
        </button>
      </div>
    </nav>
  );
}
