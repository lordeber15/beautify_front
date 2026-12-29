import { serviceStyle } from "../../utils/muestrario";
import ui from "../../styles/ui.module.css";

//* Nombre del servicio con su uña de color
export default function ServiceTag({ id, name }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
      <span
        aria-hidden="true"
        className={ui.swatch}
        style={{ background: serviceStyle(id).color }}
      />
      {name}
    </span>
  );
}
