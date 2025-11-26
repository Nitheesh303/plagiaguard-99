import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App"; // default import
import "./index.css";      // Tailwind styles
import "react-tooltip/dist/react-tooltip.css"; // third-party CSS

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
