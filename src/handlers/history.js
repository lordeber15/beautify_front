import { getAppointmentsByClient } from "../request/appointments";
import { getClientShops } from "../request/clients";
import { getCommentsByClient } from "../request/comments";
import { parseDay } from "../utils/format";

const byNewest = (a, b) => b.id - a.id;

//* las citas se pueden cancelar hasta que empiezan
const canCancelAppointment = ({ date, hour }) => {
  const start = parseDay(date);
  const [hours, minutes] = hour.split(":").map(Number);
  start.setHours(hours, minutes);
  return start > new Date();
};

//* las compras se pueden cancelar hasta dos días después
const canCancelShop = ({ date }) => {
  const limit = parseDay(date);
  limit.setDate(limit.getDate() + 3);
  return new Date() < limit;
};

//* Compras y citas del cliente con sus opiniones. null = no se pudieron cargar
export const loadHistory = async (clientId) => {
  const [shops, appointments, comments] = await Promise.all([
    getClientShops(clientId),
    getAppointmentsByClient(clientId),
    getCommentsByClient(clientId),
  ]);
  const opinions = comments?.data || [];

  return {
    shops:
      shops &&
      shops.data
        .map((shop) => ({
          ...shop,
          canCancel: canCancelShop(shop),
          details: shop.details.map((detail) => ({
            ...detail,
            comment: opinions.find((c) => c.ProductId === detail.productId),
          })),
        }))
        .sort(byNewest),
    appointments:
      appointments &&
      appointments.data
        .map((appointment) => ({
          ...appointment,
          canCancel: canCancelAppointment(appointment),
          comment: opinions.find(
            (c) => c.ServiceId && c.ServiceId === appointment.Service?.id
          ),
        }))
        .sort(byNewest),
  };
};
