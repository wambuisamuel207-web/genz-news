import React, { useState, useEffect } from 'react';

interface AdPlayerModalProps {
    onAdComplete: () => void;
    closeModal: () => void;
}

const AdPlayerModal: React.FC<AdPlayerModalProps> = ({ onAdComplete, closeModal }) => {
    const AD_DURATION = 5000; // 5 seconds
    const [progress, setProgress] = useState(0);
    const [isAdFinished, setIsAdFinished] = useState(false);

    useEffect(() => {
        const startTime = Date.now();
        const interval = setInterval(() => {
            const elapsedTime = Date.now() - startTime;
            const currentProgress = Math.min((elapsedTime / AD_DURATION) * 100, 100);
            setProgress(currentProgress);

            if (elapsedTime >= AD_DURATION) {
                clearInterval(interval);
                setIsAdFinished(true);
            }
        }, 100);

        return () => clearInterval(interval);
    }, []);

    const handleClaimReward = () => {
        onAdComplete();
    };

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4"
            onClick={closeModal}
        >
            <div 
                className="bg-brand-secondary rounded-lg w-full max-w-2xl p-6 shadow-2xl flex flex-col"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-white">Sponsored Content</h2>
                    <button onClick={closeModal} className="text-gray-400 hover:text-white">&times;</button>
                </div>
                
                <div className="aspect-video bg-black rounded-md flex items-center justify-center text-white mb-4">
                    <p>Your ad is playing...</p>
                </div>

                <div className="w-full bg-gray-700 rounded-full h-2.5 mb-4">
                    <div 
                        className="bg-brand-highlight h-2.5 rounded-full transition-all duration-100 ease-linear" 
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>

                <button
                    onClick={handleClaimReward}
                    disabled={!isAdFinished}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-md transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed"
                >
                    {isAdFinished ? 'Thanks for your support!' : `Please wait... (${Math.round(progress)}%)`}
                </button>
            </div>
        </div>
    );
};

export default AdPlayerModal;
