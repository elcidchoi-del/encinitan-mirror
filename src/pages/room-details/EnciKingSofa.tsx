import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import HeroBanner from '../../components/ui/HeroBanner';
import { FaBed, FaExpand, FaTv, FaCouch } from 'react-icons/fa';
import { MdBalcony } from 'react-icons/md';
import ImageGallery from '../../components/ui/ImageGallery';

const EnciKingSofaPage: React.FC = () => {
  const roomImages = [
    {
      src: "/images/rooms/06 (EK) The Enci King With Sofa/EK_The_Enci_King_With_Sofa_570x329_2x_00.jpg",
      alt: "The Enci King with Sofa - Main View"
    },
    {
      src: "/images/rooms/06 (EK) The Enci King With Sofa/EK_The_Enci_King_With_Sofa_669x457_2x_01.jpg",
      alt: "The Enci King with Sofa - Room Detail"
    },
    {
      src: "/images/rooms/06 (EK) The Enci King With Sofa/EK_The_Enci_King_With_Sofa_669x457_2x_02.jpg",
      alt: "The Enci King with Sofa - Additional View"
    },
    {
      src: "/images/rooms/06 (EK) The Enci King With Sofa/EK_The_Enci_King_With_Sofa_669x457_2x_03.jpg",
      alt: "The Enci King with Sofa - Living Area"
    }
  ];

  const features = [
    "King-sized bed with luxury linens",
    "Comfortable sofa bed",
    "Park-view private balcony",
    "Two TVs (bedroom and living area)",
    "High-speed WiFi",
    "In-room safe",
    "Work desk and chair",
    "Extra living space"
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

  return (
    <div>
      <Helmet>
        <title>The Enci King with Sofa | The Encinitan Hotel & Suites</title>
        <meta name="description" content="Comfortably accommodates multiple guests with two TVs, a comfy sofa bed, and a park-view balcony — perfect for morning coffee and meditation." />
        <meta property="og:title" content="The Enci King with Sofa | The Encinitan Hotel & Suites" />
        <meta property="og:description" content="Comfortably accommodates multiple guests with two TVs and a comfy sofa bed. Perfect for small families or travelers who appreciate extra space." />
        <meta property="og:image" content={roomImages[0].src} />
        <meta property="og:url" content="https://encinitan.com/room/the-enci-king-with-sofa/" />
        <link rel="canonical" href="https://encinitan.com/room/the-enci-king-with-sofa/" />
      </Helmet>

      <HeroBanner
        title="The Enci King with Sofa"
        subtitle="Spacious king room with sofa bed and extra living space"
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
                <span>King Bed</span>
              </div>
              <div className="flex items-center gap-2">
                <FaExpand className="text-[#963D33]" />
                <span>450 sq ft</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCouch className="text-[#963D33]" />
                <span>Sofa Bed</span>
              </div>
              <div className="flex items-center gap-2">
                <MdBalcony className="text-[#963D33]" />
                <span>Park View</span>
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
            The Enci King with Sofa
          </h1>
          <p className="text-center text-lg max-w-3xl mx-auto text-[#31322b]/80">
            Comfortably accommodates multiple guests with two TVs, a comfy sofa bed, and a park-view balcony — perfect for morning coffee and meditation.
            Ideal for small families or travelers who appreciate extra space.
          </p>
        </div>
      </div>

      {/* Enhanced Gallery Section */}
      <section className="py-6 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-maison-extended mb-6 text-center uppercase text-[#31322b]">ROOM GALLERY</h2>
          <p className="text-center mb-8 max-w-2xl mx-auto text-[#31322b]/80">
            Explore our spacious Enci King with Sofa room through our gallery. Click any image to view details.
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
                Our Enci King with Sofa room offers the perfect blend of comfort and flexibility. With a king-sized bed and 
                a comfortable sofa bed, this spacious room can accommodate families or groups while maintaining the style 
                and comfort The Encinitan is known for.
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
              <h3 className="text-lg font-maison-extended text-center mb-3 text-[#31322b]">Premium King Bed</h3>
              <p className="text-center text-[#31322b]">Enjoy restful sleep on our premium king-sized bed with luxury linens and plush pillows.</p>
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
              <h3 className="text-lg font-maison-extended text-center mb-3 text-[#31322b]">Extra Living Space</h3>
              <p className="text-center text-[#31322b]">Additional comfort with a sofa bed and separate living area for relaxation or extra guests.</p>
            </motion.div>
            
            <motion.div 
              className="bg-white p-6 shadow-sm rounded-sm"
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-[#963D33]/10 flex items-center justify-center">
                  <FaTv className="text-3xl text-[#963D33]" />
                </div>
              </div>
              <h3 className="text-lg font-maison-extended text-center mb-3 text-[#31322b]">Dual Entertainment</h3>
              <p className="text-center text-[#31322b]">Two flat-screen TVs ensure everyone can enjoy their favorite shows in comfort.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Booking Footer */}
      <div className="bg-[#963D33] py-12 text-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <p className="text-lg">
              Experience the perfect blend of comfort and flexibility with our King room featuring a sofa bed.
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

export default EnciKingSofaPage; 