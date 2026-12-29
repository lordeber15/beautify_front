const regexString = /^(?!\s)[\p{L}\p{N}][\p{L}\p{N}\s.'-]*$/u;
const regexEmail = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

const validateCreateUser = ({ email, password, name }, creatingAccount) => {
  const errors = { email: "", password: "", name: "" };

  if (creatingAccount && !regexString.test(name))
    errors.name = "Escribe tu nombre, sólo con letras y números.";
  if (!regexEmail.test(email))
    errors.email = "Escribe un correo válido, por ejemplo nombre@correo.com.";
  if (password.length < 6)
    errors.password = "La contraseña debe tener al menos 6 caracteres.";

  return errors;
};

export default validateCreateUser;
