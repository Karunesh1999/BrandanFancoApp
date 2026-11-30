import React from 'react';

interface OnboardingScreenProps {
  onGetStarted: () => void;
  onExplorePortfolio?: () => void;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  onGetStarted,
}) => {
  return (
    <div className="relative w-full h-full flex-1 flex flex-col justify-end p-2 select-none overflow-hidden bg-stone-900 min-h-full">
      {/* Fullscreen 4K Architectural Image */}
      <img
        src="/images/projects/rmp-hq/image_1.jpg"
        alt="Brandon Francom Architecture"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Subtle bottom gradient overlay for button contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />

      {/* Single Get Started Button located on the full-screen image */}
      <div className="relative z-10 w-full pb-3 sm:pb-4">
        <button
          onClick={onGetStarted}
          className="w-full py-4 px-6 rounded-2xl bg-[#E58B1E] hover:bg-[#D97706] text-white font-semibold text-base shadow-lg shadow-black/30 active:scale-[0.98] transition-all text-center tracking-wide"
        >
          Get Started
        </button>
      </div>
    </div>
  );
};
