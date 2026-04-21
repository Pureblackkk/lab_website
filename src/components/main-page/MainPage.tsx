import React from 'react';
import LabLogo from '@/components/common/LabLogo';
import Navigation from '@/components/navigation/Navigation';

const MainPage: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-white overflow-auto">
      {/* Top-left: LabLogo */}
      <div className="absolute left-[40px] top-[40px]">
        <LabLogo variant="icon-only" />
      </div>

      {/* Top-right: Navigation */}
      <div className="absolute right-[1190px] top-[72px]">
        <Navigation variant="horizontal" position="top-right" />
      </div>

      {/* Main content area - placeholder for future modules */}
      <div className="pt-[150px] px-20">
        <h1 className="text-4xl font-bold text-gray-800">Welcome to Our Lab</h1>
        <p className="mt-4 text-gray-600">Modules coming soon: ABOUT, NEWS & EVENTS, RESEARCH, VIDEO, TEAM</p>
      </div>
    </div>
  );
};

export default MainPage;
