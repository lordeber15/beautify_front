import { getAllAppointments } from "./appointments";
import { getAllClients } from "./clients";
import { getProducts } from "./product";
import { getAllProfessionals } from "./professionals";
import { getServices } from "./services";

const countBy = (items, getKey) => {
  const counts = new Map();
  items.forEach((item) => {
    const key = getKey(item);
    if (key) counts.set(key, (counts.get(key) || 0) + 1);
  });
  return [...counts]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
};

//* datos del resumen del panel, con una sola petición por recurso
export const getDashboard = async () => {
  const [products, clients, services, appointments, professionals] = (
    await Promise.all([
      getProducts(),
      getAllClients(),
      getServices(),
      getAllAppointments(),
      getAllProfessionals(),
    ])
  ).map((res) => res?.data || []);

  return {
    totals: { products, clients, services, appointments, professionals },
    byService: countBy(appointments, ({ Service }) => Service?.name),
    byCategory: countBy(products, ({ category }) => category),
    topRated: [...products].sort((a, b) => b.rate - a.rate).slice(0, 5),
    lowStock: products
      .filter(({ stock }) => stock < 10)
      .sort((a, b) => a.stock - b.stock)
      .slice(0, 5),
  };
};
