import React from 'react';

interface HeroBannerProps {
  title: string;
  subtitle: string;
  image: string;
  buttonText?: string;
  buttonLink?: string;
  className?: string;
}

const HeroBanner: React.FC<HeroBannerProps> = ({
  title,
  subtitle,
  image,
  buttonText,
  buttonLink,
  className = ''
}) => {
  // Ensure the image path starts with a forward slash and properly encode spaces
  const imagePath = image.startsWith('/') ? image : `/${image}`;
  const encodedImageUrl = encodeURI(imagePath).replace(/%20/g, ' ');
  
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Image */}
      <img 
        src={encodedImageUrl}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/30"></div>
      
      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-white text-center px-6">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-maison-extended uppercase mb-4 drop-shadow-md">
          {title}
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mb-8 drop-shadow-md">
          {subtitle}
        </p>
        
        {buttonText && buttonLink && (
          <a
            href={buttonLink}
            className="bg-[#963D33] text-white px-8 py-3 font-maison-extended text-sm uppercase tracking-wide hover:bg-[#7A3229] transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            {buttonText}
          </a>
        )}
      </div>
    </div>
  );
};

export default HeroBanner;
