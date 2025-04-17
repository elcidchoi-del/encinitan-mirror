import { Helmet } from 'react-helmet-async';
import { useEffect, useRef, useState } from 'react';
import HeroBanner from '../components/ui/HeroBanner';
import Section from '../components/ui/Section';
import Button from '../components/ui/Button';

const HomePage: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showLogoOverlay, setShowLogoOverlay] = useState(false);
  const [fadeOutLogo, setFadeOutLogo] = useState(false);

  // Handle delayed video autoplay to match the original site
  useEffect(() => {
    const timer = setTimeout(() => {
      if (videoRef.current) {
        // Show logo overlay when video is about to start
        setShowLogoOverlay(true);
        
        videoRef.current.play().catch(err => {
          console.warn('Video autoplay failed:', err);
        });
        
        // Fade out logo after 3 seconds (matching the original site timing)
        setTimeout(() => {
          setFadeOutLogo(true);
          
          // Remove logo completely after fade animation completes
          setTimeout(() => {
            setShowLogoOverlay(false);
          }, 800); // Match the duration of the opacity transition
        }, 3000);
      }
    }, 1500); // 1.5 second delay to match original site

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-white">
      <Helmet>
        <title>The Encinitan Hotel & Suites | Boutique Hotel in Encinitas, CA</title>
        <meta name="description" content="From unmatched hospitality to jaw-dropping views of Moonlight Beach, The Encinitan makes your California dream a reality. Whether you want to Hang 10, relax, or live like a local, you'll always feel at home when you crash with us." />
        <link rel="canonical" href="https://encinitan.com/" />
        <style>
          {`
            html, body {
              -webkit-font-smoothing: antialiased;
              -moz-osx-font-smoothing: grayscale;
            }
          `}
        </style>
      </Helmet>

      {/* Hero Banner with Video Background - exact timing matches original site */}
      <div className="relative h-[500px] md:h-[600px] lg:h-[700px] bg-[#2C4553] overflow-hidden">
        <div className="absolute inset-0 w-full h-full z-0">
          <video
            ref={videoRef}
            className="w-full h-full object-cover opacity-0 transition-opacity duration-500"
            autoPlay={false}
            muted
            loop
            playsInline
            poster=""
            onCanPlay={(e) => {
              // Fade in video once it's ready to play
              e.currentTarget.classList.remove('opacity-0');
              e.currentTarget.classList.add('opacity-100');
            }}
          >
            <source src="/videos/hotel-aerial-comp.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Overlay with exact opacity matching original site */}
        <div className="absolute inset-0 bg-black/30 z-10" />

        {/* Logo Overlay - appears when video starts playing */}
        {showLogoOverlay && (
          <div 
            className={`absolute inset-0 flex items-center justify-center z-20 transition-opacity duration-800 ${
              fadeOutLogo ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <img 
              src="/images/logos/Encinitan_Wordmark_RGB_Reverse-1.svg" 
              alt="The Encinitan" 
              className="w-60 md:w-80 lg:w-96 h-auto drop-shadow-lg"
              style={{ filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.4))' }}
            />
          </div>
        )}
      </div>

      {/* Silhouette Intro Section - adjusted spacing to match original */}
      <div className="py-[60px] md:py-[80px] bg-[#F6F3EF]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
            <div className="md:w-1/2 flex justify-center md:justify-end">
              <img
                src="/images/home-intro-silhouette.png"
                alt="Beach silhouette with surfers"
                className="w-4/5 md:w-full max-w-md"
                loading="lazy"
                width="500"
                height="500"
              />
            </div>
            <div className="md:w-1/2">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-maison-extended mb-6 uppercase text-[#31322B]">
                Catch Your Wave
              </h2>
              <p className="mb-8 text-lg leading-relaxed text-[#31322B]">
                From unmatched hospitality to jaw-dropping views of Moonlight Beach, The Encinitan makes your California
                dream a reality. Whether you want to Hang 10, relax, or live like a local, you'll always feel at home when
                you crash with us.
              </p>
              <a
                href="https://res.windsurfercrs.com/ibe/index.aspx?propertyID=17251&nono=1&lang=en-us#"
                className="inline-block bg-[#963D33] text-white px-8 py-4 font-maison-extended uppercase tracking-wide text-sm md:text-base hover:bg-[#8A372F] transition-colors duration-250 shadow-sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                BOOK NOW
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Relax. Renew. Explore Section - exact spacing and styling */}
      <div className="py-[60px] md:py-[80px] bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-10 md:gap-16 items-center">
            <div className="lg:w-1/2">
              <div className="overflow-hidden rounded-sm shadow-md">
                <img
                  src="/images/relax-renew-explore.jpeg"
                  alt="Hotel room with comfortable king bed and amenities"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                  width="640"
                  height="427"
                />
              </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-maison-extended mb-6 uppercase tracking-wide text-[#678E9E]">
                Relax. Renew. Explore.
              </h2>
              <div className="prose prose-lg max-w-none font-maison-neue leading-relaxed text-[#31322B]">
                <p className="mb-8 text-lg">Catch your wave, soak up the sun, and explore all the local gems.</p>
                <a
                  href="/rooms-suites"
                  className="inline-block border border-[#31322B] text-[#31322B] px-8 py-4 font-maison-extended text-sm uppercase tracking-wide hover:bg-[#31322B]/5 transition-colors duration-250"
                >
                  ROOMS & SUITES
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gather Together Section - exact spacing and reversed layout */}
      <div className="py-[60px] md:py-[80px] bg-[#F6F3EF]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row-reverse gap-10 md:gap-16 items-center">
            <div className="lg:w-1/2">
              <div className="overflow-hidden rounded-sm shadow-md">
                <img
                  src="/images/gather-together.jpeg"
                  alt="Group of people enjoying time together at the hotel"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                  width="640"
                  height="427"
                />
              </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-maison-extended mb-6 uppercase tracking-wide text-[#678E9E]">
                Gather Together
              </h2>
              <div className="prose prose-lg max-w-none font-maison-neue leading-relaxed text-[#31322B]">
                <p className="mb-8 text-lg">Celebrate and collaborate in style.</p>
                <a
                  href="/group-accommodations"
                  className="inline-block border border-[#31322B] text-[#31322B] px-8 py-4 font-maison-extended text-sm uppercase tracking-wide hover:bg-[#31322B]/5 transition-colors duration-250"
                >
                  GROUP ACCOMMODATIONS
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Good Vibrations Section - exact styling */}
      <div className="py-[60px] md:py-[80px] bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-10 md:gap-16 items-center">
            <div className="lg:w-1/2">
              <div className="overflow-hidden rounded-sm shadow-md">
                <img
                  src="/images/good-vibes.jpeg"
                  alt="Encinitas sign with vibrant background"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                  width="640"
                  height="427"
                />
              </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-maison-extended mb-6 uppercase tracking-wide text-[#678E9E]">
                Good Vibrations. Great Vibes.
              </h2>
              <div className="prose prose-lg max-w-none font-maison-neue leading-relaxed text-[#31322B]">
                <p className="mb-8 text-lg">
                  Contemplate. Meditate. Levitate. Whether it's surfing at Moonlight Beach or an oceanfront yoga session,
                  The Encinitan invites you to become one with the water. Before you check in, check out all the
                  different ways you can disconnect and reconnect.
                </p>
                <a
                  href="/neighborhood"
                  className="inline-block border border-[#31322B] text-[#31322B] px-8 py-4 font-maison-extended text-sm uppercase tracking-wide hover:bg-[#31322B]/5 transition-colors duration-250"
                >
                  NEIGHBORHOOD
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Preview Section - modernized with improved responsive layout */}
      <div className="py-[60px] md:py-[80px] bg-[#E6DFD9]">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-maison-extended mb-10 text-center uppercase text-[#678E9E]">
            Gallery
          </h2>
          
          {/* Improved gallery grid with better responsive behavior */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 relative z-10">
            {/* Feature image - larger spanning multiple columns */}
            <div className="col-span-2 md:col-span-2 row-span-2 overflow-hidden rounded-sm shadow-md group relative">
              <a href="/gallery" className="block h-full">
                <div className="relative h-full">
                  <img
                    src="/images/gallery/gallery-hero.jpeg"
                    alt="The Encinitan Hotel - Featured view"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-500"></div>
                </div>
              </a>
            </div>
            
            {/* Grid images with consistent styling */}
            <div className="overflow-hidden rounded-sm shadow-md group relative">
              <a href="/gallery" className="block">
                <div className="relative aspect-square">
                  <img
                    src="/images/gallery/gallery1.jpeg"
                    alt="The Encinitan Gallery Image"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-500"></div>
                </div>
              </a>
            </div>
            
            <div className="overflow-hidden rounded-sm shadow-md group relative">
              <a href="/gallery" className="block">
                <div className="relative aspect-square">
                  <img
                    src="/images/gallery/gallery2.jpeg"
                    alt="The Encinitan Gallery Image"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-500"></div>
                </div>
              </a>
            </div>
            
            <div className="overflow-hidden rounded-sm shadow-md group relative">
              <a href="/gallery" className="block">
                <div className="relative aspect-square">
                  <img
                    src="/images/gallery/gallery3.jpeg"
                    alt="The Encinitan Gallery Image"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-500"></div>
                </div>
              </a>
            </div>
            
            <div className="overflow-hidden rounded-sm shadow-md group md:block relative">
              <a href="/gallery" className="block">
                <div className="relative aspect-square">
                  <img
                    src="/images/gallery/gallery4.jpeg"
                    alt="The Encinitan Gallery Image"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-500"></div>
                </div>
              </a>
            </div>
            
            <div className="overflow-hidden rounded-sm shadow-md group hidden md:block relative">
              <a href="/gallery" className="block">
                <div className="relative aspect-square">
                  <img
                    src="/images/gallery/gallery5.jpeg"
                    alt="The Encinitan Gallery Image"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-500"></div>
                </div>
              </a>
            </div>
            
            <div className="overflow-hidden rounded-sm shadow-md group hidden lg:block relative">
              <a href="/gallery" className="block">
                <div className="relative aspect-square">
                  <img
                    src="/images/gallery/gallery6.jpeg"
                    alt="The Encinitan Gallery Image"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-500"></div>
                </div>
              </a>
            </div>
          </div>
          
          <div className="text-center mt-10">
            <a
              href="/gallery"
              className="inline-block border border-[#31322B] text-[#31322B] px-8 py-4 font-maison-extended text-sm uppercase tracking-wide hover:bg-[#31322B]/5 transition-colors duration-250"
            >
              VIEW GALLERY
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
