import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../../index.css";
import "./preview.css";
import PreviewApp from "./PreviewApp";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PreviewApp />
  </StrictMode>,
);
