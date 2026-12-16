import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { getRouter } from "./router";
import "./styles.css";

const router = getRouter();
const root = document.getElementById("root");

if (!root) throw new Error("Elemento raiz da aplicação não encontrado.");

// O HeadContent do roteador assume os metadados quando a SPA inicia.
document.head.querySelectorAll("[data-static-seo]").forEach((tag) => tag.remove());

createRoot(root).render(<RouterProvider router={router} />);
