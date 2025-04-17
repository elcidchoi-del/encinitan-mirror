import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import HeroBanner from '../../components/ui/HeroBanner';
import { FaBed, FaUtensils, FaWifi, FaExpand, FaTv, FaWheelchair } from 'react-icons/fa';
import { MdBalcony, MdKitchen, MdOutlineCleaningServices } from 'react-icons/md';
import Button from '../../components/ui/Button';
import ImageGallery from '../../components/ui/ImageGallery';

const EnciKingPage: React.FC = () => {
  const roomSpecs = {
    size: "400 sq ft",
    occupancy: "2 guests",
    bed: "1 King Bed",
    view: "Park View",
    accessibility: "ADA Accessible Rooms Available"
  };

  const roomImages = [
    {
      src: "/images/rooms/02 (K) The Enci King/K_The_Enci_King_570x329_2x_00.jpg",
      alt: "The Enci King - Main View"
    },
    {
      src: "/images/rooms/02 (K) The Enci King/K_The_Enci_King_669x457_2x_01.jpg",
      alt: "The Enci King - Room Detail"
    },
    {
      src: "/images/rooms/02 (K) The Enci King/K_The_Enci_King_669x457_2x_02.jpg",
      alt: "The Enci King - Bathroom"
    },
    {
      src: "/images/rooms/02 (K) The Enci King/K_The_Enci_King_669x457_2x_03.jpg",
      alt: "The Enci King - Balcony View"
    },
    {
      src: "/images/rooms/02 (K) The Enci King/K_The_Enci_King_669x457_2x_04.jpg",
      alt: "The Enci King - Room Features"
    },
    {
      src: "/images/rooms/02 (K) The Enci King/K_The_Enci_King_669x457_2x_05.jpg",
      alt: "The Enci King - Additional View"
    }
  ];

  const features = [
    "King-sized bed with luxury linens",
    "Park-view private balcony",
    "Lounge chair for relaxation",
    "55-inch flat-screen TV",
    "High-speed WiFi",
    "In-room safe",
    "Work desk and chair",
  ];

  const amenities = [
    "Daily housekeeping",
    "Complimentary toiletries",
    "Bath robes",
    "Hair dryer",
    "Iron and ironing board",
    "Air conditioning",
    "Access to pool and fitness center",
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
    "image": "/images/rooms/02 (K) The Enci King/K_The_Enci_King_570x329_2x_00.jpg",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "1450 N Coast Highway 101",
      "addressLocality": "Encinitas",
      "addressRegion": "CA",
      "postalCode": "92024",
      "addressCountry": "US"
    },
    "telephone": "+1-760-942-7455",
    "url": "https://encinitan.com/room/the-enci-king/",
    "priceRange": "$$",
    "containsPlace": {
      "@type": "HotelRoom",
      "name": "The Enci King",
      "amenityFeature": [
        { "@type": "LocationFeatureSpecification", "name": "King-sized bed" },
        { "@type": "LocationFeatureSpecification", "name": "Private balcony" },
        { "@type": "LocationFeatureSpecification", "name": "WiFi" },
        { "@type": "LocationFeatureSpecification", "name": "55-inch TV" }
      ],
      "description": "Go on and scope out the park before your afternoon stroll. The Enci King comes complete with a private balcony, comfy king bed, and a lounge chair for pure relaxation.",
      "occupancy": { "@type": "QuantitativeValue", "value": 2 }
    }
  };

  return (
    <div>
      <Helmet>
        <title>The Enci King | The Encinitan Hotel & Suites</title>
        <meta name="description" content="Go on and scope out the park before your afternoon stroll. The Enci King comes complete with a private balcony, comfy king bed, and a lounge chair for pure relaxation." />
        <meta property="og:title" content="The Enci King | The Encinitan Hotel & Suites" />
        <meta property="og:description" content="Go on and scope out the park before your afternoon stroll. The Enci King comes complete with a private balcony, comfy king bed, and a lounge chair for pure relaxation." />
        <meta property="og:image" content="/images/rooms/02 (K) The Enci King/K_The_Enci_King_570x329_2x_00.jpg" />
        <meta property="og:url" content="https://encinitan.com/room/the-enci-king/" />
        <link rel="canonical" href="https://encinitan.com/room/the-enci-king/" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="The Enci King | The Encinitan Hotel & Suites" />
        <meta name="twitter:description" content="Perfect for solo travelers or couples looking to experience the best of Encinitas in style and comfort." />
        <meta name="twitter:image" content="/images/rooms/02 (K) The Enci King/K_The_Enci_King_570x329_2x_00.jpg" />
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <HeroBanner
        title="The Enci King"
        subtitle="Enjoy park views from your own private balcony in our stylish king room"
        image="/images/rooms/02 (K) The Enci King/K_The_Enci_King_570x329_2x_00.jpg"
        buttonText="CHECK AVAILABILITY"
        buttonLink="https://res.windsurfercrs.com/ibe/index.aspx?propertyID=17251&nono=1&lang=en-us#"
        className="h-[60vh] md:h-[80vh]"
      />

      {/* Room Summary Bar - Improved mobile layout */}
      <div className="bg-[#31322b] text-white py-4 md:py-6 sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 justify-center md:justify-start w-full md:w-auto">
              <div className="flex items-center gap-2">
                <FaBed className="text-[#963D33] text-lg" />
                <span className="text-sm">King Bed</span>
              </div>
              <div className="flex items-center gap-2">
                <FaExpand className="text-[#963D33] text-lg" />
                <span className="text-sm">400 sq ft</span>
              </div>
              <div className="flex items-center gap-2">
                <MdBalcony className="text-[#963D33] text-lg" />
                <span className="text-sm">Park View</span>
              </div>
            </div>
            
            <div className="flex gap-3 w-full md:w-auto">
              <a
                href="https://res.windsurfercrs.com/ibe/index.aspx?propertyID=17251&nono=1&lang=en-us#"
                className="flex-1 md:flex-none bg-[#963D33] text-white px-6 py-2.5 font-maison-extended text-sm uppercase tracking-wide hover:bg-[#7A3229] transition-colors text-center"
                target="_blank"
                rel="noopener noreferrer"
              >
                BOOK NOW
              </a>
              <a
                href="tel:+17609427455"
                className="flex-1 md:flex-none border border-white text-white px-6 py-2.5 font-maison-extended text-sm uppercase tracking-wide hover:bg-white/10 transition-colors text-center"
              >
                CALL TO BOOK
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Room Description - Enhanced mobile layout */}
      <div className="py-8 md:py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-maison-extended text-center mb-4 uppercase text-[#31322b]">
              The Enci King
            </h1>
            <p className="text-center text-lg max-w-3xl mx-auto text-[#31322b]/80 mb-8">
              Go on and scope out the park before your afternoon stroll. The Enci King comes complete with 
              a private balcony, comfy king bed, and a lounge chair for pure relaxation.
            </p>

            {/* Room Specs Grid - Mobile optimized */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8 bg-[#F6F3EF] p-6 rounded-lg">
              <div className="text-center">
                <span className="block text-sm text-[#31322b]/60 mb-1">Room Size</span>
                <span className="block text-lg font-medium text-[#31322b]">{roomSpecs.size}</span>
              </div>
              <div className="text-center">
                <span className="block text-sm text-[#31322b]/60 mb-1">Occupancy</span>
                <span className="block text-lg font-medium text-[#31322b]">{roomSpecs.occupancy}</span>
              </div>
              <div className="text-center">
                <span className="block text-sm text-[#31322b]/60 mb-1">Bed Type</span>
                <span className="block text-lg font-medium text-[#31322b]">{roomSpecs.bed}</span>
              </div>
              <div className="text-center">
                <span className="block text-sm text-[#31322b]/60 mb-1">View</span>
                <span className="block text-lg font-medium text-[#31322b]">{roomSpecs.view}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Gallery - Mobile optimized */}
      <section className="py-8 md:py-12 bg-[#F6F3EF]">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-maison-extended mb-6 text-center uppercase text-[#31322b]">
            Room Gallery
          </h2>
          <div className="max-w-5xl mx-auto">
            <ImageGallery images={roomImages} className="rounded-lg overflow-hidden" />
          </div>
        </div>
      </section>

      {/* Features & Amenities - Mobile friendly layout */}
      <section className="py-8 md:py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-maison-extended mb-8 text-center uppercase text-[#31322b]">
              Features & Amenities
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              <div>
                <h3 className="text-lg font-maison-extended mb-4 text-[#31322b]">Room Features</h3>
                <ul className="grid grid-cols-1 gap-3">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3 text-[#31322b]/80">
                      <svg className="w-5 h-5 text-[#963D33]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-maison-extended mb-4 text-[#31322b]">Room Amenities</h3>
                <ul className="grid grid-cols-1 gap-3">
                  {amenities.map((amenity, index) => (
                    <li key={index} className="flex items-center gap-3 text-[#31322b]/80">
                      <svg className="w-5 h-5 text-[#963D33]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      {amenity}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hotel Amenities - Collapsible on mobile */}
      <section className="py-8 md:py-12 bg-[#F6F3EF]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-maison-extended mb-8 text-center uppercase text-[#31322b]">
              Hotel Amenities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {hotelAmenities.map((amenity, index) => (
                <div key={index} className="flex items-center gap-3 text-[#31322b]/80">
                  <svg className="w-5 h-5 flex-shrink-0 text-[#963D33]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Book Now CTA - Mobile optimized */}
      <section className="py-12 md:py-16 bg-[#31322b] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-maison-extended mb-4">
              Ready to Book Your Stay?
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Experience the perfect blend of comfort and style in our Enci King room.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://res.windsurfercrs.com/ibe/index.aspx?propertyID=17251&nono=1&lang=en-us#"
                className="bg-[#963D33] text-white px-8 py-3 font-maison-extended text-sm uppercase tracking-wide hover:bg-[#7A3229] transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                BOOK NOW
              </a>
              <a
                href="tel:+17609427455"
                className="border border-white text-white px-8 py-3 font-maison-extended text-sm uppercase tracking-wide hover:bg-white/10 transition-colors"
              >
                CALL TO BOOK
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EnciKingPage;
