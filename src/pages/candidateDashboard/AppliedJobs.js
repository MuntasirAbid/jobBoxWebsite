import React from "react";
import { Link } from "react-router-dom";
import Loading from "../../components/reusable/Loading";
import { useGetAppliedJobsQuery } from "../../features/job/jobApi";

const AppliedJobs = () => {
  const { data, isLoading } = useGetAppliedJobsQuery();

  if (isLoading) {
    return <Loading />;
  }

  const jobs = data?.data || [];

  return (
    <>
      <p className='eyebrow'>{jobs.length} {jobs.length === 1 ? "application" : "applications"}</p>
      <h1 className='mt-3 text-5xl md:text-6xl'>Applied jobs</h1>
      <p className='mt-3.5 text-body'>Roles you've applied to. Open one to see answers from the hiring team.</p>
      <div className='mt-10 flex flex-col gap-4'>
        {!jobs.length && <p>No applications yet. <Link className='link' to='/jobs'>Browse jobs</Link></p>}
        {jobs.map(({ _id, position, companyName, location, employmentType }) => (
          <Link key={_id} to={`/job-details/${_id}`} className='panel group flex flex-wrap items-center gap-x-8 gap-y-4 px-7 py-7'>
            <div className='min-w-0 flex-[999_1_260px]'>
              <div className='font-serif text-[32px] leading-tight group-hover:text-primary'>{position}</div>
              <div className='mt-1.5 text-sm text-muted'>{companyName} · {location} · {employmentType}</div>
            </div>
            <span className='rounded-full bg-[#EAF2EC] px-3.5 py-2 text-[13px] font-medium text-[#24603A]'>✓ Applied</span>
            <span className='btn-outline'>Details →</span>
          </Link>
        ))}
      </div>
    </>
  );
};

export default AppliedJobs;
