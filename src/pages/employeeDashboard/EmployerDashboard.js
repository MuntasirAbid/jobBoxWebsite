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
  if (isError) return <p className='text-red-600'>Could not load your jobs.</p>;

  const jobs = data?.data || [];
  const total = (count) => jobs.reduce((sum, job) => sum + count(job), 0);
  const waiting = total((job) => job.unanswered);
  const next = jobs.find((job) => job.unanswered);

  return (
    <>
      <div className='flex flex-wrap items-end justify-between gap-5'>
        <div>
          <p className='eyebrow'>{companyName}</p>
          <h1 className='mt-3 text-5xl md:text-6xl'>Welcome back, <em className='text-primary'>{firstName}.</em></h1>
        </div>
        <Link to='/dashboard/add-job' className='btn'>+ Post a job</Link>
      </div>
      <div className='mt-10 grid gap-5 sm:grid-cols-3'>
        <Stat label='Open positions' value={jobs.length} />
        <Stat label='Applications' value={total((job) => job.applicants.length)} />
        <Stat label={`${waiting === 1 ? "Question" : "Questions"} to answer${next ? " →" : ""}`} value={waiting} to={next && `/job-details/${next._id}`} accent />
      </div>

      <h2 className='mb-5 mt-14 text-4xl'>Your positions</h2>
      {!jobs.length && <p>You have not posted a job yet. <Link className='link' to='/dashboard/add-job'>Add one</Link></p>}
      <div className='flex flex-col gap-4'>
        {jobs.map(({ _id, position, location, applicants, unanswered }) => (
          <article key={_id} className='panel p-7'>
            <div className='flex flex-wrap items-start justify-between gap-4'>
              <div>
                <h3 className='text-3xl'>{position}</h3>
                <div className='mt-1.5 text-sm text-muted'>{location}</div>
              </div>
              <Link to={`/job-details/${_id}`} className={unanswered ? "btn min-h-[44px] px-5 text-sm" : "btn-outline"}>
                {unanswered ? `Answer questions (${unanswered})` : "View posting"}
              </Link>
            </div>
            <div className='mt-5 border-t border-line pt-4'>
              <div className='eyebrow mb-2'>Applicants ({applicants.length})</div>
              {applicants.map(({ name, email }) => (
                <div key={email} className='flex flex-wrap justify-between gap-x-4 gap-y-1 py-2.5 text-[15px]'>
                  <span className='font-medium'>{name}</span>
                  <a className='break-all text-primary' href={`mailto:${email}`}>{email}</a>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </>
  );
};

export default EmployerDashboard;
