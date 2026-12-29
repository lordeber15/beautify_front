import styles from "./Card.module.css";
import { Link } from "react-router-dom";
import CloseIcon from "@mui/icons-material/Close";
import Nail from "../nail/Nail";
import { colorById } from "../../utils/muestrario";
import { cleanText, formatMoney } from "../../utils/format";

function Card({ product, onRemove }) {
  const { id, image, price, discount } = product;
  const name = cleanText(product.name);
  return (
    <article className={styles.card}>
      <Link className={styles.link} to={`/detailProduct/${id}`}>
        <Nail src={image} color={colorById(id)} />
        <span>
          <strong className={styles.name}>{name}</strong>
          <span className={styles.price}>{formatMoney(price - discount)}</span>
          {discount > 0 && (
            <s className={styles.old}>
              <span className={styles.hidden}>Antes </span>
              {formatMoney(price)}
            </s>
          )}
        </span>
      </Link>
      {onRemove && (
        <button
          type="button"
          className={styles.remove}
          aria-label={`Quitar ${name} de favoritos`}
          onClick={() => onRemove(id)}
        >
          <CloseIcon />
        </button>
      )}
    </article>
  );
}

export default Card;
