import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import HeroBanner from '../../components/ui/HeroBanner';
import { FaBed, FaWifi, FaExpand, FaTv, FaCouch, FaWheelchair } from 'react-icons/fa';
import { MdBalcony, MdOutlineCleaningServices, MdKitchen, MdAccessible } from 'react-icons/md';
import Button from '../../components/ui/Button';
import ImageGallery from '../../components/ui/ImageGallery';

const HandiEnciDoubleQueenKitchenettePage: React.FC = () => {
  const roomSpecs = {
    size: "550 sq ft",
    occupancy: "2-6 guests",
    bed: "2 Queen Beds",
    view: "Park View",
    accessibility: "ADA Accessible, First Floor"
  };

  const roomImages = [
    {
      src: "/images/rooms/11 (QQKH) The Handi Enci Double Queen Suite With Kitchenette/QQKH_The_Handi_Enci_Double_Queen_Suite_With_Kitchenette_570x329_2x_00.jpg",
      alt: "The Handi Enci Double Queen Suite with Kitchenette - Main View"
    },
    {
      src: "/images/rooms/11 (QQKH) The Handi Enci Double Queen Suite With Kitchenette/QQKH_The_Handi_Enci_Double_Queen_Suite_With_Kitchenette_669x457_2x_01.jpg",
      alt: "The Handi Enci Double Queen Suite with Kitchenette - Room Detail"
    },
    {
      src: "/images/rooms/11 (QQKH) The Handi Enci Double Queen Suite With Kitchenette/QQKH_The_Handi_Enci_Double_Queen_Suite_With_Kitchenette_669x457_2x_02.jpg",
      alt: "The Handi Enci Double Queen Suite with Kitchenette - Bathroom"
    },
    {
      src: "/images/rooms/11 (QQKH) The Handi Enci Double Queen Suite With Kitchenette/QQKH_The_Handi_Enci_Double_Queen_Suite_With_Kitchenette_669x457_2x_03.jpg",
      alt: "The Handi Enci Double Queen Suite with Kitchenette - Kitchenette"
    },
    {
      src: "/images/rooms/11 (QQKH) The Handi Enci Double Queen Suite With Kitchenette/QQKH_The_Handi_Enci_Double_Queen_Suite_With_Kitchenette_669x457_2x_04.jpg",
      alt: "The Handi Enci Double Queen Suite with Kitchenette - Room Features"
    }
  ];

  const features = [
    "Two queen-sized beds with luxury linens",
    "Park-view private balcony",
    "ADA accessible features",
    "Fully equipped kitchenette",
    "First-floor convenience",
    "55-inch flat-screen TV",
    "High-speed WiFi",
    "In-room safe",
    "Accessible work desk and chair",
    "Accessible bathroom features"
  ];

  const amenities = [
    "Daily housekeeping",
    "Complimentary toiletries",
    "Bath robes",
    "Hair dryer",
    "Iron and ironing board",
    "Air conditioning",
    "Access to pool and fitness center",
    "Small refrigerator",
    "Microwave",
    "Coffee maker",
    "Basic cookware and utensils"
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
    "image": "/images/rooms/11 (QQKH) The Handi Enci Double Queen Suite With Kitchenette/QQKH_The_Handi_Enci_Double_Queen_Suite_With_Kitchenette_570x329_2x_00.jpg",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "1450 N Coast Highway 101",
      "addressLocality": "Encinitas",
      "addressRegion": "CA",
      "postalCode": "92024",
      "addressCountry": "US"
    },
    "telephone": "+1-760-942-7455",
    "url": "https://encinitan.com/room/the-handi-enci-double-queen-suite-with-kitchenette/",
    "priceRange": "$$$",
    "containsPlace": {
      "@type": "HotelRoom",
      "name": "The Handi Enci Double Queen Suite with Kitchenette",
      "amenityFeature": [
        { "@type": "LocationFeatureSpecification", "name": "ADA Accessible" },
        { "@type": "LocationFeatureSpecification", "name": "Two Queen Beds" },
        { "@type": "LocationFeatureSpecification", "name": "Kitchenette" },
        { "@type": "LocationFeatureSpecification", "name": "First Floor" }
      ],
      "description": "Everyone can enjoy The Handi Enci Double Queen Suite with Kitchenette. Conveniently located on the first floor, this spacious room comes complete with a private balcony overlooking View Point Park.",
      "occupancy": { "@type": "QuantitativeValue", "value": 6 }
    }
  };

  return (
    <div>
      <Helmet>
        <title>The Handi Enci Double Queen Suite with Kitchenette | The Encinitan Hotel & Suites</title>
        <meta name="description" content="Everyone can enjoy The Handi Enci Double Queen Suite with Kitchenette. Conveniently located on the first floor, this spacious room comes complete with a private balcony overlooking View Point Park." />
        <meta property="og:title" content="The Handi Enci Double Queen Suite with Kitchenette | The Encinitan Hotel & Suites" />
        <meta property="og:description" content="Everyone can enjoy The Handi Enci Double Queen Suite with Kitchenette. Conveniently located on the first floor with ADA accessible features." />
        <meta property="og:image" content="/images/rooms/11 (QQKH) The Handi Enci Double Queen Suite With Kitchenette/QQKH_The_Handi_Enci_Double_Queen_Suite_With_Kitchenette_570x329_2x_00.jpg" />
        <meta property="og:url" content="https://encinitan.com/room/the-handi-enci-double-queen-suite-with-kitchenette/" />
        <link rel="canonical" href="https://encinitan.com/room/the-handi-enci-double-queen-suite-with-kitchenette/" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="The Handi Enci Double Queen Suite with Kitchenette | The Encinitan Hotel & Suites" />
        <meta name="twitter:description" content="ADA accessible suite with two queen beds and kitchenette, conveniently located on the first floor." />
        <meta name="twitter:image" content="/images/rooms/11 (QQKH) The Handi Enci Double Queen Suite With Kitchenette/QQKH_The_Handi_Enci_Double_Queen_Suite_With_Kitchenette_570x329_2x_00.jpg" />
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <HeroBanner
        title="The Handi Enci Double Queen Suite with Kitchenette"
        subtitle="ADA accessible suite with two queen beds and fully equipped kitchenette"
        image="/images/rooms/11 (QQKH) The Handi Enci Double Queen Suite With Kitchenette/QQKH_The_Handi_Enci_Double_Queen_Suite_With_Kitchenette_570x329_2x_00.jpg"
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
                <span>2 Queen Beds</span>
              </div>
              <div className="flex items-center gap-2">
                <MdAccessible className="text-[#963D33]" />
                <span>ADA Accessible</span>
              </div>
              <div className="flex items-center gap-2">
                <FaExpand className="text-[#963D33]" />
                <span>550 sq ft</span>
              </div>
              <div className="flex items-center gap-2">
                <MdKitchen className="text-[#963D33]" />
                <span>Kitchenette</span>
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
            The Handi Enci Double Queen Suite with Kitchenette
          </h1>
          <p className="text-center text-lg max-w-3xl mx-auto text-[#31322b]/80">
            Everyone can enjoy The Handi Enci Double Queen Suite with Kitchenette. Conveniently located on the first floor, this spacious room comes complete with a private balcony overlooking View Point Park.
          </p>
        </div>
      </div>

      {/* Main Room Image */}
      <div className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <img
          src={roomImages[0].src}
          alt={roomImages[0].alt}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Enhanced Gallery Section */}
      <section className="py-6 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-maison-extended mb-6 text-center uppercase text-[#31322b]">ROOM GALLERY</h2>
          <p className="text-center mb-8 max-w-2xl mx-auto text-[#31322b]/80">
            Explore our ADA accessible Handi Enci Double Queen Suite with Kitchenette through our gallery. Click any image to view details.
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
                Everyone can enjoy The Handi Enci Double Queen Suite with Kitchenette. Conveniently located on the first floor, this spacious room comes complete with a private balcony overlooking View Point Park. Designed with accessibility in mind, this suite offers all the comfort and convenience needed for an exceptional stay.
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
                  <FaWheelchair className="text-3xl text-[#963D33]" />
                </div>
              </div>
              <h3 className="text-lg font-maison-extended text-center mb-3 text-[#31322b]">ADA Accessible</h3>
              <p className="text-center text-[#31322b]">Designed with accessibility in mind, featuring accessible bathroom and first-floor convenience.</p>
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
              <h3 className="text-lg font-maison-extended text-center mb-3 text-[#31322b]">Fully Equipped Kitchenette</h3>
              <p className="text-center text-[#31322b]">Prepare your own meals with a refrigerator, microwave, coffee maker, and accessible cookware.</p>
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
              <h3 className="text-lg font-maison-extended text-center mb-3 text-[#31322b]">Private Balcony</h3>
              <p className="text-center text-[#31322b]">Enjoy peaceful park views from your accessible private balcony, perfect for relaxation and fresh air.</p>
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
              Experience accessible comfort with our ADA Handi Double Queen Suite featuring a fully equipped kitchenette and first-floor convenience.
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

export default HandiEnciDoubleQueenKitchenettePage; 