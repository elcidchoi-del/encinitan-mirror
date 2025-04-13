import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import "./index.css";
import App from "./App.tsx";

// Create a style element to force pointer-events on all anchors and buttons
const forcePointerEventsStyle = document.createElement('style');
forcePointerEventsStyle.textContent = `
  a, button, [role="button"], .clickable, [onclick], input[type="submit"], input[type="button"] {
    pointer-events: auto !important;
    position: relative !important;
    z-index: 10000 !important;
    cursor: pointer !important;
  }
  
  /* Reset any overlays that might be blocking clicks */
  .fixed, .absolute {
    pointer-events: none !important;
  }
  
  /* But keep pointer events for content inside overlays */
  .fixed *, .absolute * {
    pointer-events: auto !important;
  }
`;
document.head.appendChild(forcePointerEventsStyle);

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Failed to find root element");
}

createRoot(rootElement).render(
  <HelmetProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </HelmetProvider>
);
