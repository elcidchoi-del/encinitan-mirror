import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, Variants } from 'framer-motion';
import neighborhoodData from '../data/neighborhood-data.json';

interface LocationItem {
  name: string;
  address: string;
  distance: string;
  url?: string;
}

interface NeighborhoodSection {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  locations: LocationItem[];
  imageRight?: boolean;
}

const neighborhoodSections = neighborhoodData as NeighborhoodSection[];

const NeighborhoodPage = () => {
  const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="bg-white overflow-x-hidden">
      <Helmet>
        <title>Neighborhood | The Encinitan Hotel & Suites</title>
        <meta
          name="description"
          content="Encinitas isn't just a town — it's an experience. From oceanfront yoga to surfing at Moonlight Beach to local bites, The Encinitan brings you nothing but good vibrations and great vibes."
        />
      </Helmet>

      <section className="relative h-[471px] md:h-[500px] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/images/iStock-1167289194.png" 
            alt='Aerial view of Downtown Encinitas with traffic under landmark "Encinitas" sign'
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-black/20 mix-blend-multiply" />
        </div>
        <div className="relative flex items-center justify-center h-full z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center text-white p-6 max-w-4xl"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight drop-shadow-lg">
              Neighborhood
            </h1>
            <p className="text-xl md:text-2xl font-light max-w-2xl mx-auto drop-shadow-md">
              Encinitas isn't just a town — it's an experience. From oceanfront yoga to surfing at Moonlight Beach to local bites, The Encinitan brings you nothing but good vibrations and great vibes.
            </p>
          </motion.div>
        </div>
      </section>

      {neighborhoodSections.map((section, index) => (
        <motion.section 
          key={section.title} 
          id={`section-${index}`} 
          className={`py-16 md:py-24 ${index % 2 === 0 ? 'bg-[#F0ECE0]' : 'bg-white'}`}
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="container mx-auto px-6 max-w-6xl">
            <div className={`flex flex-col ${section.imageRight ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12`}>
              <motion.div 
                className="w-full lg:w-1/2"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <div className="relative overflow-hidden rounded-lg shadow-xl aspect-[4/3]">
                  <img 
                    src={section.image} 
                    alt={section.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </motion.div>
              
              <div className="w-full lg:w-1/2">
                <motion.h2 
                  className="text-3xl md:text-4xl font-bold mb-4 text-[#302926]"
                  variants={itemVariants}
                >
                  {section.title}
                </motion.h2>
                <motion.p 
                  className="text-lg mb-8 text-[#302926]"
                  variants={itemVariants}
                >
                  {section.description}
                </motion.p>
                
                <motion.div 
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10"
                  variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
                >
                  {section.locations.map((location) => (
                    <motion.div 
                      key={location.name} 
                      className="flex flex-col"
                      variants={itemVariants}
                    >
                      {location.url ? (
                        <a 
                          href={location.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="group hover:opacity-80 transition-opacity"
                        >
                          <h3 className="text-xl font-semibold mb-2 text-[#302926] group-hover:text-[#9E3D30] transition-colors">
                            {location.name}
                          </h3>
                          <div className="text-sm text-[#302926] mb-1 whitespace-pre-line">{location.address}</div>
                          <div className="text-sm text-[#9E3D30] font-medium">{location.distance}</div>
                        </a>
                      ) : (
                        <>
                          <h3 className="text-xl font-semibold mb-2 text-[#302926]">{location.name}</h3>
                          <div className="text-sm text-[#302926] mb-1 whitespace-pre-line">{location.address}</div>
                          <div className="text-sm text-[#9E3D30] font-medium">{location.distance}</div>
                        </>
                      )}
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </motion.section>
      ))}

      <motion.section 
        className="py-16 md:py-24 bg-[#F0ECE0]"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-[#302926]">Explore Encinitas</h2>
          <div className="rounded-lg overflow-hidden shadow-xl aspect-video">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26937.55894886515!2d-117.31159123022464!3d33.03690400000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dc0c42a69e163f%3A0x638ba9329445e2fc!2s85%20Encinitas%20Blvd%2C%20Encinitas%2C%20CA%2092024%2C%20USA!5e0!3m2!1sen!2sus!4v1719350461619!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }}
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
              title="The Encinitan Hotel & Suites Map"
            />
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default NeighborhoodPage; 