
import React from 'react';

const StreamingTab: React.FC = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-white">Live Streams</h2>
      <div className="bg-brand-secondary p-8 rounded-lg text-center">
        <div className="aspect-w-16 aspect-h-9">
             <iframe src="https://www.youtube.com/embed/jfKfPfyJRdk" title="Live Stream" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="w-full h-full rounded-lg"></iframe>
        </div>
        <p className="mt-4 text-brand-text-secondary">Live streams from around the world, powered by our community and partners.</p>
      </div>
    </div>
  );
};

export default StreamingTab;
