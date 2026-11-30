import React, { useEffect, useState } from 'react';

interface SplashScreenProps {
  onNext: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onNext }) => {
  const [progress, setProgress] = useState(25);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onNext, 400);
          return 100;
        }
        return prev + 15;
      });
    }, 280);

    return () => clearInterval(timer);
  }, [onNext]);

  return (
    <div
      onClick={onNext}
      className="relative flex-1 h-[100dvh] max-h-[100dvh] flex flex-col justify-between items-center px-2 py-6 sm:py-8 bg-[#FAF7F2] cursor-pointer select-none overflow-hidden overscroll-none touch-none"
    >
      {/* Background architectural watermark */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#C2671A_1px,transparent_1px)] [background-size:16px_16px]" />

      {/* Top subtle bar */}
      <div className="w-16 h-1 bg-[#E2D8C9] rounded-full mt-6" />

      {/* Center Brand Identity */}
      <div className="flex flex-col items-center text-center my-auto z-10 max-w-xs animate-fade-in">
        {/* Monogram Badge */}
        <div className="w-16 h-16 rounded-full bg-white shadow-md shadow-stone-900/5 border border-[#EBE4D8] flex items-center justify-center mb-6">
          <span className="font-serif text-2xl font-semibold text-[#24211E] tracking-tight">
            BF
          </span>
        </div>

        {/* Studio Name */}
        <h1 className="font-serif text-3xl font-bold text-[#24211E] leading-tight mb-4">
          Brandon Francom,
          <br />
          Architect
        </h1>

        {/* Divider line */}
        <div className="w-12 h-0.5 bg-[#D4A373] my-1" />

        {/* Studio Tagline */}
        <p className="text-sm font-medium text-stone-600 mt-3 tracking-wide">
          Architecture with a Story.
        </p>
      </div>

      {/* Bottom Progress State */}
      <div className="w-full max-w-[240px] mb-8 z-10 flex flex-col items-center">
        {/* Progress Bar */}
        <div className="w-full h-1 bg-[#E8E0D2] rounded-full overflow-hidden mb-3">
          <div
            className="h-full bg-[#E58B1E] transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-[11px] font-semibold tracking-widest text-stone-500 uppercase">
          Entering Studio
        </span>
      </div>
    </div>
  );
};
