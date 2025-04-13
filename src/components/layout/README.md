# Mobile-Optimized Header Component

This directory contains layout components for the Encinitan website, including a mobile-optimized header designed to provide a seamless experience across all device sizes.

## MobileOptimizedHeader.tsx

The `MobileOptimizedHeader` component is a responsive header implementation inspired by the design of encinitan.com, with enhanced mobile optimization.

### Key Features

1. **Mobile-First Design**: Built with a mobile-first approach, ensuring optimal display on small screens while expanding gracefully to larger viewports.

2. **Consistent Navigation Pattern**:
   - Slide-out menu accessible via hamburger button on all screen sizes
   - Simplified navigation experience that remains consistent regardless of device
   - Intuitive, clean menu design with prominent navigation items

3. **Performance Optimizations**:
   - Hardware-accelerated animations with `transform` and `will-change`
   - Event listener cleanup to prevent memory leaks
   - Optimized render logic

4. **Accessibility Enhancements**:
   - Proper ARIA attributes for the mobile menu and toggle button
   - Focus management for keyboard navigation
   - Semantic HTML structure

5. **Visual Features**:
   - **Fixed blue header (bg-[#678e9e]) that stays at the top while scrolling**
   - **Perfectly centered logo for balanced design across all screen sizes**
   - Clean, consistent styling that matches the brand identity
   - Animated hamburger menu icon
   - Subtle hover effects on navigation items

### Implementation Details

The component uses React hooks to manage state:
- `isMenuOpen`: Controls the visibility of the slide-out menu
- References to DOM elements for click detection and styling

**The layout is structured using a three-column flex design:**
- Left column: Menu button visible on all screen sizes
- Center column: Centered logo regardless of screen size
- Right column: Book Now button and weather info (on larger screens)
- A spacer div ensures content isn't hidden beneath the fixed header

### Usage

Import and use the component in your layout:

```tsx
import MobileOptimizedHeader from './components/layout/MobileOptimizedHeader';

function App() {
  return (
    <div>
      <MobileOptimizedHeader />
      {/* Rest of your application */}
    </div>
  );
}
```

### Customization

The header can be customized by modifying:
- The `mainNavItems` array to update navigation links
- Color values in the TailwindCSS classes
- Spacing and sizing values for different elements 