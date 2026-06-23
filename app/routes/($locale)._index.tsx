import {Await, useLoaderData, Link} from 'react-router';
import type {Route} from './+types/_index';
import {Suspense} from 'react';
import {Image, Money} from '@shopify/hydrogen';
import type {
  FeaturedCollectionFragment,
  RecommendedProductsQuery,
} from 'storefrontapi.generated';
import {ProductItem} from '~/components/ProductItem';
import {HeroSection} from '~/components/HeroSection';
import {TrustBadges} from '~/components/TrustBadges';
import {CustomerReviews} from '~/components/CustomerReviews';
import {SupportingArtisans} from '~/components/SupportingArtisans';
import {useVariantUrl} from '~/lib/variants';

export const meta: Route.MetaFunction = () => {
  return [{title: 'Copper | Home'}];
};

export async function loader(args: Route.LoaderArgs) {
  const deferredData = loadDeferredData(args);
  const criticalData = await loadCriticalData(args);
  return {...deferredData, ...criticalData};
}

async function loadCriticalData({context}: Route.LoaderArgs) {
  const [{collections}] = await Promise.all([
    context.storefront.query(FEATURED_COLLECTION_QUERY),
  ]);

  // Fetch reviews from Judge.me for homepage
  let homeReviews: any[] = [];
  const shopDomain = context.env.JUDGEME_SHOP_DOMAIN || context.env.PUBLIC_STORE_DOMAIN;
  const apiToken = context.env.JUDGEME_API_TOKEN;
  if (apiToken && shopDomain) {
    try {
      const res = await fetch(
        `https://judge.me/api/v1/reviews?shop_domain=${shopDomain}&api_token=${apiToken}`
      );
      if (res.ok) {
        const data = await res.json();
        homeReviews = data.reviews || [];
      }
    } catch {}
  }

  return {
    featuredCollection: collections.nodes[0],
    homeReviews,
  };
}

function loadDeferredData({context}: Route.LoaderArgs) {
  const recommendedProducts = context.storefront
    .query(RECOMMENDED_PRODUCTS_QUERY)
    .catch((error: Error) => {
      console.error(error);
      return null;
    });

  const bestSellers = context.storefront
    .query(BEST_SELLERS_QUERY)
    .catch((error: Error) => {
      console.error(error);
      return null;
    });

  return {
    recommendedProducts,
    bestSellers,
  };
}

export default function Homepage() {
  const data = useLoaderData<typeof loader>();
  return (
    <div className="home">
      <HeroSection />
      <TrustBadges />
      <BestSellers products={data.bestSellers} />
      <CustomerReviews reviews={data.homeReviews} />
      <SupportingArtisans />
    </div>
  );
}

function BestSellers({
  products,
}: {
  products: Promise<RecommendedProductsQuery | null>;
}) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl sm:text-3xl font-serif text-gray-900">
          Best Sellers
        </h2>
        <Link
          to="/collections/best-sellers"
          className="text-sm text-copper font-medium hover:underline"
        >
          View all →
        </Link>
      </div>
      <Suspense fallback={<div className="text-gray-500">Loading...</div>}>
        <Await resolve={products}>
          {(response) => (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {response
                ? response.products.nodes.map((product) => (
                    <BestSellerCard key={product.id} product={product} />
                  ))
                : null}
            </div>
          )}
        </Await>
      </Suspense>
    </section>
  );
}

function BestSellerCard({product}: {product: any}) {
  const variantUrl = useVariantUrl(product.handle);
  const image = product.featuredImage;
  const secondImage = product.images?.nodes?.[1] || null;

  return (
    <Link
      to={variantUrl}
      prefetch="intent"
      className="group block"
    >
      <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-100 mb-3 border-2 border-transparent group-hover:border-copper transition-all duration-300">
        {image && (
          <Image
            alt={image.altText || product.title}
            data={image}
            aspectRatio="1/1"
            sizes="(min-width: 768px) 25vw, 50vw"
            className={`w-full h-full object-cover transition-opacity duration-500 ${secondImage ? 'group-hover:opacity-0' : 'group-hover:scale-105 transition-transform'}`}
          />
        )}
        {secondImage && (
          <Image
            alt={secondImage.altText || product.title}
            data={secondImage}
            aspectRatio="1/1"
            sizes="(min-width: 768px) 25vw, 50vw"
            className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
        )}
        <span className="absolute top-3 left-3 bg-copper text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md z-10">
          Best Seller
        </span>
      </div>
      <h4 className="text-sm font-medium text-gray-900 group-hover:text-copper transition-colors">
        {product.title}
      </h4>
      <span className="text-sm text-gray-600 mt-1 block">
        <Money data={product.priceRange.minVariantPrice} />
      </span>
    </Link>
  );
}

function RecommendedProducts({
  products,
}: {
  products: Promise<RecommendedProductsQuery | null>;
}) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <h2 className="text-2xl sm:text-3xl font-serif text-gray-900 mb-8">
        Recommended For You
      </h2>
      <Suspense fallback={<div className="text-gray-500">Loading...</div>}>
        <Await resolve={products}>
          {(response) => (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {response
                ? response.products.nodes.map((product) => (
                    <ProductItem key={product.id} product={product} />
                  ))
                : null}
            </div>
          )}
        </Await>
      </Suspense>
    </section>
  );
}

const FEATURED_COLLECTION_QUERY = `#graphql
  fragment FeaturedCollection on Collection {
    id
    title
    image {
      id
      url
      altText
      width
      height
    }
    handle
  }
  query FeaturedCollection($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    collections(first: 1, sortKey: UPDATED_AT, reverse: true) {
      nodes {
        ...FeaturedCollection
      }
    }
  }
` as const;

const BEST_SELLERS_QUERY = `#graphql
  fragment BestSellerProduct on Product {
    id
    title
    handle
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    featuredImage {
      id
      url
      altText
      width
      height
    }
    images(first: 2) {
      nodes {
        id
        url
        altText
        width
        height
      }
    }
  }
  query BestSellers($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    products(first: 4, sortKey: BEST_SELLING) {
      nodes {
        ...BestSellerProduct
      }
    }
  }
` as const;

const RECOMMENDED_PRODUCTS_QUERY = `#graphql
  fragment RecommendedProduct on Product {
    id
    title
    handle
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    featuredImage {
      id
      url
      altText
      width
      height
    }
  }
  query RecommendedProducts ($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    products(first: 4, sortKey: UPDATED_AT, reverse: true) {
      nodes {
        ...RecommendedProduct
      }
    }
  }
` as const;
