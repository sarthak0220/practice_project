export function CustomerReviews({reviews}: {reviews?: any[]}) {
  const rotations = ['-rotate-6', '-rotate-2', 'rotate-0', 'rotate-2', 'rotate-6'];

  // Use real reviews if available, otherwise show nothing
  const displayReviews = reviews && reviews.length > 0
    ? reviews.slice(0, 5).map((r: any, idx: number) => ({
        quote: r.body || r.title || '',
        name: r.reviewer?.name || 'Anonymous',
        rating: r.rating || 5,
        image: r.picture_urls?.[0] || '/bestsellers/image' + ((idx % 4) + 1) + '.png',
        rotation: rotations[idx % rotations.length],
        featured: idx === 2,
      }))
    : null;

  if (!displayReviews) return null;
  return (
    <section className="bg-gray-50 py-16 sm:py-20 px-4 overflow-hidden">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="flex justify-center mb-4">
          <span className="text-copper text-3xl">✦✦</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4">
          Trusted by home chefs and artisans worldwide. Hear our reviews.
        </h2>
        <p className="text-gray-600">
          Crafted copper products that elevate every occasion.
        </p>
      </div>

      {/* Review Cards - scattered layout */}
      <div className="relative max-w-6xl mx-auto">
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {displayReviews.map((review, idx) => (
            <ReviewCard
              key={idx}
              quote={review.quote}
              name={review.name}
              rating={review.rating}
              image={review.image}
              rotation={review.rotation}
              featured={review.featured}
            />
          ))}
        </div>
      </div>

      {/* Sub heading */}
      <div className="text-center mt-14">
        <h3 className="text-xl sm:text-2xl font-serif text-gray-900 mb-2">
          Our Copper Collection
        </h3>
        <p className="text-gray-600 text-sm">
          Explore the passion behind our craftsmanship.
        </p>
      </div>
    </section>
  );
}

function ReviewCard({
  quote,
  name,
  rating,
  image,
  rotation,
  featured,
}: {
  quote: string;
  name: string;
  rating: number;
  image: string;
  rotation: string;
  featured?: boolean;
}) {
  return (
    <div
      className={`${rotation} ${featured ? 'w-52 sm:w-60' : 'w-44 sm:w-48'} bg-white rounded-2xl shadow-md p-3 transition-transform hover:rotate-0 hover:scale-105 duration-300`}
    >
      {/* Product Image */}
      <div className="rounded-xl overflow-hidden bg-gray-100 aspect-square mb-3">
        <img
          src={image}
          alt="Copper product"
          className="w-full h-full object-cover"
        />
      </div>
      {/* Review */}
      <p className="text-[11px] sm:text-xs text-gray-800 italic leading-relaxed mb-2">
        "{quote}"
      </p>
      {/* Author + Stars */}
      <div className="flex items-center justify-between">
        <span className="text-[10px] sm:text-xs font-medium text-gray-700">
          {name}
        </span>
        <div className="flex">
          {Array.from({length: 5}).map((_, i) => (
            <span
              key={i}
              className={`text-xs ${i < rating ? 'text-yellow-500' : 'text-gray-300'}`}
            >
              ★
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
