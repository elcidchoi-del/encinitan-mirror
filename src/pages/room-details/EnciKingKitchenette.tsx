import { Helmet } from 'react-helmet-async';
import RoomDetail from '../../components/ui/RoomDetail';
import HeroBanner from '../../components/ui/HeroBanner';

const EnciKingKitchenettePage: React.FC = () => {
  const features = [
    "King-sized bed with luxury linens",
    "Park-view private balcony",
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
        <title>The Enci King with Kitchenette | The Encinitan Hotel & Suites</title>
        <meta name="description" content="Enjoy the freedom to prepare light meals and snacks in your own private kitchenette. The Enci King with Kitchenette offers all the comfort of our standard king room plus the convenience of a small kitchen space." />
        <meta property="og:title" content="The Enci King with Kitchenette | The Encinitan Hotel & Suites" />
        <meta property="og:description" content="Enjoy the freedom to prepare light meals and snacks in your own private kitchenette. Perfect for extended stays or travelers who prefer the option to dine in." />
        <meta property="og:image" content="/images/rooms/enci-king-kitchenette-1.jpeg" />
        <meta property="og:url" content="https://encinitan.com/room/the-enci-king-with-kitchenette/" />
        <link rel="canonical" href="https://encinitan.com/room/the-enci-king-with-kitchenette/" />
      </Helmet>

      <HeroBanner
        title="The Enci King with Kitchenette"
        image="/images/rooms/enci-king-kitchenette-1.jpeg"
      />

      <RoomDetail
        title="The Enci King with Kitchenette"
        description="Enjoy the freedom to prepare light meals and snacks in your own private kitchenette. The Enci King with Kitchenette offers all the comfort of our standard king room plus the convenience of a small kitchen space. Ideal for extended stays or travelers who prefer the option to dine in."
        features={features}
        amenities={amenities}
        image="/images/rooms/enci-king-kitchenette-1.jpeg"
        additionalImages={[
          "/images/rooms/enci-king-kitchenette-2.jpeg",
          "/images/rooms/enci-king-kitchenette-3.jpeg",
          "/images/rooms/enci-king-kitchenette-4.jpeg"
        ]}
      />
    </div>
  );
};

export default EnciKingKitchenettePage; 