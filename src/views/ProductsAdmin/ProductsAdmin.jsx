import { Link } from "react-router-dom";
import AdminPage from "../../components/adminPage/AdminPage";
import AdminTable from "../../components/adminPage/AdminTable";
import { getProducts } from "../../request/product";
import { cleanText, formatMoney } from "../../utils/format";
import { categoryLabel } from "../../utils/muestrario";
import ui from "../../styles/ui.module.css";

const money = ({ value }) => formatMoney(value);
const columns = [
  {
    field: "name",
    headerName: "Producto",
    minWidth: 280,
    flex: 1.5,
    valueGetter: ({ value }) => cleanText(value),
    renderCell: ({ row, value }) => (
      <Link to={`/dashboardAdmin/products_control/${row.id}`}>{value}</Link>
    ),
  },
  {
    field: "category",
    headerName: "Categoría",
    minWidth: 160,
    flex: 1,
    valueGetter: ({ value }) => categoryLabel(value),
  },
  { field: "price", headerName: "Precio", type: "number", width: 110, valueFormatter: money },
  {
    field: "discount",
    headerName: "Descuento",
    type: "number",
    width: 120,
    valueFormatter: money,
  },
  { field: "stock", headerName: "Unidades", type: "number", width: 110 },
  {
    field: "rate",
    headerName: "Valoración",
    type: "number",
    width: 120,
    valueFormatter: ({ value }) => Number(value || 0).toFixed(1).replace(".", ","),
  },
];

export default function ProductsAdmin() {
  return (
    <AdminPage
      title="Productos"
      action={
        <Link to="/dashboardAdmin/newProduct" className={ui.button}>
          Agregar producto
        </Link>
      }
    >
      <AdminTable
        load={getProducts}
        columns={columns}
        empty="Todavía no hay productos."
      />
    </AdminPage>
  );
}
