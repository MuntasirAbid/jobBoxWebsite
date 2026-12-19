import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";

const Main = () => {
  const { pathname } = useLocation();
  // The sign-in and sign-up pages bring their own split layout.
  const bare = pathname === "/login" || pathname === "/signup";

  return (
    <div className='min-h-screen'>
      {!bare && <Navbar />}
      <Outlet />
    </div>
  );
};

export default Main;
