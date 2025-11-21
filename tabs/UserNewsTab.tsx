import React from 'react';
import AdCard from '../components/AdCard';

interface UserNewsTabProps {
    onWatchAd: () => void;
}

const UserNewsTab: React.FC<UserNewsTabProps> = ({ onWatchAd }) => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-white">User Live Updates</h2>
      <div className="bg-brand-secondary p-8 rounded-lg text-center mb-8">
        <p className="text-brand-text-secondary">This feature is coming soon! Get ready to share your own news and updates with the community.</p>
      </div>
      <div className="max-w-md mx-auto">
        <h3 className="text-xl font-bold text-center mb-4 text-white">Support Us!</h3>
        <AdCard onWatchAd={onWatchAd} />
      </div>
    </div>
  );
};

export default UserNewsTab;