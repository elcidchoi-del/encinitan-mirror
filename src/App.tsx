import { Routes, Route, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import RoomsPage from './pages/RoomsPage';
import GalleryPage from './pages/GalleryPage';
import GroupAccommodationsPage from './pages/GroupAccommodationsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/Contact';
import NotFoundPage from './pages/NotFoundPage';
import TestNavPage from './pages/TestNavPage';
import Careers from './pages/Careers';
import NeighborhoodPage from './pages/NeighborhoodPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsConditionsPage from './pages/TermsConditionsPage';
import DoNotSellPage from './pages/DoNotSellPage';
import OptOutPreferencesPage from './pages/OptOutPreferencesPage';
import StyleGuideGallery from './pages/StyleGuideGallery';

// Room detail pages
import EnciKingKitchenettePage from './pages/room-details/EnciKingKitchenette';
import EnciKingPage from './pages/room-details/EnciKing';
import ShoreThingKingPage from './pages/room-details/ShoreThingKing';
import ShoreThingKingKitchenettePage from './pages/room-details/ShoreThingKingKitchenette';
import EnciKingSuiteKitchenettePage from './pages/room-details/EnciKingSuiteKitchenette';
import EnciKingSofaPage from './pages/room-details/EnciKingSofa';
import ShoreThingDoubleQueenPage from './pages/room-details/ShoreThingDoubleQueen';
import EnciDoubleQueenPage from './pages/room-details/EnciDoubleQueen';
import EnciDoubleQueenKitchenettePage from './pages/room-details/EnciDoubleQueenKitchenette';
import SwamisPeakSuitePage from './pages/room-details/SwamisPeakSuite';
import HandiEnciDoubleQueenKitchenettePage from './pages/room-details/HandiEnciDoubleQueenKitchenette';

function App() {
  return (
    <>
      <Helmet defaultTitle="The Encinitan Hotel & Suites | Boutique Hotel in Encinitas, CA">
        <meta name="description" content="Experience unmatched hospitality and jaw-dropping views at The Encinitan Hotel & Suites. Your perfect California coastal getaway in Encinitas." />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="The Encinitan Hotel & Suites | Boutique Hotel in Encinitas, CA" />
        <meta property="og:description" content="Experience unmatched hospitality and jaw-dropping views at The Encinitan Hotel & Suites. Your perfect California coastal getaway in Encinitas." />
        <meta property="og:image" content="/images/hero.jpeg" />
        <meta property="og:url" content="https://encinitan.com" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="The Encinitan Hotel & Suites | Boutique Hotel in Encinitas, CA" />
        <meta name="twitter:description" content="Experience unmatched hospitality and jaw-dropping views at The Encinitan Hotel & Suites. Your perfect California coastal getaway in Encinitas." />
        <meta name="twitter:image" content="/images/hero.jpeg" />
        <link rel="canonical" href="https://encinitan.com" />
      </Helmet>

      <Routes>
        <Route path="/" element={<Layout><HomePage /></Layout>} />

        {/* Rooms page routes with and without trailing slash - Using RoomsPage component */}
        <Route path="/rooms-suites" element={<Layout><RoomsPage /></Layout>} />
        <Route path="/rooms-suites/" element={<Layout><RoomsPage /></Layout>} />

        <Route path="/gallery" element={<Layout><GalleryPage /></Layout>} />
        <Route path="/gallery/" element={<Layout><GalleryPage /></Layout>} />

        <Route path="/group-accommodations" element={<Layout><GroupAccommodationsPage /></Layout>} />
        <Route path="/group-accommodations/" element={<Layout><GroupAccommodationsPage /></Layout>} />

        {/* Neighborhood page routes */}
        <Route path="/neighborhood" element={<Layout><NeighborhoodPage /></Layout>} />
        <Route path="/neighborhood/" element={<Layout><NeighborhoodPage /></Layout>} />

        {/* About page routes */}
        <Route path="/about" element={<Layout><AboutPage /></Layout>} />
        <Route path="/about/" element={<Layout><AboutPage /></Layout>} />
        <Route path="/about-us" element={<Navigate to="/about/" replace />} />
        <Route path="/about-us/" element={<Navigate to="/about/" replace />} />

        {/* Contact page routes */}
        <Route path="/contact" element={<Layout><ContactPage /></Layout>} />
        <Route path="/contact/" element={<Layout><ContactPage /></Layout>} />

        {/* Legal pages routes */}
        <Route path="/privacy-policy" element={<Layout><PrivacyPolicyPage /></Layout>} />
        <Route path="/privacy-policy/" element={<Layout><PrivacyPolicyPage /></Layout>} />
        <Route path="/terms" element={<Layout><TermsConditionsPage /></Layout>} />
        <Route path="/terms/" element={<Layout><TermsConditionsPage /></Layout>} />
        <Route path="/do-not-sell" element={<Layout><DoNotSellPage /></Layout>} />
        <Route path="/do-not-sell/" element={<Layout><DoNotSellPage /></Layout>} />
        <Route path="/opt-out-preferences" element={<Layout><OptOutPreferencesPage /></Layout>} />
        <Route path="/opt-out-preferences/" element={<Layout><OptOutPreferencesPage /></Layout>} />

        {/* Test Navigation Route */}
        <Route path="/test-nav" element={<TestNavPage />} />
        <Route path="/test-nav/" element={<TestNavPage />} />

        {/* Room detail routes - original paths (without trailing slash) */}
        <Route path="/room/enci-king-kitchenette" element={<Navigate to="/room/the-enci-king-with-kitchenette/" replace />} />
        <Route path="/room/enci-king" element={<Navigate to="/room/the-enci-king/" replace />} />
        <Route path="/room/shore-thing-king" element={<Navigate to="/room/shore-thing-king/" replace />} />
        <Route path="/room/shore-thing-king-kitchenette" element={<Navigate to="/room/shore-thing-king-with-kitchenette/" replace />} />
        <Route path="/room/enci-king-suite-kitchenette" element={<Navigate to="/room/the-enci-king-suite-with-kitchenette/" replace />} />
        <Route path="/room/enci-king-sofa" element={<Navigate to="/room/the-enci-king-with-sofa/" replace />} />
        <Route path="/room/shore-thing-double-queen" element={<Navigate to="/room/shore-thing-double-queen/" replace />} />
        <Route path="/room/enci-double-queen" element={<Navigate to="/room/the-enci-double-queen/" replace />} />
        <Route path="/room/enci-double-queen-kitchenette" element={<Navigate to="/room/the-enci-double-queen-suite-with-kitchenette/" replace />} />
        <Route path="/room/swamis-peak-suite" element={<Navigate to="/room/swamis-peak-suite/" replace />} />
        <Route path="/room/handi-enci-double-queen-kitchenette" element={<Navigate to="/room/the-handi-enci-double-queen-suite-with-kitchenette/" replace />} />

        {/* Original site URLs with trailing slashes */}
        <Route path="/room/the-enci-king-with-kitchenette/" element={<Layout><EnciKingKitchenettePage /></Layout>} />
        <Route path="/room/the-enci-king/" element={<Layout><EnciKingPage /></Layout>} />
        <Route path="/room/shore-thing-king-with-kitchenette/" element={<Layout><ShoreThingKingKitchenettePage /></Layout>} />
        <Route path="/room/shore-thing-king/" element={<Layout><ShoreThingKingPage /></Layout>} />
        <Route path="/room/the-enci-king-suite-with-kitchenette/" element={<Layout><EnciKingSuiteKitchenettePage /></Layout>} />
        <Route path="/room/the-enci-king-with-sofa/" element={<Layout><EnciKingSofaPage /></Layout>} />
        <Route path="/room/shore-thing-double-queen/" element={<Layout><ShoreThingDoubleQueenPage /></Layout>} />
        <Route path="/room/the-enci-double-queen/" element={<Layout><EnciDoubleQueenPage /></Layout>} />
        <Route path="/room/the-enci-double-queen-suite-with-kitchenette/" element={<Layout><EnciDoubleQueenKitchenettePage /></Layout>} />
        <Route path="/room/swamis-peak-suite/" element={<Layout><SwamisPeakSuitePage /></Layout>} />
        <Route path="/room/the-handi-enci-double-queen-suite-with-kitchenette/" element={<Layout><HandiEnciDoubleQueenKitchenettePage /></Layout>} />

        {/* Same routes without trailing slashes */}
        <Route path="/room/the-enci-king-with-kitchenette" element={<Layout><EnciKingKitchenettePage /></Layout>} />
        <Route path="/room/the-enci-king" element={<Layout><EnciKingPage /></Layout>} />
        <Route path="/room/shore-thing-king-with-kitchenette" element={<Layout><ShoreThingKingKitchenettePage /></Layout>} />
        <Route path="/room/shore-thing-king" element={<Layout><ShoreThingKingPage /></Layout>} />
        <Route path="/room/the-enci-king-suite-with-kitchenette" element={<Layout><EnciKingSuiteKitchenettePage /></Layout>} />
        <Route path="/room/the-enci-king-with-sofa" element={<Layout><EnciKingSofaPage /></Layout>} />
        <Route path="/room/shore-thing-double-queen" element={<Layout><ShoreThingDoubleQueenPage /></Layout>} />
        <Route path="/room/the-enci-double-queen" element={<Layout><EnciDoubleQueenPage /></Layout>} />
        <Route path="/room/the-enci-double-queen-suite-with-kitchenette" element={<Layout><EnciDoubleQueenKitchenettePage /></Layout>} />
        <Route path="/room/swamis-peak-suite" element={<Layout><SwamisPeakSuitePage /></Layout>} />
        <Route path="/room/the-handi-enci-double-queen-suite-with-kitchenette" element={<Layout><HandiEnciDoubleQueenKitchenettePage /></Layout>} />

        {/* Careers routes */}
        <Route path="/careers" element={<Layout><Careers /></Layout>} />
        <Route path="/careers/" element={<Layout><Careers /></Layout>} />

        {/* Style Guide route */}
        <Route path="/style-guide" element={<Layout><StyleGuideGallery /></Layout>} />
        <Route path="/style-guide/" element={<Layout><StyleGuideGallery /></Layout>} />

        {/* 404 route */}
        <Route path="*" element={<Layout><NotFoundPage /></Layout>} />
      </Routes>
    </>
  );
}

export default App;
