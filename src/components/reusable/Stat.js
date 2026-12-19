import React from "react";
import { Link } from "react-router-dom";

const Stat = ({ label, value, to, action, accent }) => {
  const style = `flex items-end justify-between gap-4 rounded-3xl border p-7 ${accent ? "border-primary bg-primary text-paper" : "panel"}`;
  const content = (
    <>
      <div>
        <div className='font-serif text-6xl leading-none'>{value}</div>
        <div className={`mt-2 ${accent ? "text-soft" : "text-body"}`}>{label}</div>
      </div>
      {action && <span className={`text-sm font-medium ${accent ? "" : "text-primary"}`}>{action} →</span>}
    </>
  );
  return to ? <Link to={to} className={style}>{content}</Link> : <div className={style}>{content}</div>;
};

export default Stat;
