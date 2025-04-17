import { Helmet } from 'react-helmet-async';
import HeroBanner from '../../components/ui/HeroBanner';
import ImageGallery from '../../components/ui/ImageGallery';
import { FaBed, FaExpand } from 'react-icons/fa';
import { MdBalcony, MdKitchen } from 'react-icons/md';

const ShoreThingKingchenettePage: React.FC = () => {
  const features = [
    "King-sized bed with luxury linens",
    "Ocean-view private balcony",
    "Fully equipped kitchenette",
    "Premium coastal decor",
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
    "Small refrigerator",
    "Microwave",
    "Coffee maker",
    "Basic cookware and utensils"
  ];

  const roomImages = [
    {
      src: "/images/rooms/03 (KSV) Shore Thing King With Kitchenette/KSV_Shore_Thing_King_With_Kitchenette_570x329_2x_00.jpg",
      alt: "Shore Thing King with Kitchenette - Main View"
    },
    {
      src: "/images/rooms/03 (KSV) Shore Thing King With Kitchenette/KSV_Shore_Thing_King_With_Kitchenette_669x457_2x_01.jpg",
      alt: "Shore Thing King with Kitchenette - Room Detail"
    },
    {
      src: "/images/rooms/03 (KSV) Shore Thing King With Kitchenette/KSV_Shore_Thing_King_With_Kitchenette_669x457_2x_02.jpg",
      alt: "Shore Thing King with Kitchenette - Bathroom"
    },
    {
      src: "/images/rooms/03 (KSV) Shore Thing King With Kitchenette/KSV_Shore_Thing_King_With_Kitchenette_669x457_2x_03.jpg",
      alt: "Shore Thing King with Kitchenette - Kitchenette"
    },
    {
      src: "/images/rooms/03 (KSV) Shore Thing King With Kitchenette/KSV_Shore_Thing_King_With_Kitchenette_669x457_2x_04.jpg",
      alt: "Shore Thing King with Kitchenette - Room Features"
    },
    {
      src: "/images/rooms/03 (KSV) Shore Thing King With Kitchenette/KSV_Shore_Thing_King_With_Kitchenette_669x457_2x_05.jpg",
      alt: "Shore Thing King with Kitchenette - Additional View"
    }
  ];

  return (
    <div>
      <Helmet>
        <title>Shore Thing King with Kitchenette | The Encinitan Hotel & Suites</title>
        <meta name="description" content="Vacation or staycation? You decide! Your kitchenette gives you all the convenience of home — plus the ocean view balcony and deluxe bathroom you always wanted." />
        <meta property="og:title" content="Shore Thing King with Kitchenette | The Encinitan Hotel & Suites" />
        <meta property="og:description" content="Vacation or staycation? You decide! Your kitchenette gives you all the convenience of home — plus the ocean view balcony and deluxe bathroom you always wanted." />
        <meta property="og:image" content={roomImages[0].src} />
        <meta property="og:url" content="https://encinitan.com/room/shore-thing-king-with-kitchenette/" />
        <link rel="canonical" href="https://encinitan.com/room/shore-thing-king-with-kitchenette/" />
      </Helmet>

      <HeroBanner
        title="Shore Thing King with Kitchenette"
        subtitle="Ocean View Room with Full Kitchen Amenities"
        image={roomImages[0].src}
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
                <span>400 sq ft</span>
              </div>
              <div className="flex items-center gap-2">
                <MdKitchen className="text-[#963D33]" />
                <span>Kitchenette</span>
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
            Shore Thing King with Kitchenette
          </h1>
          <p className="text-center text-lg max-w-3xl mx-auto text-[#31322b]/80">
            Vacation or staycation? You decide! Your kitchenette gives you all the convenience of home — plus the ocean view balcony and deluxe bathroom you always wanted.
          </p>
        </div>
      </div>

      {/* Enhanced Gallery Section */}
      <section className="py-6 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-maison-extended mb-6 text-center uppercase text-[#31322b]">ROOM GALLERY</h2>
          <p className="text-center mb-8 max-w-2xl mx-auto text-[#31322b]/80">
            Explore our Shore Thing King with Kitchenette room through our gallery. Click any image to view details.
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
                Our Shore Thing King with Kitchenette room offers the perfect blend of comfort and convenience. With a fully equipped kitchenette and stunning ocean views from your private balcony, this room is ideal for extended stays or those who prefer the comforts of home while traveling.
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

      {/* Booking Footer */}
      <div className="bg-[#963D33] py-12 text-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <p className="text-lg">
              Experience the perfect blend of comfort and convenience in our Shore Thing King with Kitchenette room.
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

export default ShoreThingKingchenettePage; 