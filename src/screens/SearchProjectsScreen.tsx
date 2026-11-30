import React, { useState, useMemo } from 'react';
import { Search, Heart, X, MapPin, ChevronDown } from 'lucide-react';
import { Project } from '../types';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../components/ui/dropdown-menu';

interface SearchProjectsScreenProps {
  projects: Project[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelectProject: (id: string) => void;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
}

const CATEGORY_TABS = [
  'All',
  'High-Rise',
  'Hospitality',
  'Mixed-Use',
  'Urban Design',
  'Office',
  'Masterplanning',
];

export const SearchProjectsScreen: React.FC<SearchProjectsScreenProps> = ({
  projects,
  savedIds,
  onToggleSave,
  onSelectProject,
  selectedCategory,
  onSelectCategory,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('All');

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchCat =
        selectedCategory === 'All' || p.category === selectedCategory;
      const matchSearch =
        searchTerm.trim() === '' ||
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.specs.narrative.toLowerCase().includes(searchTerm.toLowerCase());
      const matchLocation =
        locationFilter === 'All' ||
        (locationFilter === 'UT' && p.cityState.includes('UT')) ||
        (locationFilter === 'WA' && p.cityState.includes('WA'));

      return matchCat && matchSearch && matchLocation;
    });
  }, [projects, selectedCategory, searchTerm, locationFilter]);

  const handleClear = () => {
    setSearchTerm('');
    onSelectCategory('All');
    setLocationFilter('All');
  };

  return (
    <div className="flex-1 pb-24 space-y-4">
      {/* Top Header */}
      <div className="px-2 pt-4 flex items-center justify-between">
        <h1 className="font-serif text-2xl font-bold text-[#24211E]">
          Search Projects
        </h1>
        <button
          onClick={handleClear}
          className="text-xs text-stone-500 hover:text-stone-800 font-medium"
        >
          Clear
        </button>
      </div>

      {/* Search Input Bar */}
      <div className="px-2">
        <div className="relative flex items-center bg-white rounded-2xl border border-[#ECE4D8] shadow-xs px-3.5 py-2.5">
          <Search className="w-4 h-4 text-stone-400 mr-2 flex-shrink-0" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search projects, locations or styles..."
            className="w-full text-xs text-stone-800 bg-transparent outline-none placeholder:text-stone-400"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="text-stone-400 hover:text-stone-600 p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto px-2 no-scrollbar py-0.5">
        {CATEGORY_TABS.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                isActive
                  ? 'bg-[#E58B1E] text-white shadow-xs font-semibold'
                  : 'bg-white text-stone-600 border border-[#ECE4D8] hover:bg-stone-50'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Meta Bar: Count & Location Filter */}
      <div className="px-2 flex items-center justify-between text-xs text-stone-500">
        <span className="font-medium text-stone-700">
          {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
        </span>
        
        {/* Shadcn DropdownMenu for Location */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#ECE4D8] text-xs font-semibold text-stone-700 hover:bg-[#F5EFE6] transition-colors shadow-2xs outline-none">
              <MapPin className="w-3.5 h-3.5 text-[#E58B1E]" />
              <span>
                {locationFilter === 'All'
                  ? 'All Locations'
                  : locationFilter === 'UT'
                  ? 'Utah (UT)'
                  : 'Washington (WA)'}
              </span>
              <ChevronDown className="w-3 h-3 text-stone-400" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Filter by Location</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuRadioGroup value={locationFilter} onValueChange={setLocationFilter}>
              <DropdownMenuRadioItem value="All">All Locations</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="UT">Utah (UT)</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="WA">Washington (WA)</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* 2-Column Grid */}
      <div className="px-2 grid grid-cols-2 gap-2.5">
        {filteredProjects.map((p) => {
          const isSaved = savedIds.includes(p.id);
          return (
            <div
              key={p.id}
              onClick={() => onSelectProject(p.id)}
              className="bg-white rounded-2xl overflow-hidden border border-[#ECE4D8] shadow-xs cursor-pointer group flex flex-col justify-between hover:border-[#D8CEBE] transition-all"
            >
              <div className="relative h-32 overflow-hidden bg-stone-100">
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
                  className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm shadow flex items-center justify-center hover:scale-110 transition-transform"
                >
                  <Heart
                    className={`w-3.5 h-3.5 ${
                      isSaved
                        ? 'fill-[#E58B1E] text-[#E58B1E]'
                        : 'text-stone-400'
                    }`}
                  />
                </button>
              </div>

              <div className="p-2.5 flex flex-col flex-1 justify-between">
                <div>
                  <span className="text-[9px] uppercase font-bold text-stone-400 tracking-wider">
                    {p.category}
                  </span>
                  <h3 className="font-serif text-xs font-bold text-[#24211E] line-clamp-2 mt-0.5 leading-snug">
                    {p.title}
                  </h3>
                </div>
                <p className="text-[10px] text-stone-500 mt-2 truncate">
                  {p.cityState}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {filteredProjects.length === 0 && (
        <div className="py-12 text-center text-stone-500 px-6">
          <p className="text-sm font-serif">No architectural projects found.</p>
          <button
            onClick={handleClear}
            className="mt-3 text-xs text-[#E58B1E] font-semibold underline"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};
