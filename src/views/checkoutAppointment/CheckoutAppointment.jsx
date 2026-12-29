import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import Loader from "../../components/loader/Loader";
import Payment from "../../components/payment/Payment";
import { getServiceById } from "../../request/services";
import { formatDay, formatHour } from "../../utils/format";
import { serviceStyle } from "../../utils/muestrario";
import { getStored } from "../../utils/storage";

export default function CheckoutAppointment() {
  const [appointment] = useState(() => getStored("appointment", {}));
  const [service, setService] = useState(null);
  const { serviceId, date, hour } = appointment;

  useEffect(() => {
    if (serviceId) getServiceById(serviceId).then((res) => setService(res?.data));
  }, [serviceId]);

  if (!serviceId) return <Navigate to="/services" replace />;
  if (!service)
    return (
      <main>
        <Loader />
      </main>
    );
  return (
    <Payment
      color={serviceStyle(serviceId).color}
      title={service.name}
      detail={`${formatDay(date)}, ${formatHour(hour)}`}
      total={service.price}
      backTo={`/services?servicio=${serviceId}`}
      backText="Volver a la reserva"
    />
  );
}
