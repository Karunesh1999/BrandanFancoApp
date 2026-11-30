import React, { useState } from 'react';

interface OnboardingScreenProps {
  onGetStarted: () => void;
  onExplorePortfolio: () => void;
}

const SLIDES = [
  {
    image: '/images/rocky-mountain-power.jpg',
    title: 'Architecture with a Story',
    description:
      'Explore architectural projects shaped by creativity, context, and enduring value.',
  },
  {
    image: '/images/power-district.jpg',
    title: 'Sense of Place & Community',
    description:
      'Masterplanning that connects urban landscapes, riverfront promenades, and civic life.',
  },
  {
    image: '/images/hotel-clare.jpg',
    title: 'Enduring Craft & Detailing',
    description:
      'High-rise residential and boutique hospitality built with rich materiality.',
  },
];

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  onGetStarted,
  onExplorePortfolio,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const slide = SLIDES[currentSlide];

  return (
    <div className="flex-1 h-full min-h-full flex flex-col justify-between p-5 sm:p-6 bg-[#FAF7F2]">
      {/* Top Header */}
      <div className="text-center pt-1 pb-2">
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#24211E] tracking-tight">
          Brandon Francom
        </h2>
      </div>

      {/* Hero Showcase Image */}
      <div
        onClick={nextSlide}
        className="w-full max-h-[42vh] h-64 sm:h-72 rounded-3xl overflow-hidden shadow-lg shadow-stone-900/10 border border-[#E9E1D4] relative cursor-pointer group my-auto"
      >
        <img
          src={slide.image}
          alt={slide.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      {/* Content & Carousel Indicators */}
      <div className="text-center px-2 py-4">
        <h1 className="font-serif text-2xl font-bold text-[#24211E] mb-2 leading-tight">
          {slide.title}
        </h1>
        <p className="text-stone-600 text-sm leading-relaxed max-w-xs mx-auto">
          {slide.description}
        </p>

        {/* Carousel Dots */}
        <div className="flex items-center justify-center gap-1.5 mt-5">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 transition-all duration-300 rounded-full ${
                currentSlide === idx ? 'w-5 bg-[#E58B1E]' : 'w-1.5 bg-[#D8CEBF]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3 pb-2">
        <button
          onClick={onGetStarted}
          className="w-full py-3.5 px-6 rounded-2xl bg-[#E58B1E] hover:bg-[#D97706] text-white font-medium text-sm shadow-md shadow-amber-900/15 active:scale-[0.98] transition-all text-center"
        >
          Get Started
        </button>

        <button
          onClick={onExplorePortfolio}
          className="w-full py-3.5 px-6 rounded-2xl bg-[#1C1917] hover:bg-black text-stone-100 font-medium text-sm shadow-md shadow-stone-950/20 active:scale-[0.98] transition-all text-center"
        >
          Explore Portfolio
        </button>
      </div>
    </div>
  );
};
