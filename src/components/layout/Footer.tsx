import { Link } from 'react-router-dom';
import NewsletterForm from '../ui/NewsletterForm';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <footer className="relative">
      {/* Newsletter Section */}
      <div className="bg-[#963d33] text-white py-12 md:py-16 relative overflow-hidden">
        {/* Enhanced decorative elements */}
        <div className="absolute top-0 left-0 w-24 h-24 md:w-56 md:h-56 bg-white/5 rounded-full -translate-x-1/3 -translate-y-1/3 blur-xl"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 md:w-64 md:h-64 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3 blur-xl"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 md:w-32 md:h-32 bg-white/3 rounded-full -translate-y-1/2 blur-lg"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div 
            className="max-w-xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeIn}
          >
            {/* Refined decorative line above heading */}
            <div className="w-16 h-0.5 bg-white/50 mx-auto mb-5"></div>
            
            <h2 className="text-xl md:text-2xl lg:text-3xl font-maison-extended mb-4 text-center uppercase tracking-wide">
              Subscribe to our Newsletter
            </h2>
            <p className="text-center mb-8 text-sm md:text-base text-white/90 max-w-md mx-auto">
              Catch your wave with our latest deals, experiences, and exclusives!
            </p>
            
            <div className="p-6 rounded-md backdrop-blur-sm bg-white/10 border border-white/20 shadow-lg">
              <NewsletterForm darkMode={true} />
            </div>
            
            {/* Refined decorative line below form */}
            <div className="w-16 h-0.5 bg-white/50 mx-auto mt-10"></div>
          </motion.div>
        </div>
      </div>

      {/* Footer Info - Enhanced with waves divider */}
      <div className="relative">
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-0 transform -translate-y-[1px]">
          <svg className="relative block w-full h-6 md:h-10" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-[#963d33]"></path>
          </svg>
        </div>
        
        <div className="bg-[#678e9e] text-white py-16 md:py-20">
          <div className="container mx-auto px-4 md:px-6">
            {/* Three column layout for desktop, stacked for mobile */}
            <motion.div 
              className="flex flex-col md:flex-row justify-between items-center mb-12 md:mb-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeIn}
            >
              {/* Address Column */}
              <motion.div 
                className="text-center md:text-left mb-8 md:mb-0"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <h3 className="text-sm uppercase tracking-wider mb-3 text-white/70">Visit Us</h3>
                <a 
                  href="https://www.google.com/maps/place/85+Encinitas+Blvd,+Encinitas,+CA+92024" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="block hover:text-[#f6f3ef] transition-colors group"
                >
                  <p className="mb-1 text-lg font-medium group-hover:underline">85 Encinitas Boulevard,</p>
                  <p className="text-lg font-medium group-hover:underline">Encinitas, CA 92024</p>
                </a>
              </motion.div>

              {/* Logo Column */}
              <motion.div 
                className="mb-8 md:mb-0"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <a href="/" className="block">
                  <img src="/images/logos/Encinitan_Wordmark_Emblem_RGB_Reverse.svg" alt="The Encinitan" className="h-20 md:h-24" />
                </a>
              </motion.div>

              {/* Contact Info Column */}
              <motion.div 
                className="text-center md:text-right"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <h3 className="text-sm uppercase tracking-wider mb-3 text-white/70">Contact Us</h3>
                <p className="mb-1 text-lg font-medium">Tel. 760.942.7455</p>
                <a
                  href="mailto:frontdesk@encinitan.com"
                  className="text-lg font-medium hover:text-[#f6f3ef] transition-colors hover:underline"
                >
                  frontdesk@encinitan.com
                </a>
              </motion.div>
            </motion.div>

            {/* Footer Links - Enhanced */}
            <div className="border-t border-white/20 pt-10">
              <motion.div 
                className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeIn}
              >
                <Link to="/about" className="hover:text-[#f6f3ef] transition-colors hover:underline uppercase">About</Link>
                <Link to="/contact" className="hover:text-[#f6f3ef] transition-colors hover:underline uppercase">Contact</Link>
                <Link to="/careers" className="hover:text-[#f6f3ef] transition-colors hover:underline uppercase">Careers</Link>
                <Link to="/privacy-policy" className="hover:text-[#f6f3ef] transition-colors hover:underline uppercase">Privacy Policy</Link>
                <Link to="/terms" className="hover:text-[#f6f3ef] transition-colors hover:underline uppercase">Terms & Conditions</Link>
                <Link to="/do-not-sell" className="hover:text-[#f6f3ef] transition-colors hover:underline uppercase">Do Not Sell My Information</Link>
                <Link to="/opt-out-preferences" className="hover:text-[#f6f3ef] transition-colors hover:underline uppercase">Opt-Out Preferences</Link>
              </motion.div>

              {/* Social Media Icons - Enhanced */}
              <motion.div 
                className="flex justify-center mt-8"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeIn}
              >
                <a
                  href="https://www.facebook.com/Encinitan/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/90 rounded-full p-2.5 mx-2 hover:bg-white transition-colors hover:scale-110 transform duration-200 shadow-sm"
                  aria-label="Facebook"
                >
                  <img src="/images/social/facebook.svg" alt="" className="h-4 w-4" />
                </a>
                <a
                  href="https://www.instagram.com/encinitan/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/90 rounded-full p-2.5 mx-2 hover:bg-white transition-colors hover:scale-110 transform duration-200 shadow-sm"
                  aria-label="Instagram"
                >
                  <img src="/images/social/instagram.svg" alt="" className="h-4 w-4" />
                </a>
                <a
                  href="https://twitter.com/theencinitan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/90 rounded-full p-2.5 mx-2 hover:bg-white transition-colors hover:scale-110 transform duration-200 shadow-sm"
                  aria-label="Twitter"
                >
                  <img src="/images/social/twitter.svg" alt="" className="h-4 w-4" />
                </a>
              </motion.div>

              {/* Copyright - Enhanced */}
              <motion.div 
                className="text-center mt-10 text-xs"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeIn}
              >
                <p className="text-white/80">© {new Date().getFullYear()} The Encinitan Hotel & Suites. All rights reserved.</p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Cookie Consent Manager Button - Enhanced */}
      <div className="fixed bottom-4 left-4 z-40">
        <motion.button 
          onClick={() => {
            const event = new CustomEvent('openCookiePreferences');
            window.dispatchEvent(event);
          }}
          className="bg-white text-[#678e9e] shadow-lg rounded-full p-3 hover:bg-[#f5f5f5] transition-colors"
          aria-label="Manage Cookie Consent"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z" />
          </svg>
        </motion.button>
      </div>
    </footer>
  );
};

export default Footer;
