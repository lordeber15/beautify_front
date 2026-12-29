import { useId } from "react";
import ui from "../../styles/ui.module.css";

//* Campo con etiqueta visible, ayuda y error. "as" permite textarea o select
export default function Field({
  label,
  error,
  hint,
  as: Control = "input",
  children,
  ...props
}) {
  const id = useId();
  const message = error || hint;
  return (
    <div>
      <label className={ui.label} htmlFor={id}>
        {label}
      </label>
      <Control
        id={id}
        className={ui.field}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? `${id}-text` : undefined}
        {...props}
      >
        {children}
      </Control>
      {message && (
        <span id={`${id}-text`} className={error ? ui.fieldError : ui.hint}>
          {message}
        </span>
      )}
    </div>
  );
}
