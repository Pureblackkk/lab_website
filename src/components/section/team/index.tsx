import React from 'react';
import SectionLayout from '@/components/section/common/SectionLayout';
import TeamGrid from './TeamGrid';
import { TeamMember } from '@/data/team/types';
import { parseJSONL } from '@/utils/jsonl';

// Load team members from JSONL
import membersJson from '@/data/team/members.jsonl?raw';
const members: TeamMember[] = parseJSONL<TeamMember>(membersJson);

interface TeamSectionProps {
  currentSection: string;
  onNavigate: (section: string) => void;
  onBackToMain?: () => void;
}

const TeamSection: React.FC<TeamSectionProps> = ({
  currentSection,
  onNavigate,
  onBackToMain,
}) => {
  return (
    <SectionLayout
      title="Team"
      currentSection={currentSection}
      onNavigate={onNavigate}
      onBackToMain={onBackToMain}
    >
      <TeamGrid members={members} />
    </SectionLayout>
  );
};

export default TeamSection;