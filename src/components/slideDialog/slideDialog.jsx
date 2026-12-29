import { useEffect, useId, useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import ui from "../../styles/ui.module.css";

//* Diálogo de confirmación: el botón principal nombra la acción
export default function AlertDialogSlide({
  openDialog,
  handleCloseDialog,
  yesCallback,
  busy = false,
  ...texts
}) {
  const id = useId();
  // conserva los textos mientras se cierra, para que no cambien a la vista
  const [shown, setShown] = useState(texts);
  useEffect(() => {
    if (openDialog) setShown(texts);
  }, [openDialog]);
  const { questionText, detail, yesText, noText = "Volver" } = openDialog
    ? texts
    : shown;
  return (
    <Dialog open={openDialog} onClose={handleCloseDialog} aria-labelledby={id}>
      <DialogTitle id={id}>{questionText}</DialogTitle>
      {detail && <DialogContent>{detail}</DialogContent>}
      <DialogActions>
        <button
          type="button"
          className={ui.secondary}
          onClick={handleCloseDialog}
        >
          {noText}
        </button>
        <button
          type="button"
          className={ui.button}
          disabled={busy}
          onClick={yesCallback}
        >
          {yesText}
        </button>
      </DialogActions>
    </Dialog>
  );
}
