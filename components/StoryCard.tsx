
import React from 'react';

interface StoryCardProps {
  story: string;
}

export const StoryCard: React.FC<StoryCardProps> = ({ story }) => {
  return (
    <div className="bg-gradient-to-br from-gray-700/50 to-gray-800/50 rounded-lg p-6 border border-gray-600 shadow-inner">
      <p className="text-gray-200 leading-relaxed whitespace-pre-wrap">
        {story}
      </p>
    </div>
  );
};
