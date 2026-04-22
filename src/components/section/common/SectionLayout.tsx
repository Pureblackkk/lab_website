import React from 'react';
import LabLogo from '@/components/common/LabLogo';

interface SectionLayoutProps {
  title: string;
  children: React.ReactNode;
  currentSection?: string;
  onNavigate?: (section: string) => void;
  onBackToMain?: () => void;
}

const SectionLayout: React.FC<SectionLayoutProps> = ({
  title,
  children,
  currentSection = '',
  onNavigate,
  onBackToMain,
}) => {
  const navItems = ['ABOUT', 'NEW & EVENTS', 'RESEARCH AND AWARDS', 'VIDEO', 'TEAM'];

  const handleNavClick = (item: string) => {
    if (onNavigate) {
      onNavigate(item);
    }
  };

  return (
    <div className="fixed inset-0 bg-white flex flex-col overflow-hidden">
      {/* Left side */}
      <div className="absolute left-0 top-0 bottom-0 w-[300px] flex flex-col bg-white z-10">
        {/* Top: Lab Logo */}
        <div className="h-[120px] flex items-center px-[40px]">
          <LabLogo variant="full" onClick={onBackToMain} />
        </div>

        {/* Bottom: Vertical Navigation */}
        <div className="flex-1 flex items-center justify-center">
          <nav className="flex flex-col gap-8">
            {navItems.map((item) => (
              <span
                key={item}
                onClick={() => handleNavClick(item)}
                className={`cursor-pointer hover:opacity-70 transition-opacity tracking-widest text-sm font-semibold ${
                  currentSection.toUpperCase() === item.toUpperCase()
                    ? 'text-black'
                    : 'text-gray-400'
                }`}
              >
                {item}
              </span>
            ))}
          </nav>
        </div>
      </div>

      {/* Right side */}
      <div className="absolute left-[300px] top-0 bottom-0 right-0 flex flex-col overflow-hidden">
        {/* Top: Section Title */}
        <div className="h-[120px] flex items-center px-[60px] border-gray-200 relative">
          <h1 className="text-3xl font-bold tracking-wider text-black relative z-10">{title}</h1>
          <span className="absolute left-[60px] right-[60px] h-[18px] bg-gray-400 top-1/2 -translate-y-1/2 opacity-[0.3] mr-[-100px]" />
        </div>

        {/* Bottom: Section Content */}
        <div className="flex-1 overflow-y-auto px-[60px] py-8">
          {children}
        </div>
      </div>
    </div>
  );
};

export default SectionLayout;