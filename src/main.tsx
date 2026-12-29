import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/racing-sans-one"; // titles
import "@fontsource/barlow-condensed/600.css"; // labels, buttons, numbers
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/barlow/400.css"; // body text
import "@fontsource/barlow/600.css";
import App from "./App";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
