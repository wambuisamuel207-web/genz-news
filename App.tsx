import React, { useState } from 'react';
import Header from './components/Header';
import AiNewsTab from './tabs/AiNewsTab';
import UserNewsTab from './tabs/UserNewsTab';
import StreamingTab from './tabs/StreamingTab';
import PhotosTab from './tabs/PhotosTab';
import VideosTab from './tabs/VideosTab';
import PodcastsTab from './tabs/PodcastsTab';
import AdminTab from './tabs/AdminTab';
import SponsorsTab from './tabs/SponsorsTab';
import RewardsTab from './tabs/RewardsTab';
import AuthModal from './components/AuthModal';
import AdPlayerModal from './components/AdPlayerModal';
import SocialLinks from './components/SocialLinks';
import VoiceAssistant from './components/VoiceAssistant';
import type { TabId, User, PayoutDetails } from './types';

type View = { type: 'tab'; id: TabId } | { type: 'search'; query: string };

const App: React.FC = () => {
  const [view, setView] = useState<View>({ type: 'tab', id: 'ai-live' });
  const [user, setUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAdModalOpen, setIsAdModalOpen] = useState(false);
  const [totalAdsWatched, setTotalAdsWatched] = useState(0);
  const [payoutDetails, setPayoutDetails] = useState<PayoutDetails>({
    bank: { accountHolder: '', iban: '', swift: '' },
    paypal: { email: '' }
  });

  const handleSignIn = (newUser: { email: string }) => {
    setUser({ ...newUser, rewards: 0 });
    setIsAuthModalOpen(false);
  };

  const handleAdComplete = () => {
    if (user) {
      setUser({ ...user, rewards: user.rewards + 10 });
    }
    setTotalAdsWatched(prev => prev + 1);
    setIsAdModalOpen(false);
  };

  const handleWatchAdClick = () => {
    if (user) {
      setIsAdModalOpen(true);
    } else {
      setIsAuthModalOpen(true);
    }
  };

  const renderContent = () => {
    if (view.type === 'search') {
      return <AiNewsTab topic={view.query} onWatchAd={handleWatchAdClick} />;
    }

    switch (view.id) {
      case 'ai-live':
        return <AiNewsTab topic="Top Stories" onWatchAd={handleWatchAdClick} />;
      case 'user-live':
        return <UserNewsTab onWatchAd={handleWatchAdClick} />;
      case 'streaming':
        return <StreamingTab />;
      case 'sports':
        return <AiNewsTab topic="Sports" onWatchAd={handleWatchAdClick} />;
      case 'politics':
        return <AiNewsTab topic="Politics" onWatchAd={handleWatchAdClick} />;
      case 'business':
        return <AiNewsTab topic="Business" onWatchAd={handleWatchAdClick} />;
      case 'agriculture':
        return <AiNewsTab topic="Agriculture" onWatchAd={handleWatchAdClick} />;
      case 'innovations':
        return <AiNewsTab topic="Tech Innovations" onWatchAd={handleWatchAdClick} />;
      case 'photos':
        return <PhotosTab />;
      case 'videos':
        return <VideosTab />;
      case 'podcasts':
        return <PodcastsTab />;
      case 'sponsors':
        return <SponsorsTab />;
      case 'rewards':
        return <RewardsTab user={user} onWatchAd={handleWatchAdClick} />;
      case 'admin':
        return user?.email === 'admin@example.com' ? (
          <AdminTab
            totalAdsWatched={totalAdsWatched}
            payoutDetails={payoutDetails}
            setPayoutDetails={setPayoutDetails}
          />
        ) : <p>Access Denied</p>;
      default:
        return <AiNewsTab topic="Top Stories" onWatchAd={handleWatchAdClick} />;
    }
  };

  const handleSearch = (query: string) => {
    setView({ type: 'search', query });
  };
  
  const handleTabSelect = (tabId: TabId) => {
    setView({ type: 'tab', id: tabId });
  };

  return (
    <div className="min-h-screen bg-brand-primary font-sans">
      <Header
        activeTab={view.type === 'tab' ? view.id : null}
        setActiveTab={handleTabSelect}
        user={user}
        setUser={setUser}
        openAuthModal={() => setIsAuthModalOpen(true)}
        onSearch={handleSearch}
      />
      <main className="p-4 md:p-8">
        {renderContent()}
      </main>
      <SocialLinks />
      <VoiceAssistant />
      {isAuthModalOpen && (
        <AuthModal setUser={handleSignIn} closeModal={() => setIsAuthModalOpen(false)} />
      )}
      {isAdModalOpen && (
        <AdPlayerModal 
          onAdComplete={handleAdComplete} 
          closeModal={() => setIsAdModalOpen(false)} 
        />
      )}
    </div>
  );
};

export default App;
