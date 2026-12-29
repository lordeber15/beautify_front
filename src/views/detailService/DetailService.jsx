import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getServiceById } from "../../request/services";
import { getProfessionalById } from "../../request/professionals";
import Loader from "../../components/loader/Loader";
import NotFound from "../../components/notFound/NotFound";
import Reviews from "../../components/reviews/Reviews";
import { serviceStyle } from "../../utils/muestrario";
import { formatDuration, formatPrice } from "../../utils/format";
import styles from "./DetailService.module.css";
import ui from "../../styles/ui.module.css";

function DetailService() {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [professional, setProfessional] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);

  useEffect(() => {
    let current = true;
    getServiceById(id).then((res) => {
      if (!current) return;
      if (!res?.data?.id) return setNotFound(true);
      setService(res.data);
      getProfessionalById(res.data.ProfesionalId).then((response) => {
        if (current) setProfessional(response?.data);
      });
    });
    return () => {
      current = false;
    };
  }, [id]);

  if (notFound) return <NotFound />;
  if (!service)
    return (
      <main>
        <Loader />
      </main>
    );

  const { color, focus } = serviceStyle(service.id);
  return (
    <main>
      <section style={{ background: color }}>
        <div className={styles.service}>
          {!photoFailed && (
            <img
              src={service.image}
              alt=""
              style={{ objectPosition: focus }}
              onError={() => setPhotoFailed(true)}
            />
          )}
          <div className={styles.info}>
            <h1>{service.name}</h1>
            <p className={styles.price}>{formatPrice(service.price)}</p>
            <p className={ui.lead}>{service.description}</p>
            <p className={styles.with}>
              {professional?.fullname && `Con ${professional.fullname}, `}
              {formatDuration(service.duration)}
            </p>
            <Link to={`/services?servicio=${service.id}`} className={ui.button}>
              Reservar este servicio
            </Link>
          </div>
        </div>
      </section>
      <Reviews comments={service.Comments} rate={service.rate} />
    </main>
  );
}

export default DetailService;
