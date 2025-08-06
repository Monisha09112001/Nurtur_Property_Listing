import { NotFound } from "../Screens/NotFound";
import { AuthScreensRoute } from "./AuthScreensRoute";
import { MainScreensRoute } from "./MainScreensRoute";
import { PrivateRoute, ProtectedRoute, PublicRoute } from "./ProtectedRoute";

export const IndexRoute = [
  {
    element: <PublicRoute />,
    children: AuthScreensRoute,
  },
  {
    element: <PrivateRoute />,
    children: MainScreensRoute,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];
