import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import HeroBanner from '../../components/ui/HeroBanner';
import { FaBed, FaWifi, FaExpand, FaTv, FaCouch } from 'react-icons/fa';
import { MdBalcony } from 'react-icons/md';
import ImageGallery from '../../components/ui/ImageGallery';

const ShoreThingDoubleQueenPage: React.FC = () => {
  const roomImages = [
    {
      src: "/images/rooms/07 (QQV) Shore Thing Double Queen/QQV_Shore_Thing_Double_Queen_570x329_2x_00.jpg",
      alt: "Shore Thing Double Queen - Main View"
    },
    {
      src: "/images/rooms/07 (QQV) Shore Thing Double Queen/QQV_Shore_Thing_Double_Queen_669x457_2x_01.jpg",
      alt: "Shore Thing Double Queen - Room Detail"
    },
    {
      src: "/images/rooms/07 (QQV) Shore Thing Double Queen/QQV_Shore_Thing_Double_Queen_669x457_2x_02.jpg",
      alt: "Shore Thing Double Queen - Additional View"
    },
    {
      src: "/images/rooms/07 (QQV) Shore Thing Double Queen/QQV_Shore_Thing_Double_Queen_669x457_2x_03.jpg",
      alt: "Shore Thing Double Queen - Ocean View"
    },
    {
      src: "/images/rooms/07 (QQV) Shore Thing Double Queen/QQV_Shore_Thing_Double_Queen_669x457_2x_04.jpg",
      alt: "Shore Thing Double Queen - Room Features"
    },
    {
      src: "/images/rooms/07 (QQV) Shore Thing Double Queen/QQV_Shore_Thing_Double_Queen_669x457_2x_05.jpg",
      alt: "Shore Thing Double Queen - Additional Features"
    }
  ];

  const features = [
    "Two queen-sized beds with luxury linens",
    "Ocean-view private balcony",
    "Sofa bed for additional guests",
    "55-inch flat-screen TV",
    "High-speed WiFi",
    "In-room safe",
    "Work desk and chair",
    "Panoramic ocean vistas"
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

  return (
    <div>
      <Helmet>
        <title>Shore Thing Double Queen | The Encinitan Hotel & Suites</title>
        <meta name="description" content="Need an extra bed or two? The Shore Thing Double Queen has you covered with a convertible sofa bed — not to mention the stunning ocean view from your very own balcony." />
        <meta property="og:title" content="Shore Thing Double Queen | The Encinitan Hotel & Suites" />
        <meta property="og:description" content="Need an extra bed or two? The Shore Thing Double Queen has you covered with a convertible sofa bed — not to mention the stunning ocean view from your very own balcony." />
        <meta property="og:image" content={roomImages[0].src} />
        <meta property="og:url" content="https://encinitan.com/room/shore-thing-double-queen/" />
        <link rel="canonical" href="https://encinitan.com/room/shore-thing-double-queen/" />
      </Helmet>

      <HeroBanner
        title="Shore Thing Double Queen"
        subtitle="Ocean view room with two queen beds and sofa bed"
        image={roomImages[0].src}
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
                <FaExpand className="text-[#963D33]" />
                <span>500 sq ft</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCouch className="text-[#963D33]" />
                <span>Sofa Bed</span>
              </div>
              <div className="flex items-center gap-2">
                <MdBalcony className="text-[#963D33]" />
                <span>Ocean View</span>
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
            Shore Thing Double Queen
          </h1>
          <p className="text-center text-lg max-w-3xl mx-auto text-[#31322b]/80">
            Need an extra bed or two? The Shore Thing Double Queen has you covered with a convertible sofa bed — not to mention 
            the stunning ocean view from your very own balcony. Perfect for families or small groups looking to experience the 
            best of Encinitas' coastal beauty.
          </p>
        </div>
      </div>

      {/* Enhanced Gallery Section */}
      <section className="py-6 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-maison-extended mb-6 text-center uppercase text-[#31322b]">ROOM GALLERY</h2>
          <p className="text-center mb-8 max-w-2xl mx-auto text-[#31322b]/80">
            Explore our spacious Shore Thing Double Queen room through our gallery. Click any image to view details.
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
                Our Shore Thing Double Queen room offers the perfect combination of space and comfort. With two queen-sized beds 
                and a convertible sofa bed, this room can comfortably accommodate families or groups. The private ocean-view 
                balcony provides the perfect spot to start your day or unwind in the evening.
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
                  <FaBed className="text-3xl text-[#963D33]" />
                </div>
              </div>
              <h3 className="text-lg font-maison-extended text-center mb-3 text-[#31322b]">Two Queen Beds</h3>
              <p className="text-center text-[#31322b]">Comfortable sleeping arrangements with two queen-sized beds featuring luxury linens.</p>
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
              <h3 className="text-lg font-maison-extended text-center mb-3 text-[#31322b]">Ocean Views</h3>
              <p className="text-center text-[#31322b]">Enjoy stunning ocean views from your private balcony, perfect for morning coffee or sunset views.</p>
            </motion.div>
            
            <motion.div 
              className="bg-white p-6 shadow-sm rounded-sm"
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-[#963D33]/10 flex items-center justify-center">
                  <FaCouch className="text-3xl text-[#963D33]" />
                </div>
              </div>
              <h3 className="text-lg font-maison-extended text-center mb-3 text-[#31322b]">Extra Sleeping Space</h3>
              <p className="text-center text-[#31322b]">Additional comfort with a convertible sofa bed, perfect for extra guests or family members.</p>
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
              Experience comfort and ocean views with our Shore Thing Double Queen room, perfect for families and groups.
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

export default ShoreThingDoubleQueenPage; 