import React from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { ARCHITECT } from '../data/architect';

interface AboutArchitectScreenProps {
  onBack: () => void;
  onConnect: () => void;
  onSelectProject: (id: string) => void;
}

export const AboutArchitectScreen: React.FC<AboutArchitectScreenProps> = ({
  onBack,
  onConnect,
  onSelectProject,
}) => {
  return (
    <div className="flex-1 pb-10 space-y-5">
      {/* Top Header */}
      <div className="px-2 pt-3.5 flex items-center gap-3">
        <button
          onClick={onBack}
          className="w-9 h-9 rounded-full bg-white border border-[#ECE4D8] shadow-xs flex items-center justify-center text-stone-700 hover:bg-stone-50"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <h1 className="font-serif text-xl font-bold text-[#24211E]">
          About Brandon Francom
        </h1>
      </div>

      {/* Hero Portrait Card */}
      <div className="px-2">
        <div className="bg-white rounded-3xl overflow-hidden border border-[#ECE4D8] shadow-sm">
          <div className="w-full aspect-square max-h-[360px] overflow-hidden bg-stone-100">
            <img
              src={ARCHITECT.portrait}
              alt={ARCHITECT.name}
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="p-4">
            <span className="text-[10px] font-bold tracking-widest uppercase text-stone-400">
              Licensed Architect · {ARCHITECT.licenseShort}
            </span>
            <h2 className="font-serif text-lg font-bold text-[#24211E] mt-1">
              {ARCHITECT.tagline}
            </h2>
            <p className="text-xs text-stone-600 mt-0.5">
              {ARCHITECT.subtagline}
            </p>
          </div>
        </div>
      </div>

      {/* Professional Introduction */}
      <div className="px-2">
        <h3 className="font-serif text-base font-bold text-[#24211E] mb-1.5">
          Professional Introduction
        </h3>
        <p className="text-xs text-stone-600 leading-relaxed">
          {ARCHITECT.introduction}
        </p>
      </div>

      {/* Project Experience & Role Badges */}
      <div className="px-2">
        <h3 className="font-serif text-base font-bold text-[#24211E] mb-1.5">
          Project Experience
        </h3>
        <p className="text-xs text-stone-600 leading-relaxed mb-3">
          {ARCHITECT.projectExperience}
        </p>
        <div className="flex flex-wrap gap-2">
          {ARCHITECT.roles.map((role, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-[#F5EFE6] text-stone-700 text-[11px] font-medium rounded-full border border-[#E8DFD1]"
            >
              {role}
            </span>
          ))}
        </div>
      </div>

      {/* Professional Expertise Card */}
      <div className="px-2">
        <div className="bg-white rounded-2xl p-4 border border-[#ECE4D8] shadow-xs">
          <h3 className="font-serif text-sm font-bold text-[#24211E] mb-1.5">
            Professional Expertise
          </h3>
          <p className="text-xs text-stone-600 leading-relaxed">
            {ARCHITECT.technicalSkills}
          </p>
        </div>
      </div>

      {/* Selected Projects Quick Links */}
      <div className="px-2">
        <h3 className="font-serif text-base font-bold text-[#24211E] mb-2.5">
          Selected Projects
        </h3>
        <div className="space-y-2">
          <button
            onClick={() => onSelectProject('rmp-hq')}
            className="w-full bg-white p-3 rounded-2xl border border-[#ECE4D8] flex items-center justify-between text-xs font-semibold text-stone-800 hover:border-[#D8CEBE] shadow-xs"
          >
            <span>Rocky Mountain Power Headquarters</span>
            <ChevronRight className="w-4 h-4 text-stone-400" />
          </button>
          <button
            onClick={() => onSelectProject('power-district-masterplan')}
            className="w-full bg-white p-3 rounded-2xl border border-[#ECE4D8] flex items-center justify-between text-xs font-semibold text-stone-800 hover:border-[#D8CEBE] shadow-xs"
          >
            <span>Power District Masterplan</span>
            <ChevronRight className="w-4 h-4 text-stone-400" />
          </button>
          <button
            onClick={() => onSelectProject('hotel-clare')}
            className="w-full bg-white p-3 rounded-2xl border border-[#ECE4D8] flex items-center justify-between text-xs font-semibold text-stone-800 hover:border-[#D8CEBE] shadow-xs"
          >
            <span>Hotel Clare</span>
            <ChevronRight className="w-4 h-4 text-stone-400" />
          </button>
        </div>
      </div>

      {/* CTA Button */}
      <div className="px-2 pt-2">
        <button
          onClick={onConnect}
          className="w-full py-3.5 px-6 rounded-2xl bg-[#E58B1E] hover:bg-[#D97706] text-white font-medium text-sm shadow-md shadow-amber-900/15 active:scale-[0.98] transition-all text-center"
        >
          Connect with Brandon
        </button>
      </div>
    </div>
  );
};
