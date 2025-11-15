import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

import { Provider } from "react-redux";
import parcelStore from "./stores/parcelStore";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider store={parcelStore}>
      <App />
    </Provider>
  </React.StrictMode>
);
