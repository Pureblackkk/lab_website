import React from 'react';
import LabLogoSvg from '@/assets/lab-logo.svg';

interface LabLogoProps {
  variant?: 'full' | 'icon-only';
  className?: string;
  onClick?: () => void;
}

const LabLogo: React.FC<LabLogoProps> = ({ variant = 'full', className = '', onClick }) => {
  return (
    <div
      className={`lab-logo ${variant} ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
    >
      <img src={LabLogoSvg} alt="Lab Logo" className="w-auto h-auto" />
    </div>
  );
};

export default LabLogo;
