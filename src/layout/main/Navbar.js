import React from "react";
import { useSelector } from "react-redux";
import { Link, NavLink } from "react-router-dom";
import Logo from "../../components/reusable/Logo";
import useSignOut from "../../features/auth/useSignOut";

const linkClass = ({ isActive }) => `hover:text-primary ${isActive ? "text-primary" : ""}`;

const Navbar = () => {
  const { user: { email, role } } = useSelector((state) => state.auth);
  const signOut = useSignOut();

  return (
    <header className='shell flex flex-wrap items-center justify-between gap-4 py-5 md:py-7'>
      <Logo />
      <nav className='flex items-center gap-4 text-[15px] md:gap-7'>
        <NavLink className={linkClass} to='/jobs'>Browse jobs</NavLink>
        {!email && (
          <>
            <Link className='hidden hover:text-primary sm:block' to='/signup'>For employers</Link>
            <Link className='btn-ghost' to='/login'>Sign in</Link>
          </>
        )}
        {email && (
          <>
            <button type='button' className='hover:text-primary' onClick={signOut}>Sign out</button>
            <Link className='btn-ghost' to={role ? "/dashboard" : "/register"}>{role ? "Dashboard" : "Get started"}</Link>
          </>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
