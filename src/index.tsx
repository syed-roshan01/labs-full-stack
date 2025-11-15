import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { FullStack } from "./screens/FullStack";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <FullStack />
  </StrictMode>,
);
