import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { Project } from '../types';

interface ProjectGalleryScreenProps {
  project: Project;
  initialIndex?: number;
  onClose: () => void;
}

export const ProjectGalleryScreen: React.FC<ProjectGalleryScreenProps> = ({
  project,
  initialIndex = 0,
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isZoomed, setIsZoomed] = useState(false);

  const images = project.gallery;
  const currentImg = images[currentIndex] || images[0];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
    setIsZoomed(false);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
    setIsZoomed(false);
  };

  return (
    <div className="h-[100dvh] max-h-[100dvh] w-full flex-1 flex flex-col justify-between px-2 py-4 sm:py-5 bg-[#1E1C1A] text-stone-100 select-none relative z-50 overflow-hidden overscroll-none">
      {/* Top Header */}
      <div className="flex items-center justify-between flex-shrink-0 pt-1 pb-2">
        <div>
          <span className="text-[10px] font-bold tracking-widest text-[#E58B1E] uppercase">
            {currentIndex + 1} OF {images.length}
          </span>
          <h1 className="font-serif text-base sm:text-lg font-bold text-white tracking-wide mt-0.5 truncate max-w-[240px]">
            {project.title}
          </h1>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-stone-800/90 hover:bg-stone-700 flex items-center justify-center text-stone-300 hover:text-white transition-colors flex-shrink-0"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>

      {/* Main Image Display */}
      <div className="flex-1 min-h-0 flex flex-col items-center justify-center my-auto py-1">
        <div
          onClick={() => setIsZoomed(!isZoomed)}
          className="relative max-h-[50vh] rounded-2xl overflow-hidden border border-stone-800 shadow-2xl cursor-pointer group flex items-center justify-center bg-black/40"
        >
          <img
            src={currentImg.url}
            alt={currentImg.caption}
            className={`max-h-[46vh] w-auto max-w-full object-contain transition-transform duration-300 ${
              isZoomed ? 'scale-125' : 'scale-100'
            }`}
          />
          <div className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white/90 shadow">
            <ZoomIn className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Caption */}
        <p className="text-center text-xs text-stone-300 mt-2.5 px-2 font-medium leading-relaxed max-w-sm line-clamp-2">
          {currentImg.caption}
        </p>
      </div>

      {/* Bottom Controls */}
      <div className="flex items-center justify-between flex-shrink-0 pt-2 pb-1">
        {/* Previous */}
        <button
          onClick={handlePrev}
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-200 flex items-center justify-center active:scale-95 transition-all"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Dots */}
        <div className="flex items-center gap-1.5">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setCurrentIndex(idx);
                setIsZoomed(false);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                currentIndex === idx
                  ? 'w-6 bg-[#E58B1E]'
                  : 'w-1.5 bg-stone-700 hover:bg-stone-500'
              }`}
            />
          ))}
        </div>

        {/* Next */}
        <button
          onClick={handleNext}
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-200 flex items-center justify-center active:scale-95 transition-all"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>
    </div>
  );
};
