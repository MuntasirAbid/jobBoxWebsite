import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <div className='pt-32 text-center space-y-3'>
    <h1 className='text-3xl font-semibold text-primary'>Page not found</h1>
    <Link className='underline' to='/'>Back to home</Link>
  </div>
);

export default NotFound;
