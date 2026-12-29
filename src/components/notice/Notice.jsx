import Snackbar from "@mui/material/Snackbar";
import styles from "./Notice.module.css";

//* Aviso breve al pie de la pantalla. Se muestra mientras "message" tenga texto
export default function Notice({ message, onClose, children }) {
  return (
    <Snackbar
      open={Boolean(message)}
      autoHideDuration={5000}
      onClose={(_, reason) => reason !== "clickaway" && onClose()}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
    >
      <div className={styles.notice} role="status">
        <span>{message}</span>
        {children}
      </div>
    </Snackbar>
  );
}
