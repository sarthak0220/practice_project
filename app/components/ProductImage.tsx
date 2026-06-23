import {useState} from 'react';
import type {ProductVariantFragment} from 'storefrontapi.generated';
import {Image} from '@shopify/hydrogen';

export function ProductImage({
  image,
  images,
}: {
  image: ProductVariantFragment['image'];
  images?: Array<{id?: string | null; url: string; altText?: string | null; width?: number; height?: number}>;
}) {
  const allImages = images && images.length > 0 ? images : image ? [image] : [];
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!allImages.length) {
    return <div className="aspect-square bg-gray-100 rounded-2xl" />;
  }

  const displayImage = allImages[currentIndex];

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % allImages.length);
  };

  const goPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  return (
    <div className="bg-gray-50 rounded-2xl p-4 sm:p-6">
      <div className="relative group rounded-2xl overflow-hidden">
        {displayImage && (
          <Image
            alt={displayImage.altText || 'Product Image'}
            aspectRatio="1/1"
            data={displayImage}
            key={displayImage.id || displayImage.url}
            sizes="(min-width: 45em) 50vw, 100vw"
            className="w-full h-full object-cover rounded-2xl"
          />
        )}
        {allImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
              aria-label="Previous image"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
              </svg>
            </button>
            <button
              type="button"
              onClick={goNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
              aria-label="Next image"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </>
        )}
      </div>
      {allImages.length > 1 && (
        <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
          {allImages.map((img, idx) => (
            <button
              key={img.id || idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={`flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                currentIndex === idx
                  ? 'border-copper'
                  : 'border-transparent hover:border-gray-300'
              }`}
            >
              <Image
                alt={img.altText || `Product image ${idx + 1}`}
                data={img}
                aspectRatio="1/1"
                sizes="80px"
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
