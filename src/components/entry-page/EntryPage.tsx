import React from 'react';
import QuestionIconSvg from '../../../assets/question-icon.svg';
import ExclamationIconSvg from '../../../assets/exclamation-icon.svg';
import LabLogoSvg from '../../../assets/lab-logo.svg';

interface EntryPageProps {
  onEnter: () => void;
}

const EntryPage: React.FC<EntryPageProps> = ({ onEnter }) => {
  return (
    <div className="fixed inset-0 bg-white flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-white" />

      {/* Left side: Question icon + Novice label */}
      <div
        className="absolute left-[360px] top-[435px] flex flex-col items-center cursor-pointer group"
        onClick={onEnter}
      >
        <div className="w-[49px] h-[49px] rounded-full bg-[#5F6F89] flex items-center justify-center group-hover:scale-110 transition-transform">
          <img src={QuestionIconSvg} alt="?" className="w-6 h-6" />
        </div>
        <span className="mt-3 text-[#5F6F89] font-bold text-lg tracking-wide">Novice</span>
      </div>

      {/* Right side: Exclamation icon + Knowledge/Visualization labels */}
      <div
        className="absolute right-[360px] top-[435px] flex flex-col items-center cursor-pointer group"
        onClick={onEnter}
      >
        <div className="w-[49px] h-[49px] rounded-full bg-[#90A0BF] flex items-center justify-center group-hover:scale-110 transition-transform">
          <img src={ExclamationIconSvg} alt="!" className="w-6 h-6" />
        </div>
        <div className="mt-3 text-right">
          <span className="block text-[#5F6F89] font-bold text-lg tracking-wide">Knowledge</span>
          <span className="block text-[#60708A] font-bold text-xl tracking-wide">Visualization</span>
        </div>
      </div>

      {/* Center: Overlapping circles logo (not clickable) */}
      <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="relative w-[87px] h-[63px]">
          <img src={LabLogoSvg} alt="Logo" className="w-full h-full" />
        </div>
      </div>
    </div>
  );
};

export default EntryPage;
