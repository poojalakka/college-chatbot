import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ChatAssistant } from './components/ChatAssistant';
import { EnquiryModal } from './components/EnquiryModal';
import { LoginPage } from './components/LoginPage';
import { dbStore, UserProfile } from './services/supabaseClient';

export function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('jit_theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [isEnquiryOpen, setIsEnquiryOpen] = useState<boolean>(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => dbStore.getCurrentUser());

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('jit_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('jit_theme', 'light');
    }
  }, [darkMode]);

  const handleSignOut = async () => {
    await dbStore.signOut();
    setUserProfile(null);
  };

  if (!userProfile) {
    return (
      <LoginPage
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onAuthSuccess={(profile) => setUserProfile(profile)}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0B0F19] text-slate-900 dark:text-slate-100 selection:bg-blue-600 selection:text-white transition-colors duration-300">
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenEnquiry={() => setIsEnquiryOpen(true)}
        userProfile={userProfile}
        onSignOut={handleSignOut}
      />

      <main className="flex-1 flex flex-col items-center justify-center">
        <ChatAssistant userId={userProfile.id} userName={userProfile.full_name} />
      </main>

      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        userId={userProfile.id}
        defaultName={userProfile.full_name}
        defaultEmail={userProfile.email}
        defaultPhone={userProfile.phone}
      />
    </div>
  );
}

export default App;
