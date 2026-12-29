import AdminPage from "../../components/adminPage/AdminPage";
import AdminTable from "../../components/adminPage/AdminTable";
import { getAllSales } from "../../request/shops";
import { cleanText, formatMoney } from "../../utils/format";

const columns = [
  {
    field: "date",
    headerName: "Fecha",
    type: "dateTime",
    width: 140,
    valueGetter: ({ value }) => value && new Date(value),
    valueFormatter: ({ value }) =>
      value?.toLocaleString("es-AR", { dateStyle: "short", timeStyle: "short", hour12: false }),
  },
  { field: "clientFullName", headerName: "Cliente", minWidth: 150, flex: 1 },
  { field: "clientEmail", headerName: "Correo", minWidth: 190, flex: 1 },
  {
    field: "productName",
    headerName: "Producto",
    minWidth: 210,
    flex: 1.3,
    valueGetter: ({ value }) => cleanText(value),
  },
  { field: "count", headerName: "Unidades", type: "number", width: 100 },
  {
    field: "price",
    headerName: "Precio",
    type: "number",
    width: 100,
    valueFormatter: ({ value }) => formatMoney(value),
  },
];

export default function Sales() {
  return (
    <AdminPage title="Ventas">
      <AdminTable
        load={getAllSales}
        columns={columns}
        empty="Todavía no hay ventas."
        initialState={{
          pagination: { paginationModel: { pageSize: 10 } },
          sorting: { sortModel: [{ field: "date", sort: "desc" }] },
        }}
      />
    </AdminPage>
  );
}
