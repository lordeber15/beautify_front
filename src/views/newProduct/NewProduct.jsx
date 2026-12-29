import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import AdminPage from "../../components/adminPage/AdminPage";
import Field from "../../components/field/Field";
import ImageDrop from "../../components/imageDrop/ImageDrop";
import { addProduct } from "../../redux/actions";
import { createProduct } from "../../request/product";
import { categoryLabel } from "../../utils/muestrario";
import { hasErrors, validateProduct } from "../../utils/validateAdmin";
import styles from "../../components/adminPage/AdminPage.module.css";
import ui from "../../styles/ui.module.css";

const EMPTY = {
  name: "",
  description: "",
  image: "",
  price: "",
  discount: "0",
  stock: "",
  category: "",
};

function NewProduct() {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.allCategories);
  const [product, setProduct] = useState(EMPTY);
  const [showErrors, setShowErrors] = useState(false);
  const [failure, setFailure] = useState("");
  const [created, setCreated] = useState(null);
  const [saving, setSaving] = useState(false);

  const errors = validateProduct(product);
  const fieldProps = (name) => ({
    value: product[name],
    error: showErrors ? errors[name] : "",
    onChange: (e) => setProduct({ ...product, [name]: e.target.value }),
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setShowErrors(true);
    setFailure("");
    if (hasErrors(errors)) return;
    setSaving(true);
    const response = await createProduct({
      ...product,
      name: product.name.trim(),
      price: Number(product.price),
      discount: Number(product.discount),
      stock: Number(product.stock),
      rate: 1,
      state: true,
    });
    setSaving(false);
    if (!response?.data)
      return setFailure(
        "No pudimos crear el producto. Revisa que no haya otro con el mismo nombre."
      );
    dispatch(addProduct(response.data));
    setCreated(response.data);
    setProduct(EMPTY);
    setShowErrors(false);
  };

  if (created)
    return (
      <AdminPage title="Producto creado">
        <p className={ui.lead}>{created.name} ya está a la venta.</p>
        <div className={ui.actions} style={{ marginTop: 24 }}>
          <Link to={`/detailProduct/${created.id}`} className={ui.button}>
            Ver en la tienda
          </Link>
          <button
            type="button"
            className={ui.secondary}
            onClick={() => setCreated(null)}
          >
            Crear otro
          </button>
        </div>
      </AdminPage>
    );

  return (
    <AdminPage title="Nuevo producto">
      <form className={styles.form} noValidate onSubmit={handleSubmit}>
        <div className={styles.fields}>
          <Field label="Nombre" {...fieldProps("name")} />
          <Field
            label="Descripción"
            as="textarea"
            maxLength={255}
            {...fieldProps("description")}
          />
          <Field label="Categoría" as="select" {...fieldProps("category")}>
            <option value="">Elige una categoría</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {categoryLabel(category)}
              </option>
            ))}
          </Field>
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
          <button type="submit" className={ui.button} disabled={saving}>
            {saving ? "Creando…" : "Crear producto"}
          </button>
        </div>
        <div className={styles.image}>
          <ImageDrop
            label="Subir imagen"
            value={product.image}
            error={showErrors ? errors.image : ""}
            onUpload={(image) => setProduct((prev) => ({ ...prev, image }))}
          />
        </div>
      </form>
    </AdminPage>
  );
}

export default NewProduct;
