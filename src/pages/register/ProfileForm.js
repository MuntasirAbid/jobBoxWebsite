import React from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "react-hot-toast";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useRegisterMutation } from "../../features/auth/authApi";

// forwardRef so that react-hook-form's ref reaches the input.
export const Field = React.forwardRef(({ id, label, children, ...props }, ref) => (
  <div>
    <label className='lbl' htmlFor={id}>{label}</label>
    {children || <input ref={ref} className='field' id={id} {...props} />}
  </div>
));

export const Group = ({ title, children }) => (
  <fieldset className='grid gap-x-6 gap-y-5 sm:grid-cols-2'>
    <legend className='mb-5 font-serif text-[26px]'>{title}</legend>
    {children}
  </fieldset>
);

// The shell both registration forms share. `children` receives `register`.
const ProfileForm = ({ role, title, children }) => {
  const { user: { email } } = useSelector((state) => state.auth);
  const { handleSubmit, register, control } = useForm();
  const term = useWatch({ control, name: "term" });
  const navigate = useNavigate();
  const [postUser, { isLoading }] = useRegisterMutation();

  const onSubmit = async (data) => {
    try {
      await postUser({ ...data, role }).unwrap();
      toast.success("Your profile is ready");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.data?.message || "Could not save your profile");
    }
  };

  return (
    <main className='mx-auto max-w-4xl px-5 pb-24 pt-4 md:px-12'>
      <Link to='/register' className='text-sm text-muted'>← Back</Link>
      <p className='eyebrow mt-8 capitalize'>Step 2 of 2 · {role}</p>
      <h1 className='mt-3 text-5xl md:text-6xl'>{title}</h1>
      <form className='panel mt-10 flex flex-col gap-8 p-6 md:p-10' onSubmit={handleSubmit(onSubmit)}>
        <Group title='Personal details'>
          <Field id='firstName' label='First name' {...register("firstName")} required />
          <Field id='lastName' label='Last name' {...register("lastName")} required />
          <Field id='email' label='Email' type='email' value={email} readOnly />
          <div role='radiogroup' aria-labelledby='gender'>
            <span className='lbl' id='gender'>Gender</span>
            <div className='flex flex-wrap gap-2'>
              {["male", "female", "other"].map((value) => (
                <label key={value} className='flex min-h-[52px] cursor-pointer items-center gap-2.5 rounded-[14px] border border-edge bg-white px-4 text-[15px] capitalize'>
                  <input type='radio' value={value} {...register("gender")} />
                  {value}
                </label>
              ))}
            </div>
          </div>
        </Group>
        <hr className='border-line' />
        {children(register)}
        <div className='flex flex-wrap items-center justify-between gap-5 border-t border-line pt-7'>
          <label className='flex cursor-pointer items-center gap-3 text-[15px]'>
            <input type='checkbox' id='terms' className='rounded' {...register("term")} />
            I agree to the terms and conditions
          </label>
          <button type='submit' className='btn min-h-[52px] px-8 text-base' disabled={!term || isLoading}>Finish setup</button>
        </div>
      </form>
    </main>
  );
};

export default ProfileForm;
