import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

interface NavItem {
  label: string;
  href: string;
  icon: string;
}

interface WeatherData {
  temp: number;
  condition: string;
  icon?: string;
}

const MobileOptimizedHeader: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const [weather, setWeather] = useState<WeatherData>({ temp: 72, condition: 'Sunny' });
  const [isWeatherLoaded, setIsWeatherLoaded] = useState(false);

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
      label: 'NEIGHBORHOOD', 
      href: '/neighborhood',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>`
    },
    { 
      label: 'ABOUT', 
      href: '/about',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`
    },
    { 
      label: 'CONTACT', 
      href: '/contact',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>`
    }
  ];

  // Close mobile menu when pathname changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Fetch weather data
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        // In a production environment, you would use a real API key and proper error handling
        // This is a fallback to static data until API integration is complete
        setWeather({ 
          temp: 72, 
          condition: 'Sunny', 
          icon: 'https://openweathermap.org/img/wn/01d@2x.png' 
        });
        setIsWeatherLoaded(true);
        
        // Uncomment for real API integration
        // const response = await fetch(
        //   'https://api.openweathermap.org/data/2.5/weather?q=Encinitas,us&units=imperial&appid=YOUR_API_KEY'
        // );
        // 
        // if (response.ok) {
        //   const data = await response.json();
        //   setWeather({ 
        //     temp: Math.round(data.main.temp),
        //     condition: data.weather[0].description,
        //     icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`
        //   });
        //   setIsWeatherLoaded(true);
        // }
      } catch (error) {
        console.error('Failed to fetch weather:', error);
      }
    };

    fetchWeather();
  }, []);

  // Handle resize, scroll, and cleanup
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('resize', handleScroll);
    window.addEventListener('scroll', handleScroll);

    // Initial check for scroll position
    handleScroll();

    return () => {
      window.removeEventListener('resize', handleScroll);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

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

  return (
    <div className="relative">
      {/* Main Header */}
      <header 
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-encinitan-blue shadow-md' : 'bg-encinitan-blue'
        }`}
      >
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          {/* Logo */}
          <a href="/" className="block">
            <img 
              src="/images/logos/Encinitan_Wordmark_RGB_Reverse-1.svg" 
              alt="The Encinitan" 
              className="h-10 md:h-11 transition-all duration-300"
              width={180}
              height={40}
            />
          </a>

          {/* Weather Widget (visible when not in menu) */}
          <div className={`hidden md:flex items-center text-white space-x-2 ${isMenuOpen ? 'opacity-0' : 'opacity-100'} transition-opacity`}>
            {isWeatherLoaded && (
              <>
                {weather.icon && (
                  <img 
                    src={weather.icon} 
                    alt={weather.condition} 
                    className="w-8 h-8 weather-icon" 
                    width={32}
                    height={32}
                  />
                )}
                <span className="text-sm font-medium">{weather.temp}°F</span>
              </>
            )}
          </div>

          {/* Book Now Button (for medium screens) */}
          <a
            href="https://res.windsurfercrs.com/ibe/index.aspx?propertyID=17251"
            className="hidden md:flex bg-encinitan-rust text-white px-4 py-2 text-sm font-medium tracking-wide book-now-btn rounded-sm"
            target="_blank"
            rel="noopener noreferrer"
          >
            BOOK NOW
          </a>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-white p-2 focus:outline-none encinitan-nav-button"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div 
        ref={menuRef}
        className={`fixed inset-0 bg-encinitan-blue z-40 overflow-y-auto encinitan-nav-menu transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!isMenuOpen}
      >
        {/* Menu content */}
        <div className="container mx-auto px-4 py-16 pb-24">
          {/* Main Navigation */}
          <nav className="space-y-5 mb-10">
            {mainNavItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`flex items-center space-x-3 text-lg font-medium nav-link ${
                  pathname === item.href ? 'text-white' : 'text-white/90'
                }`}
              >
                <span dangerouslySetInnerHTML={{ __html: item.icon }} />
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Contact Info */}
          <div className="mt-10 pt-8 border-t border-white/20 text-white">
            <h3 className="text-sm font-semibold mb-4 uppercase tracking-wide">Contact Us</h3>
            
            <div className="space-y-4 text-sm">
              <a href="https://goo.gl/maps/XYZ123" target="_blank" rel="noopener noreferrer" className="flex items-start space-x-3 nav-link">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>85 Encinitas Boulevard<br />Encinitas, CA 92024</span>
              </a>
              
              <a href="tel:+17609427455" className="flex items-center space-x-3 nav-link">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>760.942.7455</span>
              </a>
              
              <a href="mailto:frontdesk@encinitan.com" className="flex items-center space-x-3 nav-link">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>frontdesk@encinitan.com</span>
              </a>
            </div>

            {/* Weather Display */}
            <div className="mt-6 flex items-center space-x-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
              <div>
                <span className="text-sm font-medium">{weather.temp}°F</span>
                <span className="text-xs text-white/70 ml-2">{weather.condition}</span>
              </div>
            </div>

            {/* Book Now Button */}
            <a
              href="https://res.windsurfercrs.com/ibe/index.aspx?propertyID=17251"
              className="mt-8 block w-full bg-encinitan-rust text-white py-3 text-center font-medium tracking-wide book-now-btn rounded-sm"
              target="_blank"
              rel="noopener noreferrer"
            >
              BOOK NOW
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-10 flex justify-center space-x-6">
            <a href="https://www.facebook.com/Encinitan/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-white/80">
              <span className="sr-only">Facebook</span>
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="https://www.instagram.com/encinitan/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-white/80">
              <span className="sr-only">Instagram</span>
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="https://twitter.com/theencinitan" target="_blank" rel="noopener noreferrer" className="text-white hover:text-white/80">
              <span className="sr-only">Twitter</span>
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Overlay */}
      <div
        className={`encinitan-nav-overlay fixed inset-0 bg-black transition-opacity duration-300 ${
          isMenuOpen ? 'opacity-60' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />
    </div>
  );
};

export default MobileOptimizedHeader;