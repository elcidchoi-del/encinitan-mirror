import RoomDetail from '../../components/ui/RoomDetail';
import HeroBanner from '../../components/ui/HeroBanner';

const HandiEnciDoubleQueenKitchenettePage: React.FC = () => {
  const features = [
    "Two queen-sized beds with luxury linens",
    "ADA-compliant bathroom with roll-in shower",
    "Wider doorways and accessible layout",
    "Fully equipped accessible kitchenette",
    "Lower closet rods and peepholes",
    "Visual alarm and notification devices",
    "55-inch flat-screen TV with closed captioning",
    "High-speed WiFi",
    "Accessible work desk and chair",
  ];

  const amenities = [
    "Daily housekeeping",
    "Complimentary toiletries",
    "Accessible bath fixtures",
    "Support bars in bathroom",
    "Hair dryer",
    "Iron and ironing board",
    "Air conditioning with accessible controls",
    "Accessible path to pool and fitness center",
    "Small refrigerator at accessible height",
    "Microwave with accessible controls",
    "Coffee maker",
    "Basic cookware and utensils"
  ];

  return (
    <div>
      <HeroBanner
        title="The Handi Enci Double Queen Suite with Kitchenette"
        image="/images/hero.jpeg"
      />

      <RoomDetail
        title="The Handi Enci Double Queen Suite with Kitchenette"
        description="Our fully accessible Double Queen Suite features two comfortable queen beds and a kitchenette designed to accommodate guests with mobility considerations. This thoughtfully designed room includes wider doorways, an accessible bathroom with roll-in shower, and accessible kitchen facilities to ensure a comfortable and convenient stay for all our guests."
        features={features}
        amenities={amenities}
        image="/images/hero.jpeg"
        additionalImages={[
          "/images/gallery1.jpeg",
          "/images/good-vibes.jpeg",
          "/images/gather-together.jpeg",
        ]}
      />
    </div>
  );
};

export default HandiEnciDoubleQueenKitchenettePage; 