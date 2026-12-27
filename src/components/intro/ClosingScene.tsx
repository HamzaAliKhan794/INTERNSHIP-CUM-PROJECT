import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, RotateCcw } from 'lucide-react';
import indiaMapImg from '../../assets/intro-india-map.jpg';

interface ClosingSceneProps {
  onEnterWebsite: () => void;
  onExploreJourney: () => void;
  onRestart: () => void;
}

export const ClosingScene: React.FC<ClosingSceneProps> = ({
  onEnterWebsite,
  onExploreJourney,
  onRestart,
}) => {
  return (
    <div className="relative mx-auto flex h-full w-full max-w-[1160px] flex-col items-center justify-center px-6 py-8 text-center">
      {/* Subtle gold geometric India map watermark behind finale */}
      <img
        src={indiaMapImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 m-auto h-[72%] max-h-[520px] w-auto object-contain opacity-[0.22] intro-sketch-blend"
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-2xl space-y-5"
      >
        <div className="font-label-mono inline-flex items-center gap-2.5 text-[10.5px] uppercase tracking-[0.24em] text-[#9E783B]">
          <span className="h-[1px] w-6 bg-[#C69A55]" aria-hidden="true" />
          <span>India Entry Platform</span>
          <span className="h-[1px] w-6 bg-[#C69A55]" aria-hidden="true" />
        </div>

        <h2 className="font-editorial text-[36px] sm:text-[52px] lg:text-[60px] font-medium leading-[1.08] text-[#102B46]">
          From Global Ambition to an Indian Business Presence.
        </h2>

        <p className="mx-auto max-w-xl text-[14.5px] sm:text-[16px] leading-relaxed text-[#4A5568]">
          Understand the Indian market, prepare your documents, connect with qualified
          professionals and manage your India-entry journey through one integrated
          platform.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
          <button
            type="button"
            onClick={onEnterWebsite}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#102B46] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F4ED] shadow-sm transition hover:bg-[#1C3F64]"
          >
            <span>Enter Website</span>
            <ArrowRight className="h-4 w-4 text-[#D9B67A]" />
          </button>

          <button
            type="button"
            onClick={onExploreJourney}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#102B46]/28 bg-[#F7F4ED]/90 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#102B46] transition hover:border-[#102B46]"
          >
            <Compass className="h-4 w-4 text-[#9E783B]" />
            <span>Explore the Journey</span>
          </button>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={onRestart}
            className="font-label-mono inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#667085] transition hover:text-[#102B46]"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Restart Overview</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
