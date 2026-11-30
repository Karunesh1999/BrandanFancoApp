import React, { useState } from 'react';
import { Check, AlertCircle } from 'lucide-react';
import { ARCHITECT } from '../data/architect';

interface InquirySuccessScreenProps {
  onBackHome: () => void;
  onExploreProjects: () => void;
  onRetry?: () => void;
}

export const InquirySuccessScreen: React.FC<InquirySuccessScreenProps> = ({
  onBackHome,
  onExploreProjects,
  onRetry,
}) => {
  const [viewState, setViewState] = useState<'success' | 'error'>('success');

  return (
    <div className="flex-1 h-full min-h-full flex flex-col justify-between px-2 py-5 sm:py-6 bg-[#FAF7F2]">
      {/* State Switcher Toggle */}
      <div className="flex justify-center pt-2">
        <div className="bg-[#EBE2D5] p-1 rounded-full flex items-center shadow-inner">
          <button
            onClick={() => setViewState('success')}
            className={`px-3.5 py-1 text-[11px] font-semibold rounded-full transition-all ${
              viewState === 'success'
                ? 'bg-white text-stone-900 shadow-xs'
                : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            Success State
          </button>
          <button
            onClick={() => setViewState('error')}
            className={`px-3.5 py-1 text-[11px] font-semibold rounded-full transition-all ${
              viewState === 'error'
                ? 'bg-white text-stone-900 shadow-xs'
                : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            Error State
          </button>
        </div>
      </div>

      {/* Main Status Display */}
      <div className="my-auto flex flex-col items-center text-center px-4 max-w-xs mx-auto animate-fade-in">
        {viewState === 'success' ? (
          <>
            {/* Green Success Check Icon */}
            <div className="w-20 h-20 rounded-full bg-[#E5F4EC] border-4 border-white shadow-sm flex items-center justify-center text-[#2D8A58] mb-6">
              <Check className="w-9 h-9 stroke-[2.5]" />
            </div>

            <h1 className="font-serif text-3xl font-bold text-[#24211E] mb-3">
              Thank You!
            </h1>
            <p className="text-stone-600 text-xs leading-relaxed max-w-xs">
              Your project inquiry has been submitted successfully. Brandon will review your vision and follow up shortly.
            </p>
          </>
        ) : (
          <>
            {/* Red/Amber Error Icon */}
            <div className="w-20 h-20 rounded-full bg-amber-50 border-4 border-white shadow-sm flex items-center justify-center text-amber-600 mb-6">
              <AlertCircle className="w-9 h-9 stroke-[2.5]" />
            </div>

            <h1 className="font-serif text-3xl font-bold text-[#24211E] mb-3">
              Notice
            </h1>
            <p className="text-stone-600 text-xs leading-relaxed max-w-xs">
              We encountered a transmission hiccup with the inquiry form. Please verify your connection or email Brandon directly.
            </p>
          </>
        )}
      </div>

      {/* Action Buttons & Footer */}
      <div className="space-y-3 pb-4">
        {viewState === 'success' ? (
          <>
            <button
              onClick={onBackHome}
              className="w-full py-3.5 px-6 rounded-2xl bg-[#E58B1E] hover:bg-[#D97706] text-white font-medium text-sm shadow-md shadow-amber-900/15 active:scale-[0.98] transition-all text-center"
            >
              Back to Home
            </button>
            <button
              onClick={onExploreProjects}
              className="w-full py-3.5 px-6 rounded-2xl bg-white hover:bg-stone-50 text-stone-800 font-medium text-sm border border-[#ECE4D8] shadow-xs active:scale-[0.98] transition-all text-center"
            >
              Explore Projects
            </button>
          </>
        ) : (
          <>
            <button
              onClick={onRetry || onBackHome}
              className="w-full py-3.5 px-6 rounded-2xl bg-[#E58B1E] hover:bg-[#D97706] text-white font-medium text-sm shadow-md shadow-amber-900/15 active:scale-[0.98] transition-all text-center"
            >
              Try Again
            </button>
            <button
              onClick={onBackHome}
              className="w-full py-3.5 px-6 rounded-2xl bg-white hover:bg-stone-50 text-stone-800 font-medium text-sm border border-[#ECE4D8] shadow-xs active:scale-[0.98] transition-all text-center"
            >
              Return Home
            </button>
          </>
        )}

        <p className="text-center text-[11px] font-serif text-stone-400 pt-2 tracking-wide">
          {ARCHITECT.title}
        </p>
      </div>
    </div>
  );
};
