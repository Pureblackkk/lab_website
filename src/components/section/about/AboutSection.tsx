import React from 'react';
import { AboutData as AboutDataType } from '@/data/about/types';
import { getImageUrl } from '@/utils/images';

interface AboutSectionProps {
  data: AboutDataType;
}

const AboutSection: React.FC<AboutSectionProps> = ({ data }) => {
  const imageUrl = getImageUrl(data.image);

  return (
    <div className="flex flex-col gap-6">
      {/* Header Image */}
      <div className="w-full flex justify-center">
        <div className="w-full max-w-[1200px] h-[400px] bg-gray-200 rounded-lg overflow-hidden flex items-center justify-center">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt="About header"
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-gray-400 text-sm">No Image</span>
          )}
        </div>
      </div>

      {/* Introduction */}
      <div className="w-full max-w-[1200px] px-4">
        <p className="text-base text-gray-700 leading-relaxed">{data.introduction}</p>
      </div>
    </div>
  );
};

export default AboutSection;