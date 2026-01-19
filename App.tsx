
import React, { useState, useEffect } from 'react';
import { AppTab } from './types';
import Dashboard from './components/Dashboard';
import ScriptureExplorer from './components/ScriptureExplorer';
import AiMentor from './components/AiMentor';
import Resources from './components/Resources';
import MinistryContent from './components/MinistryContent';
import DiscipleshipPartnering from './components/DiscipleshipPartnering';

// Icons as components
const HomeIcon = ({ active }: { active: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={`w-6 h-6 ${active ? 'text-amber-600' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const BookIcon = ({ active }: { active: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={`w-6 h-6 ${active ? 'text-amber-600' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

const MentorIcon = ({ active }: { active: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={`w-6 h-6 ${active ? 'text-amber-600' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
  </svg>
);

const MinistryIcon = ({ active }: { active: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={`w-6 h-6 ${active ? 'text-amber-600' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
);

const PartnerIcon = ({ active }: { active: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={`w-6 h-6 ${active ? 'text-amber-600' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

const LibraryIcon = ({ active }: { active: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={`w-6 h-6 ${active ? 'text-amber-600' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
  </svg>
);

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.DASHBOARD);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showInstallBanner, setShowInstallBanner] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // Show splash for 2.5 seconds
    const timer = setTimeout(() => setShowSplash(false), 2500);

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setTimeout(() => setShowInstallBanner(true), 5000);
    });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setShowInstallBanner(false);
      }
      setDeferredPrompt(null);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.DASHBOARD: return <Dashboard />;
      case AppTab.SCRIPTURE: return <ScriptureExplorer />;
      case AppTab.MENTOR: return <AiMentor />;
      case AppTab.MINISTRY: return <MinistryContent />;
      case AppTab.PARTNERING: return <DiscipleshipPartnering />;
      case AppTab.RESOURCES: return <Resources />;
      default: return <Dashboard />;
    }
  };

  if (showSplash) {
    return (
      <div className="fixed inset-0 bg-amber-900 flex flex-col items-center justify-center z-[100] animate-out fade-out duration-1000 delay-[2000ms]">
        <div className="relative">
          <div className="w-24 h-24 bg-amber-600 rounded-[2rem] flex items-center justify-center shadow-2xl animate-in zoom-in duration-700">
             <span className="text-white text-5xl font-bold">✝</span>
          </div>
          <div className="absolute inset-0 bg-white/20 rounded-[2rem] animate-ping opacity-20"></div>
        </div>
        <div className="mt-8 text-center space-y-2 animate-in slide-in-from-bottom duration-1000 delay-300">
          <h1 className="text-2xl font-serif font-bold text-amber-50 tracking-tight">Disciples of Jesus</h1>
          <p className="text-amber-400 text-[10px] font-bold uppercase tracking-[0.4em] opacity-80">Building True Disciples</p>
        </div>
        <div className="absolute bottom-12 w-8 h-1 bg-amber-800 rounded-full overflow-hidden">
          <div className="h-full bg-amber-400 animate-[loading_2s_ease-in-out_infinite]"></div>
        </div>
        <style>{`
          @keyframes loading {
            0% { width: 0%; margin-left: 0%; }
            50% { width: 100%; margin-left: 0%; }
            100% { width: 0%; margin-left: 100%; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-slate-50 relative shadow-2xl overflow-hidden animate-in fade-in duration-1000">
      {/* Offline Status Indicator */}
      {!isOnline && (
        <div className="bg-slate-800 text-slate-300 text-[10px] font-bold py-1 px-4 text-center uppercase tracking-[0.2em] animate-pulse sticky top-0 z-[60]">
          Offline Mode • Viewing Cached Content
        </div>
      )}

      {/* PWA Install Banner */}
      {showInstallBanner && isOnline && (
        <div className="bg-white/95 backdrop-blur-md p-4 flex items-center justify-between animate-in slide-in-from-top duration-700 sticky top-0 z-50 shadow-xl border-b border-amber-100 mx-2 mt-2 rounded-2xl">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-amber-600 rounded-2xl flex items-center justify-center font-bold text-white text-xl shadow-lg shadow-amber-200">✝</div>
             <div>
               <p className="text-[11px] font-bold text-slate-800 uppercase tracking-tight">Add to Home Screen</p>
               <p className="text-[9px] text-slate-500">Fast, offline, and ready.</p>
             </div>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={handleInstallClick}
              className="bg-amber-600 text-white px-5 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider shadow-md active:scale-95 transition-all"
            >
              Install
            </button>
            <button onClick={() => setShowInstallBanner(false)} className="p-1 text-slate-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="pt-8 pb-4 px-6 glass-effect sticky top-0 z-10 border-b border-slate-100 flex justify-between items-center safe-top">
        <h1 className="text-xl font-serif font-bold text-slate-800 flex items-center gap-2">
          <span className="text-amber-600">✝</span> Disciples of Jesus
        </h1>
        <div className="flex items-center gap-1">
          <button 
            onClick={() => {
              if (navigator.share) {
                navigator.share({ 
                  title: 'Disciples of Jesus', 
                  text: 'Check out the Words of Jesus and grow as a disciple.',
                  url: window.location.href 
                });
              }
            }}
            className="text-slate-400 p-2 hover:text-amber-600 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-24 px-4 pt-4 no-scrollbar">
        {renderContent()}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto glass-effect border-t border-slate-200 flex justify-around items-center py-3 px-1 z-20 safe-bottom">
        <button 
          onClick={() => setActiveTab(AppTab.DASHBOARD)}
          className="flex flex-col items-center gap-1 transition-all duration-200"
        >
          <HomeIcon active={activeTab === AppTab.DASHBOARD} />
          <span className={`text-[8px] font-bold uppercase tracking-tight ${activeTab === AppTab.DASHBOARD ? 'text-amber-600' : 'text-slate-400'}`}>Home</span>
        </button>
        <button 
          onClick={() => setActiveTab(AppTab.SCRIPTURE)}
          className="flex flex-col items-center gap-1 transition-all duration-200"
        >
          <BookIcon active={activeTab === AppTab.SCRIPTURE} />
          <span className={`text-[8px] font-bold uppercase tracking-tight ${activeTab === AppTab.SCRIPTURE ? 'text-amber-600' : 'text-slate-400'}`}>Bible</span>
        </button>
        <button 
          onClick={() => setActiveTab(AppTab.MINISTRY)}
          className="flex flex-col items-center gap-1 transition-all duration-200"
        >
          <MinistryIcon active={activeTab === AppTab.MINISTRY} />
          <span className={`text-[8px] leading-[1] font-bold uppercase tracking-tighter text-center max-w-[50px] ${activeTab === AppTab.MINISTRY ? 'text-amber-600' : 'text-slate-400'}`}>Portal</span>
        </button>
        <button 
          onClick={() => setActiveTab(AppTab.MENTOR)}
          className="flex flex-col items-center gap-1 transition-all duration-200"
        >
          <MentorIcon active={activeTab === AppTab.MENTOR} />
          <span className={`text-[8px] leading-[1] font-bold uppercase tracking-tighter text-center max-w-[50px] ${activeTab === AppTab.MENTOR ? 'text-amber-600' : 'text-slate-400'}`}>Connect</span>
        </button>
        <button 
          onClick={() => setActiveTab(AppTab.PARTNERING)}
          className="flex flex-col items-center gap-1 transition-all duration-200"
        >
          <PartnerIcon active={activeTab === AppTab.PARTNERING} />
          <span className={`text-[8px] leading-[1] font-bold uppercase tracking-tighter text-center max-w-[50px] ${activeTab === AppTab.PARTNERING ? 'text-amber-600' : 'text-slate-400'}`}>Partner</span>
        </button>
        <button 
          onClick={() => setActiveTab(AppTab.RESOURCES)}
          className="flex flex-col items-center gap-1 transition-all duration-200"
        >
          <LibraryIcon active={activeTab === AppTab.RESOURCES} />
          <span className={`text-[8px] font-bold uppercase tracking-tight ${activeTab === AppTab.RESOURCES ? 'text-amber-600' : 'text-slate-400'}`}>Links</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
