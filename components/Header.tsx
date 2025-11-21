import React, { useState } from 'react';
import type { Tab, TabId, User } from '../types';

interface HeaderProps {
  activeTab: TabId | null;
  setActiveTab: (tab: TabId) => void;
  user: User | null;
  setUser: (user: User | null) => void;
  openAuthModal: () => void;
  onSearch: (query: string) => void;
}

const baseTabs: Tab[] = [
  { id: 'ai-live', label: 'AI Live' },
  { id: 'user-live', label: 'User Live' },
  { id: 'streaming', label: 'Live Streams' },
  { id: 'sports', label: 'Sports' },
  { id: 'politics', label: 'Politics' },
  { id: 'business', label: 'Business' },
  { id: 'agriculture', label: 'Agriculture' },
  { id: 'innovations', label: 'Innovations' },
  { id: 'photos', label: 'Photos' },
  { id: 'videos', label: 'Videos' },
  { id: 'podcasts', label: 'Podcasts' },
  { id: 'rewards', label: 'Rewards' },
  { id: 'sponsors', label: 'Sponsors' },
];

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, user, setUser, openAuthModal, onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');
  
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim());
      setSearchQuery('');
    }
  };
  
  const getVisibleTabs = () => {
    const tabs = [...baseTabs];
    if (user?.email === 'admin@example.com') {
      tabs.push({ id: 'admin', label: 'Admin Panel' });
    }
    return tabs;
  };

  return (
    <header className="sticky top-0 z-10 bg-brand-secondary/80 backdrop-blur-sm shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4 gap-4">
          <h1 className="text-3xl font-bold tracking-wider bg-gradient-to-r from-brand-accent to-brand-accent-secondary text-transparent bg-clip-text">
            Genz<span className="text-white">News</span>
          </h1>
          <form onSubmit={handleSearchSubmit} className="flex-grow max-w-sm">
            <input
              type="search"
              placeholder="Search news..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 rounded-full bg-brand-primary border border-gray-600 text-white placeholder-gray-500 focus:ring-2 focus:ring-brand-accent focus:outline-none"
            />
          </form>
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <div className="flex items-center space-x-2 bg-brand-primary px-3 py-1 rounded-full text-sm">
                   <span className="text-brand-highlight">💰</span>
                   <span className="font-bold text-white">{user.rewards}</span>
                </div>
                <span className="text-sm text-brand-text-secondary hidden md:block">{user.email}</span>
                <button
                  onClick={() => setUser(null)}
                  className="bg-brand-accent-secondary hover:bg-pink-700 text-white font-bold py-2 px-4 rounded-full transition-colors text-sm"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <button
                onClick={openAuthModal}
                className="bg-brand-accent hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-full transition-colors text-sm"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
        <nav className="overflow-x-auto scrollbar-hide">
          <ul className="flex space-x-4 border-b border-gray-700">
            {getVisibleTabs().map((tab) => (
              <li key={tab.id}>
                <button
                  onClick={() => setActiveTab(tab.id)}
                  className={`whitespace-nowrap px-3 py-3 text-sm font-medium transition-colors duration-200 
                    ${activeTab === tab.id
                      ? 'border-b-2 border-brand-accent text-brand-accent'
                      : 'border-b-2 border-transparent text-brand-text-secondary hover:text-white'
                    }`}
                >
                  {tab.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;