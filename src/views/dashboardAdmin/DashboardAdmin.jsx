import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminPage from "../../components/adminPage/AdminPage";
import BarList from "../../components/dashboard/BarList";
import Loader from "../../components/loader/Loader";
import { getDashboard } from "../../request/homeDashboard";
import { cleanText } from "../../utils/format";
import { categoryLabel } from "../../utils/muestrario";
import styles from "./DashboardAdmin.module.css";

const TOTALS = [
  ["appointments", "Citas", "/appointments"],
  ["clients", "Clientes", "/clients"],
  ["services", "Servicios", "/services_control"],
  ["professionals", "Profesionales", "/professionals"],
  ["products", "Productos", "/products_control"],
];

const DashboardAdmin = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    getDashboard().then(setData);
  }, []);

  return (
    <AdminPage title="Resumen">
      {!data ? (
        <Loader />
      ) : (
        <>
          <ul className={styles.totals}>
            {TOTALS.map(([key, text, path]) => (
              <li key={key}>
                <Link to={`/dashboardAdmin${path}`}>
                  <strong>{data.totals[key].length}</strong> {text}
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.charts}>
            <BarList
              title="Citas por servicio"
              empty="Todavía no hay citas."
              items={data.byService.map(({ name, count }) => ({ name, value: count }))}
            />
            <BarList
              title="Productos mejor valorados"
              empty="Todavía no hay productos."
              max={5}
              items={data.topRated.map(({ name, rate }) => ({
                name: cleanText(name),
                value: rate,
                text: Number(rate).toFixed(1).replace(".", ","),
              }))}
            />
            <BarList
              title="Productos por categoría"
              empty="Todavía no hay productos."
              items={data.byCategory.map(({ name, count }) => ({
                name: categoryLabel(name),
                value: count,
              }))}
            />
            <section className={styles.stock}>
              <h2>Quedan pocas unidades</h2>
              {data.lowStock.length === 0 && (
                <p>Todos los productos tienen 10 unidades o más.</p>
              )}
              <ul>
                {data.lowStock.map(({ id, name, stock }) => (
                  <li key={id}>
                    <Link to={`/dashboardAdmin/products_control/${id}`}>
                      {cleanText(name)}
                    </Link>
                    <span>{stock}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </>
      )}
    </AdminPage>
  );
};
export default DashboardAdmin;
