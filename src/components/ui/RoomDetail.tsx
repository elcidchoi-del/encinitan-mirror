import { useState } from 'react';

interface RoomDetailProps {
  title: string;
  description: string;
  features: string[];
  amenities?: string[]; // Keep as optional
  image: string;
  additionalImages?: string[];
}

const hotelAmenities = [
  'Continental breakfast',
  '24-hour garage parking',
  'Pool and hot tub',
  'Fitness center',
  'Free WiFi throughout the property',
  'Ice/vending machines',
  'Two ocean view sun decks',
  'Housekeeping on request',
  '100% smoke-free property',
  'Elevator-accessible guestrooms',
  'Multilingual staff (English, Spanish)',
  'Guest laundry and laundry facility access (nominal fee)',
  'Business center with printer and fax services'
];

const RoomDetail: React.FC<RoomDetailProps> = ({
  title,
  description,
  features,
  image,
  additionalImages = [],
}) => {
  const allImages = [image, ...additionalImages].filter(Boolean);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  return (
    <div className="bg-[#F6F3EF]">
      {/* Main content section */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left column - Image Gallery */}
          <div className="mb-8 md:mb-0">
            <div className="overflow-hidden relative">
              <img
                src={allImages[currentImageIndex]}
                alt={title}
                className="w-full h-auto object-cover"
              />

              {/* Image dots navigation */}
              {allImages.length > 1 && (
                <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
                  {/* Create navigation dots without using array.map */}
                  {Array.from({ length: allImages.length }).map((_, i) => (
                    <button
                      key={allImages[i]}
                      onClick={() => setCurrentImageIndex(i)}
                      className={`w-2 h-2 rounded-full ${
                        i === currentImageIndex ? 'bg-white' : 'bg-white/60'
                      }`}
                      aria-label={`Go to image ${i + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right column - Content */}
          <div>
            <h1 className="text-2xl md:text-3xl font-maison-extended mb-6 uppercase text-[#31322b]">{title}</h1>
            <p className="text-base mb-8 leading-relaxed text-[#31322b]">{description}</p>

            <ul className="list-disc ml-6 space-y-2 text-[#31322b] mb-8">
              {features.map((feature) => (
                <li key={feature.replace(/\s+/g, '-').toLowerCase()} className="text-base">{feature}</li>
              ))}
            </ul>

            <a
              href="https://res.windsurfercrs.com/ibe/index.aspx?propertyID=17251&nono=1&lang=en-us#"
              className="inline-block bg-[#963D33] text-white px-6 py-3 font-maison-extended text-sm uppercase tracking-wide hover:bg-[#7A3229] transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book Now
            </a>
          </div>
        </div>
      </div>

      {/* Hotel Amenities section */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl font-maison-extended mb-6 text-center uppercase text-[#31322b]">Hotel Amenities</h2>
          <p className="text-center mb-10 text-[#31322b]">The Encinitan has everything you need to work, workout, or just hang out in style*:</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 max-w-4xl mx-auto mb-8">
            <ul className="list-disc pl-8 space-y-2 text-[#31322b]">
              {hotelAmenities.slice(0, Math.ceil(hotelAmenities.length / 2)).map((amenity) => (
                <li key={`hotel-amenity-${amenity.replace(/\s+/g, '-').toLowerCase()}`}>{amenity}</li>
              ))}
            </ul>
            <ul className="list-disc pl-8 space-y-2 text-[#31322b]">
              {hotelAmenities.slice(Math.ceil(hotelAmenities.length / 2)).map((amenity) => (
                <li key={`hotel-amenity-${amenity.replace(/\s+/g, '-').toLowerCase()}`}>{amenity}</li>
              ))}
            </ul>
          </div>

          <div className="text-center text-[#31322b]">
            <p className="italic">
              Pets are not allowed on hotel property. Service animals are allowed under California law.<br />
              For more information, please contact our support team.
            </p>
            <p className="mt-4 text-sm">*Included with $15/night amenity fee.</p>
          </div>
        </div>
      </div>

      {/* Accessibility Features section */}
      <div className="bg-[#F6F3EF] py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl font-maison-extended mb-10 text-center uppercase text-[#31322b]">Accessibility Features</h2>

          <div className="max-w-4xl mx-auto">
            <p className="mb-6 text-center text-[#31322b]">
              Contact us for any additional information relating to our accessibility features at the following telephone number:<br />
              760.942.7455.
            </p>

            <div className="mb-8">
              <h3 className="text-lg font-bold mb-2 text-[#31322b]">Accessible parking and loading zones:</h3>
              <ul className="list-disc pl-8 space-y-2 text-[#31322b]">
                <li>Marked accessible spaces, to include accessible van spaces for lift-equipped vehicles</li>
                <li>Covered passenger pickup/drop-off area</li>
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-bold mb-2 text-[#31322b]">Accessible exterior routes, building entrances and public spaces:</h3>
              <ul className="list-disc pl-8 space-y-2 text-[#31322b]">
                <li>Sidewalks and walkways</li>
                <li>Entrance doors that accommodate a wheelchair</li>
                <li>Swimming pool</li>
                <li>Whirlpool/spa</li>
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-bold mb-2 text-[#31322b]">Accessible interior routes:</h3>
              <ul className="list-disc pl-8 space-y-2 text-[#31322b]">
                <li>Hallways and corridors to all facilities and guest amenities</li>
                <li>There are no protruding objects in interior hallways, stairways or other pedestrian routes that impede individuals with disabilities</li>
                <li>Passenger elevator with accessible buttons and Braille characters</li>
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-bold mb-2 text-[#31322b]">Accessible public/common use restrooms:</h3>
              <ul className="list-disc pl-8 space-y-2 text-[#31322b]">
                <li>Accessible horizontal grab bar by the toilet</li>
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-bold mb-2 text-[#31322b]">Accessible signage and warning features:</h3>
              <ul className="list-disc pl-8 space-y-2 text-[#31322b]">
                <li>Properly mounted signage throughout the facility on correct walls with Braille and raised letters</li>
                <li>Audible and visual fire alarm system located in public spaces and accessible guest rooms</li>
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-bold mb-2 text-[#31322b]">Accessible hearing-impaired guestrooms:</h3>
              <ul className="list-disc pl-8 space-y-2 text-[#31322b]">
                <li>Television closed captioning</li>
                <li>Visual fire alarm system</li>
                <li>Visual smoke alarm device</li>
                <li>Visual notification device for door knocks and telephone calls</li>
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-bold mb-2 text-[#31322b]">Accessible guestrooms:</h3>
              <ul className="list-disc pl-8 space-y-2 text-[#31322b]">
                <li>Entry and interior doors in accessible guestrooms allow at least 32" of clear passage width that provide at least 18" of clear floor space on the latch side</li>
                <li>Accessible door hardware</li>
                <li>Security latch or bolt on the hall door mounted no higher than 48" above the floor</li>
                <li>Space at the foot of each bed that is at least 36" wide</li>
                <li>Guestrooms with one bed include at least a 36" wide route on each side</li>
                <li>Guestrooms with two beds next to one another include a minimum of 36" between the two beds</li>
                <li>Accessible desk height and clearance</li>
                <li>Accessible clothes closets</li>
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-bold mb-2 text-[#31322b]">Accessible guestroom bathrooms:</h3>
              <ul className="list-disc pl-8 space-y-2 text-[#31322b]">
                <li>Bathroom doors allow at least 32" of clear passage width and accessible approach clearance</li>
                <li>Accessible door hardware and faucet controls</li>
                <li>Clear floor space in accessible guestroom bathroom such that wheelchairs can turn</li>
                <li>Accessible toilet (height of 17" to 19" above floor) and accessible grab bars</li>
                <li>Accessible wash basin no more than 34" high with at least 29" high clearance under the front edge with accessible knee clearance. Plumbing is insulated and/or installed to avoid contact.</li>
                <li>Accessible towel racks and lowered vanity mirror</li>
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-bold mb-2 text-[#31322b]">Accessible guestroom roll-in shower:</h3>
              <ul className="list-disc pl-8 space-y-2 text-[#31322b]">
                <li>Securely fastened folding seat positioned at 17" to 19" above the floor</li>
                <li>Horizontal grab bars on the wall alongside the shower seat and on the wall opposite the seat</li>
                <li>Roll-in shower is free of doors that would impede wheelchair transfer onto the seat</li>
                <li>Roll-in shower is free of curbs or lips at the entrance</li>
                <li>Water controls are positioned on the wall such that they are operable from the shower seat or wheelchair</li>
                <li>Roll-in shower has an adjustable height shower wand with at least a 60" long hose</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* More Rooms Link */}
      <div className="bg-white py-12">
        <div className="container mx-auto px-6 text-center">
          <a
            href="/rooms-suites/"
            className="inline-block bg-transparent border border-[#963D33] text-[#963D33] px-6 py-3 font-maison-extended text-sm uppercase tracking-wide hover:bg-[#963D33]/10 transition-colors"
          >
            View All Rooms
          </a>
        </div>
      </div>
    </div>
  );
};

export default RoomDetail;
