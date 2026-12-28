import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/layout/AuthLayout";
import { createUser } from "../features/auth/authSlice";

const types = [
  {
    id: "candidate",
    title: "Find a job",
    text: "Apply and track applications",
    icon: <><circle cx='12' cy='8' r='4' /><path d='M4 21c1.2-4 4.3-6 8-6s6.8 2 8 6' /></>,
  },
  {
    id: "employer",
    title: "Hire people",
    text: "Post roles and review applicants",
    icon: <><rect x='3' y='7' width='18' height='13' rx='2' /><path d='M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2' /></>,
  },
];

const Signup = () => {
  const { handleSubmit, register, watch } = useForm({ defaultValues: { acct: "candidate" } });
  const { isLoading, user: { email }, isError, error } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const acct = watch("acct");

  useEffect(() => {
    if (isError) toast.error(error);
  }, [isError, error]);

  // Straight to the matching profile form once the account exists.
  useEffect(() => {
    if (!isLoading && email) navigate(`/register/${acct}`);
  }, [isLoading, email, navigate, acct]);

  const onSubmit = ({ email, password, confirmPassword }) => {
    if (password !== confirmPassword) return toast.error("The passwords do not match");
    dispatch(createUser({ email, password }));
  };

  return (
    <AuthLayout title='Create an account' subtitle='Tell us how you’ll use JobBox, then add your details.'>
      <form className='flex flex-col gap-5' onSubmit={handleSubmit(onSubmit)}>
        <fieldset>
          <legend className='lbl'>I want to</legend>
          <div className='flex gap-2.5'>
            {types.map(({ id, title, text, icon }) => {
              const on = acct === id;
              return (
                <label
                  key={id}
                  className={`relative flex min-w-0 flex-1 cursor-pointer flex-col gap-1.5 rounded-2xl border-[1.5px] px-4 pb-3.5 pt-4 focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 ${on ? "border-primary bg-[#F7F1F6]" : "border-edge bg-white"}`}
                >
                  <input type='radio' value={id} className='absolute h-px w-px opacity-0' {...register("acct")} />
                  <span className='flex items-center justify-between'>
                    <span className={`flex h-9 w-9 items-center justify-center rounded-[10px] ${on ? "bg-primary" : "bg-soft"}`}>
                      <svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke={on ? "#fff" : "#5B2156"} strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>{icon}</svg>
                    </span>
                    <span aria-hidden='true' className={`h-[18px] w-[18px] rounded-full ${on ? "border-[5px] border-primary" : "border-[1.5px] border-[#B9B1BD]"}`} />
                  </span>
                  <span className='mt-1.5 text-[15px] font-semibold'>{title}</span>
                  <span className='text-[13px] leading-snug text-muted'>{text}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
        <div>
          <label className='lbl' htmlFor='email'>Email</label>
          <input className='field' type='email' id='email' placeholder='you@example.com' {...register("email")} required />
        </div>
        <div>
          <label className='lbl' htmlFor='password'>Password</label>
          <input className='field' type='password' id='password' {...register("password")} required minLength={8} />
          <div className='mt-2 text-[13px] text-muted'>At least 8 characters</div>
        </div>
        <div>
          <label className='lbl' htmlFor='confirm-password'>Confirm password</label>
          <input className='field' type='password' id='confirm-password' {...register("confirmPassword")} required />
        </div>
        <button type='submit' className='btn mt-2 min-h-[52px] text-base' disabled={isLoading}>
          Create {acct} account
        </button>
        <p className='mt-2 text-center text-[15px] text-body'>
          Already have an account? <Link to='/login' className='link'>Sign in</Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Signup;
