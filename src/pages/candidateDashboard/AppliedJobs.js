import React from "react";
import JobCard from "../../components/reusable/JobCard";
import Loading from "../../components/reusable/Loading";
import { useGetAppliedJobsQuery } from "../../features/job/jobApi";

const AppliedJobs = () => {
  const { data, isLoading } = useGetAppliedJobsQuery();

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className="px-5">
      <h1 className='text-xl font-semibold py-5 text-primary'>Applied for jobs</h1>
      <div className='grid lg:grid-cols-2 gap-5 pb-5'>
        {data?.data?.map((job) => (
          <JobCard key={job._id} jobData={job} />
        ))}
      </div>
    </div>
  );
};

export default AppliedJobs;
