import AnimatedFeatureIcon, { FeatureIconType } from './AnimatedFeatureIcon';

interface RoomCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
  features?: string[];
  viewType?: 'ocean' | 'park';
  hasKitchenette?: boolean;
  isSuite?: boolean;
  bedType?: 'king' | 'double-queen';
  price?: string;
  amenities?: FeatureIconType[];
}

const RoomCard: React.FC<RoomCardProps> = ({ 
  title, 
  description, 
  image, 
  link, 
  features = [],
  viewType,
  hasKitchenette = false,
  isSuite = false,
  bedType = 'king',
  price,
  amenities = []
}) => {
  // Initialize default amenities based on room properties
  const defaultAmenities: FeatureIconType[] = [];
  
  if (viewType === 'ocean') defaultAmenities.push('oceanview');
  if (viewType === 'park') defaultAmenities.push('parkview');
  if (hasKitchenette) defaultAmenities.push('kitchenette');
  if (isSuite) defaultAmenities.push('suite');
  if (bedType === 'king') defaultAmenities.push('king');
  if (bedType === 'double-queen') defaultAmenities.push('queen');
  
  // Combine provided amenities with defaults, removing duplicates
  const allAmenities = [...new Set([...defaultAmenities, ...amenities])];
  
  return (
    <div className="room-card group overflow-hidden bg-[#F6F3EF] hover:shadow-xl 
      transition-all duration-500 rounded-sm border border-transparent 
      hover:border-[#678E9E]/30 hover:translate-y-[-4px]">
      <a href={link} className="block relative overflow-hidden">
        <div className="h-[250px] sm:h-[300px] relative overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          {/* Feature tags */}
          <div className="absolute top-3 sm:top-4 left-3 sm:left-4 flex flex-wrap gap-2">
            {hasKitchenette && (
              <span className="bg-[#963D33] text-white text-xs uppercase px-2 py-1 rounded-sm tracking-wider font-medium">
                Kitchenette
              </span>
            )}
            {isSuite && (
              <span className="bg-[#678E9E] text-white text-xs uppercase px-2 py-1 rounded-sm tracking-wider font-medium">
                Suite
              </span>
            )}
            {viewType === 'ocean' && (
              <span className="bg-[#31322b]/80 text-white text-xs uppercase px-2 py-1 rounded-sm tracking-wider font-medium">
                Ocean View
              </span>
            )}
            {viewType === 'park' && (
              <span className="bg-[#31322b]/80 text-white text-xs uppercase px-2 py-1 rounded-sm tracking-wider font-medium">
                Park View
              </span>
            )}
          </div>
          
          {/* Quick look button - visible on mobile by default for better UX */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center opacity-100 sm:opacity-0 group-hover:opacity-100 transform translate-y-0 sm:translate-y-4 sm:group-hover:translate-y-0 transition-all duration-500">
            <a 
              href={link} 
              className="bg-white text-[#31322b] text-xs sm:text-sm uppercase font-maison-extended px-3 py-1.5 sm:px-4 sm:py-2 rounded-sm hover:bg-[#F6F3EF] transition-colors"
            >
              Quick Look
            </a>
          </div>
        </div>
      </a>

      <div className="px-4 sm:px-6 py-5 sm:py-6">
        <div className="flex justify-between items-start mb-2 sm:mb-3">
          <h3 className="text-lg sm:text-xl font-maison-extended text-[#31322b] uppercase">{title}</h3>
          {bedType === 'king' ? (
            <AnimatedFeatureIcon type="king" label="King" size="md" />
          ) : (
            <AnimatedFeatureIcon type="queen" label="Queen" size="md" />
          )}
        </div>
        
        {/* Price indicator */}
        {price && (
          <div className="mt-2 mb-3 sm:mb-4">
            <div className="flex items-center">
              <span className="text-base sm:text-lg font-semibold text-[#31322b]">{price}</span>
              <span className="ml-2 text-xs sm:text-sm text-[#31322b]/60">/night</span>
            </div>
            
            {/* Price indicator bar - width determined by relative price */}
            <div className="mt-1 h-1.5 bg-gray-200 rounded-full overflow-hidden w-24">
              <div 
                className="h-full bg-[#678E9E]" 
                style={{ 
                  width: `${Math.min(100, (parseInt(price.replace(/\D/g, '')) / 500) * 100)}%` 
                }}
              ></div>
            </div>
          </div>
        )}
        
        <p className="text-sm sm:text-base text-[#31322b] mb-3 sm:mb-4 leading-relaxed line-clamp-3">{description}</p>
        
        {/* Animated Icons */}
        {allAmenities.length > 0 && (
          <div className="py-2 sm:py-3 mb-3 sm:mb-4 border-t border-b border-gray-200">
            <h4 className="text-xs uppercase text-[#31322b]/60 mb-2 sm:mb-3 tracking-wider">Room Features</h4>
            <div className="flex flex-wrap gap-3 sm:gap-5 justify-start">
              {allAmenities.map((amenity, index) => {
                let label = amenity.charAt(0).toUpperCase() + amenity.slice(1);
                if (amenity === 'oceanview') label = 'Ocean View';
                if (amenity === 'parkview') label = 'Park View';
                
                return (
                  <AnimatedFeatureIcon 
                    key={index} 
                    type={amenity} 
                    label={label} 
                    size="sm" 
                  />
                );
              })}
            </div>
          </div>
        )}
        
        {features.length > 0 && (
          <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
            {features.map((feature, index) => (
              <span key={index} className="text-xs bg-[#678E9E]/10 text-[#678E9E] px-2 py-1 rounded-sm">
                {feature}
              </span>
            ))}
          </div>
        )}

        <div className="flex justify-between items-center flex-wrap sm:flex-nowrap gap-2 sm:gap-0">
          <a
            href={link}
            className="inline-flex items-center text-[#963D33] font-maison-extended text-xs sm:text-sm hover:text-[#7A3229] group-hover:underline"
          >
            LEARN MORE
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 sm:h-3.5 sm:w-3.5 ml-1 sm:ml-1.5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
          
          <a
            href="https://res.windsurfercrs.com/ibe/index.aspx?propertyID=17251&nono=1&lang=en-us#"
            className="text-xs sm:text-sm text-[#678E9E] hover:text-[#4A6D7E] font-medium transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            Check Availability
          </a>
        </div>
      </div>
    </div>
  );
};

export default RoomCard;
