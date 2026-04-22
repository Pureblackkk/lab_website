import React from 'react';
import { TeamMember as TeamMemberType } from '@/data/team/types';
import { getImageUrl } from '@/utils/images';

interface TeamMemberCardProps {
  member: TeamMemberType;
}

const TeamMemberCard: React.FC<TeamMemberCardProps> = ({ member }) => {
  const imageUrl = getImageUrl(member.image);

  return (
    <div className="flex flex-col items-center w-[300px] bg-gray-50 rounded-lg p-6">
      {/* Image */}
      <div className="w-[150px] h-[150px] bg-gray-200 rounded-full flex items-center justify-center mb-4 overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={member.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-gray-400 text-sm text-center px-2">No Image</span>
        )}
      </div>

      {/* Name */}
      <h3 className="text-[16px] font-bold text-black mb-1 text-center">{member.name}</h3>

      {/* Post */}
      <p className="text-[14px] text-gray-600 mb-3 text-center">{member.post}</p>

      {/* Email */}
      <p className="text-[14px] text-gray-500 mb-4 text-center">{member.email}</p>

      {/* Profile Link */}
      <a
        href={member.profileLink}
        className="text-gray-400 hover:text-gray-600 transition-colors"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </a>
    </div>
  );
};

export default TeamMemberCard;