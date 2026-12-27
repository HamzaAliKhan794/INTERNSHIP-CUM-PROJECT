import React from 'react';
import { BrandLogo } from '../common/BrandLogo';
import { SkipIntroButton } from './SkipIntroButton';

interface IntroHeaderProps {
  onSkip: () => void;
  showSkip?: boolean;
}

export const IntroHeader: React.FC<IntroHeaderProps> = ({
  onSkip,
  showSkip = true,
}) => {
  return (
    <header className="relative z-30 flex items-center justify-between px-5 py-4 sm:px-8 sm:py-5 lg:px-12 lg:py-6">
      <div className="flex items-center gap-3">
        <BrandLogo variant="dark" />
      </div>

      {showSkip && <SkipIntroButton onClick={onSkip} />}
    </header>
  );
};
