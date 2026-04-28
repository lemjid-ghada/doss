import { createBrowserRouter } from "react-router";
import { HomePage } from "./pages/HomePage";
import { MenuPage } from "./pages/MenuPage";
import { ReservationPage } from "./pages/ReservationPage";
import { OrderPage } from "./pages/OrderPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ContactPage } from "./pages/ContactPage";
import { LoginPage } from "./pages/auth/LoginPage";
import { RegisterPage } from "./pages/auth/RegisterPage";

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
    path: "/orders",
    Component: OrderPage,
  },
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/register",
    Component: RegisterPage,
  },
  {
    path: "/contact",
    Component: ContactPage,
  },
  {
    path: "*",
    Component: NotFoundPage,
  },
]);