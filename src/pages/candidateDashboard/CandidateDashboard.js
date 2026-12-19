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
    <div className='p-5 space-y-5'>
      <div>
        <h1 className='text-xl font-semibold text-primary'>Welcome, {firstName}</h1>
        <p className='text-gray-500 break-words'>{[email, city, country].filter(Boolean).join(" · ")}</p>
      </div>
      <div className='grid gap-3 sm:grid-cols-2'>
        <Stat label='Applications sent' value={mine.length} />
        <Stat label='Jobs you have not applied to' value={open.length} />
      </div>
      <div className='flex justify-between items-center'>
        <h2 className='text-lg font-medium text-primary'>Jobs to explore</h2>
        <Link className='text-primary underline' to='/jobs'>See all</Link>
      </div>
      <div className='grid gap-5 lg:grid-cols-2'>
        {open.slice(-4).reverse().map((job) => <JobCard key={job._id} jobData={job} />)}
      </div>
    </div>
  );
};

export default CandidateDashboard;
