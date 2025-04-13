import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Switch } from "../components/ui/switch";
import { Label } from "../components/ui/label";

type PreferenceCategory = {
  id: string;
  title: string;
  description: string;
  value: boolean;
};

const OptOutPreferencesPage = () => {
  const [saved, setSaved] = useState(false);
  const [preferences, setPreferences] = useState<PreferenceCategory[]>([
    {
      id: 'functional',
      title: 'Functional Cookies',
      description: 'Essential cookies that enable basic site functionality and security features. These cannot be disabled.',
      value: true
    },
    {
      id: 'analytics',
      title: 'Analytics Cookies',
      description: 'Allow us to analyze site usage to improve performance and user experience.',
      value: true
    },
    {
      id: 'marketing',
      title: 'Marketing Cookies',
      description: 'Enable personalized advertisements and marketing based on your browsing habits.',
      value: false
    },
    {
      id: 'social',
      title: 'Social Media Cookies',
      description: 'Cookies set by social media platforms to enable sharing features and advertising.',
      value: false
    },
    {
      id: 'personalization',
      title: 'Personalization Cookies',
      description: 'Help us remember your preferences and customize your experience on our site.',
      value: true
    }
  ]);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4 }
    }
  };

  const handleToggle = (id: string, newValue: boolean) => {
    setPreferences(preferences.map(pref => 
      pref.id === id ? { ...pref, value: newValue } : pref
    ));
  };

  const handleSave = () => {
    // Here you would save the preferences to your backend or localStorage
    console.log('Preferences saved:', preferences);
    setSaved(true);
    
    // Reset the notification after 3 seconds
    setTimeout(() => {
      setSaved(false);
    }, 3000);
  };

  const handleRejectAll = () => {
    setPreferences(preferences.map(pref => 
      pref.id === 'functional' ? pref : { ...pref, value: false }
    ));
  };

  const handleAcceptAll = () => {
    setPreferences(preferences.map(pref => ({ ...pref, value: true })));
  };

  return (
    <div className="bg-neutral-50 min-h-screen">
      {/* Hero section */}
      <section className="bg-encinitan-blue text-white py-20 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-56 h-56 bg-white/5 rounded-full -translate-x-1/3 -translate-y-1/3 blur-xl"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3 blur-xl"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="w-16 h-0.5 bg-white/50 mx-auto mb-6"></div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-maison-extended mb-6">Opt-Out Preferences</h1>
            <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
              Control your privacy settings
            </p>
            <div className="w-16 h-0.5 bg-white/50 mx-auto mt-6"></div>
          </motion.div>
        </div>
      </section>

      {/* Main content */}
      <div className="container mx-auto px-6 py-12 md:py-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeIn}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-xl shadow-md p-6 md:p-8 mb-10">
            <div className="prose max-w-none mb-8">
              <h2 className="text-2xl font-semibold mb-4">Manage Your Privacy Preferences</h2>
              <p className="mb-6">
                At LVM CALIFORNIA CORP, we respect your privacy choices. Use the controls below to customize 
                how your data is collected and used across our services. These settings allow you to opt-out of 
                certain types of data processing while still enjoying our services.
              </p>
            </div>

            {/* Quick action buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button 
                onClick={handleAcceptAll}
                className="px-4 py-2 bg-encinitan-blue text-white rounded-md hover:bg-blue-800 transition-colors"
              >
                Accept All
              </button>
              <button 
                onClick={handleRejectAll}
                className="px-4 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
              >
                Reject Non-Essential
              </button>
            </div>

            {/* Saved notification */}
            {saved && (
              <div className="mb-6 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded relative" role="alert">
                <span className="block sm:inline">Your preferences have been saved successfully.</span>
              </div>
            )}

            {/* Preferences toggles */}
            <div className="space-y-8">
              {preferences.map((pref) => (
                <div key={pref.id} className="flex items-start justify-between border-b pb-6">
                  <div className="pr-8">
                    <Label 
                      htmlFor={pref.id} 
                      className="text-lg font-medium mb-1 block"
                    >
                      {pref.title}
                    </Label>
                    <p className="text-gray-600 text-sm">{pref.description}</p>
                  </div>
                  <Switch
                    id={pref.id}
                    checked={pref.value}
                    onCheckedChange={(checked: boolean) => handleToggle(pref.id, checked)}
                    disabled={pref.id === 'functional'} // Functional cookies can't be disabled
                    className="mt-1"
                  />
                </div>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t flex justify-end">
              <button 
                onClick={handleSave}
                className="px-6 py-2 bg-encinitan-blue text-white rounded-md hover:bg-blue-800 transition-colors"
              >
                Save Preferences
              </button>
            </div>
          </div>

          <div className="flex justify-center space-x-6 mt-8">
            <Link 
              to="/privacy-policy" 
              className="text-encinitan-blue hover:underline text-sm"
            >
              Privacy Policy
            </Link>
            <Link 
              to="/terms" 
              className="text-encinitan-blue hover:underline text-sm"
            >
              Terms & Conditions
            </Link>
            <Link 
              to="/do-not-sell" 
              className="text-encinitan-blue hover:underline text-sm"
            >
              Do Not Sell My Information
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default OptOutPreferencesPage; 