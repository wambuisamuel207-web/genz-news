
import React, { useState, useRef, useCallback } from 'react';
import { transcribeAudio } from '../services/geminiService';
import LoadingSpinner from '../components/LoadingSpinner';

const PodcastsTab: React.FC = () => {
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [transcription, setTranscription] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAudioFile(e.target.files[0]);
      setTranscription('');
      setError(null);
    }
  };

  const handleTranscription = useCallback(async () => {
    if (!audioFile) return;
    setLoading(true);
    setError(null);
    setTranscription('');

    try {
      const reader = new FileReader();
      reader.readAsDataURL(audioFile);
      reader.onloadend = async () => {
        try {
          const base64Audio = (reader.result as string).split(',')[1];
          const response = await transcribeAudio(base64Audio, audioFile.type);
          setTranscription(response.text);
        } catch(e) {
             console.error("Audio transcription failed:", e);
             setError("Failed to transcribe the audio. Please try a different file.");
        } finally {
             setLoading(false);
        }
      };
      reader.onerror = () => {
        setError("Failed to read the audio file.");
        setLoading(false);
      }
    } catch (e) {
      console.error("Audio transcription failed:", e);
      setError("Failed to transcribe the audio. Please try again.");
      setLoading(false);
    }
  }, [audioFile]);

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-white">Audio Transcription</h2>
      <div className="bg-brand-secondary p-8 rounded-lg">
        <input
          type="file"
          accept="audio/*"
          onChange={handleFileChange}
          className="hidden"
          ref={fileInputRef}
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="bg-brand-accent hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded transition-colors"
        >
          {audioFile ? `Selected: ${audioFile.name}` : 'Upload Audio File'}
        </button>

        {audioFile && (
          <div className="mt-6">
            <button
              onClick={handleTranscription}
              disabled={loading}
              className="mt-4 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded transition-colors disabled:bg-gray-500"
            >
              {loading ? 'Transcribing...' : 'Transcribe with AI'}
            </button>
          </div>
        )}

        <div className="mt-6">
            <h3 className="text-xl font-semibold mb-2">Transcription</h3>
            {loading && <LoadingSpinner />}
            {error && <p className="text-red-500">{error}</p>}
            {transcription && (
                <div className="bg-brand-primary p-4 rounded-md">
                    <p className="text-brand-text-secondary whitespace-pre-wrap">{transcription}</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default PodcastsTab;
