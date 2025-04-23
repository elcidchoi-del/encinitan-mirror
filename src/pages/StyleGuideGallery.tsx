import { Helmet } from 'react-helmet-async';
import {
  HeadingXL, Heading1, Heading2, Heading3,
  BodyLarge, Body, FinePrint,
  FooterLink, FooterLegal, ButtonText
} from '../components/ui/Typography';
import Button from '../components/ui/Button';

const StyleGuideGallery: React.FC = () => {
  return (
    <div className="bg-white py-16">
      <Helmet>
        <title>Style Guide | The Encinitan Hotel & Suites</title>
        <meta name="description" content="Style guide and component gallery for The Encinitan Hotel & Suites website." />
      </Helmet>

      <div className="container mx-auto px-4 md:px-6">
        <Heading1 className="mb-8 text-dark text-center">The Encinitan Style Guide</Heading1>
        <Body className="mb-12 max-w-2xl mx-auto text-center">
          This page showcases the design system components, typography, colors, and UI elements
          as defined in The Encinitan brand style guide.
        </Body>

        <div className="mb-16">
          <Heading2 className="mb-8 text-blue border-b border-light-tan pb-2">Typography</Heading2>
          
          <div className="grid gap-8 mb-8">
            <div className="p-6 bg-light-tan/30 rounded-md">
              <div className="mb-2 text-dark/60 text-sm">Heading Extra Large (HXL)</div>
              <HeadingXL>THE ULTIMATE BEACH GETAWAY</HeadingXL>
              <div className="mt-2 text-dark/60 text-xs">
                Maison Neue Extended Demi, 58px, Line Height: 68px, Letter Spacing: 0%, UPPERCASE
              </div>
            </div>

            <div className="p-6 bg-light-tan/30 rounded-md">
              <div className="mb-2 text-dark/60 text-sm">Heading 1 (H1)</div>
              <Heading1>THE ENCINITAN EXPERIENCE</Heading1>
              <div className="mt-2 text-dark/60 text-xs">
                Maison Neue Extended Demi, 48px (desktop), 30px (mobile), Line Height: 48px/35px, Letter Spacing: 0%, UPPERCASE
              </div>
            </div>

            <div className="p-6 bg-light-tan/30 rounded-md">
              <div className="mb-2 text-dark/60 text-sm">Heading 2 (H2)</div>
              <Heading2>ROOMS & AMENITIES</Heading2>
              <div className="mt-2 text-dark/60 text-xs">
                Maison Neue Extended Demi, 32px (desktop), 24px (mobile), Line Height: 32px/30px, Letter Spacing: 0%, UPPERCASE
              </div>
            </div>

            <div className="p-6 bg-light-tan/30 rounded-md">
              <div className="mb-2 text-dark/60 text-sm">Heading 3 (H3)</div>
              <Heading3>LOCAL ATTRACTIONS</Heading3>
              <div className="mt-2 text-dark/60 text-xs">
                Maison Neue Extended Demi, 26px, Line Height: 26px, Letter Spacing: -2%, UPPERCASE
              </div>
            </div>

            <div className="p-6 bg-light-tan/30 rounded-md">
              <div className="mb-2 text-dark/60 text-sm">Body Large</div>
              <BodyLarge>
                From unmatched hospitality to jaw-dropping views of Moonlight Beach, The Encinitan makes your California
                dream a reality. Whether you want to Hang 10, relax, or live like a local, you'll always feel at home when
                you crash with us.
              </BodyLarge>
              <div className="mt-2 text-dark/60 text-xs">
                Maison Neue Book, 18px, Line Height: 24px, Letter Spacing: 0%
              </div>
            </div>

            <div className="p-6 bg-light-tan/30 rounded-md">
              <div className="mb-2 text-dark/60 text-sm">Body</div>
              <Body>
                Go on and scope out the park before your afternoon stroll. The Enci King comes complete with 
                a private balcony, comfy king bed, and a lounge chair for pure relaxation. Our thoughtfully designed
                rooms blend comfort with a touch of coastal elegance.
              </Body>
              <div className="mt-2 text-dark/60 text-xs">
                Maison Neue Book, 16px (desktop), 14px (mobile), Line Height: 24px/19px, Letter Spacing: 0%
              </div>
            </div>

            <div className="p-6 bg-light-tan/30 rounded-md">
              <div className="mb-2 text-dark/60 text-sm">Fine Print</div>
              <FinePrint>
                Rates are subject to availability and may change without notice. Blackout dates and other restrictions may apply.
                Please review our terms and conditions for complete details regarding cancellation policies and other important information.
              </FinePrint>
              <div className="mt-2 text-dark/60 text-xs">
                Maison Neue Book, 14px (desktop), 12px (mobile), Line Height: 17px/auto, Letter Spacing: 0%
              </div>
            </div>

            <div className="p-6 bg-dark rounded-md">
              <div className="mb-2 text-light-tan/60 text-sm">Footer Links</div>
              <div className="flex flex-wrap gap-6">
                <FooterLink>ABOUT</FooterLink>
                <FooterLink>CONTACT</FooterLink>
                <FooterLink>CAREERS</FooterLink>
                <FooterLink>PRIVACY POLICY</FooterLink>
                <FooterLink>TERMS & CONDITIONS</FooterLink>
              </div>
              <div className="mt-2 text-light-tan/60 text-xs">
                Maison Neue Extended Demi, 12px, Line Height: 12px, Letter Spacing: 10%, UPPERCASE
              </div>
            </div>

            <div className="p-6 bg-dark rounded-md">
              <div className="mb-2 text-light-tan/60 text-sm">Footer Legal</div>
              <FooterLegal>
                © {new Date().getFullYear()} The Encinitan Hotel & Suites. All rights reserved.
              </FooterLegal>
              <div className="mt-2 text-light-tan/60 text-xs">
                Maison Neue Book, 10px, Line Height: 11px, Letter Spacing: 0%
              </div>
            </div>

            <div className="p-6 bg-light-tan/30 rounded-md">
              <div className="mb-2 text-dark/60 text-sm">Button Text</div>
              <ButtonText>BOOK NOW</ButtonText>
              <div className="mt-2 text-dark/60 text-xs">
                Maison Neue Extended Demi, 14px, Letter Spacing: 10%, UPPERCASE
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <Heading2 className="mb-8 text-blue border-b border-light-tan pb-2">Buttons</Heading2>
          
          <div className="grid gap-8 mb-8">
            <div className="p-6 bg-light-tan/30 rounded-md">
              <div className="mb-2 text-dark/60 text-sm">Primary Button</div>
              <div className="flex gap-4 flex-wrap">
                <Button variant="primary">BOOK NOW</Button>
                <Button variant="primary" disabled>DISABLED</Button>
              </div>
              <div className="mt-4 text-dark/60 text-xs">
                Background: #5F8A9F (blue)<br />
                Text: #F0ECE0 (light-tan)<br />
                Hover: Background #9E3D30 (red), Text #F0ECE0 (light-tan)<br />
                Border Radius: 2px
              </div>
            </div>

            <div className="p-6 bg-light-tan/30 rounded-md">
              <div className="mb-2 text-dark/60 text-sm">Secondary Button</div>
              <div className="flex gap-4 flex-wrap">
                <Button variant="secondary">VIEW DETAILS</Button>
                <Button variant="secondary" disabled>DISABLED</Button>
              </div>
              <div className="mt-4 text-dark/60 text-xs">
                Background: #F0ECE0 (light-tan)<br />
                Text: #5F8A9F (blue)<br />
                Hover: Background #302926 (dark), Text #F0ECE0 (light-tan)<br />
                Border Radius: 2px
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <Heading2 className="mb-8 text-blue border-b border-light-tan pb-2">Color Palette</Heading2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
            <div className="rounded-md overflow-hidden shadow-sm">
              <div className="p-12 bg-white"></div>
              <div className="p-4 bg-light-tan">
                <div className="font-bold">White</div>
                <div className="text-xs">#FFFFFF</div>
                <div className="text-xs mt-1">Background, text</div>
              </div>
            </div>

            <div className="rounded-md overflow-hidden shadow-sm">
              <div className="p-12 bg-dark"></div>
              <div className="p-4 bg-light-tan">
                <div className="font-bold">Dark</div>
                <div className="text-xs">#302926</div>
                <div className="text-xs mt-1">Headings, text, accents</div>
              </div>
            </div>

            <div className="rounded-md overflow-hidden shadow-sm">
              <div className="p-12 bg-blue"></div>
              <div className="p-4 bg-light-tan">
                <div className="font-bold">Blue</div>
                <div className="text-xs">#5F8A9F</div>
                <div className="text-xs mt-1">Accents, links, icons</div>
              </div>
            </div>

            <div className="rounded-md overflow-hidden shadow-sm">
              <div className="p-12 bg-red"></div>
              <div className="p-4 bg-light-tan">
                <div className="font-bold">Red</div>
                <div className="text-xs">#9E3D30</div>
                <div className="text-xs mt-1">Buttons, links (hover)</div>
              </div>
            </div>

            <div className="rounded-md overflow-hidden shadow-sm">
              <div className="p-12 bg-light-tan"></div>
              <div className="p-4 bg-dark text-white">
                <div className="font-bold">Light Tan</div>
                <div className="text-xs">#F0ECE0</div>
                <div className="text-xs mt-1">Backgrounds, highlights, text</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <Heading2 className="mb-8 text-blue border-b border-light-tan pb-2">Borders & Radius</Heading2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
            <div className="p-6 bg-light-tan/30 rounded-md">
              <div className="mb-2 text-dark/60 text-sm">Border Radius: 2px</div>
              <div className="h-24 w-full bg-blue rounded-sm"></div>
              <div className="mt-2 text-dark/60 text-xs">
                Used for buttons and smaller UI elements
              </div>
            </div>

            <div className="p-6 bg-light-tan/30 rounded-md">
              <div className="mb-2 text-dark/60 text-sm">Border Radius: 5px</div>
              <div className="h-24 w-full bg-blue rounded-md"></div>
              <div className="mt-2 text-dark/60 text-xs">
                Used for cards, panels, and larger containers
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StyleGuideGallery; 