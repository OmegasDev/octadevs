import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { Home } from "./pages/Home";
import { AboutPage } from "./pages/AboutPage";
import { Portfolio } from "./pages/Portfolio";
import { ContactPage } from "./pages/ContactPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: AboutPage },
      { path: "portfolio", Component: Portfolio },
      { path: "contact", Component: ContactPage },
    ],
  },
]);