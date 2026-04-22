import React from 'react';
import { TeamMember as TeamMemberType } from '@/data/team/types';
import TeamMemberCard from './TeamMemberCard';

interface TeamGridProps {
  members: TeamMemberType[];
}

const TeamGrid: React.FC<TeamGridProps> = ({ members }) => {
  if (members.length === 0) {
    return (
      <div className="text-center text-gray-400 py-12">
        No team members to display
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-6">
      {members.map((member) => (
        <TeamMemberCard key={member.id} member={member} />
      ))}
    </div>
  );
};

export default TeamGrid;