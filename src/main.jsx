import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "@fontsource-variable/gabarito";
import "@fontsource-variable/hanken-grotesk";
import "./index.css";
import "./utils/apiClient";
import { ThemeProvider } from "@mui/material/styles";
import theme from "./utils/theme";
import { Provider } from "react-redux";
import { HashRouter } from "react-router-dom";
import store from "./redux/store.js";

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <ThemeProvider theme={theme}>
      <HashRouter>
        <App />
      </HashRouter>
    </ThemeProvider>
  </Provider>
);
