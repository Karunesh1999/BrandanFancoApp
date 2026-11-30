import React from 'react';
import { ArrowRight, Heart, ChevronRight } from 'lucide-react';
import { Project, ScreenId } from '../types';
import { ARCHITECT } from '../data/architect';
import { CATEGORIES } from '../data/categories';

interface HomeScreenProps {
  projects: Project[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelectProject: (id: string) => void;
  onNavigate: (screen: ScreenId) => void;
  onSelectCategory: (catId: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  projects,
  savedIds,
  onToggleSave,
  onSelectProject,
  onNavigate,
  onSelectCategory,
}) => {
  const featured = projects.filter((p) => p.isFeatured);
  const latest = projects.filter((p) => p.isLatest);

  return (
    <div className="flex-1 pb-24 space-y-6">
      {/* Top Header */}
      <div className="px-2 pt-3 pb-2.5 flex items-center justify-between border-b border-[#E8DFD3]">
        <div>
          <h2 className="font-serif text-lg font-bold text-[#24211E] tracking-tight">
            {ARCHITECT.name}
          </h2>
        </div>
        <button
          onClick={() => onNavigate('about')}
          className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#E58B1E] shadow-sm hover:scale-105 transition-transform"
          title="View About Brandon Francom"
        >
          <img
            src={ARCHITECT.portrait}
            alt={ARCHITECT.name}
            className="w-full h-full object-cover"
          />
        </button>
      </div>

      {/* Hero Motto */}
      <div className="px-2">
        <h1 className="font-serif text-2xl font-bold text-[#24211E] tracking-tight">
          {ARCHITECT.tagline}
        </h1>
        <p className="text-stone-600 text-xs mt-0.5">
          {ARCHITECT.subtagline}
        </p>
      </div>

      {/* Featured Studio Work Hero Banner */}
      <div className="px-2">
        <div
          onClick={() => {
            onSelectCategory('All');
            onNavigate('search');
          }}
          className="relative h-48 rounded-2xl overflow-hidden shadow-md border border-[#E8DFC9] cursor-pointer group"
        >
          <img
            src="/images/projects/mountain-resort-village/image_1.jpg"
            alt="Explore Portfolio"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-4">
            <span className="text-[10px] uppercase tracking-wider text-amber-300 font-semibold mb-1">
              Featured Studio Work
            </span>
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg text-white font-semibold">
                Explore the Portfolio
              </h3>
              <div className="w-8 h-8 rounded-full bg-[#E58B1E] text-white flex items-center justify-center group-hover:translate-x-1 transition-transform">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Projects Carousel */}
      <div>
        <div className="px-2 flex items-center justify-between mb-3">
          <h3 className="font-serif text-base font-bold text-[#24211E]">
            Featured Projects
          </h3>
          <button
            onClick={() => {
              onSelectCategory('All');
              onNavigate('search');
            }}
            className="text-xs text-stone-500 hover:text-[#C2671A] font-medium"
          >
            View All
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto px-2 no-scrollbar pb-2">
          {featured.map((p) => {
            const isSaved = savedIds.includes(p.id);
            return (
              <div
                key={p.id}
                onClick={() => onSelectProject(p.id)}
                className="w-60 flex-shrink-0 bg-white rounded-2xl overflow-hidden border border-[#ECE4D8] shadow-sm flex flex-col group cursor-pointer hover:border-[#D8CEBE] transition-all"
              >
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={p.coverImage}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSave(p.id);
                    }}
                    className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm shadow flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isSaved
                          ? 'fill-[#E58B1E] text-[#E58B1E]'
                          : 'text-stone-400'
                      }`}
                    />
                  </button>
                </div>
                <div className="p-3.5 flex flex-col flex-1 justify-between">
                  <div>
                    <span className="text-[10px] font-semibold text-stone-500 uppercase tracking-wider">
                      {p.category}
                    </span>
                    <h4 className="font-serif text-sm font-bold text-[#24211E] mt-0.5 line-clamp-1">
                      {p.title}
                    </h4>
                    <p className="text-[11px] text-stone-500 mt-0.5">
                      {p.location}
                    </p>
                  </div>
                  <div className="pt-3 mt-2 border-t border-[#F2ECE1] flex items-center justify-between text-[11px]">
                    <span className="text-stone-600 font-medium">
                      {p.size}
                    </span>
                    <button
                      onClick={() => onSelectProject(p.id)}
                      className="text-[#C2671A] hover:text-[#9A4E11] font-semibold flex items-center gap-0.5"
                    >
                      View Project &gt;
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Explore by Category */}
      <div className="px-2">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-serif text-base font-bold text-[#24211E]">
            Explore by Category
          </h3>
          <button
            onClick={() => onNavigate('categories')}
            className="text-xs text-stone-500 hover:text-[#C2671A] font-medium"
          >
            All Types
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {CATEGORIES.map((cat) => {
            const shortName = cat.name
              .replace(' Architecture', '')
              .replace(' Developments', '');
            return (
              <button
                key={cat.id}
                onClick={() => {
                  onSelectCategory(cat.id);
                  onNavigate('search');
                }}
                className="relative h-28 rounded-2xl overflow-hidden shadow-sm border border-[#ECE4D8] flex flex-col justify-end text-left group cursor-pointer active:scale-[0.98] transition-all"
              >
                {/* Full Card 4K Architectural Image */}
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Dark Vignette / Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

                {/* Content at Bottom-Left */}
                <div className="relative z-10 p-3 flex flex-col items-start">
                  <h4 className="font-sans text-sm font-bold text-white tracking-tight leading-snug drop-shadow-xs">
                    {shortName}
                  </h4>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Latest Projects Carousel */}
      <div>
        <div className="px-2 flex items-center justify-between mb-3">
          <h3 className="font-serif text-base font-bold text-[#24211E]">
            Latest Projects
          </h3>
          <button
            onClick={() => {
              onSelectCategory('All');
              onNavigate('search');
            }}
            className="text-xs text-stone-500 hover:text-[#C2671A] font-medium"
          >
            View All
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto px-2 no-scrollbar pb-2">
          {latest.map((p) => {
            const isSaved = savedIds.includes(p.id);
            return (
              <div
                key={p.id}
                onClick={() => onSelectProject(p.id)}
                className="w-60 flex-shrink-0 bg-white rounded-2xl overflow-hidden border border-[#ECE4D8] shadow-sm flex flex-col group cursor-pointer hover:border-[#D8CEBE] transition-all"
              >
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={p.coverImage}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSave(p.id);
                    }}
                    className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm shadow flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isSaved
                          ? 'fill-[#E58B1E] text-[#E58B1E]'
                          : 'text-stone-400'
                      }`}
                    />
                  </button>
                </div>
                <div className="p-3.5 flex flex-col flex-1 justify-between">
                  <div>
                    <span className="text-[10px] font-semibold text-stone-500 uppercase tracking-wider">
                      {p.category}
                    </span>
                    <h4 className="font-serif text-sm font-bold text-[#24211E] mt-0.5 line-clamp-1">
                      {p.title}
                    </h4>
                    <p className="text-[11px] text-stone-500 mt-0.5">
                      {p.location}
                    </p>
                  </div>
                  <div className="pt-3 mt-2 border-t border-[#F2ECE1] flex items-center justify-between text-[11px]">
                    <span className="text-stone-600 font-medium">
                      {p.size}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProject(p.id);
                      }}
                      className="text-[#C2671A] hover:text-[#9A4E11] font-semibold flex items-center gap-0.5"
                    >
                      View Project &gt;
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* About The Studio Card */}
      <div className="px-2">
        <div className="bg-[#F5EFE6] rounded-2xl p-5 border border-[#E5DACB]">
          <span className="text-[10px] uppercase tracking-wider text-[#A15816] font-bold">
            About the Studio
          </span>
          <p className="font-serif text-base font-semibold text-stone-800 mt-2 leading-relaxed">
            {ARCHITECT.quote}
          </p>
          <button
            onClick={() => onNavigate('about')}
            className="mt-4 px-4 py-1.5 rounded-full bg-white text-xs font-semibold text-stone-800 shadow-xs hover:bg-stone-50 border border-stone-200 transition-colors"
          >
            Discover More
          </button>
        </div>
      </div>
    </div>
  );
};
