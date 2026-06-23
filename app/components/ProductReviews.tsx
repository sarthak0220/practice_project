import {useState} from 'react';

interface Review {
  id: number;
  title: string;
  body: string;
  rating: number;
  reviewer: {name: string};
  created_at: string;
  picture_urls?: string[];
}

export function ProductReviews({reviews}: {reviews: Review[]}) {
  const [showAll, setShowAll] = useState(false);

  if (!reviews || reviews.length === 0) {
    return (
      <div className="mt-8 border-t border-gray-200 pt-6">
        <h3 className="text-lg font-serif text-gray-900 mb-2">Customer Reviews</h3>
        <p className="text-sm text-gray-500">No reviews yet. Be the first to review this product.</p>
      </div>
    );
  }

  const averageRating =
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  const displayedReviews = showAll ? reviews : reviews.slice(0, 3);

  return (
    <div className="mt-8 border-t border-gray-200 pt-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-serif text-gray-900">Customer Reviews</h3>
          <div className="flex items-center gap-2 mt-1">
            <Stars rating={Math.round(averageRating)} />
            <span className="text-sm text-gray-600">
              {averageRating.toFixed(1)} out of 5 ({reviews.length} reviews)
            </span>
          </div>
        </div>
      </div>

      {/* Rating Breakdown */}
      <RatingBreakdown reviews={reviews} />

      {/* Review List */}
      <div className="mt-6 space-y-6">
        {displayedReviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>

      {/* Show More */}
      {reviews.length > 3 && (
        <button
          type="button"
          onClick={() => setShowAll(!showAll)}
          className="mt-6 w-full py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:border-copper hover:text-copper transition-colors"
        >
          {showAll ? 'Show less' : `Show all ${reviews.length} reviews`}
        </button>
      )}
    </div>
  );
}

function ReviewCard({review}: {review: Review}) {
  const date = new Date(review.created_at).toLocaleDateString('en-AU', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="border-b border-gray-100 pb-5">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-copper/10 flex items-center justify-center text-copper text-xs font-bold">
            {review.reviewer.name.charAt(0)}
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">{review.reviewer.name}</p>
            <p className="text-[11px] text-gray-400">{date}</p>
          </div>
        </div>
        <Stars rating={review.rating} />
      </div>
      {review.title && (
        <p className="text-sm font-medium text-gray-900 mb-1">{review.title}</p>
      )}
      <p className="text-sm text-gray-600 leading-relaxed">{review.body}</p>
      {review.picture_urls && review.picture_urls.length > 0 && (
        <div className="flex gap-2 mt-3">
          {review.picture_urls.map((url, idx) => (
            <div key={idx} className="w-16 h-16 rounded-lg overflow-hidden">
              <img src={url} alt="Review photo" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function RatingBreakdown({reviews}: {reviews: Review[]}) {
  const counts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
  }));
  const total = reviews.length;

  return (
    <div className="space-y-1.5">
      {counts.map(({star, count}) => (
        <div key={star} className="flex items-center gap-2 text-xs">
          <span className="w-3 text-gray-600">{star}</span>
          <span className="text-yellow-500 text-[10px]">★</span>
          <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-copper rounded-full"
              style={{width: `${total > 0 ? (count / total) * 100 : 0}%`}}
            />
          </div>
          <span className="w-6 text-right text-gray-400">{count}</span>
        </div>
      ))}
    </div>
  );
}

function Stars({rating}: {rating: number}) {
  return (
    <div className="flex">
      {Array.from({length: 5}).map((_, i) => (
        <span
          key={i}
          className={`text-sm ${i < rating ? 'text-yellow-500' : 'text-gray-200'}`}
        >
          ★
        </span>
      ))}
    </div>
  );
}
