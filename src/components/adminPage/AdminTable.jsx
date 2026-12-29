import { useEffect, useState } from "react";
import { DataGrid, esES } from "@mui/x-data-grid";

const { localeText } = esES.components.MuiDataGrid.defaultProps;

//* Tabla del panel. "load" es una petición de axios; undefined = falló
export default function AdminTable({ load, columns, reload = 0, empty, ...props }) {
  const [state, setState] = useState({ rows: [], loading: true, failed: false });

  useEffect(() => {
    let current = true;
    load().then((res) => {
      if (current)
        setState({ rows: res?.data || [], loading: false, failed: !res });
    });
    return () => {
      current = false;
    };
  }, [reload]);

  return (
    <DataGrid
      autoHeight
      disableRowSelectionOnClick
      rows={state.rows}
      columns={columns}
      loading={state.loading}
      rowHeight={60}
      pageSizeOptions={[10, 25, 50]}
      initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
      localeText={{
        ...localeText,
        noRowsLabel: state.failed
          ? "No se pudieron cargar los datos o todavía no hay ninguno."
          : empty,
      }}
      {...props}
    />
  );
}
