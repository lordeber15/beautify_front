import { useState } from "react";
import Rating from "@mui/material/Rating";
import styles from "./Reviews.module.css";
import ui from "../../styles/ui.module.css";

const VISIBLE = 4;

function Reviews({ rate, comments = [] }) {
  const [showAll, setShowAll] = useState(false);
  const shown = showAll ? comments : comments.slice(0, VISIBLE);

  return (
    <section className={styles.section}>
      <div className={styles.summary}>
        <h2 className={ui.heading}>Opiniones</h2>
        {comments.length > 0 && (
          <>
            <p className={styles.average}>
              {Number(rate).toFixed(1).replace(".", ",")}
              <span> de 5</span>
            </p>
            <Rating value={Number(rate)} precision={0.5} readOnly />
          </>
        )}
      </div>
      <div className={styles.list}>
        {comments.length === 0 && (
          <p className={ui.lead}>Todavía no hay opiniones.</p>
        )}
        {shown.map((comment, index) => (
          <article key={comment.id || index}>
            <Rating
              value={Number(comment.rating)}
              precision={0.5}
              size="small"
              readOnly
            />
            <h3>{comment.tittle}</h3>
            <p>{comment.content}</p>
            <p className={ui.muted}>{comment.client || comment.clientName}</p>
          </article>
        ))}
        {comments.length > VISIBLE && !showAll && (
          <button
            type="button"
            className={ui.secondary}
            onClick={() => setShowAll(true)}
          >
            Ver las {comments.length} opiniones
          </button>
        )}
      </div>
    </section>
  );
}

export default Reviews;
