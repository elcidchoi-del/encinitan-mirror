import { useEffect, useRef, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';

interface MapProps {
  className?: string;
}

export function Map({ className = '' }: MapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const location = { lat: 33.0461, lng: -117.2916 }; // Encinitan coordinates
  const address = "85 Encinitas Boulevard, Encinitas, CA 92024";
  const [showPlaceholder, setShowPlaceholder] = useState(false);
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  useEffect(() => {
    if (!apiKey) {
      setShowPlaceholder(true);
      return; // Don't attempt to load map if key is missing
    }

    const initMap = async () => {
      const loader = new Loader({
        apiKey: apiKey,
        version: 'weekly',
      });

      try {
        const google = await loader.load();
        const map = new google.maps.Map(mapRef.current!, {
          center: location,
          zoom: 15,
          styles: [
            {
              featureType: 'water',
              elementType: 'geometry',
              stylers: [{ color: '#e9e9e9' }, { lightness: 17 }]
            },
            {
              featureType: 'landscape',
              elementType: 'geometry',
              stylers: [{ color: '#f5f5f5' }, { lightness: 20 }]
            },
            {
              featureType: 'road.highway',
              elementType: 'geometry.fill',
              stylers: [{ color: '#ffffff' }, { lightness: 17 }]
            },
            {
              featureType: 'road.highway',
              elementType: 'geometry.stroke',
              stylers: [{ color: '#ffffff' }, { lightness: 29 }, { weight: 0.2 }]
            },
            {
              featureType: 'road.arterial',
              elementType: 'geometry',
              stylers: [{ color: '#ffffff' }, { lightness: 18 }]
            },
            {
              featureType: 'road.local',
              elementType: 'geometry',
              stylers: [{ color: '#ffffff' }, { lightness: 16 }]
            },
            {
              featureType: 'poi',
              elementType: 'geometry',
              stylers: [{ color: '#f5f5f5' }, { lightness: 21 }]
            },
            {
              featureType: 'poi.park',
              elementType: 'geometry',
              stylers: [{ color: '#dedede' }, { lightness: 21 }]
            }
          ]
        });

        // Add marker
        new google.maps.Marker({
          position: location,
          map: map,
          title: 'The Encinitan',
          animation: google.maps.Animation.DROP
        });
      } catch (error) {
        console.error('Error loading Google Maps:', error);
        setShowPlaceholder(true); // Show placeholder if map loading fails
      }
    };

    initMap();
  }, [apiKey]); // Re-run effect if apiKey changes (though unlikely)

  const mapContainerClasses = `w-full h-[300px] sm:h-[350px] rounded-lg ${className}`;

  if (showPlaceholder) {
    return (
      <div 
        className={`${mapContainerClasses} bg-gray-200 flex flex-col items-center justify-center text-center p-4 shadow-inner`}
        role="region"
        aria-label="Map placeholder - API key needed"
      >
        <p className="text-sm text-gray-600 font-medium mb-1">Map will display here</p>
        <p className="text-xs text-gray-500">{address}</p>
        <p className="text-xs text-gray-400 mt-2">(Requires Google Maps API Key configuration)</p>
      </div>
    );
  }

  return (
    <div 
      ref={mapRef} 
      className={`${mapContainerClasses} shadow-md`}
      role="region"
      aria-label="Map showing The Encinitan location"
    />
  );
} 