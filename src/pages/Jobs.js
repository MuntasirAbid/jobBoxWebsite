import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import JobCard from "../components/reusable/JobCard";
import Loading from "../components/reusable/Loading";
import { useGetJobQuery } from "../features/job/jobApi";

const filters = ["All", "Remote", "Full time", "Contract", "Part time"];

const Jobs = () => {
  const { data, isLoading, isError } = useGetJobQuery();
  const [params, setParams] = useSearchParams();
  const [filter, setFilter] = useState("All");
  const term = params.get("q") || "";

  const jobs = (data?.data || []).filter((job) => {
    const text = [job.position, job.companyName, job.location, job.employmentType, ...(job.skills || [])].join(" ");
    const matchesType =
      filter === "All" || (filter === "Remote" ? /remote/i.test(job.location) : job.employmentType === filter);
    return matchesType && text.toLowerCase().includes(term.trim().toLowerCase());
  });

  if (isLoading) {
    return <Loading />;
  }

  return (
    <main className='shell pb-24 pt-4'>
      <div className='flex flex-wrap items-end justify-between gap-6 border-b border-ink pb-8'>
        <div>
          <p className='eyebrow mb-3'>{jobs.length} {jobs.length === 1 ? "position" : "positions"}</p>
          <h1 className='text-5xl md:text-7xl'>Find jobs</h1>
        </div>
        <input
          type='search'
          aria-label='Search jobs'
          placeholder='Title, company, skill or location'
          className='field rounded-full px-5 sm:w-[420px]'
          value={term}
          onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })}
        />
      </div>

      <div role='group' aria-label='Filter by type' className='mb-2 mt-6 flex flex-wrap gap-2.5'>
        {filters.map((label) => (
          <button
            key={label}
            type='button'
            aria-pressed={filter === label}
            onClick={() => setFilter(label)}
            className={`min-h-[40px] rounded-full border px-4 text-sm font-medium ${filter === label ? "border-ink bg-ink text-paper" : "border-edge bg-white"}`}
          >
            {label}
          </button>
        ))}
      </div>

      {isError && <p className='py-6 text-red-600'>Could not load jobs. Is the API running?</p>}
      {!isError && !jobs.length && <p className='my-16 font-serif text-3xl text-body'>No roles match that search. Try another keyword.</p>}
      {jobs.map((jobData) => (
        <JobCard key={jobData._id} jobData={jobData} />
      ))}
    </main>
  );
};

export default Jobs;
