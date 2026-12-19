import React from "react";
import { useGetJobQuery } from "../../features/job/jobApi";
import Logo from "../reusable/Logo";

// Split screen shared by sign in and sign up.
const AuthLayout = ({ title, subtitle, children }) => {
  const jobs = useGetJobQuery().data?.data;
  const teams = new Set(jobs?.map((job) => job.companyName)).size;

  return (
    <div className='flex min-h-screen flex-wrap'>
      <aside className='relative flex min-w-0 flex-[1_1_420px] flex-col justify-between gap-10 overflow-hidden bg-night px-6 py-8 text-paper md:px-14 md:py-10'>
        <svg aria-hidden='true' width='520' height='520' viewBox='0 0 520 520' fill='none' className='absolute -bottom-40 -right-40'>
          {[259, 190, 120].map((r) => <circle key={r} cx='260' cy='260' r={r} stroke='#6E3A69' />)}
        </svg>
        <div><Logo light /></div>
        <div className='relative max-w-md'>
          <p className='font-serif text-4xl leading-tight md:text-[52px]'>
            “The right role is a conversation, not a <em className='text-primary-light'>gamble.</em>”
          </p>
          {jobs && <p className='mt-6 text-[15px] text-[#D3C6D2]'>{jobs.length} open positions across {teams} teams.</p>}
        </div>
        <div className='relative text-[13px] text-[#B9A8B6]'>© {new Date().getFullYear()} JobBox</div>
      </aside>
      <main className='flex min-w-0 flex-[1_1_420px] items-center justify-center px-6 py-14'>
        <div className='w-full max-w-[400px]'>
          <h1 className='text-5xl md:text-[56px]'>{title}</h1>
          <p className='mb-8 mt-3 text-body'>{subtitle}</p>
          {children}
        </div>
      </main>
    </div>
  );
};

export default AuthLayout;
