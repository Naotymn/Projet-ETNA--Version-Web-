import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { Modules } from "./pages/Modules";
import { Planning } from "./pages/Planning";
import { Messagerie } from "./pages/Messagerie";
import { Murs } from "./pages/Murs";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      Component: Layout,
      children: [
        { index: true, Component: Dashboard },
        { path: "modules", Component: Modules },
        { path: "planning", Component: Planning },
        { path: "messagerie", Component: Messagerie },
        { path: "murs", Component: Murs },
        { path: "*", Component: Dashboard },
      ],
    },
  ],
  {
    future: {
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    },
  }
);
