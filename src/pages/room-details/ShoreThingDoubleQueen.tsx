import RoomDetail from '../../components/ui/RoomDetail';
import HeroBanner from '../../components/ui/HeroBanner';

const ShoreThingDoubleQueenPage: React.FC = () => {
  const features = [
    "Two queen-sized beds with luxury linens",
    "Ocean-view private balcony",
    "Spacious room layout",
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
      <HeroBanner
        title="Shore Thing Double Queen"
        image="/images/hero.jpeg"
      />

      <RoomDetail
        title="Shore Thing Double Queen"
        description="Perfect for families or friends traveling together, our Shore Thing Double Queen room offers ample space with two comfortable queen beds and breathtaking ocean views from your private balcony. Enjoy the coastal breeze and all the amenities needed for a memorable Encinitas stay."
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

export default ShoreThingDoubleQueenPage; 