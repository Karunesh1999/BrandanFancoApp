import React from 'react';
import { ScreenId } from '../../types';
import { Smartphone, Monitor, ChevronRight } from 'lucide-react';

interface MobileShellProps {
  children: React.ReactNode;
  currentScreen: ScreenId;
  onScreenChange: (screen: ScreenId) => void;
  isDeviceFrame: boolean;
  setIsDeviceFrame: (val: boolean) => void;
}

const SCREENS_LIST: { id: ScreenId; num: string; label: string }[] = [
  { id: 'splash', num: '01', label: 'Splash' },
  { id: 'onboarding', num: '02', label: 'Onboarding' },
  { id: 'home', num: '03', label: 'Home' },
  { id: 'search', num: '04', label: 'Search Projects' },
  { id: 'project-details', num: '05', label: 'Project Details' },
  { id: 'gallery', num: '06', label: 'Project Gallery' },
  { id: 'categories', num: '07', label: 'Project Categories' },
  { id: 'about', num: '08', label: 'About Architect' },
  { id: 'contact', num: '09', label: 'Contact Info' },
  { id: 'inquiry', num: '10', label: 'Project Inquiry' },
  { id: 'saved', num: '11', label: 'Saved Projects' },
  { id: 'profile', num: '12', label: 'Profile' },
  { id: 'inquiry-success', num: '13', label: 'Inquiry Success' },
];

export const MobileShell: React.FC<MobileShellProps> = ({
  children,
  currentScreen,
  onScreenChange,
  isDeviceFrame,
  setIsDeviceFrame,
}) => {
  return (
    <div className="min-h-screen bg-[#11100F] text-stone-200 flex flex-col items-center">
      {/* Top Studio Control Bar */}
      <header className="w-full bg-[#181615] border-b border-stone-800/80 px-4 py-2.5 z-50 sticky top-0 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Logo & Project Title */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#E58B1E] text-stone-950 font-serif font-bold text-sm flex items-center justify-center shadow">
              BF
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif font-bold text-stone-100 text-sm tracking-wide">
                  Brandon Francom, Architect
                </span>
                <span className="text-[10px] uppercase tracking-wider bg-stone-800 text-amber-400 px-2 py-0.5 rounded font-mono">
                  4K Ultra HD
                </span>
              </div>
              <p className="text-[11px] text-stone-400">
                13 Stitch Canvas Mobile Screens
              </p>
            </div>
          </div>

          {/* Quick Screen Selector Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto py-1 px-1 no-scrollbar">
            {SCREENS_LIST.map((s) => {
              const active = currentScreen === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => onScreenChange(s.id)}
                  className={`text-xs whitespace-nowrap px-2.5 py-1 rounded-full font-medium transition-all flex items-center gap-1.5 ${
                    active
                      ? 'bg-[#E58B1E] text-stone-950 shadow-sm font-semibold'
                      : 'bg-stone-800/90 text-stone-400 hover:text-stone-200 hover:bg-stone-750'
                  }`}
                  title={`${s.num} — ${s.label}`}
                >
                  <span className="opacity-70 text-[10px]">{s.num}</span>
                  <span>{s.label}</span>
                </button>
              );
            })}
          </div>

          {/* View Mode Toggle */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              onClick={() => setIsDeviceFrame(!isDeviceFrame)}
              className="flex items-center gap-1.5 text-xs bg-stone-800 hover:bg-stone-700 px-3 py-1.5 rounded-lg text-stone-300 transition-colors"
            >
              {isDeviceFrame ? (
                <>
                  <Monitor className="w-3.5 h-3.5 text-amber-400" />
                  <span>Full Width</span>
                </>
              ) : (
                <>
                  <Smartphone className="w-3.5 h-3.5 text-amber-400" />
                  <span>Mobile Frame</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="w-full flex-1 flex justify-center items-start p-0 md:p-6 lg:p-8">
        {isDeviceFrame ? (
          /* Realistic iPhone Mobile Device Frame */
          <div className="relative w-full max-w-[400px] my-auto">
            {/* Device Outer Chassis */}
            <div className="relative bg-[#1E1C1A] rounded-[48px] p-3 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.08)] border-4 border-stone-800">
              {/* Dynamic Island / Notch */}
              <div className="absolute top-5 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-50 flex items-center justify-between px-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center">
                  <div className="w-1 h-1 rounded-full bg-blue-950"></div>
                </div>
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/20"></div>
              </div>

              {/* Screen Inner Viewport (390 x 844 aspect) */}
              <div className="relative w-full min-h-[820px] max-h-[844px] bg-[#FAF7F2] text-[#24211E] rounded-[38px] overflow-y-auto overflow-x-hidden no-scrollbar flex flex-col shadow-inner">
                {/* Mobile Status Bar */}
                <div className="w-full px-7 pt-3 pb-1 flex items-center justify-between text-[11px] font-semibold text-stone-700 select-none z-40 bg-transparent">
                  <span>9:41</span>
                  <div className="flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L12 22l7.03-4.39C20.26 16.07 21 14.12 21 12c0-4.97-4.03-9-9-9z" />
                    </svg>
                    <div className="w-5 h-2.5 rounded-sm border border-stone-700/80 p-0.5 flex items-center">
                      <div className="h-full w-3 bg-stone-700 rounded-2xs"></div>
                    </div>
                  </div>
                </div>

                {/* Actual Screen Content */}
                <div className="flex-1 flex flex-col mobile-screen-transition">
                  {children}
                </div>
              </div>

              {/* Bottom Home Indicator Bar */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-32 h-1 bg-stone-600/50 rounded-full"></div>
            </div>
          </div>
        ) : (
          /* Full Width Responsive View */
          <div className="w-full max-w-md bg-[#FAF7F2] text-[#24211E] min-h-screen shadow-2xl rounded-none md:rounded-2xl overflow-hidden flex flex-col">
            {children}
          </div>
        )}
      </main>
    </div>
  );
};
