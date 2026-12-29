//* Validaciones de los formularios del panel: devuelven { campo: "error" }
const imageUrl = /^https?:\/\/.+\.(png|jpe?g|webp)/i;
const email = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,3}$/;

const text = (value, max = 255) => {
  if (!value?.trim()) return "Falta completar este dato.";
  return value.length > max ? `Usa hasta ${max} caracteres.` : "";
};
const number = (value, { min = 0, integer = false } = {}) => {
  if (value === "" || value == null) return "Falta completar este dato.";
  if (Number.isNaN(Number(value)) || Number(value) < min)
    return min > 0 ? "Escribe un número mayor que 0." : "Escribe un número desde 0.";
  return integer && !Number.isInteger(Number(value))
    ? "Escribe un número sin decimales."
    : "";
};
const image = (value) => (imageUrl.test(value || "") ? "" : "Falta subir la imagen.");
const discount = (value, price) =>
  number(value) ||
  (Number(value) >= Number(price) ? "Debe ser menor que el precio." : "");

export const validateProduct = (product) => ({
  name: text(product.name),
  description: text(product.description),
  category: text(product.category),
  price: number(product.price, { min: 0.01 }),
  discount: discount(product.discount, product.price),
  stock: number(product.stock, { integer: true }),
  image: image(product.image),
});

export const validateProductUpdate = (product) => {
  const { name, price, discount: lower, stock } = validateProduct(product);
  return { name, price, discount: lower, stock };
};

export const validateProfessional = (info) => ({
  fullname: text(info.fullname),
  mail: email.test(info.mail) ? "" : "Escribe un correo válido.",
  direction: text(info.direction),
  imageProfessional: image(info.imageProfessional),
  name: text(info.name),
  description:
    text(info.description) ||
    (info.description.trim().length < 20 ? "Escribe al menos 20 caracteres." : ""),
  price: number(info.price, { min: 0.01 }),
  duration: text(info.duration),
  imageService: image(info.imageService),
});

export const hasErrors = (errors) => Object.values(errors).some(Boolean);
