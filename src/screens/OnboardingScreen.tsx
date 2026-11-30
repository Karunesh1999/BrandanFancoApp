import React from 'react';

interface OnboardingScreenProps {
  onGetStarted: () => void;
  onExplorePortfolio?: () => void;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  onGetStarted,
}) => {
  return (
    <div className="relative w-full h-[100dvh] max-h-[100dvh] flex-1 flex flex-col justify-end px-2 pb-4 select-none overflow-hidden overscroll-none touch-none bg-stone-900">
      {/* Fullscreen 4K Architectural Image */}
      <img
        src="/images/projects/rmp-hq/image_1.jpg"
        alt="Brandon Francom Architecture"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* Subtle bottom gradient overlay for button contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

      {/* Single Get Started Button located on the full-screen image */}
      <div className="relative z-10 w-full pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <button
          onClick={onGetStarted}
          className="w-full py-4 px-6 rounded-2xl bg-[#E58B1E] hover:bg-[#D97706] text-white font-semibold text-base shadow-lg shadow-black/40 active:scale-[0.98] transition-all text-center tracking-wide pointer-events-auto"
        >
          Get Started
        </button>
      </div>
    </div>
  );
};
