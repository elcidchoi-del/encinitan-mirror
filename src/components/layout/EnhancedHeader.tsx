import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

interface NavItem {
  label: string;
  href: string;
  icon: string;
}

const EnhancedHeader: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();

  const mainNavItems: NavItem[] = [
    { 
      label: 'ROOMS & SUITES', 
      href: '/rooms-suites',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M3 7v11m0-7h18m0 0v7m-5-7v-2a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"></path><path d="M13 21V11h4v10M7 21V11h4v10"></path></svg>`
    },
    { 
      label: 'GROUP ACCOMMODATIONS', 
      href: '/group-accommodations',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`
    },
    { 
      label: 'GALLERY', 
      href: '/gallery',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>`
    },
    { 
      label: 'ABOUT', 
      href: '/about',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`
    }
  ];

  // Close mobile menu when pathname changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Handle resize, scroll, and cleanup
  useEffect(() => {
    const handleResize = () => {
      // No longer need to hide menu on desktop since we're using mobile nav for all sizes
      // Just need to ensure body scroll is managed properly
    };

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll);

    // Initial check for scroll position
    handleScroll();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isMenuOpen]);

  // Prevent body scrolling when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  // Handle clicks outside the menu to close it
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMenuOpen && 
        menuRef.current && 
        !menuRef.current.contains(event.target as Node) &&
        event.target instanceof Element &&
        !event.target.closest('button[aria-label="Toggle menu"]')
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen]);

  // Add effect to inject global styles to ensure navigation is on top
  useEffect(() => {
    // Create style element to ensure navigation is always on top
    const styleElement = document.createElement('style');
    styleElement.innerHTML = `
      /* Ensure navigation is always on top */
      .encinitan-nav-overlay {
        position: fixed;
        z-index: 9999 !important;
      }
      
      .encinitan-nav-menu {
        position: fixed;
        z-index: 10000 !important;
      }
      
      .encinitan-nav-button {
        position: relative;
        z-index: 10001 !important;
      }
      
      /* Force all images to have a lower z-index */
      img, picture, svg, video {
        position: relative;
        z-index: 1;
      }

      /* Add subtle hover animations to nav links */
      .nav-link {
        position: relative;
        transition: all 0.3s ease;
      }
      
      .nav-link::after {
        content: '';
        position: absolute;
        width: 0;
        height: 1px;
        bottom: -2px;
        left: 0;
        background-color: white;
        transition: width 0.3s ease;
      }
      
      .nav-link:hover::after {
        width: 100%;
      }

      /* Button hover effect */
      .book-now-btn {
        transition: all 0.3s ease;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
      }
      
      .book-now-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
      }
      
      /* Ensure header stays on top of all content */
      header {
        position: fixed !important;
        top: 0 !important;
        left: 0 !important;
        right: 0 !important;
        width: 100% !important;
        z-index: 9998 !important;
      }
      
      /* Add a subtle shadow when scrolled */
      header.shadow-md {
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
      }
      
      /* Add padding to body to prevent content from hiding under fixed header */
      body {
        padding-top: 80px;
      }
      
      @media (min-width: 768px) {
        body {
          padding-top: 100px;
        }
      }
    `;
    document.head.appendChild(styleElement);
    
    // Clean up on unmount
    return () => {
      document.head.removeChild(styleElement);
    };
  }, []);

  return (
    <div className="relative">
      {/* Main Header */}
      <header 
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 w-full z-[9998] ${
          isScrolled 
            ? 'bg-[#678e9e] shadow-md' 
            : 'bg-gradient-to-b from-[#678e9e] to-[#678e9ecc] backdrop-blur-sm'
        } transition-all duration-300 ease-in-out`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Contact Info - Now in main header with reduced height */}
          <div className="hidden md:flex justify-between items-center py-1 border-b border-white/20">
            <div className="flex items-center space-x-6 text-white text-xs">
              <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                </svg>
                <a href="tel:7609427455" className="hover:text-[#f6f3ef] transition-colors">760.942.7455</a>
              </div>
              <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <a href="mailto:frontdesk@encinitan.com" className="hover:text-[#f6f3ef] transition-colors">frontdesk@encinitan.com</a>
              </div>
              <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>85 Encinitas Blvd, Encinitas, CA</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center h-16 md:h-20">
            {/* Menu Button - Visible on all screen sizes */}
            <div className="flex-none lg:flex-1 flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="encinitan-nav-button flex flex-col justify-center items-center focus:outline-none focus:ring-2 focus:ring-white/30 rounded-sm p-1.5 transition-transform duration-200 ease-in-out hover:scale-105"
                aria-label="Toggle menu"
                aria-expanded={isMenuOpen}
              >
                <span 
                  className={`hamburger-line block w-6 h-0.5 bg-white mb-1.5 transition-transform duration-300 ${
                    isMenuOpen ? 'rotate-45 translate-y-2' : ''
                  }`} 
                />
                <span 
                  className={`hamburger-line block w-6 h-0.5 bg-white mb-1.5 transition-opacity duration-300 ${
                    isMenuOpen ? 'opacity-0' : ''
                  }`} 
                />
                <span 
                  className={`hamburger-line block w-6 h-0.5 bg-white transition-transform duration-300 ${
                    isMenuOpen ? '-rotate-45 -translate-y-2' : ''
                  }`} 
                />
              </button>
            </div>

            {/* Logo - Centered for all screen sizes */}
            <div className="flex-1 flex justify-center">
              <a 
                href="/" 
                className="block text-center transition-transform duration-200 hover:scale-105" 
                onClick={() => setIsMenuOpen(false)}
              >
                <div className="flex justify-center items-center">
                  <img
                    src="/images/logos/Encinitan_Wordmark_RGB_Reverse-1.svg"
                    alt="The Encinitan"
                    className="h-10 md:h-12 lg:h-14 w-auto mx-auto"
                  />
                </div>
              </a>
            </div>

            {/* Right section: Book Now */}
            <div className="flex-none lg:flex-1 flex items-center justify-end space-x-4">
              {/* Book Now Button with enhanced styling */}
              <a
                href="https://res.windsurfercrs.com/ibe/index.aspx?propertyID=17251&nono=1&lang=en-us#"
                className="book-now-btn bg-[#e04a36] text-white px-4 py-2.5 text-sm md:text-base font-maison-extended uppercase tracking-wide whitespace-nowrap rounded"
                target="_blank"
                rel="noopener noreferrer"
              >
                BOOK NOW
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu - Available on all screen sizes */}
      <div
        ref={menuRef}
        className={`encinitan-nav-menu fixed inset-y-0 left-0 w-[85%] max-w-sm bg-[#678e9e] shadow-xl transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } overflow-y-auto`}
        aria-hidden={!isMenuOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Main menu"
        style={{ willChange: 'transform' }}
      >
        <div className="flex flex-col h-full px-6 pt-20 pb-8">
          {/* Navigation Items with icons */}
          <nav className="w-full border-b border-white/20 pb-6" aria-label="Main navigation">
            {mainNavItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link flex items-center py-3.5 text-lg font-maison-extended text-white hover:text-[#f6f3ef] transition-all group"
                onClick={() => setIsMenuOpen(false)}
              >
                <div 
                  className="mr-3 text-white/80 group-hover:text-white transition-colors" 
                  dangerouslySetInnerHTML={{ __html: item.icon }} 
                />
                <span className="inline-block transform group-hover:translate-x-1 transition-transform duration-200">
                  {item.label}
                </span>
              </a>
            ))}
          </nav>

          {/* Logo and Contact Info */}
          <div className="mt-4 mb-6 text-center">
            <div className="flex justify-center mb-6">
              <img src="/images/logos/Encinitan_Wordmark_Emblem_RGB_Reverse.svg" alt="The Encinitan Logo" className="h-20 w-auto" />
            </div>

            {/* Contact Information with icons */}
            <div className="text-white text-sm space-y-3 flex flex-col items-center">
              <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <div>
                  <p>85 Encinitas Boulevard</p>
                  <p>Encinitas, CA 92024</p>
                </div>
              </div>
              <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                </svg>
                <a href="tel:7609427455" className="hover:text-[#f6f3ef] transition-colors">760.942.7455</a>
              </div>
              <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <a
                  href="mailto:frontdesk@encinitan.com"
                  className="hover:text-[#f6f3ef] transition-colors"
                >
                  frontdesk@encinitan.com
                </a>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          <div className="mt-auto text-white text-xs text-center">
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 mb-4">
              <a href="/about" className="hover:text-[#f6f3ef] transition-colors" onClick={() => setIsMenuOpen(false)}>ABOUT</a>
              <a href="/contact" className="hover:text-[#f6f3ef] transition-colors" onClick={() => setIsMenuOpen(false)}>CONTACT</a>
              <a href="/careers" className="hover:text-[#f6f3ef] transition-colors" onClick={() => setIsMenuOpen(false)}>CAREERS</a>
              <a href="/privacy-policy" className="hover:text-[#f6f3ef] transition-colors" onClick={() => setIsMenuOpen(false)}>PRIVACY POLICY</a>
              <a href="/terms-conditions" className="hover:text-[#f6f3ef] transition-colors" onClick={() => setIsMenuOpen(false)}>TERMS & CONDITIONS</a>
              <a href="/do-not-sell-my-personal-information" className="hover:text-[#f6f3ef] transition-colors" onClick={() => setIsMenuOpen(false)}>DO NOT SELL MY PERSONAL INFORMATION</a>
              <a href="/opt-out-preferences" className="hover:text-[#f6f3ef] transition-colors" onClick={() => setIsMenuOpen(false)}>OPT-OUT PREFERENCES</a>
            </div>

            {/* Social Media Icons */}
            <div className="flex justify-center mt-4">
              <a
                href="https://www.facebook.com/Encinitan/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-full p-1.5 mx-1.5 hover:bg-[#f5f5f5] transition-colors hover:scale-110 transform duration-200"
                aria-label="Facebook"
              >
                <img src="/images/social/facebook.svg" alt="" className="h-3 w-3" />
              </a>
              <a
                href="https://www.instagram.com/encinitan/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-full p-1.5 mx-1.5 hover:bg-[#f5f5f5] transition-colors hover:scale-110 transform duration-200"
                aria-label="Instagram"
              >
                <img src="/images/social/instagram.svg" alt="" className="h-3 w-3" />
              </a>
              <a
                href="https://twitter.com/theencinitan"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-full p-1.5 mx-1.5 hover:bg-[#f5f5f5] transition-colors hover:scale-110 transform duration-200"
                aria-label="Twitter"
              >
                <img src="/images/social/twitter.svg" alt="" className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Overlay */}
      <div
        className={`encinitan-nav-overlay fixed inset-0 bg-black transition-opacity duration-300 ${
          isMenuOpen ? 'opacity-60' : 'opacity-0 -z-10'
        }`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />
    </div>
  );
};

export default EnhancedHeader; 