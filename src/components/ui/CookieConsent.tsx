import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export interface CookiePreferences {
  functional: boolean;
  preferences: boolean;
  statistics: boolean;
  marketing: boolean;
  aiAnalytics: boolean;
}

interface CookieConsentProps {
  onAccept: (preferences: CookiePreferences) => void;
  onDeny: () => void;
  onManagePreferences: () => void;
}

const CookieConsent: React.FC<CookieConsentProps> = ({
  onAccept,
  onDeny,
  onManagePreferences,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already made a choice
    const consentStatus = localStorage.getItem('cookieConsent');
    
    // Only show banner if no choice has been made
    if (!consentStatus) {
      // Small delay to prevent the banner from appearing instantly on page load
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1000);
      
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsVisible(false);
    // Accept all cookies by default
    onAccept({
      functional: true,
      preferences: true,
      statistics: true,
      marketing: true,
      aiAnalytics: true
    });
  };

  const handleDeny = () => {
    localStorage.setItem('cookieConsent', 'denied');
    setIsVisible(false);
    onDeny();
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 max-w-6xl mx-auto bg-white shadow-lg z-50 p-4 md:p-6 border border-gray-200 rounded-lg animate-slide-up">
      <div className="flex flex-col md:flex-row gap-4 md:items-center">
        <div className="flex-1">
          <h2 className="text-base font-maison-extended mb-2">Cookie & Privacy Notice (2025)</h2>
          
          <p className="mb-3 text-sm text-gray-600">
            We use cookies and similar technologies to enhance your experience. This includes essential cookies, analytics, and AI-powered personalization. By continuing to visit this site, you agree to our use of cookies and anonymous data collection for AI training and analysis in accordance with the California Privacy Rights Act (CPRA) and EU AI Act. Our systems may process your interactions to improve services.
          </p>
          
          <button
            onClick={onManagePreferences}
            className="text-encinitan-blue hover:underline text-sm"
          >
            Customize settings
          </button>
        </div>
        
        <div className="flex flex-wrap gap-3 md:flex-nowrap">
          <button 
            onClick={handleDeny}
            className="px-4 py-2 bg-gray-200 text-gray-800 text-sm font-maison-extended uppercase transition-colors hover:bg-gray-300 rounded-md"
          >
            Decline
          </button>
          <button 
            onClick={handleAccept}
            className="px-4 py-2 bg-encinitan-rust text-white text-sm font-maison-extended uppercase transition-colors hover:bg-encinitan-rust/90 rounded-md"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent; 