import React from 'react';
import { motion } from 'framer-motion';
import type { IntroCity } from '../../data/introData';
import { CityIllustration } from './CityIllustration';

interface CitySceneProps {
  city: IntroCity;
}

const SectorChips: React.FC<{ sectors: string[]; align?: 'left' | 'center' }> = ({
  sectors,
  align = 'left',
}) => (
  <div
    className={`flex flex-wrap gap-2 ${
      align === 'center' ? 'justify-center' : 'justify-start'
    }`}
  >
    {sectors.map((sector) => (
      <span
        key={sector}
        className="font-label-mono rounded-full border border-[#102B46]/20 bg-white/75 px-3 py-1 text-[10.5px] font-medium uppercase tracking-[0.1em] text-[#244D73]"
      >
        {sector}
      </span>
    ))}
  </div>
);

/**
 * Intentionally varied editorial layouts across the 5 Indian business destinations
 * so each scene reads as a bespoke architectural magazine spread rather than a
 * repeating left/right split-screen template.
 */
export const CityScene: React.FC<CitySceneProps> = ({ city }) => {
  // Variant 1 — MUMBAI: Centered Monumental Editorial Poster
  if (city.layoutVariant === 'poster') {
    return (
      <div className="mx-auto flex h-full w-full max-w-[1160px] flex-col justify-center px-5 py-4 sm:px-8 lg:px-10 gap-4 sm:gap-5">
        <div className="text-center space-y-1.5">
          <div className="font-label-mono inline-flex items-center gap-2.5 text-[10.5px] uppercase tracking-[0.24em] text-[#244D73]">
            <span>Destination {city.orderLabel} / 05</span>
            <span className="text-[#C69A55]">•</span>
            <span>{city.region}</span>
          </div>
          <h2 className="font-editorial text-[44px] sm:text-[60px] lg:text-[72px] font-normal uppercase leading-[0.95] tracking-[0.18em] text-[#102B46]">
            {city.name}
          </h2>
          <p className="font-editorial italic text-[19px] sm:text-[23px] text-[#466A9A]">
            {city.tagline}
          </p>
        </div>

        <div className="mx-auto w-full max-w-[660px] lg:max-w-[700px]">
          <CityIllustration
            cityId={city.id}
            landmarkLabel={city.landmarkLabel}
            architecturalNote={city.architecturalNote}
          />
        </div>

        <div className="mx-auto flex max-w-[820px] flex-col items-center gap-3 text-center">
          <p className="text-[13.5px] sm:text-[14.5px] leading-relaxed text-[#4A5568]">
            {city.description}
          </p>
          <SectorChips sectors={city.sectors} align="center" />
        </div>
      </div>
    );
  }

  // Variant 2 — DELHI NCR: Text Left, Architectural Plate Right (Asymmetric 42/58)
  if (city.layoutVariant === 'split-right') {
    return (
      <div className="mx-auto flex h-full w-full max-w-[1280px] flex-col justify-center px-5 py-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-4 text-left"
          >
            <div className="flex items-center gap-2.5">
              <span className="font-label-mono rounded bg-[#102B46] px-2 py-0.5 text-[10px] font-medium tracking-[0.14em] text-[#D9B67A]">
                {city.orderLabel} / 05
              </span>
              <span className="font-label-mono text-[10.5px] uppercase tracking-[0.2em] text-[#244D73]">
                {city.region}
              </span>
            </div>

            <h2 className="font-editorial text-[42px] sm:text-[54px] xl:text-[64px] font-normal uppercase leading-[0.98] tracking-[0.1em] text-[#102B46]">
              {city.name}
            </h2>

            <p className="font-editorial italic text-[20px] sm:text-[23px] text-[#466A9A] border-l-2 border-[#C69A55] pl-3.5">
              {city.tagline}
            </p>

            <p className="text-[14px] leading-relaxed text-[#4A5568]">
              {city.description}
            </p>

            <div className="pt-1">
              <SectorChips sectors={city.sectors} />
            </div>
          </motion.div>

          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#102B46]/12 bg-white/40 p-4 sm:p-6">
              <CityIllustration
                cityId={city.id}
                landmarkLabel={city.landmarkLabel}
                architecturalNote={city.architecturalNote}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Variant 3 — BENGALURU: Wide Panoramic Plate + 3-Column Editorial Strip
  if (city.layoutVariant === 'panoramic') {
    return (
      <div className="mx-auto flex h-full w-full max-w-[1220px] flex-col justify-center px-5 py-4 sm:px-8 lg:px-10 gap-5">
        <div className="w-full max-w-[820px] mx-auto">
          <CityIllustration
            cityId={city.id}
            landmarkLabel={city.landmarkLabel}
            architecturalNote={city.architecturalNote}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 border-t border-[#102B46]/20 pt-5 md:grid-cols-12 md:items-start">
          <div className="md:col-span-4 space-y-1">
            <div className="font-label-mono text-[10.5px] uppercase tracking-[0.22em] text-[#9E783B]">
              {city.orderLabel} / 05 — {city.region}
            </div>
            <h2 className="font-editorial text-[36px] sm:text-[46px] font-normal uppercase leading-none tracking-[0.12em] text-[#102B46]">
              {city.name}
            </h2>
          </div>

          <div className="md:col-span-5 space-y-1.5">
            <p className="font-editorial italic text-[20px] text-[#244D73]">
              {city.tagline}
            </p>
            <p className="text-[13.5px] leading-relaxed text-[#4A5568]">
              {city.description}
            </p>
          </div>

          <div className="md:col-span-3 md:flex md:flex-col md:items-end gap-2">
            <span className="font-label-mono text-[9.5px] uppercase tracking-[0.18em] text-[#667085] mb-1.5 block">
              Proposed Focus Sectors
            </span>
            <SectorChips sectors={city.sectors} />
          </div>
        </div>
      </div>
    );
  }

  // Variant 4 — HYDERABAD: Architectural Plate Left, Editorial Column Right
  if (city.layoutVariant === 'split-left') {
    return (
      <div className="mx-auto flex h-full w-full max-w-[1280px] flex-col justify-center px-5 py-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="relative rounded-lg border-y border-[#102B46]/18 bg-white/30 px-4 py-5 sm:px-8">
              <div className="mx-auto max-w-[540px]">
                <CityIllustration
                  cityId={city.id}
                  landmarkLabel={city.landmarkLabel}
                  architecturalNote={city.architecturalNote}
                />
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 order-1 lg:order-2 space-y-4"
          >
            <div className="font-label-mono flex items-center gap-2 text-[10.5px] uppercase tracking-[0.22em] text-[#244D73]">
              <span className="h-2 w-2 rounded-full bg-[#C69A55]" aria-hidden="true" />
              <span>
                {city.orderLabel} / 05 • {city.region}
              </span>
            </div>

            <h2 className="font-editorial text-[42px] sm:text-[54px] xl:text-[62px] font-normal uppercase leading-[0.98] tracking-[0.11em] text-[#102B46]">
              {city.name}
            </h2>

            <p className="font-editorial italic text-[20px] sm:text-[23px] text-[#466A9A]">
              {city.tagline}
            </p>

            <p className="text-[14px] leading-relaxed text-[#4A5568]">
              {city.description}
            </p>

            <div className="pt-1">
              <SectorChips sectors={city.sectors} />
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // Variant 5 — CHENNAI: Framed Blueprint Feature Spread
  return (
    <div className="mx-auto flex h-full w-full max-w-[1220px] flex-col justify-center px-5 py-4 sm:px-8 lg:px-10 gap-5">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 border-b border-[#102B46]/20 pb-3.5">
        <div>
          <span className="font-label-mono text-[10.5px] uppercase tracking-[0.24em] text-[#9E783B]">
            Destination {city.orderLabel} / 05 • {city.region}
          </span>
          <h2 className="font-editorial text-[40px] sm:text-[54px] font-normal uppercase leading-none tracking-[0.15em] text-[#102B46] mt-1">
            {city.name}
          </h2>
        </div>
        <p className="font-editorial italic text-[19px] sm:text-[22px] text-[#466A9A] md:text-right">
          {city.tagline}
        </p>
      </div>

      {/* Double-hairline framed elevation plate */}
      <div className="relative rounded-md border border-[#102B46]/22 bg-white/45 p-2">
        <div className="rounded border border-[#C69A55]/45 px-3 py-4 sm:px-8 sm:py-5">
          <div className="mx-auto max-w-[740px]">
            <CityIllustration
              cityId={city.id}
              landmarkLabel={city.landmarkLabel}
              architecturalNote={city.architecturalNote}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <p className="max-w-2xl text-[13.5px] sm:text-[14px] leading-relaxed text-[#4A5568]">
          {city.description}
        </p>
        <SectorChips sectors={city.sectors} />
      </div>
    </div>
  );
};
