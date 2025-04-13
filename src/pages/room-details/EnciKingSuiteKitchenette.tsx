import RoomDetail from '../../components/ui/RoomDetail';
import HeroBanner from '../../components/ui/HeroBanner';

const EnciKingSuiteKitchenettePage: React.FC = () => {
  const features = [
    "King-sized bed with luxury linens",
    "Spacious suite layout",
    "Park-view private balcony",
    "Fully equipped kitchenette",
    "Separate living area",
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
        title="The Enci King Suite with Kitchenette"
        image="/images/enci-king-suite-kitchenette.jpeg"
      />

      <RoomDetail
        title="The Enci King Suite with Kitchenette"
        description="Experience the ultimate comfort in our spacious King Suite featuring a private kitchenette. This premium accommodation offers a comfortable king bed, separate living area, and all the conveniences of home with a well-equipped kitchenette. Perfect for extended stays or travelers seeking extra space and amenities."
        features={features}
        amenities={amenities}
        image="/images/enci-king-suite-kitchenette.jpeg"
        additionalImages={[
          "/images/gallery1.jpeg",
          "/images/good-vibes.jpeg",
          "/images/gather-together.jpeg",
        ]}
      />
    </div>
  );
};

export default EnciKingSuiteKitchenettePage; 