import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import indiaMapImg from '../../assets/intro-india-map.jpg';
import { INTRO_CITIES } from '../../data/introData';

interface OpeningSceneProps {
  onBegin: () => void;
  onJumpToCity: (cityIndex: number) => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const OpeningScene: React.FC<OpeningSceneProps> = ({
  onBegin,
  onJumpToCity,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="mx-auto flex h-full w-full max-w-[1340px] flex-col justify-center px-5 py-6 sm:px-8 lg:px-12">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Masthead */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.58, ease: EASE_EDITORIAL }}
          className="lg:col-span-6 space-y-5 text-center lg:text-left will-change-transform"
        >
          <div className="inline-flex items-center gap-2.5">
            <span className="h-[1px] w-7 bg-[#C69A55]" aria-hidden="true" />
            <span className="font-label-mono text-[10.5px] font-medium uppercase tracking-[0.24em] text-[#244D73]">
              Interactive Platform Overview
            </span>
          </div>

          <h1 className="font-editorial text-[42px] sm:text-[56px] xl:text-[68px] font-medium uppercase leading-[1.02] tracking-[0.06em] text-[#102B46]">
            India Entry Platform
          </h1>

          <p className="font-editorial italic text-[22px] sm:text-[28px] text-[#466A9A] leading-snug">
            Connecting Global Businesses to India.
          </p>

          <p className="mx-auto lg:mx-0 max-w-lg text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#4A5568]">
            Explore five proposed Indian business destinations and walk step by step
            through our seven-stage India-entry journey — entirely at your own pace.
          </p>

          {/* Priority corridors strip */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
            {['Japan', 'United States', 'Singapore', 'Mauritius'].map((country) => (
              <span
                key={country}
                className="font-label-mono rounded-full border border-[#102B46]/18 bg-white/70 px-3 py-1 text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#244D73]"
              >
                {country}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-3">
            <button
              type="button"
              onClick={onBegin}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#102B46] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F4ED] transition-colors duration-200 hover:bg-[#1D4066]"
            >
              <span>Explore Cities</span>
              <ArrowRight className="h-4 w-4 text-[#D9B67A]" />
            </button>

            <span className="font-label-mono inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.14em] text-[#667085]">
              <ArrowDown className="h-3.5 w-3.5 text-[#C69A55]" />
              <span>Scroll or swipe to navigate</span>
            </span>
          </div>
        </motion.div>

        {/* Right Gold Geometric Mesh India Map with Precision Non-Overlapping Leader Labels */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.68, delay: 0.08, ease: EASE_EDITORIAL }}
          className="lg:col-span-6 flex items-center justify-center will-change-transform"
        >
          <div className="relative w-full max-w-[380px] sm:max-w-[460px] lg:max-w-[520px] aspect-square select-none overflow-visible">
            <img
              src={indiaMapImg}
              alt="Geometric gold line map of India showing Mumbai, Delhi NCR, Bengaluru, Hyderabad, and Chennai"
              className="h-full w-full object-contain intro-sketch-blend"
            />

            {/* Hairline SVG leader lines connecting accurate geographical pins to separated labels */}
            <svg
              viewBox="0 0 100 100"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              aria-hidden="true"
            >
              {INTRO_CITIES.map((city, idx) => {
                const { pinX, pinY, labelX, labelY } = city.mapLabel;
                const isHovered = hoveredId === city.id;
                const elbowX =
                  labelX < pinX ? pinX - (pinX - labelX) * 0.45 : pinX + (labelX - pinX) * 0.45;
                const d = `M ${pinX} ${pinY} L ${elbowX} ${labelY} L ${labelX} ${labelY}`;

                return (
                  <g key={`leader-${city.id}`}>
                    <motion.path
                      d={d}
                      fill="none"
                      stroke={isHovered ? '#102B46' : '#466A9A'}
                      strokeOpacity={isHovered ? 0.95 : 0.55}
                      strokeWidth={isHovered ? '0.45' : '0.3'}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{
                        duration: 0.55,
                        delay: 0.25 + idx * 0.08,
                        ease: EASE_EDITORIAL,
                      }}
                    />
                    <motion.circle
                      cx={labelX}
                      cy={labelY}
                      r={isHovered ? '0.7' : '0.45'}
                      fill={isHovered ? '#C69A55' : '#466A9A'}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3, delay: 0.5 + idx * 0.08 }}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Accurate geographical pin markers */}
            {INTRO_CITIES.map((city, idx) => {
              const isHovered = hoveredId === city.id;
              return (
                <motion.button
                  key={`pin-${city.id}`}
                  type="button"
                  onClick={() => onJumpToCity(idx)}
                  onMouseEnter={() => setHoveredId(city.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(city.id)}
                  onBlur={() => setHoveredId(null)}
                  style={{ left: `${city.mapLabel.pinX}%`, top: `${city.mapLabel.pinY}%` }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.38, delay: 0.18 + idx * 0.07, ease: EASE_EDITORIAL }}
                  aria-label={`Jump to ${city.name}`}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20 flex h-5 w-5 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69A55]"
                >
                  <span
                    className={`inline-flex h-3 w-3 rounded-full border-[1.5px] border-[#F7F4ED] transition-all duration-200 ${
                      isHovered
                        ? 'scale-125 bg-[#C69A55] shadow-[0_0_0_4px_rgba(198,154,85,0.28)]'
                        : 'bg-[#102B46] shadow-[0_0_0_3px_rgba(198,154,85,0.22)]'
                    }`}
                  />
                </motion.button>
              );
            })}

            {/* Non-overlapping separated city label pills (readable at every viewport) */}
            {INTRO_CITIES.map((city, idx) => {
              const isHovered = hoveredId === city.id;
              const isRightAligned = city.mapLabel.align === 'right';
              return (
                <motion.button
                  key={`label-${city.id}`}
                  type="button"
                  onClick={() => onJumpToCity(idx)}
                  onMouseEnter={() => setHoveredId(city.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(city.id)}
                  onBlur={() => setHoveredId(null)}
                  style={{
                    left: `${city.mapLabel.labelX}%`,
                    top: `${city.mapLabel.labelY}%`,
                    transform: isRightAligned
                      ? 'translate(-100%, -50%)'
                      : 'translate(0%, -50%)',
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.42, delay: 0.35 + idx * 0.08, ease: EASE_EDITORIAL }}
                  className={`font-label-mono absolute z-30 rounded border px-2 py-0.5 text-[8.5px] sm:text-[9.5px] lg:text-[10px] font-semibold uppercase tracking-[0.11em] whitespace-nowrap shadow-[0_2px_8px_rgba(16,43,70,0.08)] transition-colors duration-200 ${
                    isHovered
                      ? 'border-[#102B46] bg-[#102B46] text-[#F7F4ED]'
                      : 'border-[#102B46]/20 bg-[#FAF8F2]/96 text-[#102B46] hover:border-[#102B46]'
                  }`}
                >
                  {city.mapLabel.shortText}
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
