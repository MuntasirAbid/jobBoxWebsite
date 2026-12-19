import React from "react";
import { Link, useParams } from "react-router-dom";
import CandidateRegistration from "./CandidateRegistration";
import EmployerRegistration from "./EmployerRegistration";

const choices = [
  {
    type: "candidate",
    title: "I'm a candidate",
    text: "Apply to roles, ask hiring teams questions, and keep track of every application in one place.",
    icon: <><path d='M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' /><path d='M14 3v5h5' /><circle cx='12' cy='12' r='2' /><path d='M8.5 17.5c.6-1.6 2-2.5 3.5-2.5s2.9.9 3.5 2.5' /></>,
  },
  {
    type: "employer",
    title: "I'm hiring",
    text: "Post open positions, review applicants, and answer candidate questions from your company dashboard.",
    icon: <><rect x='3' y='7' width='18' height='13' rx='2' /><path d='M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2' /><path d='M3 13h18' /></>,
  },
];

const AccountCreator = () => {
  const { type } = useParams();

  if (type === "candidate") return <CandidateRegistration />;
  if (type === "employer") return <EmployerRegistration />;

  return (
    <main className='mx-auto max-w-5xl px-5 pb-24 pt-10 md:px-12 md:pt-16'>
      <p className='eyebrow text-center'>Step 1 of 2</p>
      <h1 className='mt-4 text-center text-5xl md:text-[68px]'>How will you use JobBox?</h1>
      <p className='mx-auto mt-4 max-w-md text-center text-[17px] leading-relaxed text-body'>
        Pick the side of the table you're on. This sets up your dashboard.
      </p>
      <div className='mt-14 flex flex-wrap gap-6'>
        {choices.map(({ type, title, text, icon }) => (
          <Link key={type} to={`/register/${type}`} className='panel group flex min-w-0 flex-[1_1_300px] flex-col gap-6 p-9 transition-colors hover:border-primary'>
            <div className='flex h-16 w-16 items-center justify-center rounded-2xl bg-soft'>
              <svg width='30' height='30' viewBox='0 0 24 24' fill='none' stroke='#5B2156' strokeWidth='1.6' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>{icon}</svg>
            </div>
            <div>
              <h2 className='text-4xl'>{title}</h2>
              <p className='mt-2.5 leading-relaxed text-body'>{text}</p>
            </div>
            <span className='btn-ghost mt-auto self-start group-hover:bg-ink group-hover:text-paper'>Continue as {type} →</span>
          </Link>
        ))}
      </div>
    </main>
  );
};

export default AccountCreator;
