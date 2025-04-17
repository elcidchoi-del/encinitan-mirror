import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import HeroBanner from '../../components/ui/HeroBanner';
import { FaBed, FaUtensils, FaWifi, FaExpand, FaTv, FaWheelchair } from 'react-icons/fa';
import { MdBalcony, MdKitchen, MdOutlineCleaningServices, MdBathtub } from 'react-icons/md';
import Button from '../../components/ui/Button';
import ImageGallery from '../../components/ui/ImageGallery';

const SwamisPeakSuitePage: React.FC = () => {
  const roomSpecs = {
    size: "600 sq ft",
    occupancy: "2-4 guests",
    bed: "1 King Bed",
    view: "Panoramic Ocean Views",
    accessibility: "Premium Corner Suite"
  };

  const roomImages = [
    {
      src: "/images/rooms/tmp-swami/EKV_Swamis_Peak_Suite_570x329_2x_00.jpg",
      alt: "Swami's Peak Suite - Main View"
    },
    {
      src: "/images/rooms/tmp-swami/EKV_Swamis_Peak_Suite_669x457_2x_01.jpg",
      alt: "Swami's Peak Suite - Room Detail"
    },
    {
      src: "/images/rooms/tmp-swami/EKV_Swamis_Peak_Suite_669x457_2x_02.jpg",
      alt: "Swami's Peak Suite - Bathroom"
    },
    {
      src: "/images/rooms/tmp-swami/EKV_Swamis_Peak_Suite_669x457_2x_03.jpg",
      alt: "Swami's Peak Suite - Ocean View"
    },
    {
      src: "/images/rooms/tmp-swami/EKV_Swamis_Peak_Suite_669x457_2x_04.jpg",
      alt: "Swami's Peak Suite - Room Features"
    }
  ];

  const features = [
    "Premium corner suite",
    "King-sized bed with luxury linens",
    "Panoramic ocean views",
    "Expanded balcony",
    "Oversized bathroom with soaking tub",
    "Rainfall shower",
    "Kitchenette with premium appliances",
    "55-inch flat-screen TV",
    "High-speed WiFi",
    "In-room safe",
    "Work desk and chair",
    "Spacious California closets"
  ];

  const amenities = [
    "Daily housekeeping",
    "Premium bath amenities",
    "Plush bath robes",
    "Hair dryer",
    "Iron and ironing board",
    "Air conditioning",
    "Access to pool and fitness center",
    "Small refrigerator",
    "Microwave",
    "Coffee maker",
    "VIP check-in experience"
  ];

  const hotelAmenities = [
    'Continental breakfast',
    '24-hour garage parking',
    'Pool and hot tub',
    'Fitness center',
    'Free WiFi throughout the property',
    'Ice/vending machines',
    'Two ocean view sun decks',
    'Housekeeping on request',
    '100% smoke-free property',
    'Elevator-accessible guestrooms',
    'Multilingual staff (English, Spanish)',
    'Guest laundry and laundry facility access (nominal fee)',
    'Business center with printer and fax services'
  ];

  // Structured data for SEO
  const structuredData = {
    "@context": "https://schema.org/",
    "@type": "Hotel",
    "name": "The Encinitan Hotel & Suites",
    "image": "/images/rooms/tmp-swami/EKV_Swamis_Peak_Suite_570x329_2x_00.jpg",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "1450 N Coast Highway 101",
      "addressLocality": "Encinitas",
      "addressRegion": "CA",
      "postalCode": "92024",
      "addressCountry": "US"
    },
    "telephone": "+1-760-942-7455",
    "url": "https://encinitan.com/room/swamis-peak-suite/",
    "priceRange": "$$$$",
    "containsPlace": {
      "@type": "HotelRoom",
      "name": "Swami's Peak Suite",
      "amenityFeature": [
        { "@type": "LocationFeatureSpecification", "name": "King-sized bed" },
        { "@type": "LocationFeatureSpecification", "name": "Ocean views" },
        { "@type": "LocationFeatureSpecification", "name": "Soaking tub" },
        { "@type": "LocationFeatureSpecification", "name": "Kitchenette" }
      ],
      "description": "Named for our famous surfing mecca, Swami's Peak Suite gives you the best views and vibes in all of Encinitas. Leave your baggage in the spacious California closets and soak up the sun on your sprawling balcony.",
      "occupancy": { "@type": "QuantitativeValue", "value": 4 }
    }
  };

  return (
    <div>
      <Helmet>
        <title>Swami's Peak Suite | The Encinitan Hotel & Suites</title>
        <meta name="description" content="Named for our famous surfing mecca, Swami's Peak Suite gives you the best views and vibes in all of Encinitas. Enjoy a soaking tub, rainfall shower, and sprawling balcony." />
        <meta property="og:title" content="Swami's Peak Suite | The Encinitan Hotel & Suites" />
        <meta property="og:description" content="Named for our famous surfing mecca, Swami's Peak Suite gives you the best views and vibes in all of Encinitas." />
        <meta property="og:image" content="/images/rooms/tmp-swami/EKV_Swamis_Peak_Suite_570x329_2x_00.jpg" />
        <meta property="og:url" content="https://encinitan.com/room/swamis-peak-suite/" />
        <link rel="canonical" href="https://encinitan.com/room/swamis-peak-suite/" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Swami's Peak Suite | The Encinitan Hotel & Suites" />
        <meta name="twitter:description" content="Our premium corner suite offering unparalleled ocean views and luxury amenities." />
        <meta name="twitter:image" content="/images/rooms/tmp-swami/EKV_Swamis_Peak_Suite_570x329_2x_00.jpg" />
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <HeroBanner
        title="Swami's Peak Suite"
        subtitle="Our premium corner suite with panoramic ocean views and expanded balcony"
        image="/images/rooms/tmp-swami/EKV_Swamis_Peak_Suite_570x329_2x_00.jpg"
        buttonText="CHECK AVAILABILITY"
        buttonLink="https://res.windsurfercrs.com/ibe/index.aspx?propertyID=17251&nono=1&lang=en-us#"
      />

      {/* Room Summary Bar */}
      <div className="bg-[#31322b] text-white py-3">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-center justify-between">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
              <div className="flex items-center gap-2">
                <FaBed className="text-[#963D33]" />
                <span>King Bed</span>
              </div>
              <div className="flex items-center gap-2">
                <FaExpand className="text-[#963D33]" />
                <span>600 sq ft</span>
              </div>
              <div className="flex items-center gap-2">
                <MdKitchen className="text-[#963D33]" />
                <span>Kitchenette</span>
              </div>
              <div className="flex items-center gap-2">
                <MdBathtub className="text-[#963D33]" />
                <span>Soaking Tub</span>
              </div>
            </div>
            
            <div className="flex gap-4">
              <a
                href="https://res.windsurfercrs.com/ibe/index.aspx?propertyID=17251&nono=1&lang=en-us#"
                className="bg-[#963D33] text-white px-6 py-2 font-maison-extended text-sm uppercase tracking-wide hover:bg-[#7A3229] transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                BOOK NOW
              </a>
              <a
                href="tel:+17609427455"
                className="border border-white text-white px-6 py-2 font-maison-extended text-sm uppercase tracking-wide hover:bg-white/10 transition-colors"
              >
                CALL TO BOOK
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Room title section */}
      <div className="py-8 bg-white">
        <div className="container mx-auto px-6">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-maison-extended text-center mb-2 uppercase text-[#31322b]">
            Swami's Peak Suite
          </h1>
          <p className="text-center text-lg max-w-3xl mx-auto text-[#31322b]/80">
            Named for our famous surfing mecca, Swami's Peak Suite gives you the best views and vibes in all of Encinitas. 
            Leave your baggage in the spacious California closets and soak up the sun on your sprawling balcony.
          </p>
        </div>
      </div>

      {/* Enhanced Gallery Section */}
      <section className="py-6 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-maison-extended mb-6 text-center uppercase text-[#31322b]">ROOM GALLERY</h2>
          <p className="text-center mb-8 max-w-2xl mx-auto text-[#31322b]/80">
            Explore our premium Swami's Peak Suite through our gallery. Click any image to view details.
          </p>
          <div className="max-w-4xl mx-auto">
            <div className="bg-[#F6F3EF] p-5 rounded-md shadow-sm">
              <ImageGallery images={roomImages} />
            </div>
          </div>
        </div>
      </section>
      
      {/* Room Details Section */}
      <section className="py-12 bg-[#F6F3EF]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            <div>
              <h2 className="text-2xl md:text-3xl font-maison-extended mb-6 uppercase text-[#31322b]">Room Details</h2>
              <p className="text-base mb-8 leading-relaxed text-[#31322b]">
                Named for our famous surfing mecca, Swami's Peak Suite gives you the best views and vibes in all of Encinitas. 
                Leave your baggage in the spacious California closets and soak up the sun on your sprawling balcony. 
                Then, enjoy a relaxing bath or a revitalizing shower, because your primary bathroom has both! 
                Our premium corner suite offers an unparalleled experience.
              </p>
              
              <h3 className="text-xl font-maison-extended mb-4 text-[#31322b]">Room Features</h3>
              <ul className="list-disc ml-6 space-y-2 text-[#31322b] mb-8">
                {features.map((feature) => (
                  <li key={feature.replace(/\s+/g, '-').toLowerCase()} className="text-base">{feature}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-maison-extended mb-4 text-[#31322b]">Room Amenities</h3>
              <ul className="list-disc ml-6 space-y-2 text-[#31322b] mb-8">
                {amenities.map((amenity) => (
                  <li key={amenity.replace(/\s+/g, '-').toLowerCase()} className="text-base">{amenity}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Highlighted Features Section */}
      <section className="py-16 bg-[#F6F3EF]">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-maison-extended mb-10 text-center uppercase text-[#31322b]">Featured Amenities</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              className="bg-white p-6 shadow-sm rounded-sm"
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-[#963D33]/10 flex items-center justify-center">
                  <MdBathtub className="text-3xl text-[#963D33]" />
                </div>
              </div>
              <h3 className="text-lg font-maison-extended text-center mb-3 text-[#31322b]">Luxury Bathroom</h3>
              <p className="text-center text-[#31322b]">Indulge in a relaxing soak in the oversized soaking tub or refresh with our rainfall shower.</p>
            </motion.div>
            
            <motion.div 
              className="bg-white p-6 shadow-sm rounded-sm"
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-[#963D33]/10 flex items-center justify-center">
                  <MdBalcony className="text-3xl text-[#963D33]" />
                </div>
              </div>
              <h3 className="text-lg font-maison-extended text-center mb-3 text-[#31322b]">Panoramic Views</h3>
              <p className="text-center text-[#31322b]">Enjoy breathtaking panoramic ocean views from your expanded private balcony.</p>
            </motion.div>
            
            <motion.div 
              className="bg-white p-6 shadow-sm rounded-sm"
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-[#963D33]/10 flex items-center justify-center">
                  <MdKitchen className="text-3xl text-[#963D33]" />
                </div>
              </div>
              <h3 className="text-lg font-maison-extended text-center mb-3 text-[#31322b]">Kitchenette</h3>
              <p className="text-center text-[#31322b]">Prepare simple meals in your in-room kitchenette equipped with premium appliances.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Hotel Amenities section */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl font-maison-extended mb-6 text-center uppercase text-[#31322b]">Hotel Amenities</h2>
          <p className="text-center mb-10 text-[#31322b]">The Encinitan has everything you need to work, workout, or just hang out in style*:</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 max-w-4xl mx-auto mb-8">
            <ul className="list-disc pl-8 space-y-2 text-[#31322b]">
              {hotelAmenities.slice(0, Math.ceil(hotelAmenities.length / 2)).map((amenity) => (
                <li key={`hotel-amenity-${amenity.replace(/\s+/g, '-').toLowerCase()}`}>{amenity}</li>
              ))}
            </ul>
            <ul className="list-disc pl-8 space-y-2 text-[#31322b]">
              {hotelAmenities.slice(Math.ceil(hotelAmenities.length / 2)).map((amenity) => (
                <li key={`hotel-amenity-${amenity.replace(/\s+/g, '-').toLowerCase()}`}>{amenity}</li>
              ))}
            </ul>
          </div>

          <div className="text-center text-[#31322b]">
            <p className="italic">
              Pets are not allowed on hotel property. Service animals are allowed under California law.<br />
              For more information, please contact our support team.
            </p>
            <p className="mt-4 text-sm">*Included with $15/night amenity fee.</p>
          </div>
        </div>
      </div>

      {/* Booking Footer */}
      <div className="bg-[#963D33] py-12 text-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <p className="text-lg">
              Experience luxury with our Swami's Peak Suite, featuring panoramic ocean views and premium amenities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://res.windsurfercrs.com/ibe/index.aspx?propertyID=17251&nono=1&lang=en-us#"
                className="bg-[#31322b] text-white px-8 py-3 font-maison-extended text-sm uppercase tracking-wide hover:bg-[#31322b]/90 transition-colors text-center"
                target="_blank"
                rel="noopener noreferrer"
              >
                BOOK NOW
              </a>
              <a
                href="tel:+17609427455"
                className="border border-white text-white px-8 py-3 font-maison-extended text-sm uppercase tracking-wide hover:bg-white/20 transition-colors text-center"
              >
                CALL TO BOOK
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SwamisPeakSuitePage; 