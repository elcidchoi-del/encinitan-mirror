# The Encinitan Hotel Website

A modern, responsive website for The Encinitan Hotel built with React, TypeScript, and Tailwind CSS.

## 🏨 About

The Encinitan Hotel website showcases luxury coastal accommodations with stunning ocean and park views. The site features an elegant design that reflects the hotel's sophisticated atmosphere and premium amenities.

## 🚀 Features

### Homepage Enhancements
- **Hero Section**: Immersive video background with parallax scrolling effect
- **Typography Consistency**: Updated "Catch Your Wave" heading to HeadingXL for better visual hierarchy
- **Button Styling**: 
  - "GROUP ACCOMMODATIONS" button aligned with other text elements
  - Secondary buttons (ROOMS & SUITES, GROUP ACCOMMODATIONS, NEIGHBORHOOD, VIEW GALLERY) changed from beige to red outline styling
  - Consistent red color scheme matching the "BOOK NOW" button
- **Gallery Section**: 
  - Increased "GALLERY" header size from Heading2 to Heading1
  - Body text wrapped in prose container for consistent font styling
  - Applied text-dark class for proper black color

### Contact Page Improvements
- **Color Scheme Consistency**: 
  - Changed "Send Message" button from pink to red
  - Updated all pink/primary colored elements (icons, links, input focus states) to match the red color scheme
  - Maintains visual consistency with the header's "BOOK NOW" button
- **Google Maps Integration**: 
  - Replaced Map component (which required API key) with Google Maps iframe embed
  - Uses the same embed implementation as the neighborhood page
  - Removed API key dependency for easier deployment

### Rooms Page Enhancements
- **360° Viewer Modal**: 
  - Fixed modal closing functionality with multiple exit methods:
    - X button in top-right corner (positioned at `top-4 right-1`)
    - Backdrop click to close
    - Escape key press to close
  - Added body scroll prevention when modal is open
  - Improved event handling to prevent drag events from interfering with modal closing
  - Enhanced button click handlers with proper event propagation control
  - Added `draggable={false}` to images to prevent default browser drag behavior
- **Room Filtering**: Advanced filtering system with smooth transitions
- **Room Comparison Table**: Interactive comparison of room features and amenities
- **Responsive Design**: Optimized for all device sizes

## 🛠️ Technical Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom color palette
- **Icons**: Heroicons (SVG)
- **Video**: HTML5 video with fallback images
- **Maps**: Google Maps iframe embed
- **Build Tool**: Vite
- **Deployment**: Optimized for production builds

## 🎨 Design System

### Color Palette
- **Primary Red**: `#963D33` (BOOK NOW button, primary actions)
- **Ocean Blue**: `#678E9E` (headings, secondary elements)
- **Warm Beige**: `#F6F3EF` (backgrounds, subtle elements)
- **Dark Gray**: `#31322B` (text, dark elements)
- **Light Gray**: `#E6DFD9` (section backgrounds)

### Typography
- **Primary Font**: Maison Extended (custom font family)
- **Font Weights**: Regular, Medium, Extended
- **Heading Hierarchy**: Heading1, Heading2, HeadingXL for proper visual scale

## 📱 Responsive Features

- **Mobile-First Design**: Optimized for mobile devices
- **Tablet Optimization**: Enhanced layouts for tablet screens
- **Desktop Experience**: Full-featured desktop experience with hover effects
- **Touch Interactions**: Optimized touch targets and gestures
- **Performance**: Optimized images and video for fast loading

## 🔧 Recent Updates

### UI/UX Improvements
1. **Consistent Button Styling**: All secondary buttons now use red outline styling
2. **Typography Enhancements**: Improved heading hierarchy and text consistency
3. **Color Scheme Unification**: Standardized red color usage across all pages
4. **Modal Functionality**: Fixed 360° viewer modal with multiple close options

### Technical Fixes
1. **Event Handling**: Improved drag event handling in 360° viewer
2. **Accessibility**: Enhanced keyboard navigation and screen reader support
3. **Performance**: Optimized video loading and image delivery
4. **Dependencies**: Removed Google Maps API dependency for easier deployment

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone [repository-url]

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Environment Variables
No API keys required - the site uses iframe embeds for maps and external services.

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI components
│   └── ...           # Page-specific components
├── pages/            # Main page components
├── styles/           # Global styles and Tailwind config
└── assets/           # Images, videos, and static assets
```

## 🎯 Key Components

- **RoomCard**: Individual room display with features and booking
- **Room360Viewer**: Interactive 360° room viewer with drag controls
- **RoomSlider**: Featured rooms carousel
- **RoomComparisonTable**: Interactive room comparison
- **SimplerAmbientBackground**: Animated background effects

## 🔄 Version History

### Latest Updates (Current)
- Fixed 360° viewer modal closing functionality
- Improved button positioning and styling
- Enhanced event handling for better user experience
- Standardized color scheme across all pages

### Previous Updates
- Added responsive design improvements
- Implemented room filtering system
- Enhanced typography and visual hierarchy
- Optimized performance and loading times

## 📞 Support

For technical support or questions about the website implementation, please contact the development team.

---

**The Encinitan Hotel** - Where coastal luxury meets modern comfort.
