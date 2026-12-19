import React, { useLayoutEffect, useRef } from "react";
import hero1 from "../../assets/hero-01.jpg";
import hero2 from "../../assets/hero-02.jpg";
import hero3 from "../../assets/hero-03.jpg";
import { BiSearchAlt } from "react-icons/bi";
import Badge from "../../components/reusable/Badge";
import { gsap } from "gsap";
import { useNavigate } from "react-router-dom";
import { useGetJobQuery } from "../../features/job/jobApi";

const Landing = () => {
  const keywords = ["React", "Node.js", "Developer", "Designer", "QA", "Remote"];

  const navigate = useNavigate();
  const jobs = useGetJobQuery().data?.data || [];
  const stats = [
    { value: jobs.length, label: "Open positions" },
    { value: new Set(jobs.map((job) => job.companyName)).size, label: "Companies hiring" },
    { value: jobs.filter((job) => /remote/i.test(job.location)).length, label: "Remote positions" },
  ];
  const search = (term) => navigate(`/jobs?q=${encodeURIComponent(term.trim())}`);

  const el = useRef();
  const tl = useRef();
  const tl2 = useRef();

  useLayoutEffect(() => {
    let cards = gsap.utils.toArray(".statCard");

    let ctx = gsap.context(() => {
      tl.current = gsap
        .timeline({ repeat: -1 })
        .to("#hero1", { opacity: 1, duration: 2 })
        .to("#hero1", { opacity: 0, display: "none", duration: 2, delay: 1 })
        .to("#hero2", { opacity: 1, duration: 2 })
        .to("#hero2", { opacity: 0, display: "none", duration: 2, delay: 1 })
        .to("#hero3", { opacity: 1, duration: 2 })
        .to("#hero3", { opacity: 0, display: "none", duration: 2, delay: 1 });

      tl2.current = gsap
        .timeline()
        .from("#hero-title", { delay: 0.2, y: 50, opacity: 0, duration: 0.3 })
        .from("#hero-subtitle", { y: 50, opacity: 0, duration: 0.3 })
        .from("#search-container", { y: 50, opacity: 0, duration: 0.3 })
        .from("#search-button", {
          x: -100,
          opacity: 0,
          duration: 0.5,
          ease: "power2",
        })
        .from(".badge-container", { opacity: 0 })
        .from(".badge", { opacity: 0, y: 50, stagger: 0.1 });
    }, el);

    const movement = (e) => {
      cards.forEach((card, index) => {
        const depth = 90;
        const moveX = (e.pageX - window.innerWidth / 2) / depth;
        const moveY = (e.pageY - window.innerHeight / 2) / depth;
        index++;
        gsap.to(card, {
          x: moveX * index,
          y: moveY * index,
        });
      });
    };

    document.addEventListener("mousemove", movement);

    return () => {
      ctx.revert();

      document.removeEventListener("mousemove", movement);
    };
  }, []);

  return (
    <div ref={el} className='min-h-screen pt-14 md:pt-0 md:h-screen'>
      <div className='hidden md:block w-full max-w-2xl h-[80vh] rounded-b-full absolute top-0 left-1/2 -translate-x-1/2 overflow-hidden z-0'>
        <img
          id='hero1'
          src={hero1}
          alt=''
          className='object-cover h-full w-full opacity-0'
        />
        <img
          id='hero2'
          src={hero2}
          alt=''
          className='object-cover h-full w-full opacity-0'
        />
        <img
          id='hero3'
          src={hero3}
          alt=''
          className='object-cover h-full w-full opacity-0'
        />
      </div>
      <div className='h-full w-full flex items-center z-10 relative'>
        <div className='flex w-full'>
          <div className='w-full md:w-1/2 flex flex-col items-start'>
            <h1 id='hero-title' className='heroElement font-bold text-4xl md:text-5xl'>
              Find the perfect <br /> job for you
            </h1>
            <p id='hero-subtitle' className='mt-5 text-lg'>
              Search open positions and apply in a few clicks
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                search(e.target.search.value);
              }}
              id='search-container'
              className='bg-white rounded-full p-3 flex w-full max-w-xl overflow-hidden mt-5  shadow-lg'
            >
              <input
                className='min-w-0 flex-auto text-lg p-2 border-none outline-none focus:ring-0'
                type='text'
                name='search'
                id='search'
                placeholder='Job title or Keyword'
              />
              <button
                type='submit'
                aria-label='Search'
                id='search-button'
                className='shrink-0 p-2 rounded-full bg-primary h-14 w-14 grid place-items-center'
              >
                <BiSearchAlt size='23' color='white' />
              </button>
            </form>
            <div className='mt-16'>
              <h2 className='badge-container'>Popular Search</h2>
              <div className='mt-3 max-w-xl flex flex-wrap  gap-3'>
                {keywords.map((item) => (
                  <button key={item} type='button' onClick={() => search(item)}>
                    <Badge className='badge'>{item}</Badge>
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className='hidden md:flex flex-1 flex-col justify-between gap-5'>
            {stats.map(({ value, label }, index) => (
              <div
                key={label}
                className={`statCard w-fit rounded-3xl shadow-2xl p-7 bg-white relative ${["left-[60%]", "left-[40%]", "left-[20%]"][index]}`}
              >
                <span className='text-2xl font-bold'>{value}</span>
                <p className='font-light text-gray-500'>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
