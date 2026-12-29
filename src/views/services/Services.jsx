import { useEffect, useState } from "react";
import Booking from "../../components/booking/Booking";
import CardProfessional from "../../components/cardProfessional/CardProfessional";
import Loader from "../../components/loader/Loader";
import useServices from "../../hooks/useServices";
import { getAllProfessionals } from "../../request/professionals";
import styles from "./Services.module.css";
import ui from "../../styles/ui.module.css";

function Services({ handleLoginClick }) {
  const { services, loading } = useServices();
  const [professionals, setProfessionals] = useState([]);

  useEffect(() => {
    getAllProfessionals().then((res) => setProfessionals(res?.data || []));
  }, []);

  return (
    <main className={ui.page}>
      <h1 className={ui.title}>Reserva tu hora</h1>
      {loading && <Loader />}
      {!loading && !services.length && (
        <p className={ui.lead} style={{ marginTop: 32 }}>
          No pudimos cargar los servicios. Recarga la página para volver a
          intentarlo.
        </p>
      )}
      {services.length > 0 && (
        <Booking services={services} handleLoginClick={handleLoginClick} />
      )}
      {professionals.length > 0 && (
        <section className={styles.team}>
          <h2 className={ui.heading}>Quién te atiende</h2>
          <div className={styles.people}>
            {professionals.map((professional) => (
              <CardProfessional
                key={professional.id}
                professional={professional}
                color={
                  services.find(({ name }) => name === professional.service)?.id
                }
              />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default Services;
