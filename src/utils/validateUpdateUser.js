const regexPhone = /^\+?(?:[0-9-] ?){6,17}[0-9]$/;
const regexName = /^(?!\s)[\p{L}\p{N}][\p{L}\p{N}\s.'-]*$/u;
const regexAdress = /^(?!\s)[\p{L}\p{N}][\p{L}\p{N}\s.,#°º/'-]*$/u;

//* valida sólo lo que cambió respecto a los datos guardados
export const validateUpdateUser = (user, oldData) => {
  const changed = (key) => (user[key] || "") !== (oldData[key] || "");
  const errors = { name: "", adress: "", phone: "" };

  if (changed("name") && (!regexName.test(user.name) || user.name.length > 40))
    errors.name = "Escribe un nombre de hasta 40 letras o números.";
  if (
    changed("adress") &&
    (!regexAdress.test(user.adress) || user.adress.length > 100)
  )
    errors.adress = "Escribe una dirección de hasta 100 letras o números.";
  if (changed("phone") && !regexPhone.test(user.phone))
    errors.phone = "Escribe un teléfono de 7 a 18 números.";

  return errors;
};
