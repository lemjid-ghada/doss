import { createBrowserRouter } from "react-router";
import { HomePage } from "./pages/HomePage";
import { MenuPage } from "./pages/MenuPage";
import { ReservationPage } from "./pages/ReservationPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ContactPage } from "./pages/ContactPage";
import Login from "./pages/auth/login";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomePage,
  },
  {
    path: "/menu",
    Component: MenuPage,
  },
  {
    path: "/reservation",
    Component: ReservationPage,
  },
  {
    path: "*",
    Component: NotFoundPage,
  },
   {
    path: "/login",
    Component: Login,
  },
   {
    path: "/contact",
    Component: ContactPage,
  },
   
]);