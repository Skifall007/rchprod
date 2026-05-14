import React from 'react';
import { Link } from 'react-router-dom';

type BrandLogoProps = {
  sizeClassName?: string;
  className?: string;
  variant?: 'hero' | 'navbar';
};

const BrandLogo: React.FC<BrandLogoProps> = ({
  sizeClassName = 'w-[92px] sm:w-[98px] md:w-[102px] lg:w-[108px]',
  className = '',
  variant = 'navbar',
}) => {
  return (
    <Link
      to="/"
      aria-label="Retour a l'accueil"
      className={`brand-logo brand-logo--${variant} inline-flex rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent ${className}`.trim()}
    >
      <span className={`brand-logo__frame relative block ${sizeClassName}`.trim()}>
        <img
          src="/images/LOGO-BLANC-COMPLET.png"
          alt="Logo Côme Roche"
          className="brand-logo__base block h-auto w-full"
          draggable={false}
        />
        <span
          aria-hidden="true"
          className="brand-logo__fill brand-logo__fill--brand pointer-events-none absolute inset-0"
        />
      </span>
    </Link>
  );
};

export default BrandLogo;
