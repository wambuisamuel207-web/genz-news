import React from 'react';
import AdCard from '../components/AdCard';
import type { User } from '../types';

interface RewardsTabProps {
    user: User | null;
    onWatchAd: () => void;
}

const RewardsTab: React.FC<RewardsTabProps> = ({ user, onWatchAd }) => {
    return (
        <div>
            <h2 className="text-3xl font-bold mb-2 text-white">Rewards Center</h2>
            <p className="text-brand-text-secondary mb-8">Support GenzNews by watching a short ad and earn rewards!</p>

            {user ? (
                <div className="bg-brand-secondary p-8 rounded-lg text-center">
                    <h3 className="text-2xl font-bold text-white">Your Balance</h3>
                    <div className="flex items-center justify-center space-x-4 my-4">
                        <span className="text-5xl text-brand-highlight">💰</span>
                        <span className="text-6xl font-bold text-white">{user.rewards}</span>
                    </div>
                    <p className="text-brand-text-secondary mb-6">You have {user.rewards} points. Keep watching to earn more!</p>
                    <div className="max-w-sm mx-auto">
                        <AdCard onWatchAd={onWatchAd} />
                    </div>
                </div>
            ) : (
                <div className="bg-brand-secondary p-8 rounded-lg text-center">
                    <h3 className="text-xl font-bold text-white mb-4">Sign In to Earn Rewards</h3>
                    <p className="text-brand-text-secondary mb-6">Create an account or sign in to start collecting points by watching ads. Your support helps keep our news free!</p>
                    <button 
                        onClick={onWatchAd}
                        className="bg-brand-accent hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
                    >
                        Sign In & Watch
                    </button>
                </div>
            )}

            <div className="mt-12 text-center">
                <h3 className="text-xl font-bold text-white mb-4">Why watch ads?</h3>
                <p className="text-brand-text-secondary max-w-2xl mx-auto">
                    Advertisements are our primary source of revenue. By watching a short ad, you directly support our team of journalists and developers, helping us to continue delivering high-quality, up-to-the-minute news content for free. Thank you for your support!
                </p>
            </div>
        </div>
    );
};

export default RewardsTab;