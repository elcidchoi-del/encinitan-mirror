import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentTemp, setCurrentTemp] = useState<string | null>(null);
  const { pathname } = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Close mobile menu when pathname changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Track scroll position and handle resize
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    const handleResize = () => {
      if (window.innerWidth >= 768 && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);

    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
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

  // Fetch current weather data
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        // Using OpenWeatherMap API for Encinitas (you would need an API key)
        const response = await fetch(
          'https://api.openweathermap.org/data/2.5/weather?q=Encinitas,us&units=imperial&appid=YOUR_API_KEY'
        );
        
        if (response.ok) {
          const data = await response.json();
          setCurrentTemp(`${Math.round(data.main.temp)}°F`);
        } else {
          // Fallback to static temperature if API fails
          setCurrentTemp('72°F');
        }
      } catch (error) {
        console.error('Failed to fetch weather:', error);
        // Fallback to static temperature
        setCurrentTemp('72°F');
      }
    };

    // Using static temp for now
    setCurrentTemp('72°F');

    // In a real app, you might want to refresh the weather data periodically
    // const intervalId = setInterval(fetchWeather, 30 * 60 * 1000); // Every 30 minutes
    // return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="relative">
      {/* Contact Info Bar */}
      <div className={`bg-encinitan-dark bg-opacity-95 text-white py-1.5 px-4 hidden md:block transition-all duration-300 ${
        isScrolled ? 'h-0 opacity-0 overflow-hidden' : 'h-auto opacity-100'
      }`}>
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4 text-xs">
            <a href="https://goo.gl/maps/XYZ123" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-white/80 transition-colors no-underline">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              85 Encinitas Boulevard, Encinitas, CA 92024
            </a>
          </div>
          <div className="flex items-center space-x-6 text-xs">
            <a href="tel:+17609427455" className="flex items-center hover:text-white/80 transition-colors no-underline">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              760.942.7455
            </a>
            <a href="mailto:frontdesk@encinitan.com" className="flex items-center hover:text-white/80 transition-colors no-underline">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              frontdesk@encinitan.com
            </a>
            
            {/* Weather Widget */}
            <a
              href="https://forecast7.com/en/33d04n117d29/encinitas/?unit=us"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center hover:text-white/80 transition-colors no-underline"
              aria-label="Current weather in Encinitas"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M27.5 17.5C27.4834 15.263 26.5035 13.1378 24.7905 11.6351C23.0775 10.1324 20.7807 9.39984 18.5445 9.60203C16.3083 9.80422 14.2191 10.9247 12.7474 12.7184C11.2756 14.5121 10.5423 16.8371 10.7083 19.1875C9.01305 19.5156 7.49926 20.4593 6.40822 21.8319C5.31718 23.2045 4.71553 24.9159 4.71665 26.6739C4.71665 31.2489 8.44165 34.9739 13.0167 34.9739H28.75C32.8042 34.9739 36.0833 31.6947 36.0833 27.6406C36.0833 23.9989 33.3042 20.9489 29.7833 20.4239C29.4202 19.446 28.8018 18.5772 28.0064 17.9084C27.2109 17.2395 26.2667 16.7945 25.2583 16.6239" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}/>
              </svg>
              {currentTemp || '72°F'}
            </a>
          </div>
        </div>
      </div>
      
      {/* Main Header - Fixed on scroll */}
      <div className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'top-0' : 'top-[27px]'}`}>
        <header 
          ref={headerRef}
          className={`w-full transition-all duration-300 ${
            isScrolled 
              ? 'bg-encinitan-blue shadow-lg py-2' 
              : 'bg-encinitan-blue bg-opacity-95 backdrop-blur-sm py-4'
          }`}
        >
          <div className="container mx-auto">
            {/* Fixed Desktop Header with Centered Logo */}
            <div className="hidden md:flex md:justify-between md:items-center px-4 lg:px-6">
              {/* Left Navigation */}
              <div className="flex-1 flex justify-start">
                <nav className="flex items-center">
                  <div className="flex items-center space-x-8">
                    <a
                      href="/rooms-suites"
                      className="text-white text-sm tracking-wider hover:text-white/80 transition-colors duration-300 no-underline"
                    >
                      ROOMS
                    </a>
                    <a
                      href="/group-accommodations"
                      className="text-white text-sm tracking-wider hover:text-white/80 transition-colors duration-300 no-underline"
                    >
                      GROUPS
                    </a>
                    <a
                      href="/neighborhood"
                      className="text-white text-sm tracking-wider hover:text-white/80 transition-colors duration-300 no-underline"
                    >
                      NEIGHBORHOOD
                    </a>
                    <a
                      href="/gallery"
                      className="text-white text-sm tracking-wider hover:text-white/80 transition-colors duration-300 no-underline"
                    >
                      GALLERY
                    </a>
                  </div>
                </nav>
              </div>

              {/* Centered Logo */}
              <div className="flex-shrink-0 flex justify-center mx-4">
                <a 
                  href="/" 
                  className={`block transition-all duration-300 ${isScrolled ? 'scale-90' : ''}`}
                >
                  <img
                    src="/images/logos/Encinitan_Wordmark_RGB_Reverse-1.svg"
                    alt="The Encinitan"
                    className="h-11 w-auto"
                  />
                </a>
              </div>

              {/* Right Navigation */}
              <div className="flex-1 flex justify-end">
                <nav className="flex items-center">
                  <div className="flex items-center space-x-8">
                    <a
                      href="/about"
                      className="text-white text-sm tracking-wider hover:text-white/80 transition-colors duration-300 no-underline"
                    >
                      ABOUT
                    </a>
                    <a
                      href="/contact"
                      className="text-white text-sm tracking-wider hover:text-white/80 transition-colors duration-300 no-underline"
                    >
                      CONTACT
                    </a>
                    <a
                      href="https://res.windsurfercrs.com/ibe/index.aspx?propertyID=17251"
                      className="bg-encinitan-rust text-white px-5 py-2 text-sm tracking-wide hover:bg-encinitan-rust/90 transition-colors duration-300 no-underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      BOOK NOW
                    </a>
                  </div>
                </nav>
              </div>
            </div>

            {/* Mobile Header Layout */}
            <div className="flex items-center justify-between py-3 px-4 md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="flex flex-col justify-center items-center z-50 -ml-1 focus:outline-none focus:ring-2 focus:ring-white/30 rounded-lg p-2.5 transition-all duration-300 ease-in-out hover:bg-white/10 active:bg-white/20 touch-manipulation"
                aria-label="Toggle menu"
                aria-expanded={isMenuOpen}
              >
                <span 
                  className={`hamburger-line block w-[22px] h-[2px] bg-white mb-[6px] transition-transform duration-300 ${
                    isMenuOpen ? 'rotate-45 translate-y-2' : ''
                  }`} 
                />
                <span 
                  className={`hamburger-line block w-[22px] h-[2px] bg-white mb-[6px] transition-opacity duration-300 ${
                    isMenuOpen ? 'opacity-0' : ''
                  }`} 
                />
                <span 
                  className={`hamburger-line block w-[22px] h-[2px] bg-white transition-transform duration-300 ${
                    isMenuOpen ? '-rotate-45 -translate-y-2' : ''
                  }`} 
                />
              </button>

              {/* Enhanced Mobile Logo */}
              <div className={`flex items-center justify-center transition-all duration-300 ${
                isScrolled ? 'scale-90' : 'scale-100'
              }`}>
                <a 
                  href="/" 
                  className="relative flex items-center justify-center transform hover:opacity-90 transition-all duration-200"
                  style={{ 
                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
                  }}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src="/images/logos/Encinitan_Wordmark_RGB_Reverse-1.svg"
                      alt="The Encinitan"
                      className="h-9 sm:h-10 w-auto object-contain"
                      style={{ 
                        transform: 'translateZ(0)',
                        backfaceVisibility: 'hidden',
                      }}
                    />
                    {/* Subtle gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </a>
              </div>

              {/* Enhanced Mobile Book Now Button */}
              <a
                href="https://res.windsurfercrs.com/ibe/index.aspx?propertyID=17251"
                className="bg-encinitan-rust text-white text-xs px-4 py-2.5 font-maison-extended uppercase tracking-wide hover:bg-encinitan-rust/90 active:bg-encinitan-rust/80 transition-all duration-300 rounded-sm touch-manipulation flex items-center space-x-2 shadow-sm hover:shadow-md"
              >
                <span>Book</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
          </div>
        </header>
      </div>

      {/* Enhanced Mobile Menu Panel */}
      <div
        ref={menuRef}
        className={`fixed left-0 top-0 bottom-0 w-full sm:w-[380px] bg-encinitan-blue shadow-xl z-50 transition-transform duration-400 ease-in-out transform ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } overflow-y-auto`}
        aria-hidden={!isMenuOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Main menu"
      >
        <div className="flex flex-col h-full px-5 pt-16 pb-6">
          {/* Close button for better accessibility */}
          <button
            onClick={() => setIsMenuOpen(false)}
            className="absolute top-4 right-4 text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Close menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          {/* Main Navigation Items */}
          <nav className="w-full border-b border-white/20 pb-6" aria-label="Main navigation">
            <a
              href="/rooms-suites"
              className="flex items-center py-4 text-lg font-maison-extended text-white hover:text-[#f6f3ef] hover:translate-x-1 transition-all touch-manipulation no-underline"
              onClick={() => setIsMenuOpen(false)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              ROOMS & SUITES
            </a>

            <a
              href="/group-accommodations"
              className="flex items-center py-4 text-lg font-maison-extended text-white hover:text-[#f6f3ef] hover:translate-x-1 transition-all touch-manipulation no-underline"
              onClick={() => setIsMenuOpen(false)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              GROUP ACCOMMODATIONS
            </a>

            <a
              href="/gallery"
              className="flex items-center py-4 text-lg font-maison-extended text-white hover:text-[#f6f3ef] hover:translate-x-1 transition-all touch-manipulation no-underline"
              onClick={() => setIsMenuOpen(false)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              GALLERY
            </a>
            
            <a
              href="/neighborhood"
              className="flex items-center py-4 text-lg font-maison-extended text-white hover:text-[#f6f3ef] hover:translate-x-1 transition-all touch-manipulation no-underline"
              onClick={() => setIsMenuOpen(false)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              NEIGHBORHOOD
            </a>
            
            <a
              href="/about"
              className="flex items-center py-4 text-lg font-maison-extended text-white hover:text-[#f6f3ef] hover:translate-x-1 transition-all touch-manipulation no-underline"
              onClick={() => setIsMenuOpen(false)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              ABOUT
            </a>
          </nav>

          {/* Logo and Contact Info Section */}
          <div className="mt-6 mb-4">
            <div className="flex justify-center mb-6">
              <img src="/images/logos/Encinitan_Wordmark_RGB_Reverse-1.svg" alt="The Encinitan Logo" className="h-14 sm:h-16 md:h-20" />
            </div>

            {/* Contact Information */}
            <div className="text-white text-sm space-y-4">
              <a 
                href="https://goo.gl/maps/XYZ123" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-start hover:text-[#f6f3ef] transition-colors group touch-manipulation no-underline"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 mt-0.5 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>85 Encinitas Boulevard<br />Encinitas, CA 92024</span>
              </a>
              <a 
                href="tel:+17609427455" 
                className="flex items-center hover:text-[#f6f3ef] transition-colors group touch-manipulation no-underline"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Tel. 760.942.7455
              </a>
              <a
                href="mailto:frontdesk@encinitan.com"
                className="flex items-center hover:text-[#f6f3ef] transition-colors group touch-manipulation no-underline"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                frontdesk@encinitan.com
              </a>
              
              {/* Book Now Button for Mobile */}
              <a
                href="https://res.windsurfercrs.com/ibe/index.aspx?propertyID=17251&nono=1&lang=en-us#"
                className="mt-2 w-full bg-encinitan-rust text-white px-4 py-3 text-center text-sm font-maison-extended uppercase tracking-wide hover:bg-encinitan-rust/90 hover:shadow-lg transition-all duration-250 shadow-sm rounded-sm flex justify-center items-center no-underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                BOOK NOW
              </a>
            </div>
          </div>

          {/* Footer Links */}
          <div className="mt-auto text-white text-xs">
            <div className="flex flex-wrap gap-x-4 gap-y-2.5 mb-4">
              <a href="/about" className="hover:text-[#f6f3ef] hover:underline transition-colors touch-manipulation no-underline" onClick={() => setIsMenuOpen(false)}>ABOUT</a>
              <a href="/contact" className="hover:text-[#f6f3ef] hover:underline transition-colors touch-manipulation no-underline" onClick={() => setIsMenuOpen(false)}>CONTACT</a>
              <a href="/careers" className="hover:text-[#f6f3ef] hover:underline transition-colors touch-manipulation no-underline" onClick={() => setIsMenuOpen(false)}>CAREERS</a>
              <a href="/privacy-policy" className="hover:text-[#f6f3ef] hover:underline transition-colors touch-manipulation no-underline" onClick={() => setIsMenuOpen(false)}>PRIVACY POLICY</a>
              <a href="/terms-conditions" className="hover:text-[#f6f3ef] hover:underline transition-colors touch-manipulation no-underline" onClick={() => setIsMenuOpen(false)}>TERMS & CONDITIONS</a>
              <a href="/do-not-sell-my-personal-information" className="hover:text-[#f6f3ef] hover:underline transition-colors touch-manipulation no-underline" onClick={() => setIsMenuOpen(false)}>DO NOT SELL MY PERSONAL INFORMATION</a>
              <a href="/opt-out-preferences" className="hover:text-[#f6f3ef] hover:underline transition-colors touch-manipulation no-underline" onClick={() => setIsMenuOpen(false)}>OPT-OUT PREFERENCES</a>
            </div>

            {/* Social Media Icons */}
            <div className="flex mt-4 justify-center">
              <a
                href="https://www.facebook.com/Encinitan/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-full p-2 mx-1.5 hover:bg-[#f5f5f5] transition-all hover:scale-110 hover:shadow-md no-underline"
                aria-label="Facebook"
              >
                <img src="/images/social/facebook.svg" alt="" className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://www.instagram.com/encinitan/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-full p-2 mx-1.5 hover:bg-[#f5f5f5] transition-all hover:scale-110 hover:shadow-md no-underline"
                aria-label="Instagram"
              >
                <img src="/images/social/instagram.svg" alt="" className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://twitter.com/theencinitan"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-full p-2 mx-1.5 hover:bg-[#f5f5f5] transition-all hover:scale-110 hover:shadow-md no-underline"
                aria-label="Twitter"
              >
                <img src="/images/social/twitter.svg" alt="" className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black transition-opacity duration-300 ${
          isMenuOpen ? 'opacity-60 z-49' : 'opacity-0 -z-10'
        }`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />
    </div>
  );
};

export default Header;
