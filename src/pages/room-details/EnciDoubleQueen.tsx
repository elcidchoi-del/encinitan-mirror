import RoomDetail from '../../components/ui/RoomDetail';
import HeroBanner from '../../components/ui/HeroBanner';

const EnciDoubleQueenPage: React.FC = () => {
  const features = [
    "Two queen-sized beds with luxury linens",
    "Park-view private balcony",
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
        title="The Enci Double Queen"
        image="/images/hero.jpeg"
      />

      <RoomDetail
        title="The Enci Double Queen"
        description="Comfortably accommodating up to four guests, our Enci Double Queen room features two plush queen beds and a private balcony overlooking the park. Ideal for families or friends traveling together, this spacious room offers all the comfort and amenities you need for a perfect Encinitas getaway."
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

export default EnciDoubleQueenPage; 