import { Helmet } from 'react-helmet-async';
import RoomDetail from '../../components/ui/RoomDetail';
import HeroBanner from '../../components/ui/HeroBanner';

const ShoreThingKingPage: React.FC = () => {
  const features = [
    "King-sized bed with luxury linens",
    "Ocean-view private balcony",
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

  return (
    <div>
      <Helmet>
        <title>Shore Thing King | The Encinitan Hotel & Suites</title>
        <meta name="description" content="Wake up to breathtaking ocean views from your private balcony. The Shore Thing King room features a plush king-sized bed, stylish decor, and all the comforts needed for a perfect coastal retreat." />
        <meta property="og:title" content="Shore Thing King | The Encinitan Hotel & Suites" />
        <meta property="og:description" content="Wake up to breathtaking ocean views from your private balcony. Ideal for couples looking to enjoy Encinitas' beautiful shoreline." />
        <meta property="og:image" content="/images/shore-thing-king.jpeg" />
        <meta property="og:url" content="https://encinitan.com/room/shore-thing-king/" />
        <link rel="canonical" href="https://encinitan.com/room/shore-thing-king/" />
      </Helmet>

      <HeroBanner
        title="Shore Thing King"
        image="/images/shore-thing-king.jpeg"
      />

      <RoomDetail
        title="Shore Thing King"
        description="Wake up to breathtaking ocean views from your private balcony. The Shore Thing King room features a plush king-sized bed, stylish decor, and all the comforts needed for a perfect coastal retreat. Ideal for couples looking to enjoy Encinitas' beautiful shoreline."
        features={features}
        amenities={amenities}
        image="/images/shore-thing-king.jpeg"
        additionalImages={[
          "/images/gallery1.jpeg",
          "/images/good-vibes.jpeg",
          "/images/gather-together.jpeg",
        ]}
      />
    </div>
  );
};

export default ShoreThingKingPage; 