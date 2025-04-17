import { Helmet } from 'react-helmet-async';
import RoomDetail from '../../components/ui/RoomDetail';
import HeroBanner from '../../components/ui/HeroBanner';

const ShoreThingKingPage: React.FC = () => {
  const features = [
    "King-sized bed with luxury linens",
    "Ocean-view private balcony",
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
  ];

  return (
    <div>
      <Helmet>
        <title>Shore Thing King | The Encinitan Hotel & Suites</title>
        <meta name="description" content="Relax, recharge, and become one with the water. This room offers ocean views, your very own balcony, and a plush bed fit for a king." />
        <meta property="og:title" content="Shore Thing King | The Encinitan Hotel & Suites" />
        <meta property="og:description" content="Relax, recharge, and become one with the water. This room offers ocean views, your very own balcony, and a plush bed fit for a king." />
        <meta property="og:image" content="/images/rooms/04 (KV) Shore Thing King/KV_Shore_Thing_King_570x329_2x_00.jpg" />
        <meta property="og:url" content="https://encinitan.com/room/shore-thing-king/" />
        <link rel="canonical" href="https://encinitan.com/room/shore-thing-king/" />
      </Helmet>

      <HeroBanner
        title="Shore Thing King"
        subtitle="Ocean View Room with Luxury Amenities"
        image="/images/rooms/04 (KV) Shore Thing King/KV_Shore_Thing_King_570x329_2x_00.jpg"
      />

      <RoomDetail
        title="Shore Thing King"
        description="Relax, recharge, and become one with the water. This room offers ocean views, your very own balcony, and a plush bed fit for a king. Perfect for those seeking the quintessential Southern California coastal experience with comfort and style."
        features={features}
        amenities={amenities}
        image="/images/rooms/04 (KV) Shore Thing King/KV_Shore_Thing_King_570x329_2x_00.jpg"
        additionalImages={[
          "/images/rooms/04 (KV) Shore Thing King/KV_Shore_Thing_King_669x457_2x_01.jpg",
          "/images/rooms/04 (KV) Shore Thing King/KV_Shore_Thing_King_669x457_2x_02.jpg",
          "/images/rooms/04 (KV) Shore Thing King/KV_Shore_Thing_King_669x457_2x_03.jpg",
          "/images/rooms/04 (KV) Shore Thing King/KV_Shore_Thing_King_669x457_2x_04.jpg",
          "/images/rooms/04 (KV) Shore Thing King/KV_Shore_Thing_King_669x457_2x_05.jpg"
        ]}
      />
    </div>
  );
};

export default ShoreThingKingPage; 