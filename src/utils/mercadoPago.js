import { initMercadoPago } from "@mercadopago/sdk-react";

initMercadoPago(
  import.meta.env.VITE_MP_PUBLIC_KEY ||
    "TEST-6baebe46-f407-406f-8011-2f812f18a2a3",
  { locale: "es-AR" }
);
