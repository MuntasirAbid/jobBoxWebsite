import React from "react";
import { useSearchParams } from "react-router-dom";

import JobCard from "../components/reusable/JobCard";
import Loading from "../components/reusable/Loading";
import { useGetJobQuery } from "../features/job/jobApi";

const Jobs = () => {

  const { data, isLoading, isError } = useGetJobQuery();

  const [params, setParams] = useSearchParams();
  const term = params.get("q") || "";
  const jobs = (data?.data || []).filter((job) =>
    [job.position, job.companyName, job.location, job.employmentType, ...(job.skills || [])]
      .join(" ")
      .toLowerCase()
      .includes(term.toLowerCase())
  );

  if (isLoading) {
    return <Loading />;
  }


  return (
    <div className='pt-14 px-5'>
      <div className='bg-primary/10 p-5 rounded-2xl flex flex-wrap gap-3 justify-between items-center'>
        <h1 className='font-semibold text-xl'>Find Jobs</h1>
        <input
          type='search'
          aria-label='Search jobs'
          placeholder='Title, company, skill or location'
          className='w-full sm:w-96'
          value={term}
          onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })}
        />
      </div>
      {!isError && !jobs.length && <p className='p-5'>No jobs match your search.</p>}
      {isError && <p className='p-5 text-red-500'>Could not load jobs. Is the API running?</p>}
      <div className='grid md:grid-cols-2 gap-5 mt-5 pb-5'>
        {
          jobs.map(jobData => (
            <JobCard key={jobData._id} jobData={jobData}></JobCard>

          ))
        }
      </div>
    </div>
  );
};

export default Jobs;
