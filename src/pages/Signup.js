import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/layout/AuthLayout";
import { createUser } from "../features/auth/authSlice";

const Signup = () => {
  const { handleSubmit, register } = useForm();
  const { isLoading, user: { email }, isError, error } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (isError) toast.error(error);
  }, [isError, error]);

  useEffect(() => {
    if (!isLoading && email) navigate("/register");
  }, [isLoading, email, navigate]);

  const onSubmit = ({ email, password, confirmPassword }) => {
    if (password !== confirmPassword) return toast.error("The passwords do not match");
    dispatch(createUser({ email, password }));
  };

  return (
    <AuthLayout title='Create an account' subtitle='One account for applying to roles or hiring for them.'>
      <form className='flex flex-col gap-5' onSubmit={handleSubmit(onSubmit)}>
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
        <button type='submit' className='btn mt-2' disabled={isLoading}>Create account</button>
        <p className='mt-2 text-center text-[15px] text-body'>
          Already have an account? <Link to='/login' className='link'>Sign in</Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Signup;
