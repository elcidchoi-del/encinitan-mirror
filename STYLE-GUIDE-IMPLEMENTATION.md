# Style Guide Implementation Guide

This document outlines the steps to fully implement The Encinitan style guide across the website.

## What's Been Done

1. **Tailwind Configuration**
   - Updated `tailwind.config.js` with style guide colors, typography, and spacing
   - Added proper font definitions and fallbacks
   - Created border radius tokens (2px and 5px)

2. **Global CSS**
   - Updated CSS variables in `src/index.css` for Shadcn UI components
   - Fixed base heading and body styles
   - Added utility classes for buttons and typography

3. **Typography Components**
   - Created `src/components/ui/Typography.tsx` with standardized components:
     - `HeadingXL`, `Heading1`, `Heading2`, `Heading3`
     - `BodyLarge`, `Body`, `FinePrint`
     - `FooterLink`, `FooterLegal`, `ButtonText`

4. **Example Pages Updated**
   - HomePage.tsx
   - EnciKing.tsx (room detail template)

5. **Automated Migration Script**
   - Created `scripts/typographyMigration.ts` for automated conversion

## How to Complete the Implementation

### 1. Install Required Dependencies for Migration Script

```bash
npm install --save-dev fs-extra glob typescript @types/fs-extra @types/glob ts-node
```

### 2. Run the Migration Script in Dry-Run Mode

```bash
mkdir -p scripts
# Copy the typographyMigration.ts script to the scripts directory
npx ts-node scripts/typographyMigration.ts
```

This will show which files would be updated without making any changes.

### 3. Update Files One by One

For each file you want to update:

```bash
npx ts-node scripts/typographyMigration.ts src/pages/AboutPage.tsx
```

Review the changes after each update to ensure correctness.

### 4. Manual Updates Required

The migration script handles most cases, but you should manually check and update:

- Complex component structures or custom layouts
- Edge cases with buttons or links that don't match standard patterns
- Components with special styling needs

### 5. Verification and Testing

After updating all files:

1. **Visual Inspection**: Check each page to ensure it matches the style guide
2. **Responsive Testing**: Verify mobile breakpoints show correct font sizes
3. **Component Testing**: Test buttons, links, and other interactive elements

## Font Files

Ensure these font files are present in the `/public/fonts/` directory:

- `MaisonNeue-Book.woff2`
- `MaisonNeueExtended-Demi.woff2`

## Color Tokens

Use these color token names (not hex values) throughout the codebase:

- `white` or `bg-white`: #FFFFFF
- `dark` or `text-dark`: #302926
- `blue` or `bg-blue`: #5F8A9F
- `red` or `bg-red`: #9E3D30
- `light-tan` or `bg-light-tan`: #F0ECE0

## Typography Usage Examples

```tsx
// Import the Typography components
import { Heading1, Heading2, Body, BodyLarge } from '../components/ui/Typography';

// Use in JSX
<Heading1 className="mb-6 text-dark">Page Title</Heading1>
<BodyLarge className="mb-4">Larger text paragraph content.</BodyLarge>
<Body className="mb-2">Regular text paragraph content.</Body>
```

## Button Usage Examples

```tsx
// Import the Button component
import Button from '../components/ui/Button';

// Primary Button (Blue with Light Tan text)
<Button variant="primary" href="/link">BUTTON TEXT</Button>

// Secondary Button (Light Tan with Blue text)
<Button variant="secondary" href="/link">BUTTON TEXT</Button>
```

## Troubleshooting

If you encounter issues with the script:

1. **Typography component import paths**: The script attempts to calculate relative paths for imports. If imports are incorrect, manually fix them.
2. **Complex JSX**: The script uses regex patterns which may not handle all complex JSX structures. Manual updates may be needed.
3. **Font loading**: If fonts don't appear, check if the font files are correctly placed in `/public/fonts/`.

## Component Gallery

Consider creating a component gallery page to showcase all typography and UI elements according to the style guide. This serves as both documentation and a visual reference.

```tsx
// Example Gallery component
import {
  HeadingXL, Heading1, Heading2, Heading3,
  BodyLarge, Body, FinePrint,
  FooterLink, FooterLegal
} from '../components/ui/Typography';
import Button from '../components/ui/Button';

const StyleGuideGallery = () => {
  return (
    <div className="container mx-auto p-8">
      <Heading1 className="mb-8">Style Guide Components</Heading1>
      
      <Heading2 className="mb-4">Typography</Heading2>
      <div className="grid gap-4 mb-8">
        <HeadingXL>Heading XL (58px)</HeadingXL>
        <Heading1>Heading 1 (48px/30px)</Heading1>
        <Heading2>Heading 2 (32px/24px)</Heading2>
        <Heading3>Heading 3 (26px)</Heading3>
        <BodyLarge>Body Large (18px)</BodyLarge>
        <Body>Body Text (16px/14px)</Body>
        <FinePrint>Fine Print (14px/12px)</FinePrint>
        <FooterLink>Footer Link (12px)</FooterLink>
        <FooterLegal>Footer Legal (10px)</FooterLegal>
      </div>
      
      <Heading2 className="mb-4">Buttons</Heading2>
      <div className="flex gap-4 mb-8">
        <Button variant="primary">Primary Button</Button>
        <Button variant="secondary">Secondary Button</Button>
      </div>
      
      <Heading2 className="mb-4">Colors</Heading2>
      <div className="grid grid-cols-5 gap-4">
        <div className="p-8 bg-white border border-gray-200 text-center">White</div>
        <div className="p-8 bg-dark text-white text-center">Dark</div>
        <div className="p-8 bg-blue text-white text-center">Blue</div>
        <div className="p-8 bg-red text-white text-center">Red</div>
        <div className="p-8 bg-light-tan text-dark text-center">Light Tan</div>
      </div>
    </div>
  );
};

export default StyleGuideGallery;
``` 