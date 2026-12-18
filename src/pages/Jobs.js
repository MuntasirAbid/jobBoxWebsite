import React from "react";

import JobCard from "../components/reusable/JobCard";
import Loading from "../components/reusable/Loading";
import { useGetJobQuery } from "../features/job/jobApi";

const Jobs = () => {

  const { data, isLoading, isError } = useGetJobQuery();

  if (isLoading) {
    return <Loading />;
  }


  return (
    <div className='pt-14 px-5'>
      <div className='bg-primary/10 p-5 rounded-2xl'>
        <h1 className='font-semibold text-xl'>Find Jobs</h1>
      </div>
      {isError && <p className='p-5 text-red-500'>Could not load jobs. Is the API running?</p>}
      <div className='grid grid-cols-2 gap-5 mt-5 px-5'>
        {
          data?.data?.map(jobData => (
            <JobCard key={jobData._id} jobData={jobData}></JobCard>

          ))
        }
      </div>
    </div>
  );
};

export default Jobs;
