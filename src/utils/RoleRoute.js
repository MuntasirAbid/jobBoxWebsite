import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

// Place inside PrivateRoute. Sends other accounts to their own dashboard.
const RoleRoute = ({ role, children }) => {
  const { user } = useSelector((state) => state.auth);
  return user.role === role ? children : <Navigate to='/dashboard' replace />;
};

export default RoleRoute;
