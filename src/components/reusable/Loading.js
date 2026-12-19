import React from "react";

const Loading = () => (
  <div role='status' aria-label='Loading' className='flex min-h-[60vh] w-full items-center justify-center'>
    <div className='h-10 w-10 animate-spin rounded-full border-2 border-line border-t-primary' />
  </div>
);

export default Loading;
