import { createTheme } from "@mui/material/styles";
import { esES } from "@mui/material/locale";
import { esES as gridEsES } from "@mui/x-data-grid";
import paleta from "../assets/images/Paleta";

const body = '"Hanken Grotesk Variable", "Helvetica Neue", sans-serif';

const theme = createTheme(
  {
    palette: {
      primary: { main: paleta.cereza },
      text: { primary: paleta.ink, secondary: paleta.muted },
      divider: paleta.line,
    },
    shape: { borderRadius: 14 },
    typography: { fontFamily: body, fontSize: 15 },
    components: {
      MuiRating: { styleOverrides: { iconFilled: { color: paleta.cereza } } },
      MuiDialog: {
        styleOverrides: { paper: { borderRadius: 28, padding: 12 } },
      },
      MuiDialogTitle: {
        styleOverrides: {
          root: {
            fontFamily: '"Gabarito Variable", sans-serif',
            fontWeight: 800,
            fontSize: "1.75rem",
            lineHeight: 1.1,
          },
        },
      },
      MuiDialogActions: {
        styleOverrides: { root: { padding: "16px 24px 20px", gap: 8 } },
      },
      MuiDataGrid: {
        styleOverrides: {
          root: {
            borderColor: paleta.line,
            borderRadius: 20,
            fontSize: 16,
            overflow: "hidden",
            "--unstable_DataGrid-radius": "20px",
          },
          columnHeaders: {
            backgroundColor: paleta.soft,
            borderColor: paleta.line,
          },
          columnHeaderTitle: { fontWeight: 600 },
          cell: { borderColor: paleta.line },
          row: { "&:hover": { backgroundColor: paleta.soft } },
        },
      },
    },
  },
  gridEsES,
  esES
);

export default theme;
