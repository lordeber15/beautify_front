import CircularProgress from "@mui/material/CircularProgress";
import styles from "./Loader.module.css";

function Loader() {
  return (
    <div className={styles.loader}>
      <CircularProgress aria-label="Cargando" />
    </div>
  );
}

export default Loader;
