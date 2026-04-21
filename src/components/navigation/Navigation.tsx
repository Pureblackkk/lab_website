import React from 'react';

export interface NavigationProps {
  variant: 'horizontal' | 'vertical';
  position?: 'top-right' | 'left-side';
}

const Navigation: React.FC<NavigationProps> = ({ variant = 'horizontal', position = 'top-right' }) => {
  const items = ['ABOUT', 'NEW & EVENTS', 'RESEARCH AND AWARDS', 'VIDEO', 'TEAM'];

  const baseClasses = 'font-semibold tracking-widest text-sm text-black';

  const horizontalClasses = 'flex flex-row gap-10 items-center';
  const verticalClasses = 'flex flex-col gap-8';

  const positionClasses = position === 'top-right' ? 'justify-end' : 'justify-start';

  const containerClasses = `${baseClasses} ${variant === 'horizontal' ? horizontalClasses : verticalClasses} ${positionClasses}`;

  return (
    <nav className={containerClasses}>
      {items.map((item) => (
        <span key={item} className="cursor-pointer hover:opacity-70 transition-opacity">
          {item}
        </span>
      ))}
    </nav>
  );
};

export default Navigation;
