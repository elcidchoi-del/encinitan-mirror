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
  size?: string;
  occupancy?: string;
  amenities?: FeatureIconType[];
  className?: string;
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
  size,
  occupancy,
  amenities = [],
  className = ''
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
    <div className={`room-card group overflow-hidden bg-[#F6F3EF] hover:shadow-xl 
      transition-all duration-500 rounded-lg border border-transparent 
      hover:border-[#678E9E]/30 hover:translate-y-[-4px] ${className}`}>
      <a href={link} className="block relative overflow-hidden">
        <div className="h-[250px] sm:h-[300px] relative overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          {/* Feature tags - Improved mobile layout */}
          <div className="absolute top-3 sm:top-4 left-3 sm:left-4 flex flex-wrap gap-1.5 sm:gap-2 max-w-[calc(100%-24px)]">
            {hasKitchenette && (
              <span className="bg-[#963D33] text-white text-[10px] sm:text-xs uppercase px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-sm tracking-wider font-medium whitespace-nowrap">
                Kitchenette
              </span>
            )}
            {isSuite && (
              <span className="bg-[#678E9E] text-white text-[10px] sm:text-xs uppercase px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-sm tracking-wider font-medium whitespace-nowrap">
                Suite
              </span>
            )}
            {viewType === 'ocean' && (
              <span className="bg-[#31322b]/80 text-white text-[10px] sm:text-xs uppercase px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-sm tracking-wider font-medium whitespace-nowrap">
                Ocean View
              </span>
            )}
            {viewType === 'park' && (
              <span className="bg-[#31322b]/80 text-white text-[10px] sm:text-xs uppercase px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-sm tracking-wider font-medium whitespace-nowrap">
                Park View
              </span>
            )}
          </div>
          
          {/* Quick look button - Improved mobile visibility */}
          <div className="absolute bottom-4 sm:bottom-6 left-0 right-0 flex justify-center opacity-100 transition-all duration-500">
            <span 
              className="bg-white text-[#31322b] text-[10px] sm:text-sm uppercase font-maison-extended px-3 py-1.5 sm:px-4 sm:py-2 rounded-sm hover:bg-[#F6F3EF] transition-colors z-10"
            >
              Quick Look
            </span>
          </div>
        </div>
      </a>

      <div className="p-4 sm:p-6">
        <div className="flex justify-between items-start gap-4 mb-2 sm:mb-3">
          <h3 className="text-base sm:text-lg font-maison-extended text-[#31322b] uppercase leading-tight">{title}</h3>
          {bedType === 'king' ? (
            <AnimatedFeatureIcon type="king" label="King" size="xs" className="flex-shrink-0" />
          ) : (
            <AnimatedFeatureIcon type="queen" label="Queen" size="xs" className="flex-shrink-0" />
          )}
        </div>
        
        {/* Price indicator - Enhanced mobile layout */}
        {price && (
          <div className="mt-2 mb-3">
            <div className="flex items-center">
              <span className="text-lg sm:text-xl font-semibold text-[#31322b]">{price}</span>
              <span className="ml-1 text-xs sm:text-sm text-[#31322b]/60">/night</span>
            </div>
            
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
        
        <p className="text-sm text-[#31322b]/80 mb-3 sm:mb-4 leading-relaxed line-clamp-3">{description}</p>
        
        {/* Animated Icons - Improved mobile grid */}
        {allAmenities.length > 0 && (
          <div className="py-2 sm:py-3 mb-3 sm:mb-4 border-t border-b border-gray-200">
            <h4 className="text-[10px] sm:text-xs uppercase text-[#31322b]/60 mb-2 sm:mb-3 tracking-wider">Room Features</h4>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-3">
              {allAmenities.map((amenity, index) => {
                let label = amenity.charAt(0).toUpperCase() + amenity.slice(1);
                if (amenity === 'oceanview') label = 'Ocean View';
                if (amenity === 'parkview') label = 'Park View';
                
                return (
                  <AnimatedFeatureIcon 
                    key={index} 
                    type={amenity} 
                    label={label} 
                    size="xs" 
                    className="justify-center"
                  />
                );
              })}
            </div>
          </div>
        )}
        
        {/* Features tags - Mobile optimized */}
        {features.length > 0 && (
          <div className="flex flex-wrap gap-1 sm:gap-2 mb-3 sm:mb-4">
            {features.map((feature, index) => (
              <span key={index} className="text-[10px] sm:text-xs bg-[#678E9E]/10 text-[#678E9E] px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-sm whitespace-nowrap">
                {feature}
              </span>
            ))}
          </div>
        )}

        {/* Action buttons - Mobile optimized */}
        <div className="flex justify-between items-center flex-wrap gap-2">
          <a
            href={link}
            className="inline-flex items-center text-[#963D33] font-maison-extended text-[10px] sm:text-sm hover:text-[#7A3229] group-hover:underline"
          >
            LEARN MORE
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 sm:h-3.5 sm:w-3.5 ml-1 sm:ml-1.5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
          
          <a
            href="https://res.windsurfercrs.com/ibe/index.aspx?propertyID=17251&nono=1&lang=en-us#"
            className="text-[10px] sm:text-sm text-[#678E9E] hover:text-[#4A6D7E] font-medium transition-colors"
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
