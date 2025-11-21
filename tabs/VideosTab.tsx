
import React, { useState, useCallback, useEffect } from 'react';
import { generateVideo, checkVideoOperation } from '../services/geminiService';
import LoadingSpinner from '../components/LoadingSpinner';

// FIX: Removed conflicting global declaration for window.aistudio.
// The types are assumed to be provided by the execution environment.

const VideosTab: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [loadingMessage, setLoadingMessage] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [apiKeySelected, setApiKeySelected] = useState(false);

    const reassuringMessages = [
        "Warming up the AI generators...",
        "Composing pixels into a masterpiece...",
        "This might take a few moments...",
        "Teaching the AI about cinematography...",
        "Rendering your vision into reality...",
        "Almost there, adding the final touches..."
    ];

    useEffect(() => {
        const checkKey = async () => {
            if (window.aistudio && typeof window.aistudio.hasSelectedApiKey === 'function') {
                const hasKey = await window.aistudio.hasSelectedApiKey();
                setApiKeySelected(hasKey);
            }
        };
        checkKey();
    }, []);

    const handleSelectKey = async () => {
        if (window.aistudio && typeof window.aistudio.openSelectKey === 'function') {
            await window.aistudio.openSelectKey();
            // Assume success and proceed. Race condition handled by re-checking on error.
            setApiKeySelected(true); 
        } else {
            setError("API key selection is not available in this environment.");
        }
    };


    const handleGenerateVideo = useCallback(async () => {
        if (!prompt) {
            setError('Please enter a prompt.');
            return;
        }

        setLoading(true);
        setError(null);
        setVideoUrl(null);
        
        let messageIndex = 0;
        setLoadingMessage(reassuringMessages[messageIndex]);
        const messageInterval = setInterval(() => {
            messageIndex = (messageIndex + 1) % reassuringMessages.length;
            setLoadingMessage(reassuringMessages[messageIndex]);
        }, 5000);

        try {
            let operation = await generateVideo(prompt, aspectRatio);

            while (!operation.done) {
                await new Promise(resolve => setTimeout(resolve, 10000));
                operation = await checkVideoOperation(operation);
            }

            const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
            if (downloadLink && process.env.API_KEY) {
                const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
                if (!response.ok) throw new Error("Failed to download video data");
                const videoBlob = await response.blob();
                setVideoUrl(URL.createObjectURL(videoBlob));
            } else {
                throw new Error('Video generation failed to return a valid URL.');
            }
        } catch (e: any) {
            console.error("Video generation failed:", e);
            let errorMessage = "Failed to generate video. Please try again.";
            if (e.message?.includes("Requested entity was not found")) {
                errorMessage = "API Key not found or invalid. Please select a valid key.";
                setApiKeySelected(false);
            }
            setError(errorMessage);
        } finally {
            setLoading(false);
            clearInterval(messageInterval);
            setLoadingMessage('');
        }
    }, [prompt, aspectRatio, reassuringMessages]);

    if (!apiKeySelected) {
        return (
             <div className="bg-brand-secondary p-8 rounded-lg text-center">
                 <h2 className="text-2xl font-bold mb-4">API Key Required for Video Generation</h2>
                 <p className="mb-6 text-brand-text-secondary">This feature uses a powerful model that requires a paid Google Cloud project. Please select an API key to continue. <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="text-brand-accent underline">Learn more about billing.</a></p>
                 <button onClick={handleSelectKey} className="bg-brand-accent hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-colors">
                     Select API Key
                 </button>
                 {error && <p className="text-red-500 mt-4">{error}</p>}
             </div>
        )
    }

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6 text-white">AI Video Generation</h2>
            <div className="bg-brand-secondary p-8 rounded-lg">
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., A neon hologram of a cat driving at top speed"
                    className="w-full p-3 bg-brand-primary border border-gray-600 rounded-md text-white placeholder-gray-500 focus:ring-2 focus:ring-brand-accent focus:outline-none"
                    rows={3}
                />
                <div className="my-4 flex items-center space-x-4">
                    <label className="text-brand-text-secondary">Aspect Ratio:</label>
                    <button onClick={() => setAspectRatio('16:9')} className={`px-4 py-2 rounded ${aspectRatio === '16:9' ? 'bg-brand-accent text-white' : 'bg-brand-primary text-gray-400'}`}>16:9 Landscape</button>
                    <button onClick={() => setAspectRatio('9:16')} className={`px-4 py-2 rounded ${aspectRatio === '9:16' ? 'bg-brand-accent text-white' : 'bg-brand-primary text-gray-400'}`}>9:16 Portrait</button>
                </div>
                <button
                    onClick={handleGenerateVideo}
                    disabled={loading}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded transition-colors disabled:bg-gray-500"
                >
                    {loading ? 'Generating...' : 'Generate Video'}
                </button>

                {loading && (
                    <div className="mt-6 text-center">
                        <LoadingSpinner />
                        <p className="text-brand-text-secondary mt-2">{loadingMessage}</p>
                    </div>
                )}
                {error && <p className="text-red-500 mt-4 text-center">{error}</p>}

                {videoUrl && (
                    <div className="mt-6">
                        <h3 className="text-xl font-semibold mb-2">Generated Video</h3>
                        <video controls src={videoUrl} className={`rounded-lg shadow-lg w-full ${aspectRatio === '9:16' ? 'max-w-xs mx-auto' : ''}`} />
                    </div>
                )}
            </div>
            
            <div className="mt-12">
                <h2 className="text-3xl font-bold mb-6 text-white">Video Analysis</h2>
                <div className="bg-brand-secondary p-8 rounded-lg text-center">
                    <p className="text-brand-text-secondary">Video analysis feature coming soon! Upload videos to get AI-powered insights.</p>
                </div>
            </div>
        </div>
    );
};

export default VideosTab;
