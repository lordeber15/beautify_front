import styles from "./AlertWarning.module.css";
import { useDispatch } from "react-redux";
import { clearError } from "../../redux/actions";
import CloseIcon from "@mui/icons-material/Close";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

function AlertWarning({ messageAlert, tittleAlert }) {
  const dispatch = useDispatch();
  return (
    <div className={styles.container} role="alert">
      <ErrorOutlineIcon aria-hidden="true" />
      <p>
        <strong>{tittleAlert}</strong>
        {messageAlert}
      </p>
      <button
        type="button"
        aria-label="Cerrar aviso"
        onClick={() => dispatch(clearError())}
      >
        <CloseIcon />
      </button>
    </div>
  );
}

export default AlertWarning;
