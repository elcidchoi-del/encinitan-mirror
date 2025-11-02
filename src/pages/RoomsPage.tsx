import { Helmet } from 'react-helmet-async';
import { useState, useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import RoomCard from '../components/ui/RoomCard';
import RoomSlider from '../components/ui/RoomSlider';
import Room360Viewer from '../components/ui/Room360Viewer';
import RoomComparisonTable from '../components/ui/RoomComparisonTable';
import RoomTestimonials from '../components/ui/RoomTestimonials';
import SimplerAmbientBackground from '../components/SimplerAmbientBackground';
import React from 'react';

// Enhanced room data with additional properties
const rooms = [
  {
    id: 1,
    title: 'The Enci King with Kitchenette',
    description: 'Park-side balcony views and a mini-kitchen to make the whole family feel at home … but we wouldn\'t blame you for keeping this room all to yourself.',
    image: '/images/rooms/01 (SK) The Enci King With Kitchenette/SK_The_Enci_King_With_Kitchenette_570x329_2x_00.jpg',
    link: '/room/the-enci-king-with-kitchenette/',
    features: ['Kitchenette', 'Park View', 'King Bed'],
    viewType: 'park' as const,
    hasKitchenette: true,
    isSuite: false,
    bedType: 'king' as const,
    price: '$299',
    size: '400 sq ft',
    occupancy: '2-3 guests',
    balcony: true,
    roomFeatures: ['Mini fridge', 'Microwave', 'Coffee maker', 'Work desk', 'Smart TV']
  },
  {
    id: 2,
    title: 'The Enci King',
    description: 'Go on and scope out the park before your afternoon stroll. The Enci King comes complete with a private balcony, comfy king bed, and a lounge chair for pure relaxation.',
    image: '/images/rooms/02 (K) The Enci King/K_The_Enci_King_570x329_2x_00.jpg',
    link: '/room/the-enci-king/',
    features: ['Park View', 'King Bed', 'Lounge Chair'],
    viewType: 'park' as const,
    hasKitchenette: false,
    isSuite: false,
    bedType: 'king' as const,
    price: '$269',
    size: '380 sq ft',
    occupancy: '2 guests',
    balcony: true,
    roomFeatures: ['Workspace', 'Coffee maker', 'Smart TV', 'Luxury linens']
  },
  {
    id: 3,
    title: 'Shore Thing King with Kitchenette',
    description: 'Vacation or staycation? You decide! Your kitchenette gives you all the convenience of home — plus the ocean view balcony and deluxe bathroom you always wanted.',
    image: '/images/rooms/03 (KSV) Shore Thing King With Kitchenette/KSV_Shore_Thing_King_With_Kitchenette_570x329_2x_00.jpg',
    link: '/room/shore-thing-king-with-kitchenette/',
    features: ['Ocean View', 'Kitchenette', 'King Bed'],
    viewType: 'ocean' as const,
    hasKitchenette: true,
    isSuite: false,
    bedType: 'king' as const,
    price: '$329',
    size: '400 sq ft',
    occupancy: '2-3 guests',
    balcony: true,
    roomFeatures: ['Mini fridge', 'Microwave', 'Ocean views', 'Luxury bathroom', 'Smart TV']
  },
  {
    id: 4,
    title: 'Shore Thing King',
    description: 'Relax, recharge, and become one with the water. This room offers ocean views, your very own balcony, and a plush bed fit for a king.',
    image: '/images/rooms/04 (KV) Shore Thing King/KV_Shore_Thing_King_570x329_2x_00.jpg',
    link: '/room/shore-thing-king/',
    features: ['Ocean View', 'King Bed', 'Premium Linens'],
    viewType: 'ocean' as const,
    hasKitchenette: false,
    isSuite: false,
    bedType: 'king' as const,
    price: '$299',
    size: '380 sq ft',
    occupancy: '2 guests',
    balcony: true,
    roomFeatures: ['Ocean views', 'Premium linens', 'Smart TV', 'Workspace']
  },
  {
    id: 5,
    title: 'The Enci King Suite with Kitchenette',
    description: 'Comfortably accommodates multiple guests with two TVs, a comfy sofa bed, a kitchenette, and French doors for even more peace and quiet. This room comes complete with your very own park-view balcony — perfect for morning coffee and meditation.',
    image: '/images/rooms/05 (KS) The Enci King Suite With Kitchenette/KS_The_Enci_King_Suite_With_Kitchenette_570x329_2x_00.jpg',
    link: '/room/the-enci-king-suite-with-kitchenette/',
    features: ['Suite', 'Kitchenette', 'Park View', 'King Bed'],
    viewType: 'park' as const,
    hasKitchenette: true,
    isSuite: true,
    bedType: 'king' as const,
    price: '$369',
    size: '500 sq ft',
    occupancy: '2-4 guests',
    balcony: true,
    roomFeatures: ['Separate living area', 'Kitchenette', 'Two TVs', 'Sofa bed', 'Premium bath amenities']
  },
  {
    id: 6,
    title: 'The Enci King with Sofa',
    description: 'Comfortably accommodates multiple guests with two TVs, a comfy sofa bed, a kitchenette, and a park-view balcony — perfect for morning coffee and meditation.',
    image: '/images/rooms/06 (EK) The Enci King With Sofa/EK_The_Enci_King_With_Sofa_570x329_2x_00.jpg',
    link: '/room/the-enci-king-with-sofa/',
    features: ['Sofa Bed', 'Park View', 'King Bed'],
    viewType: 'park' as const,
    hasKitchenette: false,
    isSuite: false,
    bedType: 'king' as const,
    price: '$299',
    size: '450 sq ft',
    occupancy: '2-3 guests',
    balcony: true,
    roomFeatures: ['Sofa bed', 'Two TVs', 'Extra space', 'Luxury linens']
  },
  {
    id: 7,
    title: 'Shore Thing Double Queen',
    description: 'Need an extra bed or two? The Shore Thing Double Queen has you covered with a convertible sofa bed — not to mention the stunning ocean view from your very own balcony.',
    image: '/images/rooms/07 (QQV) Shore Thing Double Queen/QQV_Shore_Thing_Double_Queen_570x329_2x_00.jpg',
    link: '/room/shore-thing-double-queen/',
    features: ['Ocean View', 'Double Queen', 'Sofa Bed'],
    viewType: 'ocean' as const,
    hasKitchenette: false,
    isSuite: false,
    bedType: 'double-queen' as const,
    price: '$349',
    size: '480 sq ft',
    occupancy: '2-5 guests',
    balcony: true,
    roomFeatures: ['Two queen beds', 'Sofa bed', 'Ocean views', 'Workspace', 'Smart TV']
  },
  {
    id: 8,
    title: 'The Enci Double Queen',
    description: 'Need an extra bed or two? The Enci Double Queen has you covered with a convertible sofa bed — not to mention the calming park view from your personal balcony.',
    image: '/images/rooms/08 (QQ) The Enci Double Queen/QQ_The_Enci_Double_Queen_570x329_2x_00.jpg',
    link: '/room/the-enci-double-queen/',
    features: ['Park View', 'Double Queen', 'Sofa Bed'],
    viewType: 'park' as const,
    hasKitchenette: false,
    isSuite: false,
    bedType: 'double-queen' as const,
    price: '$319',
    size: '480 sq ft',
    occupancy: '2-5 guests',
    balcony: true,
    roomFeatures: ['Two queen beds', 'Sofa bed', 'Park views', 'Extra space', 'Workspace']
  },
  {
    id: 9,
    title: 'The Enci Double Queen Suite with Kitchenette',
    description: 'Park views, two queen beds, and a full kitchenette to give you all the comforts of home.',
    image: '/images/rooms/09 (QQS) The Enci Double Queen Suite With Kitchenette/QQS_The_Enci_Double_Queen_Suite_With_Kitchenette_570x329_2x_00.jpg',
    link: '/room/the-enci-double-queen-suite-with-kitchenette/',
    features: ['Suite', 'Kitchenette', 'Park View', 'Double Queen'],
    viewType: 'park' as const,
    hasKitchenette: true,
    isSuite: true,
    bedType: 'double-queen' as const,
    price: '$389',
    size: '550 sq ft',
    occupancy: '2-6 guests',
    balcony: true,
    roomFeatures: ['Two queen beds', 'Full kitchenette', 'Separate living area', 'Extra space', 'Premium linens']
  },
  {
    id: 10,
    title: 'Swami\'s Peak Suite',
    description: 'Named for our famous surfing mecca, Swami\'s Peak Suite gives you the best views and vibes in all of Encinitas. Leave your baggage in the spacious California closets and soak up the sun on your sprawling balcony. Then, enjoy a relaxing bath or a revitalizing shower, because your primary bathroom has both!',
    image: '/images/rooms/tmp-swami/EKV_Swamis_Peak_Suite_570x329_2x_00.jpg',
    link: '/room/swamis-peak-suite/',
    features: ['Premium Suite', 'Ocean View', 'King Bed', 'Bathtub & Shower'],
    viewType: 'ocean' as const,
    hasKitchenette: true,
    isSuite: true,
    bedType: 'king' as const,
    price: '$499',
    size: '650 sq ft',
    occupancy: '2-3 guests',
    balcony: true,
    roomFeatures: ['Corner suite', 'Panoramic ocean views', 'Soaking tub', 'Rainfall shower', 'Premium amenities', 'King bed', 'Spacious balcony']
  },
  {
    id: 11,
    title: 'The Handi Enci Double Queen Suite with Kitchenette',
    description: 'Everyone can enjoy The Handi Enci Double Queen Suite with Kitchenette. Conveniently located on the first floor, this spacious room comes complete with a private balcony overlooking View Point Park.',
    image: '/images/rooms/11 (QQKH) The Handi Enci Double Queen Suite With Kitchenette/QQKH_The_Handi_Enci_Double_Queen_Suite_With_Kitchenette_570x329_2x_00.jpg',
    link: '/room/the-handi-enci-double-queen-suite-with-kitchenette/',
    features: ['ADA Accessible', 'Kitchenette', 'Park View', 'Double Queen'],
    viewType: 'park' as const,
    hasKitchenette: true,
    isSuite: true,
    bedType: 'double-queen' as const,
    price: '$389',
    size: '550 sq ft',
    occupancy: '2-6 guests',
    balcony: true,
    roomFeatures: ['ADA compliant', 'First floor location', 'Two queen beds', 'Full kitchenette', 'Extra space', 'Accessible bathroom']
  },
];

// Featured rooms for the slider
const featuredRooms = [
  {
    id: 10,
    title: 'Swami\'s Peak Suite',
    description: 'Named for our famous surfing mecca, Swami\'s Peak Suite gives you the best views and vibes in all of Encinitas. Leave your baggage in the spacious California closets and soak up the sun on your sprawling balcony.',
    image: '/images/rooms/tmp-swami/EKV_Swamis_Peak_Suite_570x329_2x_00.jpg',
    link: '/room/swamis-peak-suite/',
    features: ['Corner Suite', 'Ocean View', 'Soaking Tub', 'Premium Amenities'],
    price: '$499'
  },
  {
    id: 3,
    title: 'Shore Thing King with Kitchenette',
    description: 'Vacation or staycation? You decide! Your kitchenette gives you all the convenience of home — plus the ocean view balcony and deluxe bathroom you always wanted.',
    image: '/images/rooms/03 (KSV) Shore Thing King With Kitchenette/KSV_Shore_Thing_King_With_Kitchenette_570x329_2x_00.jpg',
    link: '/room/shore-thing-king-with-kitchenette/',
    features: ['Ocean View', 'Kitchenette', 'King Bed'],
    price: '$329'
  },
  {
    id: 5,
    title: 'The Enci King Suite with Kitchenette',
    description: 'Comfortably accommodates multiple guests with two TVs, a comfy sofa bed, a kitchenette, and French doors for even more peace and quiet. This room comes complete with your very own park-view balcony.',
    image: '/images/rooms/05 (KS) The Enci King Suite With Kitchenette/KS_The_Enci_King_Suite_With_Kitchenette_570x329_2x_00.jpg',
    link: '/room/the-enci-king-suite-with-kitchenette/',
    features: ['Suite', 'Kitchenette', 'Park View'],
    price: '$369'
  }
];

// Sample 360 viewer images
const room360Images = [
  '/images/BW/King Ocean.jpg',
  '/images/BW/King Suite Kitchenette.jpg',
  '/images/BW/King Suite Kitchenette 02.jpg',
  '/images/BW/Suite Bathroom.jpg',
  '/images/BW/King Ocean Kitchenette.jpg',
  '/images/BW/24260398.jpg',
  '/images/BW/24260402.jpg',
  '/images/BW/24260434.jpg'
];

// Room comparison data
const roomComparisonData = rooms.map(room => ({
  id: room.id.toString(),
  name: room.title,
  image: room.image,
  price: room.price,
  size: room.size,
  occupancy: room.occupancy,
  bedType: room.bedType === 'king' ? 'King Bed' : 'Two Queen Beds',
  view: room.viewType === 'ocean' ? 'Ocean View' : 'Park View',
  kitchenette: room.hasKitchenette,
  balcony: room.balcony,
  features: room.roomFeatures,
  link: room.link
}));

// Guest testimonials
const testimonials = [
  {
    id: 1,
    author: 'Jennifer M.',
    location: 'San Francisco, CA',
    date: 'May 2023',
    text: 'Absolutely loved our stay at The Encinitan! The Shore Thing King room exceeded our expectations with stunning ocean views and modern amenities. The private balcony was perfect for watching sunsets. Can\'t wait to return!',
    rating: 5,
    roomType: 'Shore Thing King'
  },
  {
    id: 2,
    author: 'Michael T.',
    location: 'Denver, CO',
    date: 'July 2023',
    text: 'Couldn\'t have asked for a better family vacation. The Enci Double Queen Suite with Kitchenette gave us plenty of space for the whole family. Having the kitchenette was so convenient with kids. The staff was incredibly helpful!',
    rating: 5,
    roomType: 'Enci Double Queen Suite with Kitchenette'
  },
  {
    id: 3,
    author: 'Sarah L.',
    location: 'Seattle, WA',
    date: 'September 2023',
    text: 'Swami\'s Peak Suite is worth every penny! The corner views of the ocean are breathtaking, and the bathroom with both a soaking tub and rainfall shower was pure luxury. This is coastal California at its finest.',
    rating: 5,
    roomType: 'Swami\'s Peak Suite'
  },
  {
    id: 4,
    author: 'Robert K.',
    location: 'Chicago, IL',
    date: 'October 2023',
    text: 'The Enci King with Kitchenette was perfect for our extended stay. We loved being able to prepare simple meals and the park views were so peaceful. The room was impeccably clean and comfortable.',
    rating: 4,
    roomType: 'Enci King with Kitchenette'
  }
];

// Create a reusable section component with fade-in effect
interface FadeInSectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

const FadeInSection = React.forwardRef<HTMLDivElement, FadeInSectionProps>(
  ({ children, className = '', id }, forwardedRef) => {
    const [localRef, inView] = useInView({
      threshold: 0.15,
      triggerOnce: true,
    });

    // Merge the refs
    const ref = (node: HTMLDivElement) => {
      // Apply the local ref for intersection observer
      if (localRef) {
        localRef(node);
      }
      
      // Forward the ref if provided
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    };

    return (
      <div
        ref={ref}
        id={id}
        className={`${className} transition-all duration-1000 ease-out ${
          inView 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-8'
        }`}
      >
        {children}
      </div>
    );
  }
);

FadeInSection.displayName = 'FadeInSection';

const RoomsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [showComparisonTable, setShowComparisonTable] = useState(false);
  const [is360ViewerOpen, setIs360ViewerOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayedRooms, setDisplayedRooms] = useState(rooms);
  const [scrollY, setScrollY] = useState(0);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const roomsGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (heroVideoRef.current) {
      heroVideoRef.current.playbackRate = 0.7;
    }
    
    // Track scroll position for parallax
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Handle Escape key for 360 viewer modal
  useEffect(() => {
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && is360ViewerOpen) {
        setIs360ViewerOpen(false);
      }
    };

    if (is360ViewerOpen) {
      document.addEventListener('keydown', handleEscapeKey);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
      document.body.style.overflow = 'unset';
    };
  }, [is360ViewerOpen]);

  const scrollToRoomsGrid = () => {
    // Add a small offset to account for any fixed headers or navigation
    const yOffset = -80; 
    const element = roomsGridRef.current;
    if (element) {
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({top: y, behavior: 'smooth'});
    }
  };

  // Enhanced filter function with transitions
  const handleCategoryChange = (category: string) => {
    if (category === activeCategory) return;
    
    setIsTransitioning(true);
    
    // Start fade out
    setTimeout(() => {
      setActiveCategory(category);
      const newFilteredRooms = rooms.filter(room => {
        if (category === 'all') return true;
        if (category === 'ocean' && room.viewType === 'ocean') return true;
        if (category === 'park' && room.viewType === 'park') return true;
        if (category === 'kitchenette' && room.hasKitchenette) return true;
        if (category === 'suite' && room.isSuite) return true;
        if (category === 'king' && room.bedType === 'king') return true;
        if (category === 'queen' && room.bedType === 'double-queen') return true;
        return false;
      });
      
      setDisplayedRooms(newFilteredRooms);
      
      // Complete transition
      setTimeout(() => {
        setIsTransitioning(false);
      }, 300);
    }, 300);
  };

  return (
    <div className="bg-white relative">
      <Helmet>
        <title>Luxury Rooms & Suites | The Encinitan Hotel</title>
        <meta name="description" content="Experience unparalleled coastal luxury in our elegantly designed rooms and suites at The Encinitan. Ocean views, private balconies, and premium amenities await." />
        <link rel="canonical" href="https://encinitan.com/rooms-suites/" />
      </Helmet>

      {/* Ambient Background */}
      <SimplerAmbientBackground className="opacity-70" />

      {/* Immersive Hero Section with Video Background & Parallax */}
      <div className="relative h-[90vh] overflow-hidden">
        <div className="absolute inset-0 z-10 bg-black/40"></div>
        
        {/* Video background with parallax effect */}
        <div 
          className="absolute inset-0 w-full h-full"
          style={{ 
            transform: `translateY(${scrollY * 0.15}px)`,
            transition: 'transform 0.05s ease-out'
          }}
        >
          <video 
            ref={heroVideoRef}
            autoPlay 
            muted 
            loop 
            playsInline
            className="absolute inset-0 w-full h-full object-cover scale-110"
            poster="/images/rooms-hero.jpeg"
            onError={(e) => {
              // Hide video and show fallback image if video fails to load
              const video = e.currentTarget;
              video.style.display = 'none';
              const fallback = video.nextElementSibling as HTMLElement;
              if (fallback) {
                fallback.style.display = 'block';
              }
            }}
          >
            <source src="/videos/hotel-aerial-comp.mp4" type="video/mp4" />
          </video>
          {/* Fallback image */}
          <div 
            className="absolute inset-0 w-full h-full bg-cover bg-center scale-110"
            style={{ 
              backgroundImage: 'url("/images/rooms-hero.jpeg")',
              display: 'none'
            }}
            aria-hidden="true"
          ></div>
        </div>
        
        {/* Content overlay */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-white px-4">
          <div className="max-w-4xl text-center">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-maison-extended mb-6 tracking-tight">
              <span className="block mb-1 opacity-95">COASTAL LUXURY</span>
              <span className="block text-4xl md:text-5xl mt-1">ROOMS & SUITES</span>
            </h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 opacity-90 leading-relaxed">
              Elegantly designed spaces where comfort meets sophistication, offering breathtaking views and premium amenities for an unforgettable coastal escape.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <a
                href="https://res.windsurfercrs.com/ibe/index.aspx?propertyID=17251&nono=1&lang=en-us#"
                className="inline-block bg-[#963D33] text-white px-8 py-4 font-maison-extended uppercase tracking-wide text-sm md:text-base hover:bg-[#8A372F] transition-colors duration-250 w-full sm:w-auto text-center"
                target="_blank"
                rel="noopener noreferrer"
              >
                BOOK NOW
              </a>
              <button 
                onClick={scrollToRoomsGrid}
                className="inline-block bg-transparent border-2 border-white text-white px-8 py-4 font-maison-extended uppercase tracking-wide text-sm md:text-base hover:bg-white/10 transition-colors duration-250 w-full sm:w-auto text-center"
              >
                EXPLORE ROOMS
              </button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex flex-col items-center animate-bounce">
          <span className="text-white text-sm mb-2 font-light">Scroll to explore</span>
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>

      {/* Featured Rooms Slider */}
      <FadeInSection className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <RoomSlider rooms={featuredRooms} title="Featured Rooms & Suites" />
        </div>
      </FadeInSection>

      {/* Intro section */}
      <FadeInSection className="bg-[#F6F3EF] py-16 md:py-24">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-[#678E9E] font-maison-extended text-3xl md:text-4xl mb-6">
                LUXURY ACCOMMODATIONS FOR THE MODERN TRAVELER
              </h2>
              <p className="text-lg text-[#31322b] leading-relaxed mb-6">
                At The Encinitan, we've designed each room and suite to be your perfect coastal retreat. 
                Whether you're seeking a romantic getaway with ocean views or a spacious family suite with all the comforts of home, our accommodations provide the ideal blend of luxury, comfort, and style.
              </p>
              <p className="text-lg text-[#31322b] leading-relaxed mb-8">
                Each room features premium bedding, sophisticated décor, and thoughtful amenities. Many offer private balconies with stunning views of the Pacific Ocean or the lush neighboring park, while select suites include fully-equipped kitchenettes for extended stays.
              </p>

              {/* Image Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                  <img 
                    src="/images/BW/King Ocean.jpg" 
                    alt="Ocean View King Room" 
                    className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                  <img 
                    src="/images/BW/King Suite Kitchenette.jpg" 
                    alt="King Suite with Kitchenette" 
                    className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                  <img 
                    src="/images/BW/Ocean Queen.jpg" 
                    alt="Ocean View Queen Room" 
                    className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                  <img 
                    src="/images/BW/Suite Bathroom.jpg" 
                    alt="Luxury Suite Bathroom" 
                    className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                  <img 
                    src="/images/BW/King Park.jpg" 
                    alt="Park View King Room" 
                    className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                  <img 
                    src="/images/BW/King Ocean Kitchenette.jpg" 
                    alt="Ocean View King with Kitchenette" 
                    className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="text-center p-4 bg-white rounded-sm shadow-sm">
                  <div className="text-[#678E9E] mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-maison-extended uppercase text-[#31322b]">Premium Amenities</h3>
                </div>
                <div className="text-center p-4 bg-white rounded-sm shadow-sm">
                  <div className="text-[#678E9E] mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-maison-extended uppercase text-[#31322b]">Scenic Views</h3>
                </div>
                <div className="text-center p-4 bg-white rounded-sm shadow-sm">
                  <div className="text-[#678E9E] mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-maison-extended uppercase text-[#31322b]">Modern Luxury</h3>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://res.windsurfercrs.com/ibe/index.aspx?propertyID=17251&nono=1&lang=en-us#"
                  className="inline-block bg-[#963D33] text-white px-8 py-4 font-maison-extended uppercase tracking-wide text-sm md:text-base hover:bg-[#8A372F] transition-colors duration-250"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  BOOK YOUR STAY
                </a>
                <button
                  onClick={() => setIs360ViewerOpen(true)}
                  className="inline-block bg-transparent border border-[#31322B] text-[#31322B] px-8 py-4 font-maison-extended uppercase tracking-wide text-sm md:text-base hover:bg-[#31322B]/5 transition-colors duration-250"
                >
                  EXPERIENCE 360° VIEW
                </button>
              </div>
            </div>
            <div className="order-1 lg:order-2 relative">
              <div className="aspect-[5/6] overflow-hidden rounded-sm shadow-lg">
                <img 
                  src="/images/BW/King Suite Kitchenette 02.jpg" 
                  alt="Luxury Suite Interior" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-[#678E9E]/10 rounded-sm hidden lg:block"></div>
            </div>
          </div>
        </div>
      </FadeInSection>

      {/* 360 Room View - Conditionally rendered */}
      {is360ViewerOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
          onClick={() => setIs360ViewerOpen(false)}
        >
          <div 
            className="max-w-4xl w-full mx-4 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white p-4 rounded-sm relative">
              <button 
                onClick={() => setIs360ViewerOpen(false)}
                className="absolute top-4 right-1 text-[#31322b] hover:text-[#963D33] transition-colors z-20 bg-white rounded-full p-2 shadow-lg border border-gray-200"
                aria-label="Close 360 viewer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <h3 className="text-xl font-maison-extended mb-4 text-[#31322b] text-center">Shore Thing King - 360° View</h3>
              <Room360Viewer images={room360Images} title="Shore Thing King" />
            </div>
          </div>
        </div>
      )}

      {/* Room filtering section */}
      <div id="room-categories" ref={roomsGridRef}>
        <FadeInSection className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <h2 className="text-2xl md:text-3xl font-maison-extended mb-6 md:mb-10 text-center uppercase text-[#678E9E]">
              Find Your Perfect Room
            </h2>
            
            <div className="mb-6 flex justify-center sm:justify-end">
              <button
                onClick={() => setShowComparisonTable(!showComparisonTable)}
                className="inline-flex items-center text-sm text-[#678E9E] hover:text-[#4A6D7E] transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                {showComparisonTable ? 'Hide Comparison Table' : 'Compare Rooms'}
              </button>
            </div>
            
            {/* Comparison Table - Conditionally Rendered */}
            {showComparisonTable && (
              <div className="mb-12">
                <RoomComparisonTable roomTypes={roomComparisonData} />
              </div>
            )}
            
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 md:mb-12">
              <button 
                onClick={() => handleCategoryChange('all')}
                className={`px-3 py-2 sm:px-6 sm:py-3 text-sm sm:text-base rounded-sm transition-colors ${
                  activeCategory === 'all' 
                    ? 'bg-[#678E9E] text-white' 
                    : 'bg-[#F6F3EF] text-[#31322b] hover:bg-[#E6DFD9]'
                }`}
              >
                All Rooms
              </button>
              <button 
                onClick={() => handleCategoryChange('ocean')}
                className={`px-3 py-2 sm:px-6 sm:py-3 text-sm sm:text-base rounded-sm transition-colors ${
                  activeCategory === 'ocean' 
                    ? 'bg-[#678E9E] text-white' 
                    : 'bg-[#F6F3EF] text-[#31322b] hover:bg-[#E6DFD9]'
                }`}
              >
                Ocean View
              </button>
              <button 
                onClick={() => handleCategoryChange('park')}
                className={`px-3 py-2 sm:px-6 sm:py-3 text-sm sm:text-base rounded-sm transition-colors ${
                  activeCategory === 'park' 
                    ? 'bg-[#678E9E] text-white' 
                    : 'bg-[#F6F3EF] text-[#31322b] hover:bg-[#E6DFD9]'
                }`}
              >
                Park View
              </button>
              <button 
                onClick={() => handleCategoryChange('kitchenette')}
                className={`px-3 py-2 sm:px-6 sm:py-3 text-sm sm:text-base rounded-sm transition-colors ${
                  activeCategory === 'kitchenette' 
                    ? 'bg-[#678E9E] text-white' 
                    : 'bg-[#F6F3EF] text-[#31322b] hover:bg-[#E6DFD9]'
                }`}
              >
                With Kitchenette
              </button>
              <button 
                onClick={() => handleCategoryChange('suite')}
                className={`px-3 py-2 sm:px-6 sm:py-3 text-sm sm:text-base rounded-sm transition-colors ${
                  activeCategory === 'suite' 
                    ? 'bg-[#678E9E] text-white' 
                    : 'bg-[#F6F3EF] text-[#31322b] hover:bg-[#E6DFD9]'
                }`}
              >
                Suites
              </button>
              <button 
                onClick={() => handleCategoryChange('king')}
                className={`px-3 py-2 sm:px-6 sm:py-3 text-sm sm:text-base rounded-sm transition-colors ${
                  activeCategory === 'king' 
                    ? 'bg-[#678E9E] text-white' 
                    : 'bg-[#F6F3EF] text-[#31322b] hover:bg-[#E6DFD9]'
                }`}
              >
                King Beds
              </button>
              <button 
                onClick={() => handleCategoryChange('queen')}
                className={`px-3 py-2 sm:px-6 sm:py-3 text-sm sm:text-base rounded-sm transition-colors ${
                  activeCategory === 'queen' 
                    ? 'bg-[#678E9E] text-white' 
                    : 'bg-[#F6F3EF] text-[#31322b] hover:bg-[#E6DFD9]'
                }`}
              >
                Queen Beds
              </button>
            </div>

            {/* Rooms grid section with transition effect */}
            <div className="bg-white">
              <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
                {/* Room cards section with transition */}
                <div 
                  className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4 sm:gap-x-8 gap-y-12 sm:gap-y-16 
                  transition-opacity duration-300 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}
                >
                  {displayedRooms.map((room) => (
                    <RoomCard
                      key={room.id}
                      title={room.title}
                      description={room.description}
                      image={room.image}
                      link={room.link}
                      features={room.features}
                      viewType={room.viewType}
                      hasKitchenette={room.hasKitchenette}
                      isSuite={room.isSuite}
                      bedType={room.bedType}
                      price={room.price}
                      amenities={['wifi', 'tv', 'balcony']}
                    />
                  ))}
                </div>

                {/* Empty state when no rooms match filter */}
                {displayedRooms.length === 0 && !isTransitioning && (
                  <div className="py-12 sm:py-20 text-center">
                    <h3 className="text-lg sm:text-xl font-maison-extended mb-4 text-[#31322b]">No rooms match your filter</h3>
                    <p className="text-[#31322b] mb-6">Try adjusting your filters to find available rooms</p>
                    <button
                      onClick={() => handleCategoryChange('all')}
                      className="bg-[#678E9E] text-white px-6 py-3 font-maison-extended text-sm uppercase tracking-wide hover:bg-[#4A6D7E] transition-colors"
                    >
                      View All Rooms
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </FadeInSection>
      </div>

      {/* Guest Testimonials Section */}
      <FadeInSection className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <RoomTestimonials testimonials={testimonials} />
        </div>
      </FadeInSection>

      {/* Features section - Enhanced */}
      <FadeInSection className="py-16 md:py-20 bg-[#E6DFD9]">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-maison-extended mb-8 text-center uppercase text-[#678E9E]">
            Room Features & Amenities
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-sm shadow-md">
              <div className="flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 text-[#678E9E]">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                </svg>
              </div>
              <h3 className="text-lg font-maison-extended mb-4 uppercase text-[#31322b] text-center">Comfort</h3>
              <ul className="space-y-2 text-[#31322b]">
                <li className="flex items-start">
                  <span className="text-[#963D33] mr-2">•</span>
                  <span>Luxury linens and bedding</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#963D33] mr-2">•</span>
                  <span>Individually controlled air conditioning</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#963D33] mr-2">•</span>
                  <span>Blackout curtains</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#963D33] mr-2">•</span>
                  <span>Private balconies (in most rooms)</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-sm shadow-md">
              <div className="flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 text-[#678E9E]">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 20.25h12m-7.5-3v3m3-3v3m-10.125-3h17.25c.621 0 1.125-.504 1.125-1.125V4.875c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125z" />
                </svg>
              </div>
              <h3 className="text-lg font-maison-extended mb-4 uppercase text-[#31322b] text-center">Technology</h3>
              <ul className="space-y-2 text-[#31322b]">
                <li className="flex items-start">
                  <span className="text-[#963D33] mr-2">•</span>
                  <span>55-inch flat-screen smart TVs</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#963D33] mr-2">•</span>
                  <span>High-speed WiFi access</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#963D33] mr-2">•</span>
                  <span>Multiple USB charging ports</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#963D33] mr-2">•</span>
                  <span>Digital room controls</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-sm shadow-md">
              <div className="flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 text-[#678E9E]">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-maison-extended mb-4 uppercase text-[#31322b] text-center">Conveniences</h3>
              <ul className="space-y-2 text-[#31322b]">
                <li className="flex items-start">
                  <span className="text-[#963D33] mr-2">•</span>
                  <span>Kitchenettes in select rooms</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#963D33] mr-2">•</span>
                  <span>In-room safe</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#963D33] mr-2">•</span>
                  <span>Ironing facilities</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#963D33] mr-2">•</span>
                  <span>Daily housekeeping service</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <p className="text-[#31322b] mb-6">
              Need help choosing the perfect room for your stay? Contact our friendly staff.
            </p>
            <a
              href="tel:+17609427455"
              className="inline-flex items-center justify-center bg-[#963D33] text-white px-8 py-4 font-maison-extended text-sm uppercase tracking-wide hover:bg-[#8A372F] transition-colors duration-250"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 mr-2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              CALL US: (760) 942-7455
            </a>
          </div>
        </div>
      </FadeInSection>
    </div>
  );
};

export default RoomsPage;
