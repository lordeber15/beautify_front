import { addAppointment } from "../redux/actions";
import { createAppointment, createAppointmentMP } from "../request/appointments";
import { getServiceById } from "../request/services";
import { store } from "../utils/storage";

//* Reserva con pago en el momento (Mercado Pago) o en el salón.
//* Devuelve la ruta a la que hay que ir, o null si algo falló
export const reserve = async ({ serviceId, day, hour, payNow, userData, dispatch }) => {
  const service = (await getServiceById(serviceId))?.data;
  if (!service) return null;
  const reservation = {
    profesionalId: service.ProfesionalId,
    clientId: userData.id,
    serviceId: service.id,
    date: day,
    hour,
    paid: payNow,
  };

  if (payNow) {
    const response = await createAppointmentMP([
      {
        details: service.name,
        id: service.id,
        unit_price: Number(service.price),
        quantity: 1,
      },
      reservation,
      userData.email,
    ]);
    if (!response?.data?.id) return null;
    store("preference", response.data.id);
  } else {
    const response = await createAppointment(reservation);
    if (response?.status !== 201) return null;
  }

  store("appointment", reservation);
  dispatch(addAppointment(reservation));
  return payNow ? "/checkoutAppointment" : "/appointmentSuccess";
};
