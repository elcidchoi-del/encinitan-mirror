import { useState, useEffect } from 'react';

interface Room360ViewerProps {
  images: string[];
  title: string;
}

const Room360Viewer: React.FC<Room360ViewerProps> = ({ images, title }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [autoRotate, setAutoRotate] = useState(false);

  // Handle auto rotation
  useEffect(() => {
    if (!autoRotate) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 100);
    
    return () => clearInterval(interval);
  }, [autoRotate, images.length]);

  // Handle mouse/touch drag
  const handleDragStart = (clientX: number) => {
    setIsDragging(true);
    setStartX(clientX);
    setAutoRotate(false);
  };

  const handleDragMove = (clientX: number) => {
    if (!isDragging) return;
    
    const deltaX = clientX - startX;
    if (Math.abs(deltaX) >= 20) {
      // Calculate direction and step
      const direction = deltaX > 0 ? -1 : 1;
      setCurrentIndex((prev) => {
        const newIndex = (prev + direction + images.length) % images.length;
        setStartX(clientX);
        return newIndex;
      });
    }
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  return (
    <div className="relative rounded-sm overflow-hidden bg-[#31322b]/5">
      <div 
        className="aspect-[4/3] relative cursor-grab active:cursor-grabbing"
        onMouseDown={(e) => handleDragStart(e.clientX)}
        onMouseMove={(e) => handleDragMove(e.clientX)}
        onMouseUp={handleDragEnd}
        onMouseLeave={handleDragEnd}
        onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
        onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
        onTouchEnd={handleDragEnd}
      >
        {/* 360 view indicator */}
        <div className="absolute top-4 right-4 z-10 flex items-center gap-2 bg-black/50 text-white px-3 py-1.5 rounded-full text-sm">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span>360° View</span>
        </div>
        
        {/* Current image */}
        <img 
          src={images[currentIndex]} 
          alt={`${title} - 360° view ${currentIndex + 1}`} 
          className="w-full h-full object-cover transition-opacity duration-300"
        />
      </div>
      
      {/* Controls */}
      <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white p-4 flex justify-between items-center">
        <button
          onClick={() => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)}
          className="p-2 hover:bg-white/20 rounded-full transition-colors"
          aria-label="Previous view"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <div className="text-sm font-medium">
          {currentIndex + 1} / {images.length}
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`p-2 rounded-full transition-colors ${autoRotate ? 'bg-white/30' : 'hover:bg-white/20'}`}
            aria-label={autoRotate ? "Stop auto-rotate" : "Start auto-rotate"}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
          
          <button
            onClick={() => setCurrentIndex((prev) => (prev + 1) % images.length)}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
            aria-label="Next view"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
      
      <div className="text-center py-3 bg-[#F6F3EF] text-sm text-[#31322b]">
        <p className="font-medium">Drag to rotate the view</p>
      </div>
    </div>
  );
};

export default Room360Viewer; 