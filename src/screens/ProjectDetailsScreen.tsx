import React from 'react';
import { ArrowLeft, Heart, Image as ImageIcon, MapPin, ChevronRight } from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailsScreenProps {
  project: Project;
  allProjects: Project[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onBack: () => void;
  onOpenGallery: (index?: number) => void;
  onSelectProject: (id: string) => void;
  onStartInquiry: (projectName: string) => void;
}

export const ProjectDetailsScreen: React.FC<ProjectDetailsScreenProps> = ({
  project,
  allProjects,
  savedIds,
  onToggleSave,
  onBack,
  onOpenGallery,
  onSelectProject,
  onStartInquiry,
}) => {
  const isSaved = savedIds.includes(project.id);
  const relatedProjects = allProjects.filter((p) =>
    project.relatedProjectIds.includes(p.id)
  );

  return (
    <div className="flex-1 pb-24 relative">
      {/* Hero Image with Floating Controls */}
      <div className="relative h-72 w-full overflow-hidden bg-stone-900">
        <img
          src={project.heroImage}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

        {/* Back Button */}
        <button
          onClick={onBack}
          className="absolute top-4 left-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md shadow-md flex items-center justify-center text-stone-800 hover:bg-white active:scale-95 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        {/* Favorite Button */}
        <button
          onClick={() => onToggleSave(project.id)}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md shadow-md flex items-center justify-center hover:bg-white active:scale-95 transition-all"
        >
          <Heart
            className={`w-4 h-4 ${
              isSaved ? 'fill-[#E58B1E] text-[#E58B1E]' : 'text-stone-700'
            }`}
          />
        </button>

        {/* Gallery Badge */}
        <button
          onClick={() => onOpenGallery(0)}
          className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md text-stone-900 text-xs font-semibold px-3 py-1.5 rounded-full shadow flex items-center gap-1.5 hover:bg-white transition-colors"
        >
          <ImageIcon className="w-3.5 h-3.5 text-[#E58B1E]" />
          <span>Gallery ({project.gallery.length})</span>
        </button>
      </div>

      {/* Main Content Body */}
      <div className="px-2 pt-3.5 space-y-4">
        {/* Title & Location */}
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-stone-500">
            {project.category}
          </span>
          <h1 className="font-serif text-2xl font-bold text-[#24211E] mt-1 leading-tight">
            {project.title}
          </h1>
          <div className="flex items-center gap-1 text-xs text-stone-500 mt-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#E58B1E] flex-shrink-0" />
            <span>{project.location}</span>
          </div>
        </div>

        {/* Architectural Specs 2x2 Grid Card */}
        <div className="bg-white rounded-2xl p-4 border border-[#ECE4D8] shadow-xs grid grid-cols-2 gap-4">
          <div>
            <span className="text-[10px] uppercase font-semibold text-stone-400 tracking-wider">
              Project Size
            </span>
            <p className="font-serif text-sm font-bold text-stone-800 mt-0.5">
              {project.specs.size}
            </p>
          </div>
          <div>
            <span className="text-[10px] uppercase font-semibold text-stone-400 tracking-wider">
              Building Height
            </span>
            <p className="font-serif text-sm font-bold text-stone-800 mt-0.5">
              {project.specs.height}
            </p>
          </div>
          <div>
            <span className="text-[10px] uppercase font-semibold text-stone-400 tracking-wider">
              Design Narrative
            </span>
            <p className="text-xs font-semibold text-[#A15816] mt-0.5">
              {project.specs.narrative}
            </p>
          </div>
          <div>
            <span className="text-[10px] uppercase font-semibold text-stone-400 tracking-wider">
              Sustainability
            </span>
            <p className="text-xs font-semibold text-stone-700 mt-0.5">
              {project.specs.sustainability}
            </p>
          </div>
        </div>

        {/* Design Concept */}
        <div>
          <h2 className="font-serif text-lg font-bold text-[#24211E] mb-2">
            Design Concept
          </h2>
          <p className="text-xs text-stone-600 leading-relaxed">
            {project.conceptDescription}
          </p>
        </div>

        {/* Project Gallery Preview */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="font-serif text-lg font-bold text-[#24211E]">
              Project Gallery
            </h2>
            <button
              onClick={() => onOpenGallery(0)}
              className="text-xs text-[#C2671A] font-semibold hover:underline"
            >
              Full Screen
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {project.gallery.slice(0, 2).map((item, idx) => (
              <div
                key={idx}
                onClick={() => onOpenGallery(idx)}
                className="h-28 rounded-xl overflow-hidden border border-[#ECE4D8] cursor-pointer group relative"
              >
                <img
                  src={item.url}
                  alt={item.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <div>
            <h2 className="font-serif text-lg font-bold text-[#24211E] mb-2.5">
              Related Projects
            </h2>
            <div className="space-y-2">
              {relatedProjects.map((rp) => (
                <div
                  key={rp.id}
                  onClick={() => onSelectProject(rp.id)}
                  className="bg-white p-3 rounded-2xl border border-[#ECE4D8] flex items-center justify-between cursor-pointer hover:border-[#D8CEBE] shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={rp.coverImage}
                      alt={rp.title}
                      className="w-12 h-12 rounded-xl object-cover"
                    />
                    <div>
                      <span className="text-[9px] uppercase font-bold text-stone-400">
                        {rp.category}
                      </span>
                      <h4 className="font-serif text-xs font-bold text-stone-800 line-clamp-1">
                        {rp.title}
                      </h4>
                      <p className="text-[10px] text-stone-500">
                        {rp.location}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-stone-400" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sticky Bottom Inquiry CTA */}
      <div className="fixed bottom-0 left-0 right-0 w-full max-w-lg mx-auto px-2 py-3 bg-gradient-to-t from-[#FAF7F2] via-[#FAF7F2] to-transparent z-30">
        <button
          onClick={() => onStartInquiry(project.title)}
          className="w-full py-3.5 px-6 rounded-2xl bg-[#E58B1E] hover:bg-[#D97706] text-white font-medium text-sm shadow-lg shadow-amber-900/20 active:scale-[0.98] transition-all text-center"
        >
          Start an Inquiry About Similar Work
        </button>
      </div>
    </div>
  );
};
