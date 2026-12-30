import React from "react";
import { Link, useNavigate } from "react-router-dom";
import portrait from "../../assets/hero-01.jpg";
import { useGetJobQuery } from "../../features/job/jobApi";

const keywords = ["React", "Node.js", "Developer", "Designer", "QA", "Remote"];

const Landing = () => {
  const navigate = useNavigate();
  const { data, isLoading } = useGetJobQuery();
  const jobs = data?.data || [];
  const companies = new Set(jobs.map((job) => job.companyName)).size;
  const remote = jobs.filter((job) => /remote/i.test(job.location)).length;
  const search = (term) => navigate(`/jobs?q=${encodeURIComponent(term.trim())}`);
  const count = (value) => (isLoading ? "–" : value);

  return (
    <>
      <main className='shell pt-4 md:pt-10'>
        <section className='flex flex-wrap items-center gap-10 md:gap-16'>
          <div className='flex min-w-0 flex-[999_1_480px] flex-col gap-7'>
            <p className='eyebrow'>{count(jobs.length)} open roles · {count(companies)} companies hiring</p>
            <h1 className='text-[clamp(56px,7vw,104px)] leading-[0.95]'>
              Find the work that fits <em className='text-primary'>you.</em>
            </h1>
            <p className='max-w-md text-lg leading-relaxed text-body'>
              Search open positions from teams worth joining, and apply in a few clicks.
            </p>
            <form
              className='flex max-w-xl items-center gap-2 rounded-full border border-line bg-white p-2 pl-6 shadow-[0_12px_32px_-16px_rgba(27,24,32,.18)]'
              onSubmit={(e) => {
                e.preventDefault();
                search(e.target.search.value);
              }}
            >
              <svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='#6B6570' strokeWidth='1.8' strokeLinecap='round' aria-hidden='true' className='shrink-0'><circle cx='11' cy='11' r='7' /><path d='m20 20-3.5-3.5' /></svg>
              <input id='search' name='search' type='search' aria-label='Job title or keyword' placeholder='Job title or keyword' className='min-h-[44px] min-w-0 flex-1 border-0 bg-transparent px-0 text-base focus:ring-0' />
              <button type='submit' className='btn'>Search</button>
            </form>
            <div className='flex flex-wrap items-center gap-2.5'>
              <span className='mr-1 text-sm text-muted'>Popular</span>
              {keywords.map((item) => (
                <button key={item} type='button' className='btn-outline min-h-[36px] bg-white' onClick={() => search(item)}>{item}</button>
              ))}
            </div>
          </div>
          <div className='relative min-w-0 flex-[1_1_380px]'>
            <img src={portrait} alt='' className='aspect-[4/5] w-full rounded-[28px] object-cover' />
            <div className='absolute bottom-6 left-4 rounded-2xl bg-white px-6 py-5 shadow-xl md:-left-8 md:bottom-10'>
              <div className='flex items-center gap-4'>
                <span aria-hidden='true' className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-soft'>
                  <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='#5B2156' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round'><path d='M3 12h4l3 8 4-16 3 8h4' /></svg>
                </span>
                <div>
                  <div className='font-serif text-3xl leading-none'>{count(remote)} remote</div>
                  <div className='mt-1 text-[13px] text-muted'>positions open now</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className='mt-16 grid border-y border-line md:mt-24 md:grid-cols-3'>
          {[[jobs.length, "Open positions"], [companies, "Companies hiring"], [remote, "Remote positions"]].map(([value, label]) => (
            <div key={label} className='flex items-baseline gap-4 py-6 md:py-8'>
              <span className='font-serif text-[64px] leading-none'>{count(value)}</span>
              <span className='text-body'>{label}</span>
            </div>
          ))}
        </section>

        <section className='pb-24 pt-16 md:pt-24'>
          <div className='mb-6 flex flex-wrap items-end justify-between gap-4'>
            <h2 className='text-5xl'>Latest openings</h2>
            <Link to='/jobs' className='border-b border-current text-[15px] font-medium'>View all {jobs.length} jobs →</Link>
          </div>
          {jobs.slice(-4).reverse().map((job) => (
            <Link key={job._id} to={`/job-details/${job._id}`} className='group flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line py-7'>
              <div className='min-w-0 flex-[999_1_300px]'>
                <div className='font-serif text-3xl leading-tight group-hover:text-primary'>{job.position}</div>
                <div className='mt-1.5 text-sm text-muted'>{job.companyName}</div>
              </div>
              <div className='flex-[1_1_180px] text-[15px] text-body'>{job.location}</div>
              <div className='flex-[1_1_120px] text-[15px] text-body'>{job.employmentType}</div>
              <span aria-hidden='true' className='flex h-11 w-11 items-center justify-center rounded-full border border-edge text-lg'>→</span>
            </Link>
          ))}
        </section>
      </main>

      <footer className='bg-ink text-[#CFC8D2]'>
        <div className='shell flex flex-wrap items-center justify-between gap-4 py-10 text-sm'>
          <Link to='/' className='font-serif text-2xl text-paper'>JobBox<span className='text-[#C99BC4]'>.</span></Link>
          <span>Hiring made calm and simple.</span>
        </div>
      </footer>
    </>
  );
};

export default Landing;
