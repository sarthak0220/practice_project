import {Link} from 'react-router';

export default function OurStory() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="py-16 sm:py-24 px-4 text-center max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-serif text-gray-900 mb-6">
          Our Story
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          Born from a love of craftsmanship and a belief that everyday objects should be beautiful, functional, and sustainable.
        </p>
      </section>

      {/* Story Content */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-16">
        <div className="space-y-12">
          <div>
            <h2 className="text-2xl font-serif text-gray-900 mb-4">How It Started</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              It started with a simple copper water bottle on a bedside table. We noticed how something so functional could also be so beautiful — how the morning light caught the hammered surface, how the water tasted cleaner, how the patina deepened over months of use.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We asked ourselves: why are most everyday items disposable and forgettable, when they could be lasting and meaningful? That question led us to the artisan workshops of India, where copper has been hand-hammered for generations.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif text-gray-900 mb-4">Our Artisans</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Every piece in our collection is handcrafted by skilled artisans who've inherited their craft through generations. These aren't factory workers — they're artists who understand the character of copper, who know exactly how each hammer strike shapes not just the metal, but the story of the piece.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We work directly with small workshops, ensuring fair wages and sustainable practices. When you buy from us, you're supporting real families and preserving traditional craftsmanship.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif text-gray-900 mb-4">What We Believe</h2>
            <ul className="space-y-3">
              <li className="flex gap-3 text-gray-600">
                <span className="text-copper font-bold">01.</span>
                <span>Objects should last longer than trends. Our products are designed to be used for decades, not discarded after months.</span>
              </li>
              <li className="flex gap-3 text-gray-600">
                <span className="text-copper font-bold">02.</span>
                <span>Materials matter. 99.7% pure copper — nothing else. No coatings, no linings, no shortcuts.</span>
              </li>
              <li className="flex gap-3 text-gray-600">
                <span className="text-copper font-bold">03.</span>
                <span>Beauty and function belong together. Every piece is as practical as it is stunning.</span>
              </li>
              <li className="flex gap-3 text-gray-600">
                <span className="text-copper font-bold">04.</span>
                <span>Sustainability isn't optional. Copper is infinitely recyclable — our products leave no permanent footprint.</span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-serif text-gray-900 mb-4">Where We're Going</h2>
            <p className="text-gray-600 leading-relaxed">
              We're building a brand that proves premium doesn't have to mean wasteful, and handmade doesn't have to mean inaccessible. Every new collection we release is a step toward replacing disposable culture with lasting quality — one beautifully hammered piece at a time.
            </p>
          </div>
        </div>
      </section>

      {/* Values Strip */}
      <section className="bg-gray-50 py-12 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-3xl mb-2">🇮🇳</p>
            <h3 className="font-semibold text-gray-900 mb-1">Handmade in India</h3>
            <p className="text-sm text-gray-500">Supporting traditional artisan families</p>
          </div>
          <div>
            <p className="text-3xl mb-2">🌱</p>
            <h3 className="font-semibold text-gray-900 mb-1">Sustainable</h3>
            <p className="text-sm text-gray-500">100% recyclable, zero-waste packaging</p>
          </div>
          <div>
            <p className="text-3xl mb-2">❤️</p>
            <h3 className="font-semibold text-gray-900 mb-1">Made with Love</h3>
            <p className="text-sm text-gray-500">Every piece inspected by hand before shipping</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 text-center">
        <h2 className="text-2xl sm:text-3xl font-serif text-gray-900 mb-4">
          Join the copper movement
        </h2>
        <Link
          to="/collections"
          className="inline-block bg-copper text-white px-8 py-3 rounded-lg font-medium hover:bg-copper-dark transition-colors"
        >
          Explore Collections
        </Link>
      </section>
    </div>
  );
}
