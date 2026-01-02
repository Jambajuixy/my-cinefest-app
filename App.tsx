
import React, { useState, useEffect } from 'react';
import { AppProvider, useAppContext } from './store/AppContext';
import Header from './components/Header';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Admin from './pages/Admin';
import PrivacyPolicy from './pages/PrivacyPolicy';
import AuthModal from './components/Auth/AuthModal';
import AccessDeniedScreen from './components/AccessDeniedScreen';
import { UserRole } from './types';

const AppContent: React.FC = () => {
  const { user } = useAppContext();
  const [currentHash, setCurrentHash] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || '#/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (!user) {
    return (
      <div className="min-h-screen bg-[#050505]">
        <Header />
        <AccessDeniedScreen />
        <AuthModal />
      </div>
    );
  }

  const renderPage = () => {
    switch (currentHash) {
      case '#/':
        return <Home />;
      case '#/profile':
        return <Profile />;
      case '#/backstage':
        return <Admin />;
      case '#/privacy':
        return <PrivacyPolicy />;
      default:
        return <Home />;
    }
  };

  const goToBackstage = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = '#/backstage';
  };

  const goToPrivacy = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = '#/privacy';
  };

  return (
    <div className="min-h-screen bg-[#050505]">
      <Header />
      <main className="animate-in fade-in duration-700">
        {renderPage()}
      </main>
      
      <AuthModal />

      <footer className="py-16 px-6 border-t border-neutral-900 bg-black/60 relative overflow-hidden">
         {/* Subtle pattern background for footer */}
         <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
         
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 relative z-10">
            <div className="text-center md:text-left">
              <div className="text-2xl font-serif font-bold gold-text mb-3 tracking-widest">CINEMATIC GALA</div>
              <p className="text-[10px] text-neutral-500 uppercase tracking-[0.3em]">&copy; 2024 Short Film Festival. All Rights Reserved.</p>
            </div>
            
            <div className="flex flex-col items-center gap-4">
              <div className="flex flex-wrap justify-center gap-8 text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                <a href="#" className="hover:text-amber-500 transition-colors">Press Inquiries</a>
                <a href="#/privacy" onClick={goToPrivacy} className="hover:text-amber-500 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-amber-500 transition-colors">Contact Support</a>
              </div>
              
              {/* Secret Admin Link: Only visible to ADMINS */}
              {user && user.role === UserRole.ADMIN && (
                <button 
                  onClick={goToBackstage}
                  className="group flex items-center gap-2 text-[8px] font-bold text-neutral-700 uppercase tracking-[0.4em] hover:text-amber-500/60 transition-all"
                >
                  <span className="w-1 h-1 bg-amber-500/20 rounded-full group-hover:bg-amber-500"></span>
                  Backstage Entrance
                </button>
              )}
            </div>

            <div className="flex gap-4">
               <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center hover:border-amber-500 cursor-pointer transition-all hover:scale-110">
                 <span className="text-[10px] font-bold">IG</span>
               </div>
               <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center hover:border-amber-500 cursor-pointer transition-all hover:scale-110">
                 <span className="text-[10px] font-bold">X</span>
               </div>
               <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center hover:border-amber-500 cursor-pointer transition-all hover:scale-110">
                 <span className="text-[10px] font-bold">YT</span>
               </div>
            </div>
         </div>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
