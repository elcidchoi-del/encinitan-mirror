import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';

interface NewsletterFormProps {
  darkMode?: boolean;
}

const NewsletterForm: React.FC<NewsletterFormProps> = ({ darkMode = false }) => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [agreedToMarketing, setAgreedToMarketing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    // Basic email validation
    if (!email.trim()) {
      setError('Email address is required');
      return;
    }

    if (!name.trim()) {
      setError('Name is required');
      return;
    }

    if (!agreedToMarketing) {
      setError('You must agree to receive marketing emails');
      return;
    }

    // Form submission
    setIsSubmitting(true);

    try {
      // This would be replaced with actual API call to /api/newsletter
      // Example:
      // const response = await fetch('/api/newsletter', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ email, name, consent: agreedToMarketing })
      // });
      // 
      // if (!response.ok) throw new Error('Failed to subscribe');

      // For now we'll simulate successful submission
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setIsSubmitting(false);
      setSubmitted(true);
      setEmail('');
      setName('');
      setAgreedToMarketing(false);

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (err) {
      setIsSubmitting(false);
      setError('Failed to subscribe. Please try again later.');
      console.error('Newsletter submission error:', err);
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
    <div>
      {submitted ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`${darkMode ? 'bg-white/10 backdrop-blur-sm' : 'bg-[#c8b094]'} p-6 rounded-md text-center`}
        >
          <svg className="mx-auto w-12 h-12 mb-4 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
          </svg>
          <p className={`text-xl font-maison-extended mb-2 ${darkMode ? 'text-white' : 'text-[#31322b]'}`}>
            Thank you for subscribing!
          </p>
          <p className={darkMode ? 'text-white/90' : 'text-[#31322b]/90'}>
            We've added you to our newsletter list and will keep you updated with our latest offers and news.
          </p>
        </motion.div>
      ) : (
        <motion.form 
          onSubmit={handleSubmit} 
          className="space-y-5"
          initial="hidden"
          animate="visible"
          variants={formVariants}
        >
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
                  checked={agreedToMarketing}
                  onChange={(e) => setAgreedToMarketing(e.target.checked)}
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

          {error && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`${darkMode ? 'text-white bg-red-700/60 backdrop-blur-sm' : 'text-red-700 bg-red-100'} p-3 text-sm rounded-md`}
            >
              {error}
            </motion.div>
          )}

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
        </motion.form>
      )}
    </div>
  );
};

export default NewsletterForm;
