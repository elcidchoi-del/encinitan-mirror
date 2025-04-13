import RoomDetail from '../../components/ui/RoomDetail';
import HeroBanner from '../../components/ui/HeroBanner';

const SwamisPeakSuitePage: React.FC = () => {
  const features = [
    "Luxury king-sized bed with premium linens",
    "Panoramic ocean views",
    "Oversized private balcony",
    "Separate living area",
    "Deluxe bathroom with soaking tub",
    "65-inch flat-screen TV",
    "High-speed WiFi",
    "In-room safe",
    "Executive work desk",
    "Wet bar"
  ];

  const amenities = [
    "Premium daily housekeeping",
    "Luxury bath products",
    "Plush bath robes and slippers",
    "Professional hair dryer",
    "Iron and ironing board",
    "Climate control system",
    "Priority access to pool and fitness center",
    "Evening turndown service",
    "Welcome champagne",
    "Premium coffee and tea selection"
  ];

  return (
    <div>
      <HeroBanner
        title="Swami's Peak Suite"
        image="/images/hero.jpeg"
      />

      <RoomDetail
        title="Swami's Peak Suite"
        description="Our most luxurious accommodation, the Swami's Peak Suite offers unparalleled views and premium amenities. This spacious corner suite features panoramic ocean vistas, a king bed with the finest linens, a separate living area, and an oversized balcony perfect for watching the sunset. Experience the pinnacle of coastal luxury in Encinitas."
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

export default SwamisPeakSuitePage; 