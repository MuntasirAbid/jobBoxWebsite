import React from "react";
import { Link } from "react-router-dom";

// One opening in a list.
const JobCard = ({ jobData, compact }) => {
  const { _id, position, companyName, location, employmentType } = jobData || {};

  return (
    <Link to={`/job-details/${_id}`} className={'group flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-line ' + (compact ? 'py-6' : 'py-7')}>
      <div className='min-w-0 flex-[999_1_300px]'>
        <div className='font-serif text-3xl leading-tight group-hover:text-primary'>{position}</div>
        <div className='mt-1.5 text-sm text-muted'>{companyName}</div>
      </div>
      <div className='flex-[1_1_180px] text-[15px] text-body'>{location}</div>
      <div className='flex-[1_1_110px]'><span className='pill'>{employmentType}</span></div>
      {compact ? (
        <span aria-hidden='true' className='flex h-11 w-11 items-center justify-center rounded-full border border-edge'>→</span>
      ) : (
        <span className='btn-outline group-hover:border-primary group-hover:bg-primary group-hover:text-white'>Details →</span>
      )}
    </Link>
  );
};

export default JobCard;
