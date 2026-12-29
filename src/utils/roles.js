export const ADMIN = "admin";
export const INVITED = "invited";
export const CLIENT = "client";

//* sólo decide qué se muestra: los permisos los comprueba el servidor
const ADMIN_EMAILS = ["beautifyfinalproyect@gmail.com", "BeautifyStaff@hotmail.com"];
export const roleFor = (email) => (ADMIN_EMAILS.includes(email) ? ADMIN : CLIENT);
