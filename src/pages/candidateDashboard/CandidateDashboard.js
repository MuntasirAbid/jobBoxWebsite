import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import JobCard from "../../components/reusable/JobCard";
import Loading from "../../components/reusable/Loading";
import Stat from "../../components/reusable/Stat";
import { useGetAppliedJobsQuery, useGetJobQuery } from "../../features/job/jobApi";

const CandidateDashboard = () => {
  const { user: { firstName, city, country, email } } = useSelector((state) => state.auth);
  const applied = useGetAppliedJobsQuery();
  const all = useGetJobQuery();

  if (applied.isLoading || all.isLoading) return <Loading />;

  const mine = applied.data?.data || [];
  const open = (all.data?.data || []).filter((job) => !mine.some((m) => m._id === job._id));

  return (
    <>
      <p className='eyebrow break-words'>{[email, [city, country].filter(Boolean).join(", ")].filter(Boolean).join(" · ")}</p>
      <h1 className='mt-3 text-5xl md:text-6xl'>Welcome back, <em className='text-primary'>{firstName}.</em></h1>
      <div className='mt-10 grid gap-5 sm:grid-cols-2'>
        <Stat label='Applications sent' value={mine.length} to='/dashboard/applied-jobs' action='View' />
        <Stat label="Roles you haven't applied to" value={open.length} to='/jobs' action='Explore' accent />
      </div>
      <div className='mb-2 mt-14 flex items-end justify-between'>
        <h2 className='text-4xl'>Jobs to explore</h2>
        <Link to='/jobs' className='border-b border-current text-[15px] font-medium'>See all</Link>
      </div>
      {open.slice(-4).reverse().map((job) => <JobCard key={job._id} jobData={job} compact />)}
    </>
  );
};

export default CandidateDashboard;
