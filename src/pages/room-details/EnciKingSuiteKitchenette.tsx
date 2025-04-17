import { Helmet } from 'react-helmet-async';
import RoomDetail from '../../components/ui/RoomDetail';
import HeroBanner from '../../components/ui/HeroBanner';

const EnciKingSuiteKitchenettePage: React.FC = () => {
  const features = [
    "King-sized bed with luxury linens",
    "Separate living area with sofa bed",
    "Park-view private balcony",
    "Fully equipped kitchenette",
    "Two TVs (bedroom and living area)",
    "High-speed WiFi",
    "In-room safe",
    "Work desk and chair",
    "French doors between bedroom and living area"
  ];

  const amenities = [
    "Daily housekeeping",
    "Complimentary toiletries",
    "Premium bath amenities",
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
        <title>The Enci King Suite with Kitchenette | The Encinitan Hotel & Suites</title>
        <meta name="description" content="Comfortably accommodates multiple guests with two TVs, a comfy sofa bed, a kitchenette, and French doors for even more peace and quiet. This room comes complete with your very own park-view balcony." />
        <meta property="og:title" content="The Enci King Suite with Kitchenette | The Encinitan Hotel & Suites" />
        <meta property="og:description" content="Comfortably accommodates multiple guests with two TVs, a comfy sofa bed, a kitchenette, and French doors for even more peace and quiet. Perfect for extended stays and families." />
        <meta property="og:image" content="/images/rooms/05 (KS) The Enci King Suite With Kitchenette/KS_The_Enci_King_Suite_With_Kitchenette_570x329_2x_00.jpg" />
        <meta property="og:url" content="https://encinitan.com/room/the-enci-king-suite-with-kitchenette/" />
        <link rel="canonical" href="https://encinitan.com/room/the-enci-king-suite-with-kitchenette/" />
      </Helmet>

      <HeroBanner
        title="The Enci King Suite with Kitchenette"
        subtitle="Park View Suite with Full Kitchen Amenities"
        image="/images/rooms/05 (KS) The Enci King Suite With Kitchenette/KS_The_Enci_King_Suite_With_Kitchenette_570x329_2x_00.jpg"
      />

      <RoomDetail
        title="The Enci King Suite with Kitchenette"
        description="Comfortably accommodates multiple guests with two TVs, a comfy sofa bed, a kitchenette, and French doors for even more peace and quiet. This room comes complete with your very own park-view balcony — perfect for morning coffee and meditation. Ideal for families or extended stays."
        features={features}
        amenities={amenities}
        image="/images/rooms/05 (KS) The Enci King Suite With Kitchenette/KS_The_Enci_King_Suite_With_Kitchenette_570x329_2x_00.jpg"
        additionalImages={[
          "/images/rooms/05 (KS) The Enci King Suite With Kitchenette/KS_The_Enci_King_Suite_With_Kitchenette_669x457_2x_01.jpg",
          "/images/rooms/05 (KS) The Enci King Suite With Kitchenette/KS_The_Enci_King_Suite_With_Kitchenette_669x457_2x_02.jpg",
          "/images/rooms/05 (KS) The Enci King Suite With Kitchenette/KS_The_Enci_King_Suite_With_Kitchenette_669x457_2x_03.jpg",
          "/images/rooms/05 (KS) The Enci King Suite With Kitchenette/KS_The_Enci_King_Suite_With_Kitchenette_669x457_2x_04.jpg"
        ]}
      />
    </div>
  );
};

export default EnciKingSuiteKitchenettePage; 