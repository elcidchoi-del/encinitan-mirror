import { motion } from 'framer-motion';
import Button from './Button';

interface HeroBannerProps {
  title: string;
  subtitle?: string;
  image: string;
  video?: string;
  buttonText?: string;
  buttonLink?: string;
  fullHeight?: boolean;
}

const HeroBanner: React.FC<HeroBannerProps> = ({
  title,
  subtitle,
  image,
  video,
  buttonText,
  buttonLink,
  fullHeight = false,
}) => {
  return (
    <section
      className={`relative ${fullHeight ? 'h-screen' : 'h-[500px] md:h-[600px] lg:h-[700px]'} bg-[#678e9e] overflow-hidden`}
    >
      {/* Video background with fallback image */}
      <motion.div 
        className="absolute inset-0 w-full h-full z-0"
        initial={{ scale: 1.1, opacity: 0.8 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        {video ? (
          <video
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster={image}
          >
            <source src={video} type="video/mp4" />
            {/* If the video fails to load, show the image */}
            <img
              src={image}
              alt="Background"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </video>
        ) : (
          <img
            src={image}
            alt="Background"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
      </motion.div>

      {/* Elegant overlay with gradient */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/40 z-10 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.3 }}
      />

      {/* Content with refined animations */}
      <div className="absolute inset-0 flex items-center z-20 pointer-events-none">
        <div className="container mx-auto px-6 pointer-events-auto">
          <div className="max-w-4xl">
            <motion.h1 
              className="text-3xl md:text-4xl lg:text-5xl font-maison-extended mb-6 md:mb-8 leading-tight tracking-wide text-white uppercase relative"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <span className="relative inline-block">
                {title}
                <motion.span 
                  className="absolute -bottom-2 left-0 h-1 bg-encinitan-rust"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1, delay: 1.2, ease: "easeInOut" }}
                />
              </span>
            </motion.h1>

            {subtitle && (
              <motion.p 
                className="text-base md:text-lg mb-8 md:mb-10 max-w-3xl font-maison-neue leading-relaxed text-white/90 drop-shadow-md"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                {subtitle}
              </motion.p>
            )}

            {buttonText && buttonLink && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  href={buttonLink}
                  variant="primary"
                  className="uppercase text-sm md:text-base px-8 py-3 shadow-md hover:shadow-lg transition-all duration-300"
                >
                  {buttonText}
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Subtle decorative element */}
      <motion.div 
        className="absolute bottom-8 right-8 z-20 w-24 h-24 md:w-32 md:h-32 opacity-20 pointer-events-none"
        initial={{ opacity: 0, rotate: -10 }}
        animate={{ opacity: 0.2, rotate: 0 }}
        transition={{ duration: 1.5, delay: 1 }}
      >
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path 
            d="M50 0C22.4 0 0 22.4 0 50C0 77.6 22.4 100 50 100C77.6 100 100 77.6 100 50C100 22.4 77.6 0 50 0ZM50 85C30.7 85 15 69.3 15 50C15 30.7 30.7 15 50 15C69.3 15 85 30.7 85 50C85 69.3 69.3 85 50 85Z" 
            fill="white"
          />
        </svg>
      </motion.div>
    </section>
  );
};

export default HeroBanner;
