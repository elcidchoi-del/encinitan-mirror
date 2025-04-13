import RoomDetail from '../../components/ui/RoomDetail';
import HeroBanner from '../../components/ui/HeroBanner';

const EnciKingPage: React.FC = () => {
  const features = [
    "King-sized bed with luxury linens",
    "Park-view private balcony",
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
      <HeroBanner
        title="The Enci King"
        image="/images/hero.jpeg"
      />

      <RoomDetail
        title="The Enci King"
        description="Go on and scope out the park before your afternoon stroll. The Enci King comes complete with a private balcony, comfy king bed, and a lounge chair for pure relaxation. Perfect for solo travelers or couples looking to experience the best of Encinitas in style and comfort."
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

export default EnciKingPage;
