import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';

interface NewsletterFormProps {
  darkMode?: boolean;
}

const NewsletterForm: React.FC<NewsletterFormProps> = ({ darkMode = false }) => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          name,
          consent: marketingConsent,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess(data.message || 'Successfully subscribed to newsletter!');
        setEmail('');
        setName('');
        setMarketingConsent(false);
      } else {
        setError(data.message || 'Failed to subscribe. Please try again.');
      }
    } catch (err) {
      setError('Failed to subscribe. Please try again later.');
      console.error('Newsletter subscription error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Dynamic classes based on dark/light mode
  const inputClasses = darkMode
    ? 'w-full p-3 bg-white/90 text-[#31322b] rounded-md text-base focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-300 backdrop-blur-sm'
    : 'w-full p-3 bg-white text-[#31322b] border border-gray-300 rounded-md text-base focus:outline-none focus:ring-2 focus:ring-[#963d33]/30 transition-all duration-300';

  const checkboxTextClasses = darkMode
    ? 'text-sm text-white leading-tight'
    : 'text-sm text-[#31322b] leading-tight';

  const buttonClasses = darkMode
    ? 'w-full bg-white text-[#963d33] border border-white hover:bg-white/90 py-3 px-6 rounded-md font-maison-extended uppercase tracking-wide transition-all duration-300 shadow-sm hover:shadow transform hover:-translate-y-0.5'
    : 'w-full bg-[#963d33] text-white hover:bg-[#8a372f] py-3 px-6 rounded-md font-maison-extended uppercase tracking-wide transition-all duration-300 shadow-sm hover:shadow transform hover:-translate-y-0.5';

  const linkClasses = darkMode
    ? 'underline hover:text-[#f6f3ef] transition-colors text-white'
    : 'underline hover:text-[#963d33] transition-colors text-gray-600';

  // Animation variants
  const formVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.5,
        staggerChildren: 0.1 
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="relative">
      {/* Success message */}
      {success && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 bg-[#31322b]/95 rounded-lg"
        >
          <svg
            className="w-16 h-16 text-green-500 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <p className={`text-xl font-maison-extended mb-2 text-white`}>
            {success}
          </p>
        </motion.div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}
        
        <motion.div variants={itemVariants}>
          <label htmlFor="email" className={`block mb-1.5 text-sm ${darkMode ? 'text-white/90' : 'text-[#31322b]'}`}>
            Email address
          </label>
          <input
            id="email"
            type="email"
            placeholder="Your email address"
            className={inputClasses}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <label htmlFor="name" className={`block mb-1.5 text-sm ${darkMode ? 'text-white/90' : 'text-[#31322b]'}`}>
            Full Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Your full name"
            className={inputClasses}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-3">
          <div className="flex items-start">
            <div className="flex items-center h-5 mt-1">
              <input
                id="marketing-consent"
                type="checkbox"
                className="w-4 h-4 border border-gray-300 rounded focus:ring-1 focus:ring-white/50 focus:ring-offset-0 transition-all duration-200"
                checked={marketingConsent}
                onChange={(e) => setMarketingConsent(e.target.checked)}
              />
            </div>
            <div className="ml-3">
              <label htmlFor="marketing-consent" className={checkboxTextClasses}>
                I agree to receive marketing emails from The Encinitan.
              </label>
            </div>
          </div>

          <p className={`text-xs ${darkMode ? 'text-white/80' : 'text-gray-600'}`}>
            By signing up, you are agreeing to our{' '}
            <a href="/privacy-policy" className={linkClasses}>
              Privacy Policy
            </a>
            .
          </p>
        </motion.div>

        <motion.button
          variants={itemVariants}
          type="submit"
          className={buttonClasses}
          disabled={isSubmitting}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Subscribing...
            </span>
          ) : 'Subscribe'}
        </motion.button>
      </form>
    </div>
  );
};

export default NewsletterForm;
