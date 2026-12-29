import ui from "../../styles/ui.module.css";
import styles from "./contactForm.module.css";

const ContactForm = () => (
  <main className={styles.contact}>
    <div className={styles.text}>
      <h1 className={ui.title}>Hablemos</h1>
      <p className={ui.lead}>
        Escríbenos o llámanos para dudas sobre una cita, un pedido o un servicio.
      </p>
      <a href="mailto:beautifyfinalproyect@gmail.com">
        beautifyfinalproyect@gmail.com
      </a>
      <a href="tel:+543794010000">+54 3794 010000</a>
    </div>
  </main>
);

export default ContactForm;
