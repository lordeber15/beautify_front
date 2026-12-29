import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminPage from "../../components/adminPage/AdminPage";
import Field from "../../components/field/Field";
import ImageDrop from "../../components/imageDrop/ImageDrop";
import { createProfessional } from "../../request/professionals";
import { hasErrors, validateProfessional } from "../../utils/validateAdmin";
import styles from "../../components/adminPage/AdminPage.module.css";
import ui from "../../styles/ui.module.css";

//* El profesional se crea junto con el servicio que atiende
export default function NewProfessional() {
  const navigate = useNavigate();
  const [info, setInfo] = useState({
    fullname: "",
    mail: "",
    direction: "",
    imageProfessional: "",
    name: "",
    description: "",
    price: "",
    duration: "",
    imageService: "",
  });
  const [showErrors, setShowErrors] = useState(false);
  const [failure, setFailure] = useState("");
  const [saving, setSaving] = useState(false);

  const errors = validateProfessional(info);
  const errorOf = (name) => (showErrors ? errors[name] : "");
  const fieldProps = (name) => ({
    value: info[name],
    error: errorOf(name),
    onChange: (e) => setInfo({ ...info, [name]: e.target.value }),
  });
  const imageProps = (name) => ({
    value: info[name],
    error: errorOf(name),
    onUpload: (url) => setInfo((prev) => ({ ...prev, [name]: url })),
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setShowErrors(true);
    setFailure("");
    if (hasErrors(errors)) return;
    setSaving(true);
    const response = await createProfessional({
      fullname: info.fullname.trim(),
      mail: info.mail.trim(),
      direction: info.direction.trim(),
      image: info.imageProfessional,
      service: {
        name: info.name.trim(),
        description: info.description.trim(),
        price: Number(info.price),
        image: info.imageService,
        duration: info.duration.trim(),
      },
    });
    setSaving(false);
    if (response) return navigate("/dashboardAdmin/professionals");
    setFailure(
      "No pudimos guardarlo. Revisa que el correo y el nombre del servicio no estén en uso."
    );
  };

  return (
    <AdminPage title="Nuevo profesional">
      <form noValidate onSubmit={handleSubmit}>
        <div className={styles.form}>
          <div className={styles.fields}>
            <h2>Profesional</h2>
            <Field label="Nombre completo" {...fieldProps("fullname")} />
            <Field label="Correo electrónico" type="email" {...fieldProps("mail")} />
            <Field label="Dirección" {...fieldProps("direction")} />
            <ImageDrop
              label="Subir foto"
              color="var(--lila)"
              {...imageProps("imageProfessional")}
            />
          </div>
          <div className={styles.fields}>
            <h2>Servicio que atiende</h2>
            <Field label="Nombre del servicio" {...fieldProps("name")} />
            <Field
              label="Descripción"
              as="textarea"
              maxLength={255}
              hint="Al menos 20 caracteres."
              {...fieldProps("description")}
            />
            <div className={styles.pair}>
              <Field label="Precio ($)" type="number" min="0" step="0.01" {...fieldProps("price")} />
              <Field label="Duración" placeholder="1 hora" {...fieldProps("duration")} />
            </div>
            <ImageDrop
              label="Subir foto del servicio"
              color="var(--menta)"
              {...imageProps("imageService")}
            />
          </div>
        </div>
        {failure && (
          <p role="alert" className={ui.error} style={{ marginTop: 24 }}>
            {failure}
          </p>
        )}
        <button
          type="submit"
          className={ui.button}
          style={{ marginTop: 32 }}
          disabled={saving}
        >
          {saving ? "Guardando…" : "Guardar profesional"}
        </button>
      </form>
    </AdminPage>
  );
}
