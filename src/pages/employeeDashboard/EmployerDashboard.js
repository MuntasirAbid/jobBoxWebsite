import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Loading from "../../components/reusable/Loading";
import Stat from "../../components/reusable/Stat";
import { useMyJobsQuery } from "../../features/job/jobApi";

const EmployerDashboard = () => {
  const { user: { firstName, companyName } } = useSelector((state) => state.auth);
  const { data, isLoading, isError } = useMyJobsQuery(undefined, { refetchOnMountOrArgChange: true });

  if (isLoading) return <Loading />;
  if (isError) return <p className='p-5 text-red-500'>Could not load your jobs.</p>;

  const jobs = data?.data || [];
  const total = (count) => jobs.reduce((sum, job) => sum + count(job), 0);

  return (
    <div className='p-5 space-y-5'>
      <h1 className='text-xl font-semibold text-primary'>Welcome, {firstName} ({companyName})</h1>
      <div className='grid gap-3 sm:grid-cols-3'>
        <Stat label='Open positions' value={jobs.length} />
        <Stat label='Applications' value={total((job) => job.applicants.length)} />
        <Stat label='Questions to answer' value={total((job) => job.unanswered)} />
      </div>

      {!jobs.length && <p>You have not posted a job yet. <Link className='text-primary underline' to='/dashboard/add-job'>Add one</Link></p>}

      {jobs.map(({ _id, position, location, applicants, unanswered }) => (
        <div key={_id} className='rounded-2xl border border-gray-300 p-5'>
          <div className='flex flex-wrap justify-between gap-2'>
            <div>
              <h2 className='text-lg font-medium text-primary'>{position}</h2>
              <p className='text-gray-500'>{location}</p>
            </div>
            <Link className='btn h-fit' to={`/job-details/${_id}`}>
              {unanswered ? `Answer questions (${unanswered})` : "View"}
            </Link>
          </div>
          <h3 className='mt-3 font-medium'>Applicants ({applicants.length})</h3>
          <ul>
            {applicants.map(({ name, email }) => (
              <li key={email} className='break-all'>
                {name} <a className='text-primary underline' href={`mailto:${email}`}>{email}</a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default EmployerDashboard;
