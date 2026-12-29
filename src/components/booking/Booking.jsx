import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import styles from "./Booking.module.css";
import ui from "../../styles/ui.module.css";
import Nail from "../nail/Nail";
import { getAppointmentsHours } from "../../request/appointments";
import { showError } from "../../redux/actions";
import { reserve } from "../../handlers/reservation";
import { serviceStyle } from "../../utils/muestrario";
import {
  formatDay,
  formatDuration,
  formatHour,
  formatPrice,
  toDay,
} from "../../utils/format";

const WEEKDAYS = ["lun", "mar", "mié", "jue", "vie"];

//* lunes a viernes de dos semanas; "offset" avanza de a dos semanas
const getDays = (offset) => {
  const today = new Date();
  // el último turno es a las 18:45: más tarde, hoy ya no se puede reservar
  if (today.getHours() >= 18) today.setDate(today.getDate() + 1);
  const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  // en fin de semana se empieza por el lunes siguiente
  const weekday = (monday.getDay() + 6) % 7;
  monday.setDate(monday.getDate() + (weekday > 4 ? 7 - weekday : -weekday));
  return Array.from({ length: 10 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(
      monday.getDate() + offset * 14 + Math.floor(index / 5) * 7 + (index % 5)
    );
    return { date, day: toDay(date), past: toDay(date) < toDay(today) };
  });
};

const monthTitle = (days) => {
  const text = (date, options) => date.toLocaleDateString("es-AR", options);
  const first = days[0].date;
  const last = days.at(-1).date;
  const long = { month: "long", year: "numeric" };
  if (first.getMonth() === last.getMonth()) return text(first, long);
  return `${text(first, { month: "long" })} y ${text(last, long)}`;
};

export default function Booking({ services, handleLoginClick }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.userData);
  const [params, setParams] = useSearchParams();
  const [offset, setOffset] = useState(0);
  const days = useMemo(() => getDays(offset), [offset]);
  const [day, setDay] = useState(() => getDays(0).find(({ past }) => !past).day);
  const [hour, setHour] = useState("");
  const [schedule, setSchedule] = useState({ status: "loading", hours: [] });
  const [retry, setRetry] = useState(0);
  const [sending, setSending] = useState(false);

  const service =
    services.find(({ id }) => id === Number(params.get("servicio"))) ||
    services[0];
  const { color } = serviceStyle(service.id);

  useEffect(() => {
    let current = true;
    setHour("");
    setSchedule({ status: "loading", hours: [] });
    getAppointmentsHours(service.id, day).then((res) => {
      if (!current) return;
      if (!res) return setSchedule({ status: "error", hours: [] });
      const now = new Date();
      const isToday = day === toDay(now);
      const hours = res.data.map((item) => ({
        ...item,
        // las horas de hoy que ya pasaron no se pueden reservar
        available:
          item.available &&
          !(isToday && Number(item.hour.split(":")[0]) <= now.getHours()),
      }));
      setSchedule({ status: "ready", hours });
    });
    return () => {
      current = false;
    };
  }, [service.id, day, retry]);

  const chooseService = (id) =>
    setParams({ servicio: String(id) }, { replace: true });

  const handleReserve = async (payNow) => {
    if (!userData.id) return handleLoginClick();
    setSending(true);
    const route = await reserve({
      serviceId: service.id,
      day,
      hour,
      payNow,
      userData,
      dispatch,
    }).catch(() => null);
    setSending(false);
    if (route) return navigate(route);
    dispatch(
      showError({
        tittle: "No pudimos hacer la reserva",
        message: "Revisa que la hora siga libre y vuelve a intentarlo.",
      })
    );
    setRetry((count) => count + 1);
  };

  const noHours =
    schedule.status === "ready" && !schedule.hours.some((h) => h.available);

  return (
    <div className={styles.booking}>
      <div className={styles.steps}>
        <section>
          <h2 className={ui.subheading}>Servicio</h2>
          <div className={styles.services}>
            {services.map(({ id, name, price, image }) => (
              <button
                key={id}
                type="button"
                aria-pressed={id === service.id}
                onClick={() => chooseService(id)}
              >
                <span className={styles.rim}>
                  <Nail
                    type="photo"
                    src={image}
                    color={serviceStyle(id).color}
                    focus={serviceStyle(id).focus}
                  />
                </span>
                <span>
                  {name}
                  <span className={styles.price}>{formatPrice(price)}</span>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section>
          <div className={styles.dayHead}>
            <h2 className={ui.subheading}>
              Día <span>{monthTitle(days)}</span>
            </h2>
            <div>
              <button
                type="button"
                aria-label="Semanas anteriores"
                disabled={offset === 0}
                onClick={() => setOffset(offset - 1)}
              >
                <ChevronLeftIcon />
              </button>
              <button
                type="button"
                aria-label="Semanas siguientes"
                onClick={() => setOffset(offset + 1)}
              >
                <ChevronRightIcon />
              </button>
            </div>
          </div>
          <div className={styles.days}>
            {days.map(({ date, day: value, past }, index) => (
              <button
                key={value}
                type="button"
                aria-label={formatDay(value)}
                aria-pressed={value === day}
                disabled={past}
                style={value === day ? { background: color } : undefined}
                onClick={() => setDay(value)}
              >
                <span>{WEEKDAYS[index % 5]}</span>
                <strong>{date.getDate()}</strong>
              </button>
            ))}
          </div>
        </section>

        <section aria-busy={schedule.status === "loading"}>
          <h2 className={ui.subheading}>Hora</h2>
          <div className={styles.hours}>
            {schedule.hours.map(({ hour: value, available }) => (
              <button
                key={value}
                type="button"
                aria-pressed={value === hour}
                disabled={!available}
                style={value === hour ? { background: color } : undefined}
                onClick={() => setHour(value)}
              >
                {formatHour(value)}
              </button>
            ))}
            {schedule.status === "loading" && <p>Buscando horas libres…</p>}
          </div>
          {noHours && (
            <p className={styles.note}>
              No quedan horas libres ese día. Elige otro día.
            </p>
          )}
          {schedule.status === "error" && (
            <p className={styles.note}>
              No pudimos cargar las horas.{" "}
              <button
                type="button"
                className={ui.textButton}
                onClick={() => setRetry(retry + 1)}
              >
                Volver a intentar
              </button>
            </p>
          )}
        </section>
      </div>

      <aside className={styles.summary} style={{ background: color }}>
        <h2>{service.name}</h2>
        <p>
          {service.professional && `Con ${service.professional}, `}
          {formatDuration(service.duration)}
        </p>
        <p className={styles.when} aria-live="polite">
          <span>
            {formatDay(day)}
            {hour ? `, ${formatHour(hour)}` : "."}
          </span>
          {!hour && " Elige una hora."}
        </p>
        <p className={styles.total}>{formatPrice(service.price)}</p>
        <div className={styles.summaryButtons}>
          <button
            type="button"
            className={ui.button}
            disabled={!hour || sending}
            onClick={() => handleReserve(true)}
          >
            Pagar ahora
          </button>
          <button
            type="button"
            className={ui.secondary}
            disabled={!hour || sending}
            onClick={() => handleReserve(false)}
          >
            Pagar en el salón
          </button>
        </div>
        <Link to={`/detailService/${service.id}`}>Ver detalles y opiniones</Link>
      </aside>
    </div>
  );
}
