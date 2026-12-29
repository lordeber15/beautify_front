import AdminPage from "../../components/adminPage/AdminPage";
import AdminTable from "../../components/adminPage/AdminTable";
import ServiceTag from "../../components/adminPage/ServiceTag";
import { getServices } from "../../request/services";
import { formatDuration, formatMoney } from "../../utils/format";

const columns = [
  {
    field: "name",
    headerName: "Servicio",
    minWidth: 250,
    flex: 1.2,
    renderCell: ({ row }) => <ServiceTag id={row.id} name={row.name} />,
  },
  { field: "professional", headerName: "Profesional", minWidth: 180, flex: 1 },
  {
    field: "duration",
    headerName: "Duración",
    width: 130,
    valueFormatter: ({ value }) => formatDuration(value),
  },
  {
    field: "price",
    headerName: "Precio",
    type: "number",
    width: 120,
    valueGetter: ({ value }) => Number(value),
    valueFormatter: ({ value }) => formatMoney(value),
  },
  {
    field: "rate",
    headerName: "Valoración",
    type: "number",
    width: 130,
    valueFormatter: ({ value }) => Number(value || 0).toFixed(1).replace(".", ","),
  },
];

export default function ServicesControl() {
  return (
    <AdminPage title="Servicios">
      <AdminTable
        load={getServices}
        columns={columns}
        empty="Todavía no hay servicios."
      />
    </AdminPage>
  );
}
