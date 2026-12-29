import { useState } from "react";
import { useDispatch } from "react-redux";
import AdminPage from "../../components/adminPage/AdminPage";
import AdminTable from "../../components/adminPage/AdminTable";
import AlertDialogSlide from "../../components/slideDialog/slideDialog";
import { showError } from "../../redux/actions";
import { banClient, getAllClients, unbanClient } from "../../request/clients";
import ui from "../../styles/ui.module.css";

export default function Clients() {
  const dispatch = useDispatch();
  const [selected, setSelected] = useState(null);
  const [reload, setReload] = useState(0);
  const [busy, setBusy] = useState(false);

  const handleBan = async () => {
    setBusy(true);
    const change = selected.banned ? unbanClient : banClient;
    const response = await change(selected.id);
    setBusy(false);
    setSelected(null);
    if (response) return setReload(reload + 1);
    dispatch(
      showError({
        tittle: "No pudimos cambiar la cuenta",
        message: "Vuelve a intentarlo en un momento.",
      })
    );
  };

  const columns = [
    { field: "fullName", headerName: "Nombre", minWidth: 160, flex: 1 },
    { field: "email", headerName: "Correo", minWidth: 200, flex: 1 },
    { field: "phone", headerName: "Teléfono", width: 130 },
    { field: "adress", headerName: "Dirección", minWidth: 140, flex: 1 },
    {
      field: "banned",
      headerName: "Estado",
      width: 115,
      valueGetter: ({ value }) => (value ? "Suspendida" : "Activa"),
    },
    {
      field: "action",
      headerName: "",
      width: 120,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      renderCell: ({ row }) => (
        <button
          type="button"
          className={ui.textButton}
          aria-label={`${row.banned ? "Reactivar" : "Suspender"} a ${row.fullName}`}
          onClick={() => setSelected(row)}
        >
          {row.banned ? "Reactivar" : "Suspender"}
        </button>
      ),
    },
  ];

  return (
    <AdminPage title="Clientes">
      <AdminTable
        load={getAllClients}
        reload={reload}
        columns={columns}
        empty="Todavía no hay clientes."
      />
      <AlertDialogSlide
        openDialog={Boolean(selected)}
        handleCloseDialog={() => setSelected(null)}
        yesCallback={handleBan}
        busy={busy}
        questionText={
          selected?.banned
            ? `¿Reactivar a ${selected.fullName}?`
            : `¿Suspender a ${selected?.fullName}?`
        }
        detail={
          selected?.banned
            ? "Podrá volver a comprar y reservar."
            : "No podrá comprar ni reservar hasta que la reactives."
        }
        yesText={selected?.banned ? "Reactivar" : "Suspender"}
      />
    </AdminPage>
  );
}
