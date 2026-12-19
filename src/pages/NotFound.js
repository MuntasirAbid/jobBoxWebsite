import React from "react";
import { Link } from "react-router-dom";
import Logo from "../components/reusable/Logo";

const NotFound = () => (
  <div className='flex min-h-screen flex-col'>
    <header className='shell py-7'><Logo /></header>
    <main className='flex flex-1 flex-col items-center justify-center px-6 pb-28 pt-16 text-center'>
      <div aria-hidden='true' className='font-serif text-[140px] italic leading-[0.85] text-primary md:text-[280px]'>404</div>
      <h1 className='mt-8 text-5xl'>This page has moved on.</h1>
      <p className='mt-4 max-w-md text-[17px] leading-relaxed text-body'>
        The link may be broken, or the role may have been filled. Let's get you back to something useful.
      </p>
      <div className='mt-9 flex flex-wrap justify-center gap-3'>
        <Link to='/' className='btn'>Back to home</Link>
        <Link to='/jobs' className='btn-ghost'>Browse jobs</Link>
      </div>
    </main>
  </div>
);

export default NotFound;
