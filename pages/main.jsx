import React from "react";
import ReactDOM from "react-dom/client";
import "./i18n";          // i18n must be loaded before App
import App from "./App";  // import the App component

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);