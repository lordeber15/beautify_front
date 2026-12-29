import { Link } from "react-router-dom";
import AdminPage from "../../components/adminPage/AdminPage";
import AdminTable from "../../components/adminPage/AdminTable";
import { getAllProfessionals } from "../../request/professionals";
import ui from "../../styles/ui.module.css";

const columns = [
  { field: "fullname", headerName: "Nombre", minWidth: 190, flex: 1 },
  { field: "service", headerName: "Servicio", minWidth: 220, flex: 1 },
  { field: "mail", headerName: "Correo", minWidth: 230, flex: 1 },
  { field: "direction", headerName: "Dirección", minWidth: 190, flex: 1 },
];

export default function Professionals() {
  return (
    <AdminPage
      title="Profesionales"
      action={
        <Link to="/dashboardAdmin/newProfessional" className={ui.button}>
          Agregar profesional
        </Link>
      }
    >
      <AdminTable
        load={getAllProfessionals}
        columns={columns}
        empty="Todavía no hay profesionales."
      />
    </AdminPage>
  );
}
