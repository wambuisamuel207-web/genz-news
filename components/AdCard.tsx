import React from 'react';

interface AdCardProps {
    onWatchAd: () => void;
}

const AdCard: React.FC<AdCardProps> = ({ onWatchAd }) => {
    return (
        <div className="bg-brand-highlight text-brand-primary rounded-lg shadow-md overflow-hidden flex flex-col justify-between p-6 transform hover:scale-105 transition-transform duration-300">
            <div>
                <p className="font-bold text-xs uppercase tracking-wider">Sponsored</p>
                <h3 className="text-xl font-bold my-2">The Future of Tech is Here!</h3>
                <p className="text-sm opacity-80">Discover our revolutionary new gadget that will change your life. Limited time offer!</p>
            </div>
            <button
                onClick={onWatchAd}
                className="mt-4 bg-brand-primary hover:bg-black text-white font-bold py-2 px-4 rounded-full transition-colors w-full text-sm"
            >
                Support GenzNews
            </button>
        </div>
    );
};

export default AdCard;
