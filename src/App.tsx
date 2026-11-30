import React, { useState } from 'react';
import { ScreenId, InquiryFormData } from './types';
import { PROJECTS } from './data/projects';
import { DesktopDeviceFrame } from './components/layout/DesktopDeviceFrame';
import { BottomNav } from './components/layout/BottomNav';

// Screens
import { SplashScreen } from './screens/SplashScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { HomeScreen } from './screens/HomeScreen';
import { SearchProjectsScreen } from './screens/SearchProjectsScreen';
import { ProjectDetailsScreen } from './screens/ProjectDetailsScreen';
import { ProjectGalleryScreen } from './screens/ProjectGalleryScreen';
import { ProjectCategoriesScreen } from './screens/ProjectCategoriesScreen';
import { AboutArchitectScreen } from './screens/AboutArchitectScreen';
import { ContactInfoScreen } from './screens/ContactInfoScreen';
import { ProjectInquiryScreen } from './screens/ProjectInquiryScreen';
import { SavedProjectsScreen } from './screens/SavedProjectsScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { InquirySuccessScreen } from './screens/InquirySuccessScreen';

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

export function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('splash');
  const [selectedProjectId, setSelectedProjectId] = useState<string>('rmp-hq');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [galleryIndex, setGalleryIndex] = useState<number>(0);
  const [inquirySubject, setInquirySubject] = useState<string>('');

  // Pre-seed with the 2 saved projects shown in Screen 11
  const [savedProjectIds, setSavedProjectIds] = useState<string[]>([
    'power-district-masterplan',
    'rmp-hq',
  ]);

  const toggleSave = (id: string) => {
    setSavedProjectIds((prev) =>
      prev.includes(id) ? prev.filter((pId) => pId !== id) : [...prev, id]
    );
  };

  const handleSelectProject = (id: string) => {
    setSelectedProjectId(id);
    setCurrentScreen('project-details');
  };

  const handleOpenGallery = (index: number = 0) => {
    setGalleryIndex(index);
    setCurrentScreen('gallery');
  };

  const handleStartInquiry = (subject: string = '') => {
    setInquirySubject(subject);
    setCurrentScreen('inquiry');
  };

  const handleInquirySuccess = (_data: InquiryFormData) => {
    setCurrentScreen('inquiry-success');
  };

  const selectedProject =
    PROJECTS.find((p) => p.id === selectedProjectId) || PROJECTS[0];

  // Which screens show bottom navigation
  const showBottomNav = [
    'home',
    'search',
    'saved',
    'profile',
    'categories',
  ].includes(currentScreen);

  return (
    <DesktopDeviceFrame>
      <div
        className={`w-full ${
          currentScreen === 'gallery' || currentScreen === 'onboarding'
            ? 'h-[100dvh] max-h-[100dvh] overflow-hidden overscroll-none touch-none bg-black'
            : currentScreen === 'splash'
            ? 'h-[100dvh] max-h-[100dvh] overflow-hidden overscroll-none touch-none bg-[#FAF7F2]'
            : 'min-h-screen bg-[#FAF7F2]'
        } text-[#24211E] flex flex-col justify-between selection:bg-amber-100 selection:text-amber-900 font-sans overflow-x-hidden`}
      >
        {/* Screen Content Viewport */}
        <div
          className={`w-full max-w-lg mx-auto flex-1 flex flex-col mobile-screen-transition ${
            currentScreen === 'gallery' || currentScreen === 'onboarding' || currentScreen === 'splash'
              ? 'h-full max-h-full overflow-hidden overscroll-none touch-none'
              : ''
          }`}
        >
          {currentScreen === 'splash' && (
            <SplashScreen onNext={() => setCurrentScreen('onboarding')} />
          )}

          {currentScreen === 'onboarding' && (
            <OnboardingScreen
              onGetStarted={() => setCurrentScreen('home')}
              onExplorePortfolio={() => setCurrentScreen('search')}
            />
          )}

          {currentScreen === 'home' && (
            <HomeScreen
              projects={PROJECTS}
              savedIds={savedProjectIds}
              onToggleSave={toggleSave}
              onSelectProject={handleSelectProject}
              onNavigate={setCurrentScreen}
              onSelectCategory={(catId) => {
                setSelectedCategory(catId);
                setCurrentScreen('search');
              }}
            />
          )}

          {currentScreen === 'search' && (
            <SearchProjectsScreen
              projects={PROJECTS}
              savedIds={savedProjectIds}
              onToggleSave={toggleSave}
              onSelectProject={handleSelectProject}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
          )}

          {currentScreen === 'project-details' && (
            <ProjectDetailsScreen
              project={selectedProject}
              allProjects={PROJECTS}
              savedIds={savedProjectIds}
              onToggleSave={toggleSave}
              onBack={() => setCurrentScreen('home')}
              onOpenGallery={handleOpenGallery}
              onSelectProject={handleSelectProject}
              onStartInquiry={handleStartInquiry}
            />
          )}

          {currentScreen === 'gallery' && (
            <ProjectGalleryScreen
              project={selectedProject}
              initialIndex={galleryIndex}
              onClose={() => setCurrentScreen('project-details')}
            />
          )}

          {currentScreen === 'categories' && (
            <ProjectCategoriesScreen
              onBack={() => setCurrentScreen('home')}
              onSelectCategory={(catId) => {
                setSelectedCategory(catId);
                setCurrentScreen('search');
              }}
            />
          )}

          {currentScreen === 'about' && (
            <AboutArchitectScreen
              onBack={() => setCurrentScreen('home')}
              onConnect={() => setCurrentScreen('contact')}
              onSelectProject={handleSelectProject}
            />
          )}

          {currentScreen === 'contact' && (
            <ContactInfoScreen
              onBack={() => setCurrentScreen('about')}
              onStartInquiry={() => handleStartInquiry('General Consultation')}
            />
          )}

          {currentScreen === 'inquiry' && (
            <ProjectInquiryScreen
              onBack={() => setCurrentScreen('home')}
              onSubmitSuccess={handleInquirySuccess}
              initialProjectName={inquirySubject}
            />
          )}

          {currentScreen === 'saved' && (
            <SavedProjectsScreen
              projects={PROJECTS}
              savedIds={savedProjectIds}
              onToggleSave={toggleSave}
              onSelectProject={handleSelectProject}
              onExplore={() => {
                setSelectedCategory('All');
                setCurrentScreen('search');
              }}
            />
          )}

          {currentScreen === 'profile' && (
            <ProfileScreen
              onFullBio={() => setCurrentScreen('about')}
              onContactInfo={() => setCurrentScreen('contact')}
              onSelectProject={handleSelectProject}
            />
          )}

          {currentScreen === 'inquiry-success' && (
            <InquirySuccessScreen
              onBackHome={() => setCurrentScreen('home')}
              onExploreProjects={() => {
                setSelectedCategory('All');
                setCurrentScreen('search');
              }}
              onRetry={() => setCurrentScreen('inquiry')}
            />
          )}
        </div>

        {/* Global Bottom Navigation on Primary Screens */}
        {showBottomNav && (
          <BottomNav
            currentScreen={currentScreen}
            onNavigate={(screen) => {
              if (screen === 'search') {
                setSelectedCategory('All');
              }
              setCurrentScreen(screen);
            }}
            savedCount={savedProjectIds.length}
          />
        )}
      </div>
    </DesktopDeviceFrame>
  );
}

export default App;
