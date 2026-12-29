import { Link } from "react-router-dom";
import ui from "../../styles/ui.module.css";
import styles from "./About.module.css";

function About() {
  return (
    <main className={styles.about}>
      <div className={styles.text}>
        <h1 className={ui.title}>Nosotros</h1>
        <p>
          En Beautify ofrecemos productos y servicios de belleza de alta calidad.
          Nos enorgullece ser una referencia en cosmética y acompañar a cada
          persona con opciones que realzan su belleza y su confianza.
        </p>
        <p>
          Nuestra misión es dar soluciones innovadoras y eficaces para lo que
          cada quien necesita. Por eso elegimos con cuidado los mejores productos
          del mercado y trabajamos con marcas reconocidas y fórmulas de calidad.
        </p>
        <Link to="/services" className={ui.button}>
          Reservar un servicio
        </Link>
      </div>
    </main>
  );
}

export default About;
