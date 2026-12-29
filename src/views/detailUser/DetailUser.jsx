import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import Drawer from "@mui/material/Drawer";
import CloseIcon from "@mui/icons-material/Close";
import { getClient, updateClient } from "../../request/clients";
import { setUserInfoAction } from "../../redux/actions";
import handleLogout from "../../handlers/handleLogout";
import Field from "../../components/field/Field";
import ImageDrop from "../../components/imageDrop/ImageDrop";
import Loader from "../../components/loader/Loader";
import { formatMoney } from "../../utils/format";
import { ADMIN } from "../../utils/roles";
import { store } from "../../utils/storage";
import { validateUpdateUser } from "../../utils/validateUpdateUser";
import styles from "./DetailUser.module.css";
import ui from "../../styles/ui.module.css";

const toForm = (client) => ({
  name: client.fullName || "",
  phone: client.phone || "",
  adress: client.adress || "",
  image: client.image || "",
});

//* Panel lateral con la cuenta del usuario
function DetailUser({ detailVisible, handleDetailClick }) {
  const userData = useSelector((state) => state.userData);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [client, setClient] = useState(null);
  const [form, setForm] = useState(null);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!detailVisible) return;
    setStatus("");
    getClient(userData.email).then((res) => {
      if (!res?.data) return setStatus("No pudimos cargar tus datos.");
      setClient(res.data);
      setForm(toForm(res.data));
    });
  }, [detailVisible, userData.email]);

  const saved = client && toForm(client);
  const errors = form ? validateUpdateUser(form, saved) : {};
  const hasChanges = form && Object.keys(form).some((key) => form[key] !== saved[key]);

  const fieldProps = (name) => ({
    value: form[name],
    error: errors[name],
    onChange: (e) => {
      setStatus("");
      setForm({ ...form, [name]: e.target.value });
    },
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    const { name, ...data } = form;
    const res = await updateClient({ ...data, fullName: name }, client.id);
    setBusy(false);
    if (!res?.data) return setStatus("No pudimos guardar los cambios.");
    const updated = { ...client, ...res.data };
    setClient(updated);
    setForm(toForm(updated));
    setStatus("Cambios guardados.");
    const newUserData = { ...userData, name: updated.fullName };
    store("userData", newUserData);
    dispatch(setUserInfoAction(newUserData));
  };

  const onLogout = async () => {
    setBusy(true);
    await handleLogout(dispatch, navigate);
    handleDetailClick();
  };

  return (
    <Drawer
      anchor="right"
      open={detailVisible}
      onClose={handleDetailClick}
      PaperProps={{ className: styles.drawer, "aria-label": "Mi cuenta" }}
    >
      <div className={styles.head}>
        <h2>Mi cuenta</h2>
        <button
          type="button"
          className={ui.round}
          aria-label="Cerrar"
          onClick={handleDetailClick}
        >
          <CloseIcon />
        </button>
      </div>
      <nav aria-label="Mi cuenta" className={styles.links} onClick={handleDetailClick}>
        <Link to="/favorites">Mis favoritos</Link>
        <Link to="/userHistory">Mis compras</Link>
        <Link to="/userHistory?ver=citas">Mis citas</Link>
        {userData.rol === ADMIN && <Link to="/dashboardAdmin">Panel</Link>}
      </nav>
      {!form && (status ? <p>{status}</p> : <Loader />)}
      {form && (
        <form className={styles.form} noValidate onSubmit={handleSubmit}>
          <div className={styles.photo}>
            <ImageDrop
              label="Subir foto"
              value={form.image}
              color="var(--lila)"
              onUpload={(image) => setForm((prev) => ({ ...prev, image }))}
            />
            <p>
              {client.email}
              {client.balance !== 0 && client.balance != null && (
                <strong>
                  {client.balance < 0 ? "Saldo a favor: " : "Saldo pendiente: "}
                  {formatMoney(Math.abs(client.balance))}
                </strong>
              )}
            </p>
          </div>
          <Field label="Nombre" autoComplete="name" {...fieldProps("name")} />
          <Field
            label="Teléfono"
            type="tel"
            autoComplete="tel"
            {...fieldProps("phone")}
          />
          <Field
            label="Dirección"
            autoComplete="street-address"
            {...fieldProps("adress")}
          />
          <p role="status">{status}</p>
          <button
            type="submit"
            className={ui.button}
            disabled={!hasChanges || busy || Object.values(errors).some(Boolean)}
          >
            Guardar cambios
          </button>
        </form>
      )}
      <button
        type="button"
        className={ui.secondary}
        disabled={busy}
        onClick={onLogout}
      >
        Cerrar sesión
      </button>
    </Drawer>
  );
}

export default DetailUser;
