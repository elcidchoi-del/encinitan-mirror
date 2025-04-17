import { useState } from 'react';

export type FeatureIconType = 'kitchenette' | 'oceanview' | 'parkview' | 'king' | 'queen' | 'suite' | 'balcony' | 'wifi' | 'tv';

interface AnimatedFeatureIconProps {
  type: FeatureIconType;
  label: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const AnimatedFeatureIcon: React.FC<AnimatedFeatureIconProps> = ({ 
  type, 
  label,
  size = 'md',
  className = ''
}) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const sizeClasses = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  };

  const labelSizeClasses = {
    xs: 'text-[10px]',
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };
  
  const getIconPath = () => {
    switch(type) {
      case 'kitchenette':
        return (
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            d="M6.429 9.75L2.25 12l4.179 2.25m0-4.5l5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L21.75 12l-4.179 2.25m0 0l4.179 2.25L12 21.75 2.25 16.5l4.179-2.25m11.142 0l-5.571 3-5.571-3" 
          />
        );
      case 'oceanview':
        return (
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .415.336.75.75.75z" 
          />
        );
      case 'parkview':
        return (
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" 
          />
        );
      case 'king':
        return (
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            d="M21 12H3m9-9v18" 
          />
        );
      case 'queen':
        return (
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            d="M21 12H3m0 0V4m18 8v8" 
          />
        );
      case 'suite':
        return (
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1m1.5.5l-1.5-.5M6.75 7.364V3h-3v18m3-13.636l10.5-3.819" 
          />
        );
      case 'balcony':
        return (
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" 
          />
        );
      case 'wifi':
        return (
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z" 
          />
        );
      case 'tv':
        return (
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            d="M6 20.25h12m-7.5-3v3m3-3v3m-10.125-3h17.25c.621 0 1.125-.504 1.125-1.125V4.875c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125z" 
          />
        );
      default:
        return (
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" 
          />
        );
    }
  };

  return (
    <div 
      className={`inline-flex flex-col items-center justify-center group ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        className={`${sizeClasses[size]} transition-all duration-300 ${isHovered ? 'scale-110' : 'scale-100'}`}
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor"
        style={{
          filter: isHovered ? 'drop-shadow(0 0 2px rgba(103, 142, 158, 0.4))' : 'none',
          stroke: isHovered ? '#678E9E' : 'currentColor'
        }}
      >
        {getIconPath()}
      </svg>
      <span className={`mt-1 ${labelSizeClasses[size]} font-medium transition-all duration-300 ${isHovered ? 'text-[#678E9E]' : 'text-[#31322b]/80'}`}>
        {label}
      </span>
    </div>
  );
};

export default AnimatedFeatureIcon; 