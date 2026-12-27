import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import type { IntroCityId, OpportunityCategory } from '../../data/introData';
import { IntroHeader } from './IntroHeader';
import { UnifiedHeroSection } from './UnifiedHeroSection';
import { MetroCitiesSection } from './MetroCitiesSection';
import { BusinessExplorerSection } from './BusinessExplorerSection';
import { WindingJourneyScene } from './WindingJourneyScene';
import { ClosingScene } from './ClosingScene';
import { AuthModal, type AuthMode } from '../common/AuthModal';

interface IntroExperienceProps {
  visible: boolean;
  onComplete: () => void;
}

export const IntroExperience: React.FC<IntroExperienceProps> = ({
  visible,
  onComplete,
}) => {
  const navigate = useNavigate();
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const exitTimerRef = useRef<number | null>(null);

  const [selectedCityId, setSelectedCityId] = useState<IntroCityId>('mumbai');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | OpportunityCategory>('All');
  const [selectedCityFilter, setSelectedCityFilter] = useState<'All' | IntroCityId>('All');
  const [isExiting, setIsExiting] = useState(false);

  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('signin');

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (visible) {
      setIsExiting(false);
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTo({ top: 0, behavior: 'auto' });
      }
    }
  }, [visible]);

  const scrollToSection = useCallback((sectionId: string) => {
    const container = scrollContainerRef.current;
    const target = container?.querySelector<HTMLElement>(`#${sectionId}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleExit = useCallback(
    (targetPath?: string) => {
      if (isExiting) return;
      setAuthOpen(false);
      setIsExiting(true);
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
      exitTimerRef.current = window.setTimeout(() => {
        onComplete();
        if (targetPath) {
          navigate(targetPath);
        }
      }, 280);
    },
    [isExiting, onComplete, navigate]
  );

  const handleSelectCityAndScroll = useCallback(
    (cityId: IntroCityId) => {
      setSelectedCityId(cityId);
      scrollToSection('metro-cities');
    },
    [scrollToSection]
  );

  const handleHeroSearchSubmit = useCallback(
    (explicitQuery?: string) => {
      if (explicitQuery !== undefined) {
        setSearchQuery(explicitQuery);
      }
      setSelectedCategory('All');
      setSelectedCityFilter('All');
      scrollToSection('business-explorer');
    },
    [scrollToSection]
  );

  const handleFilterOpportunitiesByCity = useCallback(
    (cityId: IntroCityId) => {
      setSelectedCityId(cityId);
      setSelectedCityFilter(cityId);
      setSelectedCategory('All');
      setSearchQuery('');
      scrollToSection('business-explorer');
    },
    [scrollToSection]
  );

  const handleOpenAuth = useCallback((mode: AuthMode) => {
    setAuthMode(mode);
    setAuthOpen(true);
  }, []);

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.div
            key="unified-india-landing"
            ref={scrollContainerRef}
            initial={{ opacity: 1 }}
            animate={{ opacity: isExiting ? 0 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[80] overflow-y-auto overflow-x-clip intro-ivory-grid text-[#102B46]"
            role="region"
            aria-label="Unified Interactive India Landing Page"
          >
            {/* Unified Top Navigation Bar */}
            <IntroHeader
              onSkip={() => handleExit()}
              onJumpToSection={scrollToSection}
              onOpenAuth={handleOpenAuth}
              showSkip
            />

            {/* Main Unified Single-Page Content */}
            <main>
              {/* A. Main Hero Section with Search & Interactive India Map */}
              <UnifiedHeroSection
                selectedCityId={selectedCityId}
                searchQuery={searchQuery}
                onSearchQueryChange={setSearchQuery}
                onSearchSubmit={handleHeroSearchSubmit}
                onSelectCityFromMap={handleSelectCityAndScroll}
                onScrollToCities={() => scrollToSection('metro-cities')}
                onEnterPlatform={() => handleExit()}
              />

              {/* B. All 5 Metropolitan Cities Together + Dynamic Detail Panel */}
              <MetroCitiesSection
                selectedCityId={selectedCityId}
                onSelectCity={setSelectedCityId}
                onFilterOpportunitiesByCity={handleFilterOpportunitiesByCity}
                onNavigateRoute={(path) => handleExit(path)}
              />

              {/* C. Product, Industry & Manufacturing Exploration Section */}
              <BusinessExplorerSection
                searchQuery={searchQuery}
                onSearchQueryChange={setSearchQuery}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                selectedCityFilter={selectedCityFilter}
                onSelectCityFilter={setSelectedCityFilter}
                onInspectCity={handleSelectCityAndScroll}
                onNavigateRoute={(path) => handleExit(path)}
              />

              {/* D. Reused Interactive 7-Stage Journey Path */}
              <div className="bg-[#FAF8F3]/65">
                <WindingJourneyScene onNextScene={() => handleExit('/diagnostic')} />
              </div>

              {/* E. Closing CTA Section */}
              <ClosingScene
                onEnterWebsite={() => handleExit()}
                onExploreJourney={() => handleExit('/diagnostic')}
                onExploreMarketplace={() => handleExit('/professionals')}
                onRestart={() => scrollToSection('unified-hero')}
              />
            </main>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Shared Frontend-Only Sign In / Sign Up Modal */}
      <AuthModal
        open={authOpen}
        initialMode={authMode}
        onClose={() => setAuthOpen(false)}
      />
    </>
  );
};
