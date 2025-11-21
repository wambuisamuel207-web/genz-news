
import React from 'react';

const SocialLinks: React.FC = () => {
  return (
    <footer className="bg-brand-secondary mt-12 py-6">
      <div className="container mx-auto px-4 flex justify-center items-center space-x-6">
        <a href="#" className="text-brand-text-secondary hover:text-brand-accent transition-colors">Twitter</a>
        <a href="#" className="text-brand-text-secondary hover:text-brand-accent transition-colors">Instagram</a>
        <a href="#" className="text-brand-text-secondary hover:text-brand-accent transition-colors">Facebook</a>
        <a href="#" className="text-brand-text-secondary hover:text-brand-accent transition-colors">TikTok</a>
      </div>
    </footer>
  );
};

export default SocialLinks;
