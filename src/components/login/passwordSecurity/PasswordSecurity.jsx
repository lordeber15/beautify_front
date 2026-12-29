const checkSecurity = (password) => {
  const kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^a-zA-Z\d]/].filter((regex) =>
    regex.test(password)
  ).length;
  return ["baja", "baja", "media", "buena", "alta"][kinds];
};

const PasswordSecurity = ({ password }) =>
  password.length >= 6 && (
    <p role="status">
      Seguridad de la contraseña: <strong>{checkSecurity(password)}</strong>
    </p>
  );

export default PasswordSecurity;
