import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { CATEGORIES } from '../data/categories';

interface ProjectCategoriesScreenProps {
  onBack: () => void;
  onSelectCategory: (categoryName: string) => void;
}

export const ProjectCategoriesScreen: React.FC<ProjectCategoriesScreenProps> = ({
  onBack,
  onSelectCategory,
}) => {
  return (
    <div className="flex-1 pb-24 space-y-4">
      {/* Top Header */}
      <div className="px-2 pt-3.5 flex items-center gap-3">
        <button
          onClick={onBack}
          className="w-9 h-9 rounded-full bg-white border border-[#ECE4D8] shadow-xs flex items-center justify-center text-stone-700 hover:bg-stone-50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="font-serif text-2xl font-bold text-[#24211E]">
            Project Categories
          </h1>
          <p className="text-xs text-stone-500">
            Explore work by architectural typology
          </p>
        </div>
      </div>

      {/* Categories Vertical Cards */}
      <div className="px-2 space-y-3">
        {CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className="bg-white rounded-2xl p-3 border border-[#ECE4D8] shadow-xs cursor-pointer hover:border-[#D8CEBE] transition-all flex items-center gap-3.5 group"
          >
            {/* Category 4K Thumbnail */}
            <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-stone-100">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Category Meta */}
            <div className="flex-1 flex flex-col justify-between py-1">
              <div>
                <h3 className="font-serif text-sm font-bold text-[#24211E] group-hover:text-[#C2671A] transition-colors">
                  {cat.name}
                </h3>
                <p className="text-[11px] text-stone-500 mt-1 leading-snug line-clamp-2">
                  {cat.description}
                </p>
              </div>
              <div className="mt-2 text-xs font-semibold text-[#C2671A] flex items-center gap-1">
                <span>Browse Projects</span>
                <span>&gt;</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
