import { useId, useState } from "react";
import AddPhotoAlternateOutlinedIcon from "@mui/icons-material/AddPhotoAlternateOutlined";
import { uploadImage } from "../../utils/firebaseConfig";
import styles from "./ImageDrop.module.css";
import ui from "../../styles/ui.module.css";

//* Elegir o soltar una imagen: la sube y devuelve su url con onUpload
export default function ImageDrop({ label, value, error, onUpload, color }) {
  const id = useId();
  const [uploading, setUploading] = useState(false);
  const [failure, setFailure] = useState("");
  const message = failure || error;

  const handleFile = async (file) => {
    if (!file) return;
    setFailure("");
    setUploading(true);
    try {
      onUpload(await uploadImage(file));
    } catch (uploadError) {
      setFailure(uploadError.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={styles.drop}>
      <label
        htmlFor={id}
        style={{ background: color }}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFile(e.dataTransfer.files[0]);
        }}
      >
        <span className={styles.preview}>
          {value ? (
            <img src={value} alt="" />
          ) : (
            <AddPhotoAlternateOutlinedIcon fontSize="large" />
          )}
        </span>
        <span className={styles.text}>
          {uploading ? "Subiendo…" : value ? "Cambiar imagen" : label}
        </span>
      </label>
      <input
        id={id}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        aria-describedby={message ? `${id}-text` : undefined}
        onChange={(e) => handleFile(e.target.files[0])}
      />
      {message && (
        <span id={`${id}-text`} role="alert" className={ui.fieldError}>
          {message}
        </span>
      )}
    </div>
  );
}
