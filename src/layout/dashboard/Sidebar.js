import React from "react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import Logo from "../../components/reusable/Logo";
import useSignOut from "../../features/auth/useSignOut";

const links = {
  employer: [["Overview", "employer"], ["Post a job", "add-job"]],
  candidate: [["Overview", "candidate"], ["Applied jobs", "applied-jobs"]],
};

const linkClass = ({ isActive }) =>
  `flex min-h-[44px] items-center rounded-xl px-3.5 text-[15px] transition-colors ${isActive ? "bg-paper font-medium text-ink" : "text-[#D3C6D2] hover:bg-white/10 hover:text-white"}`;

const Sidebar = () => {
  const { user: { role, firstName, lastName, companyName } } = useSelector((state) => state.auth);
  const signOut = useSignOut();
  const name = role === "employer" ? `${firstName} · ${companyName}` : `${firstName} ${lastName}`;

  return (
    <aside className='bg-ink text-paper lg:w-64 lg:shrink-0'>
      <div className='flex flex-col gap-5 p-5 lg:sticky lg:top-0 lg:h-screen lg:gap-9 lg:py-7'>
      <div className='px-3.5'><Logo light /></div>
      <nav aria-label='Dashboard' className='flex flex-wrap gap-1 lg:flex-col'>
        {(links[role] || []).map(([label, path]) => (
          <NavLink key={path} to={path} className={linkClass}>{label}</NavLink>
        ))}
        <NavLink to='/jobs' className={linkClass}>Browse jobs</NavLink>
      </nav>
      <div className='flex items-center gap-3 border-t border-white/15 px-3.5 pt-4 lg:mt-auto'>
        <div aria-hidden='true' className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-serif text-xl'>
          {firstName?.[0]}
        </div>
        <div className='min-w-0'>
          <div className='text-sm font-medium'>{name}</div>
          <button type='button' className='text-[13px] text-[#B9A8B6] hover:text-white' onClick={signOut}>Sign out</button>
        </div>
      </div>
      </div>
    </aside>
  );
};

export default Sidebar;
