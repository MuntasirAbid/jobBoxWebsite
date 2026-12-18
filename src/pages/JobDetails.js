import React from "react";

import meeting from "../assets/meeting.jpg";
import { BsArrowRightShort, BsArrowReturnRight } from "react-icons/bs";
import { useNavigate, useParams } from "react-router-dom";
import { useApplyMutation, useJobByIdQuery, useQuestionMutation, useReplyMutation } from "../features/job/jobApi";
import { useSelector } from "react-redux";
import { toast } from "react-hot-toast";
import { useForm } from "react-hook-form";
const JobDetails = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate()
  const { id } = useParams()
  const { register, handleSubmit, reset } = useForm();
  const { data, isLoading, isError } = useJobByIdQuery(id, { pollingInterval: 10000 })
  const {
    companyName,
    position,
    location,
    experience,
    workLevel,
    employmentType,
    salaryRange,
    skills,
    requirements,
    responsibilities,
    overview,
    queries,
    _id,
    isOwner,
    hasApplied,
  } = data?.data || {};

  const [apply] = useApplyMutation()
  const [sendQuestion] = useQuestionMutation()
  const [sendReply] = useReplyMutation()

  const showError = (error) => toast.error(error.data?.message || "Something went wrong")

  const handleApply = async () => {
    if (!user.email) {
      return navigate('/login', { state: { path: `/job-details/${id}` } })
    }
    if (user.role === "employer") {
      return toast.error("You need a candidate account to apply for jobs")
    }
    if (!user.role) {
      toast.error('Create a candidate account to apply for jobs')
      return navigate('/register')
    }
    try {
      await apply({ jobId: _id }).unwrap()
      toast.success('Application done successfully!!')
    } catch (error) {
      showError(error)
    }
  }

  const handleQuestion = async ({ question }) => {
    try {
      await sendQuestion({ question, jobId: _id }).unwrap()
      reset()
    } catch (error) {
      showError(error)
    }
  }

  const handleReply = async (event, queryIndex) => {
    event.preventDefault()
    const form = event.target
    try {
      await sendReply({ jobId: _id, queryIndex, reply: form.reply.value }).unwrap()
      form.reset()
    } catch (error) {
      showError(error)
    }
  }

  return (
    <div className='pt-14 grid grid-cols-12 gap-5 px-8'>
      <div className='col-span-9 mb-10'>
        <div className='h-80 rounded-xl overflow-hidden'>
          <img className='h-full w-full object-cover' src={meeting} alt='' />
        </div>
        <div className='space-y-5'>
          <div className='flex justify-between items-center mt-5'>
            <h1 className='text-xl font-semibold text-primary'>{position}</h1>
            <button onClick={handleApply} disabled={hasApplied} className='btn'>
              {hasApplied ? "Applied" : "Apply"}
            </button>
          </div>
          <div>
            <h1 className='text-primary text-lg font-medium mb-3'>Overview</h1>
            <p>{overview}</p>
          </div>
          <div>
            <h1 className='text-primary text-lg font-medium mb-3'>Skills</h1>
            <ul>
              {skills?.map((skill) => (
                <li className='flex items-center'>
                  <BsArrowRightShort /> <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h1 className='text-primary text-lg font-medium mb-3'>
              Requirements
            </h1>
            <ul>
              {requirements?.map((skill) => (
                <li className='flex items-center'>
                  <BsArrowRightShort /> <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h1 className='text-primary text-lg font-medium mb-3'>
              Responsibilities
            </h1>
            <ul>
              {responsibilities?.map((skill) => (
                <li className='flex items-center'>
                  <BsArrowRightShort /> <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <hr className='my-5' />
        <div>
          <div>
            <h1 className='text-xl font-semibold text-primary mb-5'>
              General Q&A
            </h1>
            <div className='text-primary my-2'>
              {queries?.map(({ question, email, reply }, queryIndex) => (
                <div key={queryIndex}>
                  <small>{email}</small>
                  <p className='text-lg font-medium'>{question}</p>
                  {reply?.map((item, index) => (
                    <p key={index} className='flex items-center gap-2 relative left-5'>
                      <BsArrowReturnRight /> {item}
                    </p>
                  ))}

                  {isOwner && <form className='flex gap-3 my-5' onSubmit={(e) => handleReply(e, queryIndex)}>
                    <input name='reply' placeholder='Reply' type='text' className='w-full' required />
                    <button
                      className='shrink-0 h-14 w-14 bg-primary/10 border border-primary hover:bg-primary rounded-full transition-all  grid place-items-center text-primary hover:text-white'
                      type='submit'
                    >
                      <BsArrowRightShort size={30} />
                    </button>
                  </form>}
                </div>
              ))}
            </div>
            {user.role === "candidate" && <form onSubmit={handleSubmit
              (handleQuestion)}>

              <div className='flex gap-3 my-5'>
                <input
                  placeholder='Ask a question...'
                  type='text'
                  className='w-full'
                  {...register("question")}
                  required
                />
                <button
                  className='shrink-0 h-14 w-14 bg-primary/10 border border-primary hover:bg-primary rounded-full transition-all  grid place-items-center text-primary hover:text-white'
                  type='submit'
                >
                  <BsArrowRightShort size={30} />
                </button>
              </div>
            </form>}
          </div>
        </div>
      </div>
      <div className='col-span-3'>
        <div className='rounded-xl bg-primary/10 p-5 text-primary space-y-5'>
          <div>
            <p>Experience</p>
            <h1 className='font-semibold text-lg'>{experience}</h1>
          </div>
          <div>
            <p>Work Level</p>
            <h1 className='font-semibold text-lg'>{workLevel}</h1>
          </div>
          <div>
            <p>Employment Type</p>
            <h1 className='font-semibold text-lg'>{employmentType}</h1>
          </div>
          <div>
            <p>Salary Range</p>
            <h1 className='font-semibold text-lg'>{salaryRange}</h1>
          </div>
          <div>
            <p>Location</p>
            <h1 className='font-semibold text-lg'>{location}</h1>
          </div>
        </div>
        <div className='mt-5 rounded-xl bg-primary/10 p-5 text-primary space-y-5'>
          <div>
            <h1 className='font-semibold text-lg'>{companyName}</h1>
          </div>
          <div>
            <p>Company Size</p>
            <h1 className='font-semibold text-lg'>Above 100</h1>
          </div>
          <div>
            <p>Founded</p>
            <h1 className='font-semibold text-lg'>2001</h1>
          </div>
          <div>
            <p>Email</p>
            <h1 className='font-semibold text-lg'>company.email@name.com</h1>
          </div>
          <div>
            <p>Company Location</p>
            <h1 className='font-semibold text-lg'>Los Angeles</h1>
          </div>
          <div>
            <p>Website</p>
            <a className='font-semibold text-lg' href='#'>
              https://website.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
