import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import LoginPage from "../features/auth/LoginPage";
import LandingPage from "../features/Landing-Page/LandingPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true, // This renders at "/"
        element: <LandingPage />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
    ],
  },
]);
