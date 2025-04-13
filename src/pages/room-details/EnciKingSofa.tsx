import RoomDetail from '../../components/ui/RoomDetail';
import HeroBanner from '../../components/ui/HeroBanner';

const EnciKingSofaPage: React.FC = () => {
  const features = [
    "King-sized bed with luxury linens",
    "Comfortable pull-out sofa",
    "Park-view private balcony",
    "Lounge area with sofa",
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
        title="The Enci King with Sofa"
        image="/images/hero.jpeg"
      />

      <RoomDetail
        title="The Enci King with Sofa"
        description="Enjoy extra lounge space in our comfortable King room featuring a plush sofa. Perfect for relaxing after a day at the beach or accommodating an extra guest with the pull-out sofa bed. This room combines the comfort of our standard king rooms with additional seating for your convenience."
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

export default EnciKingSofaPage; 