const money = new Intl.NumberFormat("es-AR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const formatMoney = (value) => {
  const number = Number(value) || 0;
  return `${number < 0 ? "-" : ""}$${money.format(Math.abs(number))}`;
};

//* "$50" en lugar de "$50,00"
export const formatPrice = (value) => formatMoney(value).replace(/,00$/, "");

//* "2027-01-06" es una fecha sin hora: se arma en horario local para no correr el día
export const parseDay = (day) => {
  const [year, month, date] = day.slice(0, 10).split("-").map(Number);
  return new Date(year, month - 1, date);
};

export const toDay = (date) =>
  [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part) => String(part).padStart(2, "0"))
    .join("-");

export const formatDay = (day, options) =>
  parseDay(day).toLocaleDateString(
    "es-AR",
    options || { weekday: "long", day: "numeric", month: "long" }
  ).replace(",", "");

export const formatShortDay = (day) =>
  formatDay(day, { day: "numeric", month: "short", year: "numeric" });

//* "06/01/2027", para tablas
export const formatNumericDay = (day) =>
  formatDay(day, { day: "2-digit", month: "2-digit", year: "numeric" });

export const formatHour = (hour = "") => hour.slice(0, 5).replace(/^0/, "");

export const formatDuration = (duration) => {
  const hours = /^\s*(\d+)\s*(h|hs|hora|horas)?\s*$/i.exec(duration || "");
  if (!hours) return duration;
  const number = Number(hours[1]);
  if (!hours[2] && number > 8) return `${number} minutos`;
  return number === 1 ? "1 hora" : `${number} horas`;
};

//* los nombres importados traen entidades HTML ("&trade;", "<BR>")
export const cleanText = (text = "") =>
  (text || "")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/&trade;/g, "™")
    .replace(/&reg;/g, "®")
    .replace(/&amp;/g, "&")
    .trim();
