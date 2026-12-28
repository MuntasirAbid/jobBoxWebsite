import React from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { usePostJobMutation } from "../../features/job/jobApi";
import { Field } from "../register/ProfileForm";

const ItemList = ({ name, title, one, example, control, register }) => {
  const { fields, append, remove } = useFieldArray({ control, name });
  return (
    <section>
      <div className='flex items-baseline justify-between'>
        <h2 className='mb-3.5 text-[26px]'>{title}</h2>
        <span className='text-[13px] text-muted'>{fields.length} added</span>
      </div>
      <div className='flex flex-col gap-2.5'>
        {fields.map((item, index) => (
          <div key={item.id} className='flex items-center gap-3'>
            <span className='w-6 text-[13px] text-primary'>{String(index + 1).padStart(2, "0")}</span>
            <input className='field min-w-0 flex-1' aria-label={`${one} ${index + 1}`} placeholder={example} {...register(`${name}.${index}.value`)} />
            <button type='button' className='text-sm text-muted hover:text-primary' onClick={() => remove(index)}>Remove</button>
          </div>
        ))}
      </div>
      <button type='button' className='add mt-3' onClick={() => append({ value: "" })}>+ Add {one}</button>
    </section>
  );
};

const AddJob = () => {
  const { companyName } = useSelector((state) => state.auth.user);
  const [postJob, { isLoading }] = usePostJobMutation();
  const { handleSubmit, register, control, reset } = useForm({
    defaultValues: { workLevel: "Mid level", employmentType: "Full time", skills: [], responsibilities: [], requirements: [] },
  });

  // The server sets the company from the employer's profile.
  const onSubmit = async (job) => {
    const filled = (list) => list.map((item) => item.value.trim()).filter(Boolean);
    try {
      await postJob({
        ...job,
        skills: filled(job.skills),
        responsibilities: filled(job.responsibilities),
        requirements: filled(job.requirements),
      }).unwrap();
      toast.success("Job posted");
      reset();
    } catch (error) {
      toast.error(error.data?.message || "Could not post the job");
    }
  };

  const select = (id, label, options) => (
    <Field id={id} label={label}>
      <select className='field' id={id} {...register(id)}>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </Field>
  );
  const lists = { control, register };

  return (
    <div className='max-w-4xl'>
      <Link to='/dashboard/employer' className='text-sm text-muted'>← Overview</Link>
      <p className='eyebrow mt-7'>{companyName}</p>
      <h1 className='mt-3 text-5xl md:text-6xl'>Add a new position</h1>
      <form className='panel mt-10 flex flex-col gap-9 p-6 md:p-10' onSubmit={handleSubmit(onSubmit)}>
        <section className='grid gap-x-6 gap-y-5 sm:grid-cols-2'>
          <Field id='position' label='Position' placeholder='e.g. Frontend Developer' {...register("position")} required />
          <Field id='companyName' label='Company name' value={companyName || ""} readOnly />
          <Field id='experience' label='Experience' placeholder='e.g. 2+ years' {...register("experience")} required />
          {select("workLevel", "Work level", ["Entry level", "Mid level", "Senior", "Lead"])}
          {select("employmentType", "Employment type", ["Full time", "Part time", "Contract"])}
          <Field id='salaryRange' label='Salary range' placeholder='e.g. $80,000 - $100,000' {...register("salaryRange")} required />
          <div className='sm:col-span-2'>
            <Field id='location' label='Location' placeholder='City, state, or Remote (US)' {...register("location")} required />
          </div>
        </section>
        <hr className='border-line' />
        <Field id='overview' label='Overview'>
          <textarea className='field' id='overview' rows={6} placeholder='What the team does and what this person will own.' {...register("overview")} required />
        </Field>
        <ItemList name='skills' title='Skills' one='skill' example='e.g. React' {...lists} />
        <ItemList name='responsibilities' title='Responsibilities' one='responsibility' example='e.g. Review pull requests' {...lists} />
        <ItemList name='requirements' title='Requirements' one='requirement' example='e.g. Strong JavaScript fundamentals' {...lists} />
        <div className='flex flex-wrap justify-end gap-3 border-t border-line pt-7'>
          <Link to='/dashboard/employer' className='btn-outline min-h-[52px] px-6'>Cancel</Link>
          <button type='submit' className='btn min-h-[52px] px-8' disabled={isLoading}>Publish position</button>
        </div>
      </form>
    </div>
  );
};

export default AddJob;
