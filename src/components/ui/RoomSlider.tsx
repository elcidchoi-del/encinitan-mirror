import { useState, useRef, useEffect } from 'react';

interface Room {
  id: number;
  title: string;
  description: string;
  image: string;
  link: string;
  features?: string[];
  price?: string;
}

interface RoomSliderProps {
  rooms: Room[];
  title?: string;
}

const RoomSlider: React.FC<RoomSliderProps> = ({ rooms, title = "Featured Rooms" }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  // Reset touch values
  const resetTouch = () => {
    setTouchStart(null);
    setTouchEnd(null);
  };

  // Handle manual navigation
  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    
    // Restart autoplay timer when manually navigating
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
      if (isAutoPlaying) {
        startAutoPlay();
      }
    }
  };

  const goToPrevSlide = () => {
    const newIndex = (currentIndex - 1 + rooms.length) % rooms.length;
    goToSlide(newIndex);
  };

  const goToNextSlide = () => {
    const newIndex = (currentIndex + 1) % rooms.length;
    goToSlide(newIndex);
  };

  // Handle touch events for swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    
    if (isLeftSwipe) {
      goToNextSlide();
    } else if (isRightSwipe) {
      goToPrevSlide();
    }
    
    resetTouch();
  };

  // Autoplay functionality
  const startAutoPlay = () => {
    autoPlayRef.current = setInterval(() => {
      goToNextSlide();
    }, 5000);
  };

  const toggleAutoPlay = () => {
    if (isAutoPlaying) {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
        autoPlayRef.current = null;
      }
    } else {
      startAutoPlay();
    }
    setIsAutoPlaying(!isAutoPlaying);
  };

  // Start autoplay on mount, clear on unmount
  useEffect(() => {
    startAutoPlay();
    
    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, []);

  return (
    <div className="w-full">
      {title && (
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl md:text-3xl font-maison-extended uppercase text-[#678E9E]">
            {title}
          </h2>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleAutoPlay}
              className={`p-2 rounded-full transition-colors ${
                isAutoPlaying 
                  ? 'bg-[#678E9E]/10 text-[#678E9E]' 
                  : 'bg-transparent text-[#31322b]/60 hover:bg-[#678E9E]/5'
              }`}
              aria-label={isAutoPlaying ? "Pause autoplay" : "Start autoplay"}
            >
              {isAutoPlaying ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      )}
      
      <div className="relative overflow-hidden rounded-sm shadow-lg"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Main slider view */}
        <div className="relative h-[500px]">
          {rooms.map((room, index) => (
            <div
              key={room.id}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img
                src={room.image}
                alt={room.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
                <div className="max-w-xl">
                  {room.price && (
                    <div className="mb-3 bg-[#963D33] inline-block px-3 py-1 text-sm font-medium rounded-sm">
                      From {room.price} / night
                    </div>
                  )}
                  <h3 className="text-2xl md:text-3xl font-maison-extended mb-3">{room.title}</h3>
                  <p className="mb-4 text-white/90 line-clamp-2 md:line-clamp-3">{room.description}</p>
                  
                  {room.features && room.features.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {room.features.map((feature, i) => (
                        <span key={i} className="text-xs bg-white/20 px-2 py-1 rounded-sm">
                          {feature}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={room.link}
                      className="inline-block bg-white text-[#31322b] px-6 py-3 font-maison-extended uppercase tracking-wide text-sm hover:bg-[#F6F3EF] transition-colors duration-250"
                    >
                      View Details
                    </a>
                    <a
                      href="https://res.windsurfercrs.com/ibe/index.aspx?propertyID=17251&nono=1&lang=en-us#"
                      className="inline-block bg-transparent border border-white text-white px-6 py-3 font-maison-extended uppercase tracking-wide text-sm hover:bg-white/10 transition-colors duration-250"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Check Availability
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Navigation arrows */}
        <button
          onClick={goToPrevSlide}
          className="absolute top-1/2 left-4 z-20 transform -translate-y-1/2 p-2 rounded-full bg-black/30 text-white hover:bg-black/50 transition-colors"
          aria-label="Previous slide"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={goToNextSlide}
          className="absolute top-1/2 right-4 z-20 transform -translate-y-1/2 p-2 rounded-full bg-black/30 text-white hover:bg-black/50 transition-colors"
          aria-label="Next slide"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
        
        {/* Pagination indicators */}
        <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-2">
          {rooms.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex 
                  ? 'bg-white w-6' 
                  : 'bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
      
      {/* Thumbnail navigation */}
      <div className="hidden md:grid grid-cols-6 gap-2 mt-2">
        {rooms.map((room, index) => (
          <div
            key={room.id}
            onClick={() => goToSlide(index)}
            className={`aspect-[3/2] overflow-hidden rounded-sm cursor-pointer transition-all ${
              index === currentIndex 
                ? 'ring-2 ring-[#678E9E] ring-offset-2' 
                : 'opacity-60 hover:opacity-100'
            }`}
          >
            <img
              src={room.image}
              alt={room.title}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoomSlider; 