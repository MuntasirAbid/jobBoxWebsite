import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "../components/layout/AuthLayout";
import { loginUser } from "../features/auth/authSlice";

const Login = () => {
  const { isLoading, user: { email }, isError, error } = useSelector((state) => state.auth);
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const { state } = useLocation();
  const dispatch = useDispatch();

  const onSubmit = ({ email, password }) => dispatch(loginUser({ email, password }));

  useEffect(() => {
    if (isError) {
      toast.error(error);
    } else if (!isLoading && email) {
      toast.success("Login Successful");
      navigate(state?.path || "/");
    }
  }, [isError, error, isLoading, email, navigate, state]);

  return (
    <AuthLayout title='Welcome back' subtitle='Sign in to track applications and ask questions.'>
      <form className='flex flex-col gap-5' onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label className='lbl' htmlFor='email'>Email</label>
          <input className='field' type='email' id='email' placeholder='you@example.com' {...register("email")} required />
        </div>
        <div>
          <label className='lbl' htmlFor='password'>Password</label>
          <input className='field' type='password' id='password' required {...register("password")} />
        </div>
        <button type='submit' className='btn mt-2 min-h-[52px] text-base' disabled={isLoading}>Sign in</button>
        <p className='mt-2 text-center text-[15px] text-body'>
          New to JobBox? <Link to='/signup' className='link'>Create an account</Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Login;
