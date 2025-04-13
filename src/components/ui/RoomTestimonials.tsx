import { useState, useEffect } from 'react';

interface Testimonial {
  id: number;
  author: string;
  location: string;
  date: string;
  text: string;
  rating: number;
  image?: string;
  roomType?: string;
}

interface RoomTestimonialsProps {
  testimonials: Testimonial[];
}

const RoomTestimonials: React.FC<RoomTestimonialsProps> = ({ testimonials }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right' | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Auto-advance testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 8000);
    
    return () => clearInterval(interval);
  }, [currentIndex, testimonials.length]);

  const handlePrev = () => {
    if (isTransitioning) return;
    
    setDirection('left');
    setIsTransitioning(true);
    
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
      setIsTransitioning(false);
    }, 300);
  };

  const handleNext = () => {
    if (isTransitioning) return;
    
    setDirection('right');
    setIsTransitioning(true);
    
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      setIsTransitioning(false);
    }, 300);
  };

  const handleDotClick = (index: number) => {
    if (isTransitioning) return;
    
    setDirection(index > currentIndex ? 'right' : 'left');
    setIsTransitioning(true);
    
    setTimeout(() => {
      setCurrentIndex(index);
      setIsTransitioning(false);
    }, 300);
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <svg 
            key={i}
            xmlns="http://www.w3.org/2000/svg" 
            className={`h-5 w-5 ${i < rating ? 'text-[#E6B45B]' : 'text-gray-300'}`}
            viewBox="0 0 20 20" 
            fill="currentColor"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  return (
    <div className="w-full px-4 md:px-8 py-12 bg-[#F6F3EF] rounded-sm">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-maison-extended mb-8 text-center uppercase text-[#678E9E]">
          Guest Experiences
        </h2>
        
        <div className="relative overflow-hidden">
          {/* Testimonial Slider */}
          <div className={`transition-transform duration-300 ease-in-out ${
            isTransitioning 
              ? direction === 'right' 
                ? 'translate-x-[-5%] opacity-0' 
                : 'translate-x-[5%] opacity-0'
              : 'translate-x-0 opacity-100'
          }`}>
            <div className="relative bg-white rounded-sm shadow-md p-6 md:p-8 border-l-4 border-[#678E9E]">
              {/* Quote icon */}
              <div className="absolute top-6 right-6 text-[#678E9E]/10">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
              
              <div className="flex flex-col md:flex-row gap-6 md:gap-10">
                {/* Left column with author info */}
                <div className="md:w-1/3 flex flex-col items-center md:items-start">
                  {testimonials[currentIndex].image ? (
                    <div className="w-20 h-20 rounded-full overflow-hidden mb-4">
                      <img 
                        src={testimonials[currentIndex].image} 
                        alt={testimonials[currentIndex].author}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-20 h-20 rounded-full bg-[#678E9E]/10 flex items-center justify-center mb-4 text-[#678E9E]">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                  )}
                  
                  <div className="text-center md:text-left">
                    <h3 className="text-lg font-semibold text-[#31322b]">{testimonials[currentIndex].author}</h3>
                    <p className="text-sm text-[#31322b]/60 mb-2">{testimonials[currentIndex].location}</p>
                    {testimonials[currentIndex].roomType && (
                      <p className="text-sm text-[#678E9E] italic">
                        {testimonials[currentIndex].roomType}
                      </p>
                    )}
                    <p className="text-xs text-[#31322b]/60 mt-3">{testimonials[currentIndex].date}</p>
                    {renderStars(testimonials[currentIndex].rating)}
                  </div>
                </div>
                
                {/* Right column with testimonial text */}
                <div className="md:w-2/3">
                  <p className="text-lg leading-relaxed text-[#31322b] italic">
                    "{testimonials[currentIndex].text}"
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Navigation controls */}
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={handlePrev}
              className="p-2 rounded-full bg-white shadow-sm hover:bg-[#678E9E]/10 transition-colors"
              aria-label="Previous testimonial"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#678E9E]" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </button>
            
            <div className="flex items-center justify-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    currentIndex === index 
                      ? 'bg-[#678E9E] w-6' 
                      : 'bg-[#678E9E]/30 hover:bg-[#678E9E]/50'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            
            <button
              onClick={handleNext}
              className="p-2 rounded-full bg-white shadow-sm hover:bg-[#678E9E]/10 transition-colors"
              aria-label="Next testimonial"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#678E9E]" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
        
        <div className="text-center mt-10">
          <a 
            href="https://www.tripadvisor.com/Hotel_Review-g32355-d24077071-Reviews-The_Encinitan_Hotel_Suites-Encinitas_California.html" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center text-[#678E9E] hover:text-[#4A6D7E] font-medium"
          >
            Read more reviews on TripAdvisor
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default RoomTestimonials; 