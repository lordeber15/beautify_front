import AdminPage from "../../components/adminPage/AdminPage";
import AdminTable from "../../components/adminPage/AdminTable";
import ServiceTag from "../../components/adminPage/ServiceTag";
import { getAllAppointments } from "../../request/appointments";
import { formatHour, formatNumericDay } from "../../utils/format";

const columns = [
  {
    field: "date",
    headerName: "Día",
    width: 120,
    valueFormatter: ({ value }) => formatNumericDay(value),
  },
  {
    field: "hour",
    headerName: "Hora",
    width: 80,
    valueFormatter: ({ value }) => formatHour(value),
  },
  {
    field: "client",
    headerName: "Cliente",
    minWidth: 160,
    flex: 1,
    valueGetter: ({ row }) => row.Client?.fullName,
  },
  {
    field: "service",
    headerName: "Servicio",
    minWidth: 230,
    flex: 1.2,
    valueGetter: ({ row }) => row.Service?.name,
    renderCell: ({ row, value }) => <ServiceTag id={row.ServiceId} name={value} />,
  },
  {
    field: "professional",
    headerName: "Profesional",
    minWidth: 160,
    flex: 1,
    valueGetter: ({ row }) => row.Profesional?.fullname,
  },
  {
    field: "paid",
    headerName: "Pago",
    width: 160,
    valueGetter: ({ value }) => (value ? "Pagada" : "Paga en el salón"),
  },
];

export default function Appointments() {
  return (
    <AdminPage title="Citas">
      <AdminTable
        load={getAllAppointments}
        columns={columns}
        empty="Todavía no hay citas."
        initialState={{
          pagination: { paginationModel: { pageSize: 10 } },
          sorting: { sortModel: [{ field: "date", sort: "desc" }] },
        }}
      />
    </AdminPage>
  );
}
