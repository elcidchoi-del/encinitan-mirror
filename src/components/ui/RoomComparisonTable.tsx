import { useState } from 'react';

interface RoomTypeFeature {
  name: string;
  icon: React.ReactNode;
}

interface RoomTypeInfo {
  id: string;
  name: string;
  image: string;
  price: string;
  size: string;
  occupancy: string;
  bedType: string;
  view: string;
  kitchenette: boolean;
  balcony: boolean;
  features: string[];
  link: string;
}

interface RoomComparisonTableProps {
  roomTypes: RoomTypeInfo[];
}

const RoomComparisonTable: React.FC<RoomComparisonTableProps> = ({ roomTypes }) => {
  const [selectedRooms, setSelectedRooms] = useState<string[]>([]);
  
  const toggleRoomSelection = (roomId: string) => {
    if (selectedRooms.includes(roomId)) {
      setSelectedRooms(selectedRooms.filter(id => id !== roomId));
    } else {
      if (selectedRooms.length < 3) {
        setSelectedRooms([...selectedRooms, roomId]);
      }
    }
  };
  
  const filteredRooms = roomTypes.filter(room => selectedRooms.includes(room.id));
  
  return (
    <div className="w-full">
      {/* Room Selection */}
      <div className="mb-8">
        <h3 className="text-xl font-maison-extended mb-4 text-[#31322b]">
          Select up to 3 room types to compare:
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {roomTypes.map((room) => (
            <div 
              key={room.id}
              onClick={() => toggleRoomSelection(room.id)}
              className={`border rounded-sm cursor-pointer transition-all p-3 text-center ${
                selectedRooms.includes(room.id) 
                  ? 'border-[#678E9E] bg-[#678E9E]/10' 
                  : 'border-gray-200 hover:border-[#678E9E]/30'
              }`}
            >
              <div className="aspect-[4/3] overflow-hidden rounded-sm mb-2">
                <img 
                  src={room.image} 
                  alt={room.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="text-sm font-medium text-[#31322b]">{room.name}</h4>
              {selectedRooms.includes(room.id) && (
                <span className="inline-block mt-1 text-xs px-2 py-0.5 bg-[#678E9E] text-white rounded-full">
                  Selected
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
      
      {/* Comparison Table */}
      {filteredRooms.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-[#F6F3EF]">
                <th className="py-4 px-6 text-left text-sm font-maison-extended uppercase text-[#31322b]">Features</th>
                {filteredRooms.map((room) => (
                  <th key={room.id} className="py-4 px-6 text-center text-sm font-maison-extended uppercase text-[#31322b]">
                    {room.name}
                    <div className="mt-2">
                      <button 
                        onClick={() => toggleRoomSelection(room.id)}
                        className="text-xs text-[#963D33] hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#E6DFD9]">
                <td className="py-4 px-6 text-sm text-[#31322b] font-medium">Image</td>
                {filteredRooms.map((room) => (
                  <td key={room.id} className="py-4 px-6 text-center">
                    <div className="aspect-[4/3] overflow-hidden rounded-sm mx-auto w-48">
                      <img 
                        src={room.image} 
                        alt={room.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </td>
                ))}
              </tr>
              <tr className="border-b border-[#E6DFD9] bg-[#F6F3EF]/50">
                <td className="py-4 px-6 text-sm text-[#31322b] font-medium">Price</td>
                {filteredRooms.map((room) => (
                  <td key={room.id} className="py-4 px-6 text-center text-sm text-[#31322b]">
                    {room.price}
                  </td>
                ))}
              </tr>
              <tr className="border-b border-[#E6DFD9]">
                <td className="py-4 px-6 text-sm text-[#31322b] font-medium">Room Size</td>
                {filteredRooms.map((room) => (
                  <td key={room.id} className="py-4 px-6 text-center text-sm text-[#31322b]">
                    {room.size}
                  </td>
                ))}
              </tr>
              <tr className="border-b border-[#E6DFD9] bg-[#F6F3EF]/50">
                <td className="py-4 px-6 text-sm text-[#31322b] font-medium">Max Occupancy</td>
                {filteredRooms.map((room) => (
                  <td key={room.id} className="py-4 px-6 text-center text-sm text-[#31322b]">
                    {room.occupancy}
                  </td>
                ))}
              </tr>
              <tr className="border-b border-[#E6DFD9]">
                <td className="py-4 px-6 text-sm text-[#31322b] font-medium">Bed Type</td>
                {filteredRooms.map((room) => (
                  <td key={room.id} className="py-4 px-6 text-center text-sm text-[#31322b]">
                    {room.bedType}
                  </td>
                ))}
              </tr>
              <tr className="border-b border-[#E6DFD9] bg-[#F6F3EF]/50">
                <td className="py-4 px-6 text-sm text-[#31322b] font-medium">View</td>
                {filteredRooms.map((room) => (
                  <td key={room.id} className="py-4 px-6 text-center text-sm text-[#31322b]">
                    {room.view}
                  </td>
                ))}
              </tr>
              <tr className="border-b border-[#E6DFD9]">
                <td className="py-4 px-6 text-sm text-[#31322b] font-medium">Kitchenette</td>
                {filteredRooms.map((room) => (
                  <td key={room.id} className="py-4 px-6 text-center text-sm text-[#31322b]">
                    {room.kitchenette ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mx-auto text-[#678E9E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mx-auto text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    )}
                  </td>
                ))}
              </tr>
              <tr className="border-b border-[#E6DFD9] bg-[#F6F3EF]/50">
                <td className="py-4 px-6 text-sm text-[#31322b] font-medium">Private Balcony</td>
                {filteredRooms.map((room) => (
                  <td key={room.id} className="py-4 px-6 text-center text-sm text-[#31322b]">
                    {room.balcony ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mx-auto text-[#678E9E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mx-auto text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    )}
                  </td>
                ))}
              </tr>
              <tr className="border-b border-[#E6DFD9]">
                <td className="py-4 px-6 text-sm text-[#31322b] font-medium">Features</td>
                {filteredRooms.map((room) => (
                  <td key={room.id} className="py-4 px-6 text-center text-sm text-[#31322b]">
                    <ul className="list-disc list-inside text-left">
                      {room.features.map((feature, index) => (
                        <li key={index} className="mb-1">{feature}</li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-4 px-6"></td>
                {filteredRooms.map((room) => (
                  <td key={room.id} className="py-4 px-6 text-center">
                    <a
                      href={room.link}
                      className="inline-block bg-[#963D33] text-white px-4 py-2 font-maison-extended text-sm uppercase tracking-wide hover:bg-[#8A372F] transition-colors duration-250 w-full"
                    >
                      View Details
                    </a>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-[#F6F3EF] p-8 text-center rounded-sm">
          <p className="text-[#31322b] mb-4">Select rooms to compare</p>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-[#678E9E]/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
      )}
    </div>
  );
};

export default RoomComparisonTable; 