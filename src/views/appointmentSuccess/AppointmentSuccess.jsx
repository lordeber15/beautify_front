import { useEffect } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { formatDay, formatHour } from "../../utils/format";
import { serviceStyle } from "../../utils/muestrario";
import { store } from "../../utils/storage";
import ui from "../../styles/ui.module.css";

function AppointmentSuccess() {
  const appointment = useSelector((state) => state.appointment);

  useEffect(() => store("appointment", {}), []);

  return (
    <main style={{ background: serviceStyle(appointment?.serviceId || 2).color }}>
      <div className={ui.status}>
        <h1 className={ui.title}>Tu cita está reservada</h1>
        <p className={ui.lead}>
          {appointment?.date
            ? `Te esperamos el ${formatDay(appointment.date)} a las ${formatHour(
                appointment.hour
              )}. Pagas en el salón.`
            : "Puedes ver el día y la hora en tu historial."}
        </p>
        <div className={ui.actions}>
          <Link to="/userHistory?ver=citas" className={ui.button}>
            Ver mis citas
          </Link>
          <Link to="/home" className={ui.secondary}>
            Ir al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}

export default AppointmentSuccess;
