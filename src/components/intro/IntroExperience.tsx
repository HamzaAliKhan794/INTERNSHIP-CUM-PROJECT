import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { INTRO_CITIES, INTRO_SCENES } from '../../data/introData';
import { IntroHeader } from './IntroHeader';
import { OpeningScene } from './OpeningScene';
import { CityScene } from './CityScene';
import { WindingJourneyScene } from './WindingJourneyScene';
import { ClosingScene } from './ClosingScene';

interface IntroExperienceProps {
  visible: boolean;
  onComplete: () => void;
}

const WHEEL_THRESHOLD = 48;
const SWIPE_THRESHOLD = 48;
const LOCK_DURATION_MS = 640;

export const IntroExperience: React.FC<IntroExperienceProps> = ({
  visible,
  onComplete,
}) => {
  const prefersReduced = useReducedMotion();
  const [sceneIndex, setSceneIndex] = useState<number>(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [hoveredCityId, setHoveredCityId] = useState<string | null>(null);
  const [isExiting, setIsExiting] = useState<boolean>(false);

  const lockRef = useRef<boolean>(false);
  const wheelDeltaRef = useRef<number>(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const totalScenes = INTRO_SCENES.length;

  const handleExit = useCallback(() => {
    if (isExiting) return;
    setIsExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, 420);
  }, [isExiting, onComplete]);

  const lockTransition = useCallback(() => {
    lockRef.current = true;
    wheelDeltaRef.current = 0;
    window.setTimeout(() => {
      lockRef.current = false;
    }, LOCK_DURATION_MS);
  }, []);

  const goToScene = useCallback(
    (nextIndex: number) => {
      if (nextIndex < 0 || nextIndex >= totalScenes) return;
      if (nextIndex === sceneIndex) return;
      setDirection(nextIndex > sceneIndex ? 1 : -1);
      setSceneIndex(nextIndex);
      lockTransition();
    },
    [sceneIndex, totalScenes, lockTransition]
  );

  const stepScene = useCallback(
    (delta: 1 | -1) => {
      if (lockRef.current) return;
      const target = sceneIndex + delta;
      if (target >= 0 && target < totalScenes) {
        goToScene(target);
      } else if (target >= totalScenes) {
        // Explicit final nudge past last scene smoothly opens homepage
        handleExit();
      }
    },
    [sceneIndex, totalScenes, goToScene, handleExit]
  );

  // Reset state whenever intro opens / replays (ZERO autoplay timer!)
  useEffect(() => {
    if (!visible) return;
    if (prefersReduced) {
      onComplete();
      return;
    }
    setSceneIndex(0);
    setDirection(1);
    setIsExiting(false);
    lockRef.current = false;
    wheelDeltaRef.current = 0;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, prefersReduced]);

  // Controlled mouse wheel / trackpad gesture handler (one gesture = one scene)
  useEffect(() => {
    if (!visible || prefersReduced || isExiting) return;

    const handleWheel = (e: WheelEvent) => {
      // Allow native horizontal scrolling inside overflowing mobile pill strips
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.4 && Math.abs(e.deltaX) > 10) {
        return;
      }
      e.preventDefault();

      if (lockRef.current) {
        wheelDeltaRef.current = 0;
        return;
      }

      wheelDeltaRef.current += e.deltaY;
      if (wheelDeltaRef.current >= WHEEL_THRESHOLD) {
        stepScene(1);
      } else if (wheelDeltaRef.current <= -WHEEL_THRESHOLD) {
        stepScene(-1);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [visible, prefersReduced, isExiting, stepScene]);

  // Keyboard navigation
  useEffect(() => {
    if (!visible || isExiting) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleExit();
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') {
        if (document.activeElement?.getAttribute('role') === 'button') return;
        e.preventDefault();
        stepScene(1);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
        if (document.activeElement?.getAttribute('role') === 'button') return;
        e.preventDefault();
        stepScene(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible, isExiting, stepScene, handleExit]);

  // Mobile touch swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current || lockRef.current) return;
    const end = e.changedTouches[0];
    const dy = touchStartRef.current.y - end.clientY;
    const dx = touchStartRef.current.x - end.clientX;
    touchStartRef.current = null;

    if (Math.abs(dy) >= SWIPE_THRESHOLD && Math.abs(dy) > Math.abs(dx)) {
      stepScene(dy > 0 ? 1 : -1);
    } else if (Math.abs(dx) >= SWIPE_THRESHOLD + 12 && Math.abs(dx) > Math.abs(dy)) {
      stepScene(dx > 0 ? 1 : -1);
    }
  };

  const activeScene = INTRO_SCENES[sceneIndex];
  const scenePct = ((sceneIndex + 1) / totalScenes) * 100;

  return (
    <AnimatePresence>
      {visible && !prefersReduced && (
        <motion.div
          key="editorial-interactive-intro"
          initial={{ opacity: 1 }}
          animate={{ opacity: isExiting ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[100] flex flex-col overflow-hidden intro-ivory-grid text-[#102B46]"
          role="dialog"
          aria-modal="true"
          aria-label="India Entry Platform Interactive Introduction"
        >
          {/* Thin top hairline progress driven purely by user scene navigation */}
          <div className="h-[2.5px] w-full bg-[#102B46]/10 shrink-0">
              <motion.div
                className="h-full bg-gradient-to-r from-[#102B46] via-[#244D73] to-[#C69A55]"
                initial={false}
                animate={{ width: `${scenePct}%` }}
                transition={{ duration: 0.52, ease: [0.65, 0, 0.35, 1] }}
              />
          </div>

          {/* Top Bar */}
          <IntroHeader onSkip={handleExit} showSkip={activeScene.kind !== 'closing'} />

          {/* Active Interactive Scene Canvas */}
          <div className="relative flex-1 min-h-0 overflow-y-auto lg:overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeScene.id}
                custom={direction}
                initial={{ opacity: 0, y: direction * 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: direction * -14 }}
                transition={{ duration: 0.48, ease: [0.65, 0, 0.35, 1] }}
                className="h-full w-full will-change-transform"
              >
                {activeScene.kind === 'opening' && (
                  <OpeningScene
                    onBegin={() => goToScene(1)}
                    onJumpToCity={(cityIdx) => goToScene(cityIdx + 1)}
                  />
                )}

                {activeScene.kind === 'city' &&
                  activeScene.cityIndex !== undefined && (
                    <CityScene city={INTRO_CITIES[activeScene.cityIndex]} />
                  )}

                {activeScene.kind === 'journey' && (
                  <WindingJourneyScene onNextScene={() => goToScene(totalScenes - 1)} />
                )}

                {activeScene.kind === 'closing' && (
                  <ClosingScene
                    onEnterWebsite={handleExit}
                    onExploreJourney={() => goToScene(totalScenes - 2)}
                    onRestart={() => goToScene(0)}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom User-Controlled Navigation Dock */}
          <footer className="relative z-30 shrink-0 border-t border-[#102B46]/12 bg-[#F7F4ED] px-4 py-3 sm:px-8 lg:px-12">
            <div className="mx-auto flex max-w-[1340px] items-center justify-between gap-3">
              {/* Previous */}
              <button
                type="button"
                onClick={() => stepScene(-1)}
                disabled={sceneIndex === 0}
                style={{ WebkitTapHighlightColor: 'transparent' }}
                className="font-label-mono inline-flex items-center gap-1.5 rounded-full border border-[#102B46]/22 bg-[#F7F4ED] px-3.5 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#102B46] transition-colors duration-150 hover:border-[#102B46] hover:bg-white/80 disabled:opacity-35 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Previous</span>
              </button>

              {/* Center Scene & City Quick Navigation — zero layout shift, independent hitboxes */}
              <nav
                aria-label="Introduction scenes"
                className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto lg:overflow-visible max-w-[58vw] sm:max-w-none py-0.5"
              >
                {INTRO_SCENES.map((scene, idx) => {
                  const isActive = idx === sceneIndex;
                  const isHovered = hoveredCityId === scene.id;
                  const cityInfo =
                    scene.cityIndex !== undefined ? INTRO_CITIES[scene.cityIndex] : null;
                  return (
                    <div key={scene.id} className="relative shrink-0">
                      <button
                        type="button"
                        onClick={() => goToScene(idx)}
                        onMouseEnter={() => setHoveredCityId(cityInfo ? scene.id : null)}
                        onMouseLeave={() => setHoveredCityId(null)}
                        aria-current={isActive ? 'step' : undefined}
                        title={cityInfo ? `${cityInfo.name} — ${cityInfo.landmarkLabel}` : scene.navLabel}
                        style={{ WebkitTapHighlightColor: 'transparent' }}
                        className={`font-label-mono block rounded-full border px-2.5 sm:px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C69A55] focus-visible:ring-offset-1 focus-visible:ring-offset-[#F7F4ED] ${
                          isActive
                            ? 'border-[#102B46] bg-[#102B46] text-[#F7F4ED]'
                            : 'border-transparent bg-transparent text-[#466A9A] hover:border-[#102B46]/15 hover:bg-white/75 hover:text-[#102B46]'
                        }`}
                      >
                        <span className="hidden lg:inline">{scene.navLabel}</span>
                        <span className="lg:hidden">{scene.shortNavLabel}</span>
                      </button>

                      {/* Floating landmark hint positioned strictly above button (never shifts flex row) */}
                      {isHovered && cityInfo && !isActive && (
                        <span
                          aria-hidden="true"
                          className="font-label-mono pointer-events-none hidden xl:block absolute bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 rounded border border-[#C69A55]/40 bg-[#FAF7F0] px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.12em] text-[#7D5E29] whitespace-nowrap shadow-[0_2px_8px_rgba(16,43,70,0.08)]"
                        >
                          {cityInfo.landmarkLabel}
                        </span>
                      )}
                    </div>
                  );
                })}
              </nav>

              {/* Right Counter + Next / Enter Website */}
              <div className="flex items-center gap-2.5">
                <span className="font-label-mono hidden sm:inline text-[10.5px] tabular-nums text-[#667085]">
                  {String(sceneIndex + 1).padStart(2, '0')} /{' '}
                  {String(totalScenes).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    sceneIndex === totalScenes - 1 ? handleExit() : stepScene(1)
                  }
                  style={{ WebkitTapHighlightColor: 'transparent' }}
                  className="font-label-mono inline-flex items-center gap-1.5 rounded-full bg-[#102B46] px-4 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#F7F4ED] transition-colors duration-150 hover:bg-[#1D4066]"
                >
                  <span>
                    {sceneIndex === totalScenes - 1 ? 'Enter Site' : 'Next'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#D9B67A]" />
                </button>
              </div>
            </div>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
