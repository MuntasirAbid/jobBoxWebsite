import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const DashboardHome = () => {
  const { user: { role } } = useSelector((state) => state.auth);
  const paths = { employer: "employer", candidate: "candidate" };
  return <Navigate to={paths[role] ? `/dashboard/${paths[role]}` : "/register"} replace />;
};

export default DashboardHome;
