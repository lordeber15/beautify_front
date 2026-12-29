import { useEffect, useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Rating from "@mui/material/Rating";
import Field from "../field/Field";
import {
  createProductComment,
  createServiceComment,
  updateComment,
} from "../../request/comments";
import styles from "./commentForm.module.css";
import ui from "../../styles/ui.module.css";

const TITLE_MAX = 30;
const CONTENT_MAX = 150;
const EMPTY = { tittle: "", content: "", rating: 0 };

//* Escribir o editar la opinión de un producto o servicio.
//* target = { type: "product" | "service", id, name, comment }
export default function CommentForm({ target, userId, onClose, onSaved }) {
  const [shown, setShown] = useState(target);
  const [form, setForm] = useState(EMPTY);
  const [failure, setFailure] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!target) return;
    setShown(target);
    setFailure("");
    const { tittle, content, rating } = target.comment || EMPTY;
    setForm({ tittle, content, rating: Number(rating) });
  }, [target]);

  const { tittle, content, rating } = form;
  const complete = tittle.trim() && content.trim() && rating > 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    const create =
      shown.type === "product" ? createProductComment : createServiceComment;
    const response = shown.comment
      ? await updateComment(form, shown.comment.id)
      : await create(form, shown.id, userId);
    setSending(false);
    if (!response)
      return setFailure("No pudimos guardar tu opinión. Vuelve a intentarlo.");
    onSaved();
    onClose();
  };

  return (
    <Dialog
      open={Boolean(target)}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      aria-labelledby="comment-title"
    >
      <form onSubmit={handleSubmit}>
        <DialogTitle id="comment-title">
          {shown?.comment ? "Tu opinión" : "¿Qué te pareció?"}
        </DialogTitle>
        <DialogContent className={styles.fields}>
          <p>{shown?.name}</p>
          <Rating
            name="rating"
            size="large"
            value={rating}
            onChange={(_, value) => setForm({ ...form, rating: value || 0 })}
          />
          <Field
            label="Título"
            value={tittle}
            maxLength={TITLE_MAX}
            onChange={(e) => setForm({ ...form, tittle: e.target.value })}
          />
          <Field
            label="Opinión"
            as="textarea"
            value={content}
            maxLength={CONTENT_MAX}
            hint={`${content.length} de ${CONTENT_MAX} caracteres`}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
          />
          {failure && (
            <p role="alert" className={ui.error}>
              {failure}
            </p>
          )}
        </DialogContent>
        <DialogActions>
          <button type="button" className={ui.secondary} onClick={onClose}>
            Volver
          </button>
          <button
            type="submit"
            className={ui.button}
            disabled={!complete || sending}
          >
            Guardar opinión
          </button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
