import React from 'react';

const sponsors = [
    { name: 'FutureTech Inc.', logo: '🚀', description: 'Innovating tomorrow, today.' },
    { name: 'EcoGrow Solutions', logo: '🌿', description: 'Sustainable solutions for a greener planet.' },
    { name: 'Global Connect', logo: '🌐', description: 'Connecting the world, one byte at a time.' },
    { name: 'Creative Minds Studio', logo: '🎨', description: 'Where imagination comes to life.' },
];

const SponsorsTab: React.FC = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-white">Our Sponsors</h2>
      <p className="text-brand-text-secondary mb-8 text-center">We are proud to be partnered with these innovative companies.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sponsors.map((sponsor, index) => (
          <div key={index} className="bg-brand-secondary p-6 rounded-lg flex items-center space-x-6 transform hover:-translate-y-2 transition-transform duration-300">
            <div className="text-5xl">{sponsor.logo}</div>
            <div>
                <h3 className="text-xl font-bold text-white">{sponsor.name}</h3>
                <p className="text-brand-text-secondary">{sponsor.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SponsorsTab;