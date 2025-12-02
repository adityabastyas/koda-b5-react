import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import './index.css'
// import App from "./App.jsx";
import Calculate from "./Calculate.jsx";
import Headers from "./Headers.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Headers />
    <Calculate />
  </StrictMode>
);
