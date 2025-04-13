import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import CookieConsent from '../ui/CookieConsent';
import CookiePreferencesManager, { CookiePreferences } from '../ui/CookiePreferencesManager';
import ScrollToTop from './ScrollToTop';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [cookiePreferences, setCookiePreferences] = useState<CookiePreferences>({
    functional: true,
    preferences: false,
    statistics: false,
    marketing: false,
    aiAnalytics: false,
  });
  const [showPreferencesManager, setShowPreferencesManager] = useState(false);
  
  // Check if cookie preferences are already set
  useEffect(() => {
    const storedPreferences = localStorage.getItem('cookiePreferences');
    
    if (storedPreferences) {
      try {
        const parsedPreferences = JSON.parse(storedPreferences);
        // Ensure aiAnalytics is set even if loading from older storage
        setCookiePreferences({
          ...parsedPreferences,
          aiAnalytics: parsedPreferences.aiAnalytics ?? false
        });
      } catch (error) {
        console.error('Failed to parse cookie preferences:', error);
      }
    }
    
    // Listen for custom event to open cookie preferences
    const handleOpenPreferences = () => {
      setShowPreferencesManager(true);
    };
    
    window.addEventListener('openCookiePreferences', handleOpenPreferences);
    
    return () => {
      window.removeEventListener('openCookiePreferences', handleOpenPreferences);
    };
  }, []);
  
  const handleCookieAccept = (newPreferences: CookiePreferences) => {
    setCookiePreferences(newPreferences);
    try {
      localStorage.setItem('cookieConsent', 'true');
      localStorage.setItem('cookiePreferences', JSON.stringify(newPreferences));
    } catch (error) {
      console.error('Failed to save cookie preferences:', error);
    }
  };
  
  const handleCookieDeny = () => {
    // Only set functional cookies
    const functionalOnly: CookiePreferences = {
      functional: true,
      preferences: false,
      statistics: false,
      marketing: false,
      aiAnalytics: false,
    };
    
    setCookiePreferences(functionalOnly);
    try {
      localStorage.setItem('cookieConsent', 'false');
      localStorage.setItem('cookiePreferences', JSON.stringify(functionalOnly));
    } catch (error) {
      console.error('Failed to save cookie preferences:', error);
    }
  };
  
  const handleCookiePreferencesSave = (newPreferences: CookiePreferences) => {
    setCookiePreferences(newPreferences);
    try {
      localStorage.setItem('cookieConsent', 'true');
      localStorage.setItem('cookiePreferences', JSON.stringify(newPreferences));
    } catch (error) {
      console.error('Failed to save cookie preferences:', error);
    }
    setShowPreferencesManager(false);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      
      {/* Cookie Consent Banner */}
      <CookieConsent
        onAccept={handleCookieAccept}
        onDeny={handleCookieDeny}
        onManagePreferences={() => setShowPreferencesManager(true)}
      />
      
      {/* Cookie Preferences Manager */}
      <CookiePreferencesManager
        isOpen={showPreferencesManager}
        onClose={() => setShowPreferencesManager(false)}
        onSave={handleCookiePreferencesSave}
      />
    </div>
  );
};

export default Layout;
