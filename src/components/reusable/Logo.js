import React from "react";
import { Link } from "react-router-dom";

const Logo = ({ light }) => (
  <Link to='/' className={`font-serif text-3xl ${light ? "text-paper" : "text-ink"}`}>
    JobBox<span className={light ? "text-primary-light" : "text-primary"}>.</span>
  </Link>
);

export default Logo;
