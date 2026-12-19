// File: /src/sections/Hero.tsx
import React, { useEffect, useState } from 'react';
import { slides } from '../constants';
import { useLocation, useNavigate } from 'react-router-dom';

const Hero: React.FC = () => {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, []);

  const handleLearnMore = () => {
    if (location.pathname !== '/') {
      navigate('/#services');
    } else {
      const element = document.getElementById('services');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <section className="relative !mt-[var(--header-height,81px)] h-[calc(100vh-var(--header-height,81px))] overflow-hidden text-white">
      {slides.map((s, i) => (
        <div
          key={s.id}
          className={`absolute inset-0 flex flex-col bg-[#111827] transition-opacity duration-1000 text-white md:flex-row ${i === index ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
        >
          <div
            className="h-[45%] w-full md:h-full md:w-[90%]"
          >
            <img
              src={s.image}
              alt=""
              className="h-full w-full object-contain object-left"
              style={{
                filter:
                  i === index
                    ? 'grayscale(10%) brightness(80%)'
                    : 'grayscale(30%) brightness(60%)',
              }}
            />
          </div>

          <div
            className="flex h-[55%] w-full items-center justify-center px-4 md:h-full md:w-[30%] md:px-0"
          >
            <div className="flex w-full max-w-xl flex-col gap-3 text-center md:gap-4 md:text-left">
              <p className="text-lg font-medium tracking-widest text-amber-400 md:text-xl">
                {s.titleLine1}
              </p>
              <h1 className="whitespace-pre-wrap text-2xl font-extrabold leading-tight text-white md:text-4xl lg:text-5xl">
                {s.title}
              </h1>
              <p className="mx-auto max-w-lg text-sm text-gray-200 md:mx-0 md:text-base">
                {s.description}
              </p>
              <div className="mt-4 flex flex-col items-center gap-4 md:mt-6 md:flex-row md:items-center md:justify-start">
                <button
                  className="!cursor-pointer rounded-md bg-amber-600 !px-5 !py-2 text-sm font-semibold uppercase text-white hover:bg-white hover:text-black md:!px-6 md:!py-3 md:text-base"
                  onClick={handleLearnMore}
                >
                  {s.cta}
                </button>
                <span className="text-sm uppercase tracking-wider text-white md:text-base">
                  {s.phone}
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Dots indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex items-center gap-2 md:gap-3 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-6 h-1 md:w-8 md:h-2 rounded-full ${i === index ? 'bg-amber-600' : 'bg-white/60'}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
