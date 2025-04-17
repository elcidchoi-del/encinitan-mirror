import { Helmet } from 'react-helmet-async';
import HeroBanner from '@/components/ui/HeroBanner';
import ImageGallery from '@/components/ui/ImageGallery';

const EnciDoubleQueenPage: React.FC = () => {
  // Room-specific data
  const title = "The Enci Double Queen";
  const description = "Need an extra bed or two? The Enci Double Queen has you covered with a convertible sofa bed — not to mention the calming park view from your personal balcony.";

  const roomImages = [
    {
      src: "/images/rooms/08 (QQ) The Enci Double Queen/QQ_The_Enci_Double_Queen_570x329_2x_00.jpg",
      alt: "The Enci Double Queen - Main View"
    },
    {
      src: "/images/rooms/08 (QQ) The Enci Double Queen/QQ_The_Enci_Double_Queen_669x457_2x_01.jpg",
      alt: "The Enci Double Queen - Room View 1"
    },
    {
      src: "/images/rooms/08 (QQ) The Enci Double Queen/QQ_The_Enci_Double_Queen_669x457_2x_02.jpg",
      alt: "The Enci Double Queen - Room View 2"
    },
    {
      src: "/images/rooms/08 (QQ) The Enci Double Queen/QQ_The_Enci_Double_Queen_669x457_2x_03.jpg",
      alt: "The Enci Double Queen - Room View 3"
    },
    {
      src: "/images/rooms/08 (QQ) The Enci Double Queen/QQ_The_Enci_Double_Queen_669x457_2x_04.jpg",
      alt: "The Enci Double Queen - Room View 4"
    },
    {
      src: "/images/rooms/08 (QQ) The Enci Double Queen/QQ_The_Enci_Double_Queen_669x457_2x_05.jpg",
      alt: "The Enci Double Queen - Room View 5"
    }
  ];

  const features = [
    "Two queen-sized beds with luxury linens",
    "Park-view private balcony",
    "Sofa bed for additional guests",
    "55-inch flat-screen TV",
    "High-speed WiFi",
    "In-room safe",
    "Work desk and chair",
    "Daily housekeeping",
    "Complimentary toiletries",
    "Bath robes",
    "Hair dryer",
    "Iron and ironing board",
    "Air conditioning",
    "Access to pool and fitness center",
  ];

  // Structured data for SEO
  const structuredData = {
    "@context": "https://schema.org/",
    "@type": "Hotel",
    "name": "The Encinitan Hotel & Suites",
    "image": roomImages[0].src,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "1450 N Coast Highway 101",
      "addressLocality": "Encinitas",
      "addressRegion": "CA",
      "postalCode": "92024",
      "addressCountry": "US"
    },
    "telephone": "+1-760-942-7455",
    "url": "https://encinitan.com/room/the-enci-double-queen/",
    "priceRange": "$$$",
    "containsPlace": {
      "@type": "HotelRoom",
      "name": "The Enci Double Queen",
      "amenityFeature": [
        { "@type": "LocationFeatureSpecification", "name": "Two Queen Beds" },
        { "@type": "LocationFeatureSpecification", "name": "Sofa Bed" },
        { "@type": "LocationFeatureSpecification", "name": "Park View" },
        { "@type": "LocationFeatureSpecification", "name": "Private Balcony" }
      ],
      "description": description,
      "occupancy": { "@type": "QuantitativeValue", "value": 6 }
    }
  };

  return (
    <div>
      <Helmet>
        <title>{title} | The Encinitan Hotel & Suites</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={`${title} | The Encinitan Hotel & Suites`} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={roomImages[0].src} />
        <meta property="og:url" content="https://encinitan.com/room/the-enci-double-queen/" />
        <link rel="canonical" href="https://encinitan.com/room/the-enci-double-queen/" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${title} | The Encinitan Hotel & Suites`} />
        <meta name="twitter:description" content="Spacious room with two queen beds and a sofa bed, perfect for families or groups." />
        <meta name="twitter:image" content={roomImages[0].src} />
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <HeroBanner
        title={title}
        subtitle={description}
        image={roomImages[0].src}
      />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <ImageGallery images={roomImages} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h2 className="text-2xl font-bold mb-4">Room Features</h2>
            <ul className="space-y-2">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center">
                  <span className="mr-2">•</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-4">Room Details</h2>
            <div className="prose">
              <p>{description}</p>
              <p>Perfect for families or groups, this room comfortably accommodates up to 6 guests with its two queen beds and a convertible sofa bed. The private balcony offers a peaceful park view, making it an ideal spot to relax after a day of exploring Encinitas.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Footer */}
      <div className="bg-[#963D33] py-12 text-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <p className="text-lg">
              Experience comfort and flexibility with our Enci Double Queen room, perfect for families and groups.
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

export default EnciDoubleQueenPage; 