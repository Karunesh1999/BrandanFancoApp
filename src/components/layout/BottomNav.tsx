import React from 'react';
import { Home, Search, Plus, Heart, User } from 'lucide-react';
import { ScreenId } from '../../types';

interface BottomNavProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  savedCount?: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentScreen,
  onNavigate,
  savedCount = 0,
}) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[#E8DFD3] px-2 py-2 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] w-full">
      <div className="flex items-center justify-around w-full max-w-lg mx-auto">
        {/* Home */}
        <button
          onClick={() => onNavigate('home')}
          className={`flex flex-col items-center gap-1 py-1 px-2.5 transition-colors ${
            currentScreen === 'home'
              ? 'text-[#C2671A] font-medium'
              : 'text-stone-400 hover:text-stone-700'
          }`}
        >
          <Home className="w-5 h-5 stroke-[1.8]" />
          <span className="text-[10px] tracking-tight">Home</span>
        </button>

        {/* Search */}
        <button
          onClick={() => onNavigate('search')}
          className={`flex flex-col items-center gap-1 py-1 px-2.5 transition-colors ${
            currentScreen === 'search'
              ? 'text-[#C2671A] font-medium'
              : 'text-stone-400 hover:text-stone-700'
          }`}
        >
          <Search className="w-5 h-5 stroke-[1.8]" />
          <span className="text-[10px] tracking-tight">Search</span>
        </button>

        {/* Center Orange Inquiry Button */}
        <button
          onClick={() => onNavigate('inquiry')}
          aria-label="New Project Inquiry"
          className="relative -top-3 w-12 h-12 rounded-full bg-[#E58B1E] hover:bg-[#D97706] text-white flex items-center justify-center shadow-lg shadow-amber-900/20 active:scale-95 transition-transform"
        >
          <Plus className="w-6 h-6 stroke-[2.4]" />
        </button>

        {/* Saved */}
        <button
          onClick={() => onNavigate('saved')}
          className={`flex flex-col items-center gap-1 py-1 px-2.5 relative transition-colors ${
            currentScreen === 'saved'
              ? 'text-[#C2671A] font-medium'
              : 'text-stone-400 hover:text-stone-700'
          }`}
        >
          <Heart className={`w-5 h-5 stroke-[1.8] ${currentScreen === 'saved' ? 'fill-[#C2671A]' : ''}`} />
          <span className="text-[10px] tracking-tight">Saved</span>
          {savedCount > 0 && (
            <span className="absolute top-0 right-1.5 w-4 h-4 rounded-full bg-[#E58B1E] text-white text-[9px] font-bold flex items-center justify-center">
              {savedCount}
            </span>
          )}
        </button>

        {/* Profile */}
        <button
          onClick={() => onNavigate('profile')}
          className={`flex flex-col items-center gap-1 py-1 px-2.5 transition-colors ${
            currentScreen === 'profile'
              ? 'text-[#C2671A] font-medium'
              : 'text-stone-400 hover:text-stone-700'
          }`}
        >
          <User className="w-5 h-5 stroke-[1.8]" />
          <span className="text-[10px] tracking-tight">Profile</span>
        </button>
      </div>
    </nav>
  );
};
