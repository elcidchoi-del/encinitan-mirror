import { useState, useEffect } from 'react';

interface CookiePreferencesManagerProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (preferences: CookiePreferences) => void;
}

export interface CookiePreferences {
  functional: boolean; // Always true and cannot be changed
  preferences: boolean;
  statistics: boolean;
  marketing: boolean;
  aiAnalytics: boolean;
}

const CookiePreferencesManager: React.FC<CookiePreferencesManagerProps> = ({
  isOpen,
  onClose,
  onSave,
}) => {
  const [preferences, setPreferences] = useState<CookiePreferences>({
    functional: true, // Always required
    preferences: false,
    statistics: false,
    marketing: false,
    aiAnalytics: false,
  });

  useEffect(() => {
    // Load saved preferences when modal opens
    if (isOpen) {
      const savedPreferences = localStorage.getItem('cookiePreferences');
      if (savedPreferences) {
        try {
          const parsedPreferences = JSON.parse(savedPreferences);
          setPreferences({
            ...parsedPreferences,
            functional: true, // Always ensure functional is true
            // Ensure aiAnalytics exists even if loading older preferences
            aiAnalytics: parsedPreferences.aiAnalytics ?? false
          });
        } catch (e) {
          // If there's an error parsing, use defaults
          console.error('Error parsing saved cookie preferences', e);
        }
      }
    }
  }, [isOpen]);

  const handleToggle = (key: keyof CookiePreferences) => {
    if (key === 'functional') return; // Cannot toggle functional cookies
    
    setPreferences(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSave = () => {
    localStorage.setItem('cookiePreferences', JSON.stringify(preferences));
    localStorage.setItem('cookieConsent', 'custom');
    onSave(preferences);
    onClose();
  };

  const handleAcceptAll = () => {
    const allAccepted: CookiePreferences = {
      functional: true,
      preferences: true,
      statistics: true,
      marketing: true,
      aiAnalytics: true,
    };
    localStorage.setItem('cookiePreferences', JSON.stringify(allAccepted));
    localStorage.setItem('cookieConsent', 'accepted');
    onSave(allAccepted);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-sm shadow-lg">
        <div className="p-6">
          <h2 className="text-xl font-maison-extended mb-4">Privacy Preferences (2025)</h2>
          
          <p className="mb-6 text-sm">
            Manage your data privacy preferences below. In compliance with the California Privacy Rights Act (CPRA) and EU AI Act, you can control how your data is used.
          </p>
          
          <div className="space-y-6">
            {/* Functional Cookies - Always enabled */}
            <div className="border-b pb-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <span className="block w-3 h-3 bg-encinitan-blue mr-2 rounded-sm"></span>
                  <span className="font-bold">Functional</span>
                </div>
                <div className="flex items-center">
                  <span className="text-green-600 text-xs mr-2">Always active</span>
                  <div className="w-10 h-5 bg-green-500 rounded-full relative">
                    <span className="block w-4 h-4 bg-white rounded-full absolute top-0.5 right-0.5"></span>
                  </div>
                </div>
              </div>
              <p className="text-xs">
                The technical storage or access is strictly necessary for the legitimate purpose of enabling the use of a specific service explicitly requested by the subscriber or user, or for the sole purpose of carrying out the transmission of a communication over an electronic communications network.
              </p>
            </div>
            
            {/* Preferences Cookies */}
            <div className="border-b pb-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <span className="block w-3 h-3 bg-encinitan-sand mr-2 rounded-sm"></span>
                  <span className="font-bold">Preferences</span>
                </div>
                <div 
                  onClick={() => handleToggle('preferences')} 
                  className="cursor-pointer flex items-center"
                >
                  <div className={`w-10 h-5 ${preferences.preferences ? 'bg-green-500' : 'bg-gray-300'} rounded-full relative transition-colors`}>
                    <span className={`block w-4 h-4 bg-white rounded-full absolute top-0.5 transition-all ${preferences.preferences ? 'right-0.5' : 'left-0.5'}`}></span>
                  </div>
                </div>
              </div>
              <p className="text-xs">
                The technical storage or access is necessary for the legitimate purpose of storing preferences that are not requested by the subscriber or user.
              </p>
            </div>
            
            {/* Statistics Cookies */}
            <div className="border-b pb-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <span className="block w-3 h-3 bg-encinitan-tan mr-2 rounded-sm"></span>
                  <span className="font-bold">Statistics</span>
                </div>
                <div 
                  onClick={() => handleToggle('statistics')} 
                  className="cursor-pointer flex items-center"
                >
                  <div className={`w-10 h-5 ${preferences.statistics ? 'bg-green-500' : 'bg-gray-300'} rounded-full relative transition-colors`}>
                    <span className={`block w-4 h-4 bg-white rounded-full absolute top-0.5 transition-all ${preferences.statistics ? 'right-0.5' : 'left-0.5'}`}></span>
                  </div>
                </div>
              </div>
              <p className="text-xs">
                The technical storage or access that is used exclusively for statistical purposes. The technical storage or access that is used exclusively for anonymous statistical purposes. Without a subpoena, voluntary compliance on the part of your Internet Service Provider, or additional records from a third party, information stored or retrieved for this purpose alone cannot usually be used to identify you.
              </p>
            </div>
            
            {/* Marketing Cookies */}
            <div className="border-b pb-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <span className="block w-3 h-3 bg-encinitan-rust mr-2 rounded-sm"></span>
                  <span className="font-bold">Marketing</span>
                </div>
                <div 
                  onClick={() => handleToggle('marketing')} 
                  className="cursor-pointer flex items-center"
                >
                  <div className={`w-10 h-5 ${preferences.marketing ? 'bg-green-500' : 'bg-gray-300'} rounded-full relative transition-colors`}>
                    <span className={`block w-4 h-4 bg-white rounded-full absolute top-0.5 transition-all ${preferences.marketing ? 'right-0.5' : 'left-0.5'}`}></span>
                  </div>
                </div>
              </div>
              <p className="text-xs">
                The technical storage or access is required to create user profiles to send advertising, or to track the user on a website or across several websites for similar marketing purposes.
              </p>
            </div>
            
            {/* AI Analytics */}
            <div className="pb-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <span className="block w-3 h-3 bg-encinitan-blue mr-2 rounded-sm"></span>
                  <span className="font-bold">AI Analytics</span>
                </div>
                <div 
                  onClick={() => handleToggle('aiAnalytics')} 
                  className="cursor-pointer flex items-center"
                >
                  <div className={`w-10 h-5 ${preferences.aiAnalytics ? 'bg-green-500' : 'bg-gray-300'} rounded-full relative transition-colors`}>
                    <span className={`block w-4 h-4 bg-white rounded-full absolute top-0.5 transition-all ${preferences.aiAnalytics ? 'right-0.5' : 'left-0.5'}`}></span>
                  </div>
                </div>
              </div>
              <p className="text-xs">
                Enables the collection and processing of anonymized data by AI systems to enhance your experience. This data may be used to train machine learning models, improve personalization, and optimize website functionality. All processing complies with the EU AI Act and CPRA regulations, with safeguards against discrimination and bias.
              </p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3 justify-center mt-8">
            <button 
              onClick={handleSave}
              className="bg-encinitan-blue text-white px-4 py-2 text-sm font-maison-extended uppercase transition-colors hover:bg-encinitan-blue/90 rounded-md"
            >
              Save preferences
            </button>
            <button 
              onClick={handleAcceptAll}
              className="bg-encinitan-rust text-white px-4 py-2 text-sm font-maison-extended uppercase transition-colors hover:bg-encinitan-rust/90 rounded-md"
            >
              Accept all
            </button>
            <button 
              onClick={onClose}
              className="bg-white border border-gray-300 text-gray-800 px-4 py-2 text-sm font-maison-extended uppercase transition-colors hover:bg-gray-100 rounded-md"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookiePreferencesManager; 