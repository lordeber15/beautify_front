import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import styles from "./Home.module.css";
import ui from "../../styles/ui.module.css";
import SectionCards from "../../components/sectionCards/SectionCards";
import useServices from "../../hooks/useServices";
import { serviceStyle } from "../../utils/muestrario";
import { formatDuration, formatPrice } from "../../utils/format";

//* alturas de las uñas que no están elegidas, para que parezcan una mano
const HEIGHTS = ["58%", "76%", "70%", "64%", "58%"];

function Home() {
  const products = useSelector((state) => state.allProducts);
  const { services } = useServices();
  const [selectedId, setSelectedId] = useState(3);
  const [withoutPhoto, setWithoutPhoto] = useState([]);

  const nails = services
    .filter(({ id, image }) => image && !withoutPhoto.includes(id))
    .slice(0, 5);
  const selected = nails.find(({ id }) => id === selectedId) || nails[0];

  // las fotos vienen de otros sitios: las que ya no existen no se muestran aquí
  useEffect(() => {
    services.forEach(({ id, image }) => {
      const photo = new Image();
      photo.onerror = () => setWithoutPhoto((prev) => [...prev, id]);
      photo.src = image;
    });
  }, [services]);

  return (
    <main>
      <section
        className={styles.hero}
        style={{ background: serviceStyle(selected?.id || 3).color }}
      >
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h1>Elige tu color. Reserva tu hora.</h1>
            <div aria-live="polite" className={styles.selected}>
              {selected && (
                <>
                  <p className={styles.selectedName}>
                    {selected.name}, {formatPrice(selected.price)}
                  </p>
                  <p className={styles.selectedText}>{selected.description}</p>
                </>
              )}
            </div>
            <div className={ui.actions}>
              <Link
                to={selected ? `/services?servicio=${selected.id}` : "/services"}
                className={ui.button}
              >
                Reservar este servicio
              </Link>
              <Link to="/products" className={ui.secondary}>
                Ver productos
              </Link>
            </div>
          </div>
          <div role="group" aria-label="Elige un servicio" className={styles.hand}>
            {nails.map(({ id, name, image }, index) => {
              const isSelected = id === selected.id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-label={name}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(id)}
                  style={{ height: isSelected ? "100%" : HEIGHTS[index] }}
                >
                  <img
                    src={image}
                    alt=""
                    style={{ objectPosition: serviceStyle(id).focus }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.menu}>
        <div className={styles.menuText}>
          <h2>La carta de servicios</h2>
          <p>
            Cada servicio tiene su color. Lo verás igual al reservar y en tu
            historial.
          </p>
        </div>
        <ul className={styles.menuList}>
          {services.map((service) => (
            <li key={service.id}>
              <Link to={`/services?servicio=${service.id}`}>
                <span
                  aria-hidden="true"
                  className={styles.menuNail}
                  style={{ background: serviceStyle(service.id).color }}
                />
                <span>
                  <strong>{service.name}</strong>
                  <span className={ui.muted}>
                    {service.professional && `Con ${service.professional}, `}
                    {formatDuration(service.duration)}
                  </span>
                </span>
                <span className={styles.menuPrice}>
                  {formatPrice(service.price)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <SectionCards title="Llévate el color a casa" products={products}>
        <Link to="/products">Ver los {products.length} productos</Link>
      </SectionCards>
    </main>
  );
}

export default Home;
