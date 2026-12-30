import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import meeting from "../assets/meeting.jpg";
import Loading from "../components/reusable/Loading";
import {
  useApplyMutation,
  useGetJobQuery,
  useJobByIdQuery,
  useMyJobsQuery,
  useQuestionMutation,
  useReplyMutation,
} from "../features/job/jobApi";

const Numbered = ({ title, items }) =>
  items?.length ? (
    <section>
      <h2 className='mb-4 text-3xl'>{title}</h2>
      {items.map((item, index) => (
        <div key={index} className='flex gap-3.5 border-b border-line py-3 leading-relaxed'>
          <span className='w-6 shrink-0 text-primary'>{String(index + 1).padStart(2, "0")}</span>
          {item}
        </div>
      ))}
    </section>
  ) : null;

const JobDetails = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const { id } = useParams();
  const { register, handleSubmit, reset } = useForm();
  const { data, isLoading, isError } = useJobByIdQuery(id, { pollingInterval: 10000 });
  const {
    companyName, position, location, experience, workLevel, employmentType, salaryRange,
    skills, requirements, responsibilities, overview, queries, _id, isOwner, hasApplied,
  } = data?.data || {};

  const allJobs = useGetJobQuery().data?.data || [];
  const myJobs = useMyJobsQuery(undefined, { skip: !isOwner }).data?.data || [];
  const applicants = myJobs.find((job) => job._id === _id)?.applicants.length;
  const openings = allJobs.filter((job) => job.companyName === companyName).length;
  const waiting = queries?.filter((q) => !q.reply?.length).length || 0;

  const [apply] = useApplyMutation();
  const [sendQuestion] = useQuestionMutation();
  const [sendReply] = useReplyMutation();

  const showError = (error) => toast.error(error.data?.message || "Something went wrong");

  const handleApply = async () => {
    if (!user.email) {
      return navigate("/login", { state: { path: `/job-details/${id}` } });
    }
    if (!user.role) {
      toast.error("Create a candidate account to apply for jobs");
      return navigate("/register");
    }
    try {
      await apply({ jobId: _id }).unwrap();
      toast.success("Application sent");
    } catch (error) {
      showError(error);
    }
  };

  const handleQuestion = async ({ question }) => {
    try {
      await sendQuestion({ question, jobId: _id }).unwrap();
      reset();
    } catch (error) {
      showError(error);
    }
  };

  const handleReply = async (event, queryIndex) => {
    event.preventDefault();
    const form = event.target;
    try {
      await sendReply({ jobId: _id, queryIndex, reply: form.reply.value }).unwrap();
      form.reset();
    } catch (error) {
      showError(error);
    }
  };

  if (isLoading) {
    return <Loading />;
  }

  if (isError) {
    return <p className='pt-20 text-center text-red-600'>Could not load this job.</p>;
  }

  const [backTo, backLabel] = isOwner
    ? ["/dashboard/employer", "Your positions"]
    : hasApplied
    ? ["/dashboard/applied-jobs", "Applied jobs"]
    : ["/jobs", "All jobs"];

  return (
    <main className='shell pb-24 pt-2'>
      <Link to={backTo} className='text-sm text-muted'>← {backLabel}</Link>
      <div className='mb-10 mt-7 flex flex-wrap items-end justify-between gap-6'>
        <div className='min-w-0 flex-[999_1_420px]'>
          <p className='eyebrow mb-3.5'>{companyName}</p>
          <h1 className='text-5xl md:text-7xl'>{position}</h1>
          <p className='mt-4 text-body'>{[location, employmentType, salaryRange].filter(Boolean).join("  ·  ")}</p>
        </div>
        {isOwner ? (
          applicants !== undefined && (
            <p className='pill px-5 py-3 text-sm font-medium'>
              {applicants} {applicants === 1 ? "applicant" : "applicants"} · {waiting} {waiting === 1 ? "question" : "questions"} waiting
            </p>
          )
        ) : user.role !== "employer" ? (
          hasApplied ? (
            <span className='inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#EAF2EC] px-6 font-medium text-[#24603A]'>
              <svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'><path d='m5 12 5 5 9-10' /></svg>
              Applied
            </span>
          ) : (
            <button type='button' onClick={handleApply} className='btn'>Apply for this role →</button>
          )
        ) : null}
      </div>

      <img src={meeting} alt='' className='aspect-[3/2] w-full rounded-3xl object-cover md:aspect-[3/1]' />

      <div className='mt-14 flex flex-wrap items-start gap-14'>
        <article className='flex min-w-0 flex-[999_1_480px] flex-col gap-12'>
          <section>
            <h2 className='mb-4 text-3xl'>Overview</h2>
            <p className='max-w-2xl text-lg leading-relaxed'>{overview}</p>
          </section>
          {!!skills?.length && (
            <section>
              <h2 className='mb-4 text-3xl'>Skills</h2>
              <div className='flex flex-wrap gap-2.5'>
                {skills.map((skill) => <span key={skill} className='pill px-4 py-2.5 text-sm font-medium'>{skill}</span>)}
              </div>
            </section>
          )}
          <Numbered title='Requirements' items={requirements} />
          <Numbered title='Responsibilities' items={responsibilities} />

          <section className='border-t border-ink pt-10'>
            <h2 className='mb-2 text-4xl'>Questions &amp; answers</h2>
            <p className='mb-6 text-[15px] text-muted'>
              {isOwner ? "Answers are shown publicly on the job posting." : "Asked by candidates, answered by the hiring team."}
            </p>
            <div className='flex flex-col gap-4'>
              {queries?.map(({ question, email, reply }, queryIndex) => (
                <div key={queryIndex} className={`rounded-2xl border bg-white px-7 py-6 ${isOwner && !reply?.length ? "border-primary" : "border-line"}`}>
                  <div className='text-[13px] text-muted'>{email}</div>
                  <div className='mt-1.5 font-serif text-2xl'>{question}</div>
                  {reply?.map((item, index) => (
                    <div key={index} className='mt-4 flex gap-3 border-t border-line pt-4 text-[15px]'>
                      <span className='font-semibold text-primary'>{companyName}</span>
                      {item}
                    </div>
                  ))}
                  {!reply?.length && (
                    isOwner
                      ? <p className='mt-3 text-xs font-semibold uppercase tracking-widest text-primary'>Needs your answer</p>
                      : <p className='mt-3.5 text-sm italic text-muted'>Awaiting an answer</p>
                  )}
                  {isOwner && (
                    <form className='mt-4 flex items-center gap-2.5' onSubmit={(e) => handleReply(e, queryIndex)}>
                      <input name='reply' aria-label='Reply' required className='field min-w-0 flex-1 rounded-full bg-paper px-5' placeholder={reply?.length ? "Add a follow-up…" : "Write an answer for candidates…"} />
                      <button type='submit' className='btn px-6'>Reply</button>
                    </form>
                  )}
                </div>
              ))}
              {!queries?.length && <p className='text-muted'>No questions yet.</p>}
            </div>
            {user.role === "candidate" && (
              <form className='mt-6 flex items-center gap-2.5' onSubmit={handleSubmit(handleQuestion)}>
                <input aria-label='Ask a question' className='field min-h-[56px] min-w-0 flex-1 rounded-full px-5' placeholder='Ask the hiring team a question…' {...register("question")} required />
                <button type='submit' className='btn'>Send</button>
              </form>
            )}
            {!user.email && (
              <p className='mt-6 text-[15px] text-body'>
                <Link to='/login' state={{ path: `/job-details/${id}` }} className='link'>Sign in</Link> to ask the team a question.
              </p>
            )}
          </section>
        </article>

        <aside className='flex min-w-0 flex-[1_1_280px] flex-col gap-4'>
          <div className='panel px-7 py-2'>
            {[["Experience", experience], ["Work level", workLevel], ["Employment type", employmentType], ["Salary range", salaryRange], ["Location", location]].map(([label, value]) => (
              <div key={label} className='border-b border-line py-4 last:border-0'>
                <div className='eyebrow'>{label}</div>
                <div className='mt-1.5 text-[17px] font-medium'>{value}</div>
              </div>
            ))}
          </div>
          <div className='rounded-3xl bg-ink p-7 text-paper'>
            <div className='eyebrow text-[#B9B1BD]'>Hiring company</div>
            <div className='mt-2 font-serif text-3xl'>{companyName}</div>
            <p className='mt-2.5 text-sm text-[#CFC8D2]'>{openings} open {openings === 1 ? "position" : "positions"}</p>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default JobDetails;
