import { Helmet } from 'react-helmet-async';
import RoomDetail from '../../components/ui/RoomDetail';
import HeroBanner from '../../components/ui/HeroBanner';

const ShoreThingKingKitchenettePage: React.FC = () => {
  const features = [
    "King-sized bed with luxury linens",
    "Ocean-view private balcony",
    "Fully equipped kitchenette",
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
    "Small refrigerator",
    "Microwave",
    "Coffee maker",
    "Basic cookware and utensils"
  ];

  return (
    <div>
      <Helmet>
        <title>Shore Thing King with Kitchenette | The Encinitan Hotel & Suites</title>
        <meta name="description" content="Experience oceanfront luxury with the added convenience of your own private kitchenette. Perfect for longer stays, enjoy breathtaking ocean views and prepare light meals in your room." />
        <meta property="og:title" content="Shore Thing King with Kitchenette | The Encinitan Hotel & Suites" />
        <meta property="og:description" content="Experience oceanfront luxury with added convenience. Our Shore Thing King with Kitchenette combines breathtaking ocean views with the practicality of your own private kitchenette." />
        <meta property="og:image" content="/images/shore-thing-king-kitchenette.jpeg" />
        <meta property="og:url" content="https://encinitan.com/room/shore-thing-king-with-kitchenette/" />
        <link rel="canonical" href="https://encinitan.com/room/shore-thing-king-with-kitchenette/" />
      </Helmet>

      <HeroBanner
        title="Shore Thing King with Kitchenette"
        image="/images/shore-thing-king-kitchenette.jpeg"
      />

      <RoomDetail
        title="Shore Thing King with Kitchenette"
        description="Experience oceanfront luxury with added convenience. Our Shore Thing King with Kitchenette combines breathtaking ocean views with the practicality of your own private kitchenette. Perfect for longer stays, this room features a plush king bed, private balcony, and all the amenities needed to make Encinitas feel like home."
        features={features}
        amenities={amenities}
        image="/images/shore-thing-king-kitchenette.jpeg"
        additionalImages={[
          "/images/gallery1.jpeg",
          "/images/good-vibes.jpeg",
          "/images/gather-together.jpeg",
        ]}
      />
    </div>
  );
};

export default ShoreThingKingKitchenettePage; 