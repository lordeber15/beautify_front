import { useCallback, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import styles from "./UserHistory.module.css";
import ui from "../../styles/ui.module.css";
import AlertDialogSlide from "../../components/slideDialog/slideDialog";
import CommentForm from "../../components/commentForm/commentForm";
import Loader from "../../components/loader/Loader";
import Notice from "../../components/notice/Notice";
import { loadHistory } from "../../handlers/history";
import { cancelAppointment } from "../../request/appointments";
import { cancelShop } from "../../request/shops";
import {
  cleanText,
  formatDay,
  formatHour,
  formatMoney,
  formatShortDay,
} from "../../utils/format";
import { serviceStyle } from "../../utils/muestrario";
import { getStoredUser } from "../../utils/storage";

const UserHistory = () => {
  const userId = getStoredUser()?.id;
  const [params, setParams] = useSearchParams();
  const showAppointments = params.get("ver") === "citas";
  const [history, setHistory] = useState(null);
  const [toCancel, setToCancel] = useState(null);
  const [cancelling, setCancelling] = useState(false);
  const [commentTarget, setCommentTarget] = useState(null);
  const [notice, setNotice] = useState("");

  const refresh = useCallback(
    () => loadHistory(userId).then(setHistory),
    [userId]
  );
  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleCancel = async () => {
    setCancelling(true);
    const { type, id } = toCancel;
    const response =
      type === "shop" ? await cancelShop(id) : await cancelAppointment(id);
    if (response) await refresh();
    setCancelling(false);
    setToCancel(null);
    setNotice(
      !response
        ? "No pudimos cancelar. Vuelve a intentarlo."
        : type === "shop"
        ? "Compra cancelada."
        : "Cita cancelada."
    );
  };

  const opinionButton = (target) => (
    <button
      type="button"
      className={ui.textButton}
      onClick={() => setCommentTarget(target)}
    >
      {target.comment ? "Ver tu opinión" : "Opinar"}
    </button>
  );

  const list = history && (showAppointments ? history.appointments : history.shops);

  return (
    <main className={ui.page}>
      <h1 className={ui.title}>Tu historial</h1>
      <div role="group" aria-label="Qué ver" className={styles.tabs}>
        <button
          type="button"
          aria-pressed={!showAppointments}
          onClick={() => setParams({}, { replace: true })}
        >
          Compras
        </button>
        <button
          type="button"
          aria-pressed={showAppointments}
          onClick={() => setParams({ ver: "citas" }, { replace: true })}
        >
          Citas
        </button>
      </div>

      {!history && <Loader />}
      {history && !list && (
        <p className={ui.lead}>
          No pudimos cargar tu historial. Recarga la página para volver a
          intentarlo.
        </p>
      )}
      {list?.length === 0 && (
        <div className={styles.empty}>
          <p className={ui.lead}>
            {showAppointments
              ? "Todavía no tienes citas."
              : "Todavía no compraste nada."}
          </p>
          <Link
            to={showAppointments ? "/services" : "/products"}
            className={ui.button}
          >
            {showAppointments ? "Reservar un servicio" : "Ver productos"}
          </Link>
        </div>
      )}

      {list?.length > 0 && showAppointments && (
        <ul className={styles.list}>
          {list.map((item) => (
            <li key={item.id} className={styles.appointment}>
              <span
                aria-hidden="true"
                className={styles.nail}
                style={{ background: serviceStyle(item.Service?.id).color }}
              />
              <div>
                <h2>{item.Service?.name}</h2>
                <p className={styles.when}>
                  {formatDay(item.date)}, {formatHour(item.hour)}
                </p>
                <p className={ui.muted}>
                  {item.Profesional && `Con ${item.Profesional.fullname}. `}
                  {item.paid
                    ? "Pagada."
                    : item.canCancel
                    ? "Pagas en el salón."
                    : ""}
                </p>
              </div>
              {item.canCancel ? (
                <button
                  type="button"
                  className={ui.textButton}
                  onClick={() => setToCancel({ type: "appointment", id: item.id })}
                >
                  Cancelar cita
                </button>
              ) : (
                item.Service &&
                opinionButton({
                  type: "service",
                  id: item.Service.id,
                  name: item.Service.name,
                  comment: item.comment,
                })
              )}
            </li>
          ))}
        </ul>
      )}

      {list?.length > 0 && !showAppointments && (
        <ul className={styles.list}>
          {list.map((shop) => (
            <li key={shop.id} className={styles.shop}>
              <div className={styles.shopHead}>
                <h2>{formatShortDay(shop.date)}</h2>
                <strong>{formatMoney(shop.amount)}</strong>
              </div>
              <ul>
                {shop.details.map((detail) => {
                  const name = cleanText(detail.productName);
                  return (
                    <li key={detail.id}>
                      <Link to={`/detailProduct/${detail.productId}`}>{name}</Link>
                      <span className={ui.muted}>
                        {detail.count} × {formatMoney(detail.price)}
                      </span>
                      {opinionButton({
                        type: "product",
                        id: detail.productId,
                        name,
                        comment: detail.comment,
                      })}
                    </li>
                  );
                })}
              </ul>
              {shop.canCancel && (
                <button
                  type="button"
                  className={ui.textButton}
                  onClick={() => setToCancel({ type: "shop", id: shop.id })}
                >
                  Cancelar compra
                </button>
              )}
            </li>
          ))}
        </ul>
      )}

      <AlertDialogSlide
        openDialog={Boolean(toCancel)}
        handleCloseDialog={() => setToCancel(null)}
        yesCallback={handleCancel}
        busy={cancelling}
        questionText={
          toCancel?.type === "shop" ? "¿Cancelar esta compra?" : "¿Cancelar esta cita?"
        }
        detail={
          toCancel?.type === "shop"
            ? "El importe quedará como saldo a favor para tu próxima compra."
            : "La hora quedará libre para otra persona."
        }
        yesText={toCancel?.type === "shop" ? "Cancelar compra" : "Cancelar cita"}
      />
      <CommentForm
        target={commentTarget}
        userId={userId}
        onClose={() => setCommentTarget(null)}
        onSaved={() => {
          setNotice("Opinión guardada.");
          refresh();
        }}
      />
      <Notice message={notice} onClose={() => setNotice("")} />
    </main>
  );
};

export default UserHistory;
