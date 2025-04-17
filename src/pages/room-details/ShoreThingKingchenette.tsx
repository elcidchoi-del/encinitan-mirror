  <HeroBanner
    title="Shore Thing King with Kitchenette"
    subtitle="Ocean View Room with Full Kitchen Amenities"
    image={roomImages[0].src}
  />

  {/* Room Summary Bar */}
  <div className="bg-[#31322b] text-white py-3">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-center justify-between">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
          <div className="flex items-center gap-2">
            <FaBed className="text-[#963D33]" />
            <span>King Bed</span>
          </div>
          <div className="flex items-center gap-2">
            <FaExpand className="text-[#963D33]" />
            <span>400 sq ft</span>
          </div>
          <div className="flex items-center gap-2">
            <MdKitchen className="text-[#963D33]" />
            <span>Kitchenette</span>
          </div>
          <div className="flex items-center gap-2">
            <MdBalcony className="text-[#963D33]" />
            <span>Ocean View</span>
          </div>
        </div>
        
        <div className="flex gap-4">
          <a
            href="https://res.windsurfercrs.com/ibe/index.aspx?propertyID=17251&nono=1&lang=en-us#"
            className="bg-[#963D33] text-white px-6 py-2 font-maison-extended text-sm uppercase tracking-wide hover:bg-[#7A3229] transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            BOOK NOW
          </a>
          <a
            href="tel:+17609427455"
            className="border border-white text-white px-6 py-2 font-maison-extended text-sm uppercase tracking-wide hover:bg-white/10 transition-colors"
          >
            CALL TO BOOK
          </a>
        </div>
      </div>
    </div>
  </div>

  {/* Room title section */}
  <div className="py-8 bg-white"> 