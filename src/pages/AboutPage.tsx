import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useAnimation, Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

// Logo component with proper aspect ratio
const EncinitanLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg 
    viewBox="0 0 1200 600" 
    className={className} 
    style={{ aspectRatio: '2 / 1' }}
    fill="currentColor"
  >
    <path d="M200 150 C 200 150, 250 100, 300 100 C 350 100, 400 150, 450 150 C 500 150, 550 100, 600 100 C 650 100, 700 150, 750 150 C 800 150, 850 100, 900 100 C 950 100, 1000 150, 1000 150 L 1000 500 L 200 500 Z" />
    <path d="M50 100 C 100 50, 150 50, 200 100" />
    <path d="M1000 100 C 1050 50, 1100 50, 1150 100" />
    <path d="M250 400 C 300 350, 350 350, 400 400" />
    <path d="M800 400 C 850 350, 900 350, 950 400" />
  </svg>
);

const AboutPage: React.FC = () => {
  // Animation controls
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  // Trigger animations when elements come into view
  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  // Animation variants with proper TypeScript types
  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const staggerChildren: Variants = {
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  const slideIn: Variants = {
    hidden: { opacity: 0, x: -60 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <div className="min-h-screen bg-encinitan-sand-light">
      {/* Hero Section with Parallax Effect */}
      <section className="relative h-[70vh] md:h-[80vh] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/images/sanderling.jpg" 
            alt="The Encinitan Hotel & Suites" 
            className="w-full h-full object-cover transform scale-105 transition-transform duration-1000 hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/30"></div>
        </div>
        <motion.div 
          className="relative container mx-auto h-full flex items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="text-white max-w-2xl px-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-maison-extended mb-4 drop-shadow-lg">Our Story</h1>
            <p className="text-lg md:text-xl drop-shadow-md">A beachfront retreat with a rich history and modern amenities</p>
          </div>
        </motion.div>
      </section>

      {/* History Section */}
      <motion.section 
        className="section py-16 md:py-24"
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={staggerChildren}
      >
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl md:text-4xl font-maison-extended mb-6 text-encinitan-dark">A Legacy of Hospitality</h2>
              <p className="text-lg mb-4">
                Originally built in 1984 as the Sanderling Place Inn, our property has been a beloved destination for travelers seeking the perfect blend of beachfront relaxation and modern comfort.
              </p>
              <p className="text-lg mb-4">
                Today, The Encinitan continues to honor its rich history while offering guests an elevated experience with our thoughtfully designed rooms, exceptional service, and prime location just steps from the sand.
              </p>
              <p className="text-lg">
                Our commitment to preserving the classic cool small beach town feel while blending with modern comforts creates the ultimate California experience for our guests.
              </p>
            </motion.div>
            <motion.div 
              className="relative h-[400px] md:h-[500px] overflow-hidden rounded-lg shadow-xl"
              variants={scaleIn}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
            >
              <img 
                src="/images/about-grid1.jpg" 
                alt="The Encinitan Hotel & Suites History" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Retro Vibes Section */}
      <motion.section 
        className="section bg-encinitan-cream-light py-16 md:py-24"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerChildren}
      >
        <div className="container">
          <motion.div 
            className="text-center mb-12"
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-maison-extended mb-4 text-encinitan-dark">Retro Vibes, Modern Comfort</h2>
            <p className="text-lg max-w-3xl mx-auto">
              We've preserved the nostalgic charm of the original Sanderling Place Inn while adding contemporary touches that make your stay unforgettable.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
              variants={scaleIn}
              whileHover={{ y: -10 }}
            >
              <div className="mb-4 text-encinitan-ocean">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-maison-extended mb-2 text-center">Original Architecture</h3>
              <p className="text-encinitan-dark text-center">Maintaining the classic beachfront design that has welcomed guests for decades</p>
            </motion.div>
            <motion.div 
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
              variants={scaleIn}
              whileHover={{ y: -10 }}
            >
              <div className="mb-4 text-encinitan-ocean">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-maison-extended mb-2 text-center">Timeless Atmosphere</h3>
              <p className="text-encinitan-dark text-center">Where the laid-back spirit of the 80s meets today's hospitality standards</p>
            </motion.div>
            <motion.div 
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
              variants={scaleIn}
              whileHover={{ y: -10 }}
            >
              <div className="mb-4 text-encinitan-ocean">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-maison-extended mb-2 text-center">Nostalgic Touches</h3>
              <p className="text-encinitan-dark text-center">Thoughtful details that transport you to the golden era of California beach culture</p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section 
        className="section bg-white py-16 md:py-24"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerChildren}
      >
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              className="text-center p-6 rounded-lg hover:bg-encinitan-sand-light/20 transition-colors duration-300"
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
            >
              <div className="mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-encinitan-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3 className="text-xl font-maison-extended mb-2">Prime Location</h3>
              <p className="text-encinitan-dark">Steps from the beach and minutes from downtown Encinitas</p>
            </motion.div>
            <motion.div 
              className="text-center p-6 rounded-lg hover:bg-encinitan-sand-light/20 transition-colors duration-300"
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
            >
              <div className="mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-encinitan-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-maison-extended mb-2">Modern Amenities</h3>
              <p className="text-encinitan-dark">Thoughtfully designed rooms with all the comforts you need</p>
            </motion.div>
            <motion.div 
              className="text-center p-6 rounded-lg hover:bg-encinitan-sand-light/20 transition-colors duration-300"
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
            >
              <div className="mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-encinitan-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                </svg>
              </div>
              <h3 className="text-xl font-maison-extended mb-2">Exceptional Service</h3>
              <p className="text-encinitan-dark">Dedicated staff committed to making your stay memorable</p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Modern Amenities Section */}
      <motion.section 
        className="section bg-encinitan-sand-light py-16 md:py-24"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerChildren}
      >
        <div className="container">
          <motion.div 
            className="text-center mb-12"
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-maison-extended mb-4 text-encinitan-dark">Modern Amenities</h2>
            <p className="text-lg max-w-3xl mx-auto">
              We've thoughtfully updated our property with contemporary comforts while preserving its classic charm.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
              variants={slideIn}
              whileHover={{ y: -5 }}
            >
              <h3 className="text-xl font-maison-extended mb-4 text-encinitan-dark">In-Room Features</h3>
              <ul className="space-y-2 text-encinitan-dark">
                <motion.li 
                  className="flex items-start"
                  variants={fadeInUp}
                  whileHover={{ x: 5 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-encinitan-ocean mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Smart TVs with streaming capabilities</span>
                </motion.li>
                <motion.li 
                  className="flex items-start"
                  variants={fadeInUp}
                  whileHover={{ x: 5 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-encinitan-ocean mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>High-speed Wi-Fi throughout the property</span>
                </motion.li>
                <motion.li 
                  className="flex items-start"
                  variants={fadeInUp}
                  whileHover={{ x: 5 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-encinitan-ocean mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>USB charging stations</span>
                </motion.li>
                <motion.li 
                  className="flex items-start"
                  variants={fadeInUp}
                  whileHover={{ x: 5 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-encinitan-ocean mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Premium toiletries and linens</span>
                </motion.li>
              </ul>
            </motion.div>
            <motion.div 
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
              variants={slideIn}
              whileHover={{ y: -5 }}
            >
              <h3 className="text-xl font-maison-extended mb-4 text-encinitan-dark">Property Features</h3>
              <ul className="space-y-2 text-encinitan-dark">
                <motion.li 
                  className="flex items-start"
                  variants={fadeInUp}
                  whileHover={{ x: 5 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-encinitan-ocean mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Heated pool and spa</span>
                </motion.li>
                <motion.li 
                  className="flex items-start"
                  variants={fadeInUp}
                  whileHover={{ x: 5 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-encinitan-ocean mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Beach equipment rentals</span>
                </motion.li>
                <motion.li 
                  className="flex items-start"
                  variants={fadeInUp}
                  whileHover={{ x: 5 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-encinitan-ocean mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>24-hour fitness center</span>
                </motion.li>
                <motion.li 
                  className="flex items-start"
                  variants={fadeInUp}
                  whileHover={{ x: 5 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-encinitan-ocean mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Concierge services</span>
                </motion.li>
              </ul>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Live Like a Local Section */}
      <motion.section 
        className="section bg-encinitan-ocean-light py-16 md:py-24"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerChildren}
      >
        <div className="container">
          <motion.div 
            className="text-center mb-12"
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-maison-extended mb-4 text-encinitan-dark">Live Like a Local</h2>
            <p className="text-lg max-w-3xl mx-auto">
              Experience Encinitas the way locals do, with our insider recommendations and authentic experiences.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              className="relative h-[300px] md:h-[400px] overflow-hidden rounded-lg shadow-xl"
              variants={scaleIn}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
            >
              <img 
                src="/images/about-grid2.jpg" 
                alt="Local Encinitas Experience" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />
            </motion.div>
            <motion.div 
              className="flex flex-col justify-center"
              variants={fadeInUp}
            >
              <h3 className="text-2xl font-maison-extended mb-4 text-encinitan-dark">Discover Encinitas</h3>
              <p className="text-lg mb-4">
                Our location puts you in the heart of Encinitas, where you can explore the vibrant local culture, surf spots, and culinary scene.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <motion.div 
                  className="bg-white/80 p-4 rounded-lg hover:bg-white/90 transition-colors duration-300"
                  variants={scaleIn}
                  whileHover={{ y: -5 }}
                >
                  <h4 className="font-maison-extended mb-2 text-encinitan-dark">Surf Spots</h4>
                  <p className="text-sm">From Swami's to Moonlight Beach, discover world-class waves</p>
                </motion.div>
                <motion.div 
                  className="bg-white/80 p-4 rounded-lg hover:bg-white/90 transition-colors duration-300"
                  variants={scaleIn}
                  whileHover={{ y: -5 }}
                >
                  <h4 className="font-maison-extended mb-2 text-encinitan-dark">Local Eats</h4>
                  <p className="text-sm">Fresh seafood, farm-to-table restaurants, and craft breweries</p>
                </motion.div>
                <motion.div 
                  className="bg-white/80 p-4 rounded-lg hover:bg-white/90 transition-colors duration-300"
                  variants={scaleIn}
                  whileHover={{ y: -5 }}
                >
                  <h4 className="font-maison-extended mb-2 text-encinitan-dark">Art & Culture</h4>
                  <p className="text-sm">Visit local galleries, boutiques, and the historic downtown</p>
                </motion.div>
                <motion.div 
                  className="bg-white/80 p-4 rounded-lg hover:bg-white/90 transition-colors duration-300"
                  variants={scaleIn}
                  whileHover={{ y: -5 }}
                >
                  <h4 className="font-maison-extended mb-2 text-encinitan-dark">Outdoor Adventures</h4>
                  <p className="text-sm">Hiking trails, botanical gardens, and coastal walks</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Image Grid Section with Parallax */}
      <motion.section 
        className="section py-16 md:py-24"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerChildren}
      >
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              className="relative h-[300px] md:h-[400px] overflow-hidden rounded-lg shadow-xl"
              variants={scaleIn}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
            >
              <img 
                src="/images/about-grid2.jpg" 
                alt="The Encinitan Hotel & Suites Amenities" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />
            </motion.div>
            <motion.div 
              className="relative h-[300px] md:h-[400px] overflow-hidden rounded-lg shadow-xl"
              variants={scaleIn}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
            >
              <img 
                src="/images/Image.jpg" 
                alt="The Encinitan Hotel & Suites Experience" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* CTA Section with Wave Animation */}
      <motion.section 
        className="section bg-encinitan-blue text-white py-16 md:py-24 relative overflow-hidden"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerChildren}
      >
        {/* Wave animation background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="wave wave1"></div>
          <div className="wave wave2"></div>
          <div className="wave wave3"></div>
        </div>
        
        <div className="container text-center relative z-10">
          <motion.h2 
            className="text-3xl md:text-4xl font-maison-extended mb-6"
            variants={fadeInUp}
          >
            Experience The Encinitan
          </motion.h2>
          <motion.p 
            className="text-lg mb-8 max-w-2xl mx-auto"
            variants={fadeInUp}
          >
            Whether you're in town for peak surfing, oceanside chilling, or at the annually-hosted Woodie convention, we'll invite you to feel at home and become one with the water.
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            variants={fadeInUp}
          >
            <Link 
              to="/rooms" 
              className="btn-primary bg-white text-encinitan-blue hover:bg-encinitan-sand-light transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              Book Your Stay
            </Link>
            <Link 
              to="/contact" 
              className="btn-secondary bg-transparent border-2 border-white text-white hover:bg-white/10 transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Footer Image with Parallax */}
      <motion.div 
        className="relative overflow-hidden py-16 md:py-24"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-4">
          <div className="relative w-full max-w-4xl mx-auto rounded-lg overflow-hidden shadow-xl" style={{ aspectRatio: '16/9' }}>
            <img 
              src="/images/about-footer-image.png" 
              alt="The Encinitan Hotel & Suites Footer" 
              className="absolute inset-0 w-full h-full object-contain"
            />
          </div>
        </div>
      </motion.div>

      {/* Add CSS for wave animation */}
      <style>
        {`
          .wave {
            position: absolute;
            width: 200%;
            height: 200%;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 40%;
            transform-origin: 50% 48%;
            animation: wave 12s infinite linear;
          }
          
          .wave1 {
            animation-duration: 12s;
            opacity: 0.1;
          }
          
          .wave2 {
            animation-duration: 8s;
            opacity: 0.15;
          }
          
          .wave3 {
            animation-duration: 6s;
            opacity: 0.2;
          }
          
          @keyframes wave {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default AboutPage; 