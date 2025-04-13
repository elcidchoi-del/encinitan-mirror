import RoomDetail from '../../components/ui/RoomDetail';
import HeroBanner from '../../components/ui/HeroBanner';

const EnciDoubleQueenKitchenettePage: React.FC = () => {
  const features = [
    "Two queen-sized beds with luxury linens",
    "Park-view private balcony",
    "Fully equipped kitchenette",
    "Spacious suite layout",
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
      <HeroBanner
        title="The Enci Double Queen Suite with Kitchenette"
        image="/images/hero.jpeg"
      />

      <RoomDetail
        title="The Enci Double Queen Suite with Kitchenette"
        description="Our spacious Double Queen Suite with Kitchenette is perfect for families or extended stays. Featuring two comfortable queen beds and a fully equipped kitchenette, this suite offers the ideal balance of hotel luxury and home convenience. Prepare simple meals and enjoy park views from your private balcony."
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

export default EnciDoubleQueenKitchenettePage; 