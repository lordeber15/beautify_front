import styles from "./CardProfessional.module.css";
import Nail from "../nail/Nail";
import { serviceStyle } from "../../utils/muestrario";

//* "color" es el id del servicio que atiende
function CardProfessional({ professional, color }) {
  const { fullname, image, service } = professional;
  return (
    <div className={styles.card}>
      <Nail
        type="photo"
        src={image?.trim()}
        color={serviceStyle(color || professional.id).color}
        focus="50% 25%"
      />
      <h3>{fullname}</h3>
      <p>{service}</p>
    </div>
  );
}

export default CardProfessional;
