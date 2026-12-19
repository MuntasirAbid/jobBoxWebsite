import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

const Dashboard = () => (
  <div className='min-h-screen lg:flex'>
    <Sidebar />
    <main className='min-w-0 flex-1 px-5 py-8 md:px-14 md:py-12'>
      <div className='max-w-5xl'>
        <Outlet />
      </div>
    </main>
  </div>
);

export default Dashboard;
