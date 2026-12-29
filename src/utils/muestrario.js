//* Muestrario: el color y el encuadre de la foto de cada servicio. Los servicios
//* nuevos toman un color de la paleta según su id.
const COLORS = ["rosa", "cielo", "menta", "lila", "amarillo", "durazno"].map(
  (name) => `var(--${name})`
);
const SERVICES = {
  1: { color: "var(--rosa)", focus: "42% 45%" },
  2: { color: "var(--menta)", focus: "72% 50%" },
  3: { color: "var(--cielo)", focus: "50% 40%" },
  4: { color: "var(--lila)", focus: "50% 45%" },
  5: { color: "var(--durazno)", focus: "50% 50%" },
  6: { color: "var(--amarillo)", focus: "62% 50%" },
};

export const colorById = (id) => COLORS[(Number(id) || 0) % COLORS.length];

export const serviceStyle = (id) =>
  SERVICES[id] || { color: colorById(id), focus: "50% 50%" };

//* Las categorías se guardan en inglés en la base: aquí sólo se traduce lo que se ve
const CATEGORIES = {
  Pencil: ["Lápices", "Ojos"],
  Eyeliner: ["Delineadores", "Ojos"],
  Eyeshadow: ["Sombras", "Ojos"],
  Mascara: ["Máscaras de pestañas", "Ojos"],
  Palette: ["Paletas", "Ojos"],
  Gel: ["Geles", "Ojos"],
  Liquid: ["Líquidos", "Rostro"],
  Lipstick: ["Labiales", "Labios"],
  Lip_gloss: ["Brillos labiales", "Labios"],
  Lip_stain: ["Tintas labiales", "Labios"],
  Concealer: ["Correctores", "Rostro"],
  Foundation: ["Bases", "Rostro"],
  Powder: ["Polvos", "Rostro"],
  Cream: ["Cremas", "Rostro"],
  Blush: ["Rubores", "Rostro"],
  Bronzer: ["Bronceadores", "Rostro"],
  Contour: ["Contornos", "Rostro"],
  Bb_cc: ["Cremas BB y CC", "Rostro"],
  Mineral: ["Minerales", "Rostro"],
  Nail_polish: ["Esmaltes", "Uñas"],
};
export const GROUPS = ["Labios", "Ojos", "Rostro", "Uñas", "Otros"];

export const categoryLabel = (category = "") =>
  CATEGORIES[category]?.[0] || category.replaceAll("_", " ");

//* "Pencil", "Liquid" o "Cream" mezclan ojos y labios: decide el nombre del producto
export const productGroup = ({ name = "", category }) => {
  if (["Pencil", "Liquid", "Cream", "Palette", "Gel"].includes(category)) {
    if (/\blip/i.test(name)) return "Labios";
    if (/liner|\beye/i.test(name)) return "Ojos";
  }
  return CATEGORIES[category]?.[1] || "Otros";
};
