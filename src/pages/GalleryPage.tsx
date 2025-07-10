import { useState } from 'react';
import HeroBanner from '../components/ui/HeroBanner';
import { Heading1, BodyLarge } from '../components/ui/Typography';

const galleryImages = [
  {
    id: 1,
    src: '/images/gallery/gallery1.jpeg',
    alt: 'Aerial view of The Encinitan',
    width: 'col-span-2',
    height: 'h-[450px]',
  },
  {
    id: 2,
    src: '/images/gallery/gallery2.jpeg',
    alt: 'The Encinitan entrance',
    width: 'col-span-1',
    height: 'h-[300px]',
  },
  {
    id: 3,
    src: '/images/gallery/gallery3.jpeg',
    alt: 'Hotel exterior at sunset',
    width: 'col-span-1',
    height: 'h-[300px]',
  },
  {
    id: 4,
    src: '/images/gallery/gallery4.jpeg',
    alt: 'Hotel Pool',
    width: 'col-span-1',
    height: 'h-[400px]',
  },
  {
    id: 5,
    src: '/images/gallery/gallery5.jpeg',
    alt: 'Pool with lounge chairs',
    width: 'col-span-1',
    height: 'h-[400px]',
  },
  {
    id: 6,
    src: '/images/gallery/gallery6.jpeg',
    alt: 'Fitness center',
    width: 'col-span-1',
    height: 'h-[350px]',
  },
  {
    id: 7,
    src: '/images/gallery/gallery7.jpeg',
    alt: 'Meeting space',
    width: 'col-span-1',
    height: 'h-[350px]',
  },
  {
    id: 8,
    src: '/images/gallery/gallery8.jpeg',
    alt: 'Sunset view from hotel',
    width: 'col-span-2',
    height: 'h-[400px]',
  },
  {
    id: 9,
    src: '/images/gallery/gallery9.jpeg',
    alt: 'Balcony view',
    width: 'col-span-1',
    height: 'h-[300px]',
  },
  {
    id: 10,
    src: '/images/gallery/gallery10.jpeg',
    alt: 'Hotel suite',
    width: 'col-span-1',
    height: 'h-[300px]',
  },
  {
    id: 11,
    src: '/images/aerial-view.jpeg',
    alt: 'Aerial view of The Encinitan and surroundings',
    width: 'col-span-1',
    height: 'h-[300px]',
  },
  {
    id: 12,
    src: '/images/hero.jpeg',
    alt: 'Hotel room interior',
    width: 'col-span-1',
    height: 'h-[300px]',
  },
];

const GalleryPage: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const openLightbox = (id: number) => {
    setSelectedImage(id);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  const getNextImage = () => {
    if (selectedImage === null) return;
    const currentIndex = galleryImages.findIndex(img => img.id === selectedImage);
    const nextIndex = (currentIndex + 1) % galleryImages.length;
    setSelectedImage(galleryImages[nextIndex].id);
  };

  const getPrevImage = () => {
    if (selectedImage === null) return;
    const currentIndex = galleryImages.findIndex(img => img.id === selectedImage);
    const prevIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    setSelectedImage(galleryImages[prevIndex].id);
  };

  const selectedImageData = selectedImage
    ? galleryImages.find(img => img.id === selectedImage)
    : null;

  return (
    <div>
      <HeroBanner
        title="Gallery"
        subtitle="Instagrammable? More like unbelievable! Before you check in, check out the gorgeous views and great vibes at The Encinitan."
        image="/images/gallery/gallery-hero.jpeg"
      />

      {/* Gallery Header Section */}
      <div className="py-12 md:py-16 bg-light-tan">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-4xl mx-auto">
            <Heading1 className="mb-6 text-blue">
              GALLERY
            </Heading1>
            <div className="prose prose-lg max-w-none text-dark">
              <BodyLarge>
                Instagrammable? More like unbelievable! Before you check in, check out the gorgeous views and great vibes at The Encinitan.
              </BodyLarge>
            </div>
          </div>
        </div>
      </div>

      <div className="py-12 lg:py-20 bg-encinitan-cream">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {galleryImages.map((image) => (
              <div
                key={image.id}
                className={`${image.width} overflow-hidden cursor-pointer`}
                onClick={() => openLightbox(image.id)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className={`w-full ${image.height} object-cover transform transition-transform duration-500 hover:scale-105`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <div className="max-w-5xl max-h-[90vh] relative">
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white text-4xl hover:text-gray-300 z-10"
            >
              &times;
            </button>

            <button
              onClick={getPrevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white text-4xl hover:text-gray-300 z-10"
            >
              &#8249;
            </button>

            <img
              src={selectedImageData?.src}
              alt={selectedImageData?.alt}
              className="max-h-[85vh] max-w-full object-contain"
            />

            <button
              onClick={getNextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white text-4xl hover:text-gray-300 z-10"
            >
              &#8250;
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;
