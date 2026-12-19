import React from "react";
import { NavLink, Link } from "react-router-dom";
import { FaChevronLeft } from "react-icons/fa";
import { useSelector } from "react-redux";
const Sidebar = () => {
  const {
    user: { role },
  } = useSelector((state) => state.auth);

  const employerRoute = [
    {
      name: "Overview",
      path: "employer",
    },
    {
      name: "Add job",
      path: "add-job",
    }
  ]

  const candidateRoute = [
    {
      name: "Overview",
      path: "candidate",
    },
    {
      name: "Applied jobs",
      path: "applied-jobs",
    }
  ]

  return (
    <div className='bg-primary/10 md:col-span-3 lg:col-span-2 md:h-screen md:sticky md:top-0'>
      <ul className='flex flex-wrap md:flex-col md:flex-nowrap gap-2 w-full h-full p-3'>
        <div className='flex w-full justify-between items-center text-primary my-1'>
          <Link to='/' className='flex items-center'>
            <FaChevronLeft />
            <h1>Back</h1>
          </Link>
          <h1 className='text-xl'>Dashboard</h1>
        </div>
        {role === "employer" &&
          employerRoute.map(({ name, path }) => (
            <li key={path}>
              <NavLink
                className={({ isActive }) => `block w-full rounded-full px-3 py-2 transition-all hover:bg-primary hover:text-white ${isActive ? "bg-primary text-white" : "bg-primary/10"}`}
                to={path}
              >
                {name}
              </NavLink>
            </li>
          ))
        }
        {role === "candidate" &&
          candidateRoute.map(({ name, path }) => (
            <li key={path}>
              <NavLink
                className={({ isActive }) => `block w-full rounded-full px-3 py-2 transition-all hover:bg-primary hover:text-white ${isActive ? "bg-primary text-white" : "bg-primary/10"}`}
                to={path}
              >
                {name}
              </NavLink>
            </li>
          ))
        }
      </ul>
    </div>
  );
};

export default Sidebar;
