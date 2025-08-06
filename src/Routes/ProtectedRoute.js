import { Navigate, Outlet } from "react-router-dom";

const isLoggedIn = () => {
  const data = localStorage.getItem("token");
  console.log(data, "data");

  return data;
};

export const PublicRoute = () => {
  return !isLoggedIn() ? <Outlet /> : <Navigate to="/searchresult" />;
};

export const PrivateRoute = () => {
  return isLoggedIn() ? <Outlet /> : <Navigate to="/" />;
};
