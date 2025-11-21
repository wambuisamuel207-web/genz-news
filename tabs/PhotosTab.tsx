
import React, { useState, useRef, useCallback } from 'react';
import { analyzeImage } from '../services/geminiService';
import LoadingSpinner from '../components/LoadingSpinner';

const PhotosTab: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setAnalysis('');
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalysis = useCallback(async () => {
    if (!image) return;
    setLoading(true);
    setError(null);
    setAnalysis('');

    try {
      // data:image/jpeg;base64,....
      const base64Image = image.split(',')[1];
      const mimeType = image.split(';')[0].split(':')[1];
      const response = await analyzeImage(base64Image, mimeType, "Describe this image in detail.");
      setAnalysis(response.text);
    } catch (e) {
      console.error("Image analysis failed:", e);
      setError("Failed to analyze the image. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [image]);

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-white">Image Analysis</h2>
      <div className="bg-brand-secondary p-8 rounded-lg">
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="hidden"
          ref={fileInputRef}
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="bg-brand-accent hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded transition-colors"
        >
          {image ? 'Change Image' : 'Upload Image'}
        </button>

        {image && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div>
              <h3 className="text-xl font-semibold mb-2">Your Image</h3>
              <img src={image} alt="Uploaded preview" className="rounded-lg shadow-lg max-h-96 w-auto" />
              <button
                onClick={handleAnalysis}
                disabled={loading}
                className="mt-4 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded transition-colors disabled:bg-gray-500"
              >
                {loading ? 'Analyzing...' : 'Analyze with AI'}
              </button>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">AI Analysis</h3>
              {loading && <LoadingSpinner />}
              {error && <p className="text-red-500">{error}</p>}
              {analysis && <p className="text-brand-text-secondary whitespace-pre-wrap">{analysis}</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PhotosTab;
