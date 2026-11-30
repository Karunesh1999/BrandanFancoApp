import React from 'react';
import { ExternalLink, ChevronRight } from 'lucide-react';
import { ARCHITECT } from '../data/architect';

interface ProfileScreenProps {
  onFullBio: () => void;
  onContactInfo: () => void;
  onSelectProject: (id: string) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  onFullBio,
  onContactInfo,
  onSelectProject,
}) => {
  return (
    <div className="flex-1 pb-24 space-y-5">
      {/* Top Header */}
      <div className="px-2 pt-3 pb-2.5 flex items-center justify-between border-b border-[#E8DFD3]">
        <h1 className="font-serif text-lg font-bold text-[#24211E] tracking-tight">
          Profile
        </h1>
        <button
          onClick={onFullBio}
          className="px-3 py-1 rounded-full bg-white hover:bg-[#F5EFE6] text-xs font-semibold text-[#C2671A] border border-[#ECE4D8] shadow-2xs transition-all flex items-center gap-1 active:scale-95"
        >
          <span>Full Bio</span>
          <ChevronRight className="w-3.5 h-3.5 text-[#C2671A]" />
        </button>
      </div>

      {/* Architect Profile Summary Card */}
      <div className="px-2">
        <div className="bg-white rounded-3xl p-4 border border-[#ECE4D8] shadow-xs flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl overflow-hidden bg-stone-200 flex-shrink-0">
            <img
              src={ARCHITECT.portrait}
              alt={ARCHITECT.name}
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div>
            <h2 className="font-serif text-base font-bold text-[#24211E]">
              {ARCHITECT.title}
            </h2>
            <p className="text-xs text-stone-500 font-medium">
              {ARCHITECT.license}
            </p>
            <p className="text-xs text-[#A15816] font-medium mt-0.5">
              {ARCHITECT.tagline}
            </p>
          </div>
        </div>
      </div>

      {/* Design Philosophy */}
      <div className="px-2">
        <h3 className="font-serif text-base font-bold text-[#24211E] mb-1.5">
          Design Philosophy
        </h3>
        <p className="text-xs text-stone-600 leading-relaxed">
          {ARCHITECT.philosophy}
        </p>
      </div>

      {/* Core Expertise Tags */}
      <div className="px-2">
        <h3 className="font-serif text-base font-bold text-[#24211E] mb-2">
          Core Expertise
        </h3>
        <div className="flex flex-wrap gap-2">
          {ARCHITECT.coreExpertise.map((item, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-white text-stone-700 text-xs font-medium rounded-full border border-[#ECE4D8] shadow-2xs"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Selected Works */}
      <div className="px-2">
        <h3 className="font-serif text-base font-bold text-[#24211E] mb-2.5">
          Selected Works
        </h3>
        <div className="space-y-2">
          <div
            onClick={() => onSelectProject('rmp-hq')}
            className="bg-white p-3 rounded-2xl border border-[#ECE4D8] flex items-center justify-between cursor-pointer hover:border-[#D8CEBE] shadow-xs"
          >
            <div>
              <h4 className="font-serif text-xs font-bold text-stone-800">
                Rocky Mountain Power HQ
              </h4>
              <p className="text-[10px] text-stone-500">
                Salt Lake City, UT · 200,000 GSF
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-stone-400" />
          </div>

          <div
            onClick={() => onSelectProject('hotel-clare')}
            className="bg-white p-3 rounded-2xl border border-[#ECE4D8] flex items-center justify-between cursor-pointer hover:border-[#D8CEBE] shadow-xs"
          >
            <div>
              <h4 className="font-serif text-xs font-bold text-stone-800">
                Hotel Clare
              </h4>
              <p className="text-[10px] text-stone-500">
                Seattle, WA · 17 Stories
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-stone-400" />
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-2 space-y-2.5 pt-2">
        <button
          onClick={onContactInfo}
          className="w-full py-3.5 px-6 rounded-2xl bg-[#E58B1E] hover:bg-[#D97706] text-white font-medium text-sm shadow-md shadow-amber-900/15 active:scale-[0.98] transition-all text-center"
        >
          Contact Information
        </button>

        <a
          href={ARCHITECT.contact.linkedInUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3.5 px-6 rounded-2xl bg-white hover:bg-stone-50 text-stone-800 font-medium text-sm border border-[#ECE4D8] shadow-xs flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
        >
          <span>View LinkedIn Profile</span>
          <ExternalLink className="w-4 h-4 text-stone-500" />
        </a>
      </div>
    </div>
  );
};
