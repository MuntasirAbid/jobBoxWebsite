import React from "react";

const Stat = ({ label, value }) => (
  <div className='rounded-2xl bg-primary/10 p-5 text-primary'>
    <p className='text-3xl font-bold'>{value}</p>
    <p>{label}</p>
  </div>
);

export default Stat;
