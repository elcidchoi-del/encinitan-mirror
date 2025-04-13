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
}

const MobileOptimizedHeader: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const [weather, setWeather] = useState<WeatherData>({ temp: 59, condition: 'overcast clouds' });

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
      
      /* Weather icon hover effect */
      .weather-icon {
        transition: all 0.3s ease;
      }
      
      .weather-icon:hover {
        transform: scale(1.1);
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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-md' : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          {/* Logo */}
          <a href="/" className="block">
            <img 
              src="/images/logos/Encinitan_Wordmark_Emblem_RGB.svg" 
              alt="The Encinitan" 
              className={`h-12 md:h-16 transition-all duration-300 ${
                isScrolled ? 'opacity-100' : 'opacity-0'
              }`} 
            />
          </a>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-[#963d33] p-2 focus:outline-none"
            aria-label="Toggle menu"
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

      {/* Mobile Menu - Available on all screen sizes */}
      {isMenuOpen && (
        <div 
          ref={menuRef}
          className="fixed inset-0 bg-white z-40 overflow-y-auto"
        >
          {/* Menu content */}
          <div className="container mx-auto px-4 py-8">
            <nav className="space-y-6">
              {mainNavItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`block text-lg font-medium ${
                    pathname === item.href ? 'text-[#963d33]' : 'text-gray-800'
                  }`}
                  dangerouslySetInnerHTML={{ __html: `${item.icon} ${item.label}` }}
                />
              ))}
            </nav>
          </div>
        </div>
      )}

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

export default MobileOptimizedHeader;