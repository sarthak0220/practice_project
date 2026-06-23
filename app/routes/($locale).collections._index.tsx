import {useState} from 'react';
import {useLoaderData, Link} from 'react-router';
import type {Route} from './+types/collections._index';
import {getPaginationVariables, Image} from '@shopify/hydrogen';
import type {CollectionFragment} from 'storefrontapi.generated';

export async function loader(args: Route.LoaderArgs) {
  const criticalData = await loadCriticalData(args);
  return {...criticalData};
}

async function loadCriticalData({context, request}: Route.LoaderArgs) {
  const paginationVariables = getPaginationVariables(request, {
    pageBy: 10,
  });

  const [{collections}] = await Promise.all([
    context.storefront.query(COLLECTIONS_QUERY, {
      variables: paginationVariables,
    }),
  ]);

  return {collections};
}

export default function Collections() {
  const {collections} = useLoaderData<typeof loader>();
  const nodes = collections.nodes || [];
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-16 pb-8 text-center px-4">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-gray-900 mb-4">
          Explore Our Collections
        </h1>
        <p className="text-gray-500 text-lg text-center">
          Handcrafted copper products that elevate every occasion.
        </p>
      </section>

      {/* Fanned Cards with animation - hidden on mobile */}
      <section className="hidden sm:block py-12 px-4 overflow-hidden">
        <div className="flex items-center justify-center relative h-[380px] sm:h-[440px] md:h-[480px]">
          {nodes.map((collection: CollectionFragment, index: number) => {
            const total = nodes.length;
            const middle = Math.floor(total / 2);
            const offset = index - middle;
            const rotation = offset * 5;
            const translateX = offset * 170;
            const translateY = Math.abs(offset) * 10;
            const scale = 1;
            const zIndex = total - Math.abs(offset);
            const delay = Math.abs(offset) * 80;

            return (
              <Link
                key={collection.id}
                to={`/collections/${collection.handle}`}
                prefetch="intent"
                className="group absolute animate-fan-out transition-all duration-300 hover:-translate-y-8 hover:scale-105 hover:shadow-2xl"
                style={{
                  '--fan-rotation': `${rotation}deg`,
                  '--fan-translateX': `${translateX}px`,
                  '--fan-translateY': `${translateY}px`,
                  '--fan-scale': `${scale}`,
                  zIndex,
                  animationDelay: `${delay}ms`,
                } as React.CSSProperties}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.zIndex = '100';
                  setHoveredTitle(collection.title);
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.zIndex = String(zIndex);
                  setHoveredTitle(null);
                }}
              >
                <div className="w-44 h-56 sm:w-52 sm:h-64 md:w-60 md:h-72 rounded-2xl overflow-hidden shadow-xl bg-gray-100 ring-0 ring-copper group-hover:ring-[3px] transition-all duration-300">
                  {collection.image ? (
                    <Image
                      alt={collection.image.altText || collection.title}
                      data={collection.image}
                      aspectRatio="3/4"
                      sizes="240px"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-copper/20 to-copper/5 flex items-center justify-center">
                      <span className="text-copper text-2xl font-serif">{collection.title}</span>
                    </div>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
        {/* Centered collection name below cards */}
        <div className="flex justify-center -mt-12 h-8">
          <span
            className={`text-lg font-serif text-gray-900 transition-opacity duration-300 ${hoveredTitle ? 'opacity-100' : 'opacity-0'}`}
          >
            {hoveredTitle || '\u00A0'}
          </span>
        </div>
      </section>

      {/* Collection Grid below */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <h2 className="text-2xl font-serif text-gray-900 mb-8 text-center">
          Browse All Collections
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {nodes.map((collection: CollectionFragment, index: number) => (
            <Link
              key={collection.id}
              to={`/collections/${collection.handle}`}
              prefetch="intent"
              className="group"
            >
              <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100 mb-3 ring-0 ring-copper group-hover:ring-[3px] transition-all duration-300">
                {collection.image && (
                  <Image
                    alt={collection.image.altText || collection.title}
                    data={collection.image}
                    aspectRatio="1/1"
                    loading={index < 4 ? 'eager' : 'lazy'}
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                )}
              </div>
              <h3 className="text-sm font-medium text-gray-900 group-hover:text-copper transition-colors text-center">
                {collection.title}
              </h3>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

const COLLECTIONS_QUERY = `#graphql
  fragment Collection on Collection {
    id
    title
    handle
    image {
      id
      url
      altText
      width
      height
    }
  }
  query StoreCollections(
    $country: CountryCode
    $endCursor: String
    $first: Int
    $language: LanguageCode
    $last: Int
    $startCursor: String
  ) @inContext(country: $country, language: $language) {
    collections(
      first: $first,
      last: $last,
      before: $startCursor,
      after: $endCursor
    ) {
      nodes {
        ...Collection
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
    }
  }
` as const;
