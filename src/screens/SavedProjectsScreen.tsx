import React from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import { Project } from '../types';

interface SavedProjectsScreenProps {
  projects: Project[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelectProject: (id: string) => void;
  onExplore: () => void;
}

export const SavedProjectsScreen: React.FC<SavedProjectsScreenProps> = ({
  projects,
  savedIds,
  onToggleSave,
  onSelectProject,
  onExplore,
}) => {
  const savedProjects = projects.filter((p) => savedIds.includes(p.id));

  return (
    <div className="flex-1 pb-24 space-y-4">
      {/* Top Header */}
      <div className="px-2 pt-3.5">
        <h1 className="font-serif text-2xl font-bold text-[#24211E]">
          Saved Projects
        </h1>
        <p className="text-xs text-stone-500 mt-0.5">
          {savedProjects.length}{' '}
          {savedProjects.length === 1
            ? 'saved architectural work'
            : 'saved architectural works'}
        </p>
      </div>

      {/* Saved Projects List */}
      <div className="px-2 space-y-3">
        {savedProjects.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-3xl overflow-hidden border border-[#ECE4D8] shadow-xs group"
          >
            {/* Card Image */}
            <div className="relative h-44 overflow-hidden bg-stone-100">
              <img
                src={p.coverImage}
                alt={p.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <button
                onClick={() => onToggleSave(p.id)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 backdrop-blur-sm shadow flex items-center justify-center hover:scale-110 transition-transform"
              >
                <Heart className="w-4 h-4 fill-[#E58B1E] text-[#E58B1E]" />
              </button>
            </div>

            {/* Card Meta */}
            <div className="p-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-stone-400">
                  {p.category}
                </span>
                <h3 className="font-serif text-base font-bold text-[#24211E] mt-0.5 leading-snug">
                  {p.title}
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">{p.location}</p>
              </div>

              {/* View Button */}
              <button
                onClick={() => onSelectProject(p.id)}
                className="px-4 py-1.5 rounded-full bg-[#F5EFE6] hover:bg-[#EAE1D3] text-stone-800 text-xs font-semibold transition-colors flex-shrink-0"
              >
                View
              </button>
            </div>
          </div>
        ))}

        {savedProjects.length === 0 && (
          <div className="py-16 text-center px-6">
            <div className="w-12 h-12 rounded-full bg-[#F5EFE6] flex items-center justify-center mx-auto mb-3 text-stone-400">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-base font-bold text-stone-800">
              No saved projects yet
            </h3>
            <p className="text-xs text-stone-500 mt-1 max-w-xs mx-auto">
              Tap the heart icon on any architectural design to save it for quick reference and inquiry.
            </p>
            <button
              onClick={onExplore}
              className="mt-4 px-5 py-2.5 rounded-2xl bg-[#E58B1E] text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
