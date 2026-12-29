import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import AdminPage from "../../components/adminPage/AdminPage";
import Field from "../../components/field/Field";
import Loader from "../../components/loader/Loader";
import Nail from "../../components/nail/Nail";
import { getProductById, updateProduct } from "../../request/product";
import { cleanText } from "../../utils/format";
import { colorById } from "../../utils/muestrario";
import { hasErrors, validateProductUpdate } from "../../utils/validateAdmin";
import styles from "../../components/adminPage/AdminPage.module.css";
import ui from "../../styles/ui.module.css";

export default function ProductDetailAdmin() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [form, setForm] = useState(null);
  const [failure, setFailure] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getProductById(id).then((res) => {
      if (!res?.data?.id) return setFailure("No encontramos ese producto.");
      const { name, price, discount, stock } = res.data;
      setProduct(res.data);
      setForm({ name, price: String(price), discount: String(discount || 0), stock: String(stock) });
    });
  }, [id]);

  if (!form)
    return (
      <AdminPage title="Producto">
        {failure ? <p>{failure}</p> : <Loader />}
      </AdminPage>
    );

  const errors = validateProductUpdate({ ...product, ...form });
  const fieldProps = (name) => ({
    value: form[name],
    error: errors[name],
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (hasErrors(errors)) return;
    setSaving(true);
    setFailure("");
    const response = await updateProduct(id, {
      name: form.name.trim(),
      price: Number(form.price),
      discount: Number(form.discount),
      stock: Number(form.stock),
      state: product.state,
    });
    setSaving(false);
    if (response) return navigate("/dashboardAdmin/products_control");
    setFailure(
      "No pudimos guardar los cambios. Revisa que no haya otro producto con ese nombre."
    );
  };

  return (
    <AdminPage
      title={cleanText(product.name)}
      action={
        <Link to={`/detailProduct/${id}`} className={ui.secondary}>
          Ver en la tienda
        </Link>
      }
    >
      <form className={styles.form} noValidate onSubmit={handleSubmit}>
        <div className={styles.fields}>
          <Field label="Nombre" {...fieldProps("name")} />
          <div className={styles.pair}>
            <Field label="Precio ($)" type="number" min="0" step="0.01" {...fieldProps("price")} />
            <Field label="Descuento ($)" type="number" min="0" step="0.01" {...fieldProps("discount")} />
            <Field label="Unidades" type="number" min="0" step="1" {...fieldProps("stock")} />
          </div>
          {failure && (
            <p role="alert" className={ui.error}>
              {failure}
            </p>
          )}
          <button
            type="submit"
            className={ui.button}
            disabled={saving || hasErrors(errors)}
          >
            {saving ? "Guardando…" : "Guardar cambios"}
          </button>
        </div>
        <div className={styles.image}>
          <Nail src={product.image} alt="" color={colorById(product.id)} />
        </div>
      </form>
    </AdminPage>
  );
}
