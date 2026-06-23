import {redirect, useLoaderData, Await, Link} from 'react-router';
import {useState, Suspense} from 'react';
import type {Route} from './+types/products.$handle';
import {
  getSelectedProductOptions,
  Analytics,
  useOptimisticVariant,
  getProductOptions,
  getAdjacentAndFirstAvailableVariants,
  useSelectedOptionInUrlParam,
  Image,
  Money,
  CartForm,
} from '@shopify/hydrogen';
import type {FetcherWithComponents} from 'react-router';
import {ProductPrice} from '~/components/ProductPrice';
import {ProductImage} from '~/components/ProductImage';
import {ProductForm} from '~/components/ProductForm';
import {StickyAddToCart} from '~/components/StickyAddToCart';
import {ProductReviews} from '~/components/ProductReviews';
import {useAside} from '~/components/Aside';
import {redirectIfHandleIsLocalized} from '~/lib/redirect';
import {useVariantUrl} from '~/lib/variants';

export const meta: Route.MetaFunction = ({data}) => {
  return [
    {title: `Hydrogen | ${data?.product.title ?? ''}`},
    {
      rel: 'canonical',
      href: `/products/${data?.product.handle}`,
    },
  ];
};

export async function loader(args: Route.LoaderArgs) {
  // Start fetching non-critical data without blocking time to first byte
  const deferredData = loadDeferredData(args);

  // Await the critical data required to render initial state of the page
  const criticalData = await loadCriticalData(args);

  return {...deferredData, ...criticalData};
}

/**
 * Load data necessary for rendering content above the fold. This is the critical data
 * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
 */
async function loadCriticalData({context, params, request}: Route.LoaderArgs) {
  const {handle} = params;
  const {storefront} = context;

  if (!handle) {
    throw new Error('Expected product handle to be defined');
  }

  const [{product}] = await Promise.all([
    storefront.query(PRODUCT_QUERY, {
      variables: {handle, selectedOptions: getSelectedProductOptions(request)},
    }),
    // Add other queries here, so that they are loaded in parallel
  ]);

  if (!product?.id) {
    throw new Response(null, {status: 404});
  }

  // The API handle might be localized, so redirect to the localized handle
  redirectIfHandleIsLocalized(request, {handle, data: product});

  // Fetch reviews from Judge.me
  const reviews = await fetchJudgeMeReviews(product.id, context.env);

  return {
    product,
    reviews,
  };
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 */
function loadDeferredData({context, params}: Route.LoaderArgs) {
  const relatedProducts = context.storefront
    .query(RELATED_PRODUCTS_QUERY)
    .catch((error: Error) => {
      console.error(error);
      return null;
    });

  const bundleProducts = context.storefront
    .query(BUNDLE_PRODUCTS_QUERY)
    .catch((error: Error) => {
      console.error(error);
      return null;
    });

  return {relatedProducts, bundleProducts};
}

async function fetchJudgeMeReviews(productId: string, env: any) {
  const shopDomain = env.JUDGEME_SHOP_DOMAIN || env.PUBLIC_STORE_DOMAIN;
  const apiToken = env.JUDGEME_API_TOKEN;
  if (!apiToken || !shopDomain) {
    return [];
  }

  const numericId = productId.split('/').pop();

  try {
    const url = `https://judge.me/api/v1/reviews?shop_domain=${shopDomain}&api_token=${apiToken}&external_id=${numericId}`;
    const res = await fetch(url);
    
    if (!res.ok) return [];
    
    const data = await res.json();
    const reviews = data.reviews || [];
    
    // Filter reviews to only show ones matching this product
    const filtered = reviews.filter((review: any) => {
      const reviewProductId = String(review.product_external_id || review.product_id || '');
      return reviewProductId === numericId;
    });

    return filtered;
  } catch {
    return [];
  }
}

export default function Product() {
  const {product, reviews} = useLoaderData<typeof loader>();

  const selectedVariant = useOptimisticVariant(
    product.selectedOrFirstAvailableVariant,
    getAdjacentAndFirstAvailableVariants(product),
  );

  useSelectedOptionInUrlParam(selectedVariant.selectedOptions);

  const productOptions = getProductOptions({
    ...product,
    selectedOrFirstAvailableVariant: selectedVariant,
  });

  const {title, descriptionHtml} = product;

  const relatedProducts = useLoaderData<typeof loader>().relatedProducts;
  const bundleProducts = useLoaderData<typeof loader>().bundleProducts;

  return (
  <>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6">
        <span className="hover:text-copper cursor-pointer">Home</span>
        {' / '}
        <span className="hover:text-copper cursor-pointer">Shop</span>
        {' / '}
        <span className="text-gray-900">{title}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* Left - Product Image (sticky on scroll) */}
        <div className="md:sticky md:top-24 md:self-start">
          <ProductImage image={selectedVariant?.image} images={product.images?.nodes} />
        </div>

        {/* Right - Product Details (scrollable) */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif text-gray-900 mb-1">
            {title}
          </h1>
          <div className="flex items-center gap-2 mb-3">
            <div className="flex">
              {Array.from({length: 5}).map((_, i) => (
                <span key={i} className={`text-sm ${i < Math.round(reviews?.length ? reviews.reduce((s: number, r: any) => s + r.rating, 0) / reviews.length : 5) ? 'text-yellow-500' : 'text-gray-200'}`}>★</span>
              ))}
            </div>
            <span className="text-xs text-gray-500">({reviews?.length || 0} reviews)</span>
          </div>

          <div className="mb-2">
            <ProductPrice
              price={selectedVariant?.price}
              compareAtPrice={selectedVariant?.compareAtPrice}
            />
          </div>

          {/* Product Highlights */}
          <ul className="mt-6 space-y-2">
            <li className="flex items-center gap-2 text-sm text-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-copper flex-shrink-0">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
              99.7% Pure Copper — unlined interior
            </li>
            <li className="flex items-center gap-2 text-sm text-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-copper flex-shrink-0">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
              Naturally Antibacterial
            </li>
            <li className="flex items-center gap-2 text-sm text-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-copper flex-shrink-0">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
              Hand-Hammered Copper Finish
            </li>
            <li className="flex items-center gap-2 text-sm text-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-copper flex-shrink-0">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
              Ships from Sydney in 2 business days
            </li>
          </ul>

          <div className="mt-6" id="main-add-to-cart">
            <ProductForm
              productOptions={productOptions}
              selectedVariant={selectedVariant}
            />
          </div>

          {/* Trust Badges */}
          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-gray-100 pt-5">
            <div className="flex flex-col items-center text-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-copper">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
              </svg>
              <span className="text-[10px] font-semibold uppercase tracking-wide text-gray-700">100% Pure Copper</span>
            </div>
            <div className="flex flex-col items-center text-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-copper">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
              </svg>
              <span className="text-[10px] font-semibold uppercase tracking-wide text-gray-700">30 Day Money-Back</span>
            </div>
            <div className="flex flex-col items-center text-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-copper">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25m-3.75 0V5.625m0 12.75v-2.25m0-6.375h3.75m-3.75 0V3.375c0-.621-.504-1.125-1.125-1.125H4.125C3.504 2.25 3 2.754 3 3.375v11.25" />
              </svg>
              <span className="text-[10px] font-semibold uppercase tracking-wide text-gray-700">Free Shipping A$99+</span>
            </div>
          </div>

          {/* Bundle & Save Section */}
          <Suspense fallback={<div />}>
            <Await resolve={bundleProducts}>
              {(data) => <BundleSection products={data?.products?.nodes || []} />}
            </Await>
          </Suspense>

          {/* Description - Read More */}
          <ExpandableDescription descriptionHtml={descriptionHtml} />

          {/* Accordion Sections */}
          <ProductAccordion />

          {/* Customer Reviews */}
          <ProductReviews reviews={reviews} />
        </div>
      </div>

      <Analytics.ProductView
        data={{
          products: [
            {
              id: product.id,
              title: product.title,
              price: selectedVariant?.price.amount || '0',
              vendor: product.vendor,
              variantId: selectedVariant?.id || '',
              variantTitle: selectedVariant?.title || '',
              quantity: 1,
            },
          ],
        }}
      />
    </div>

    {/* Related Products - Full Width */}
    <section className="bg-gray-50 py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-serif text-gray-900 mb-8">
          You may also like
        </h2>
        <Suspense fallback={<div className="text-gray-500">Loading...</div>}>
          <Await resolve={relatedProducts}>
            {(response) => (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                {response?.products?.nodes?.map((relProduct: any) => (
                  <RelatedProductCard key={relProduct.id} product={relProduct} />
                ))}
              </div>
            )}
          </Await>
        </Suspense>
      </div>
    </section>

    {/* Sticky Add to Cart - Mobile */}
    <StickyAddToCart
      selectedVariant={selectedVariant}
      price={selectedVariant?.price}
      title={title}
    />
  </>
  );
}

function BundleSection({products}: {products: any[]}) {
  const [selectedBundle, setSelectedBundle] = useState<string | null>('bundle-1');
  const {open} = useAside();

  if (!products || products.length < 2) return null;

  // Create bundles from actual products
  const bundles = [
    {
      id: 'bundle-1',
      name: 'The Dinner Table Set',
      items: products.slice(0, 2),
    },
    {
      id: 'bundle-2',
      name: 'The Kitchen Essentials',
      items: products.slice(2, 4).length >= 2 ? products.slice(2, 4) : products.slice(0, 2),
    },
  ];

  // Calculate bundle price (15% off combined)
  const getBundlePrice = (items: any[]) => {
    const total = items.reduce(
      (sum: number, item: any) =>
        sum + parseFloat(item.priceRange.minVariantPrice.amount),
      0,
    );
    const discounted = total * 0.85;
    return {
      price: discounted.toFixed(2),
      compareAt: total.toFixed(2),
      savings: (total - discounted).toFixed(2),
      currency: items[0]?.priceRange.minVariantPrice.currencyCode || 'USD',
    };
  };

  // Get variant IDs for bundle items (first available variant)
  const getBundleLines = (items: any[]) => {
    return items.map((item: any) => ({
      merchandiseId: item.variants?.nodes?.[0]?.id || item.id,
      quantity: 1,
    }));
  };

  return (
    <div className="mt-8 border-t border-gray-200 pt-6">
      <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-500 text-center mb-4">
        Bundle & Save
      </h3>
      <div className="space-y-3">
        {bundles.map((bundle) => {
          const pricing = getBundlePrice(bundle.items);
          const isSelected = selectedBundle === bundle.id;
          return (
            <div key={bundle.id}>
              <div role="button" tabIndex={0}
                
                onClick={() =>
                  setSelectedBundle(isSelected ? null : bundle.id)
                }
                className={`w-full text-left border rounded-xl p-4 transition-colors ${
                  isSelected
                    ? 'border-copper bg-copper/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        isSelected ? 'border-copper' : 'border-gray-300'
                      }`}
                    >
                      {isSelected && (
                        <span className="w-2 h-2 rounded-full bg-copper" />
                      )}
                    </span>
                    <div>
                      <p className="font-medium text-sm text-gray-900">
                        {bundle.name}
                      </p>
                      <p className="text-xs text-green-600">
                        Save ${pricing.savings}!
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-sm text-gray-900">
                      ${pricing.price}
                    </p>
                    <p className="text-xs text-gray-400 line-through">
                      ${pricing.compareAt}
                    </p>
                  </div>
                </div>
                {isSelected && (
                  <div className="mt-3 pt-3 border-t border-gray-100 grid grid-cols-2 gap-3">
                    {bundle.items.map((item: any, idx: number) => (
                      <div
                        key={item.id}
                        className="relative bg-white border border-gray-100 rounded-lg p-3 text-center"
                      >
                        {item.featuredImage && (
                          <div className="w-16 h-16 mx-auto rounded-lg overflow-hidden mb-2">
                            <img
                              src={item.featuredImage.url}
                              alt={item.featuredImage.altText || item.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        {idx < bundle.items.length - 1 && (
                          <span className="absolute -right-2 top-1/2 -translate-y-1/2 w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center text-[10px] text-gray-600 z-10">
                            +
                          </span>
                        )}
                        <p className="text-[10px] text-gray-700 leading-tight font-medium">
                          {item.title}
                        </p>
                        <p className="text-[10px] mt-1">
                          <span className="font-bold">
                            ${parseFloat(item.priceRange.minVariantPrice.amount).toFixed(2)}
                          </span>
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              {/* Add Bundle to Cart button */}
              {isSelected && (
                <CartForm
                  route="/cart"
                  inputs={{lines: getBundleLines(bundle.items)}}
                  action={CartForm.ACTIONS.LinesAdd}
                >
                  {(fetcher: FetcherWithComponents<any>) => (
                    <button
                      type="submit"
                      onClick={(e) => { e.stopPropagation(); open('cart'); }}
                      disabled={fetcher.state !== 'idle'}
                      className="w-full mt-2 py-2.5 bg-copper text-white text-sm font-medium rounded-lg hover:bg-copper-dark transition-colors disabled:opacity-50"
                    >
                      {fetcher.state !== 'idle' ? 'Adding...' : fetcher.data ? 'Added - View Cart' : `Add Bundle - $${pricing.price}`}
                    </button>
                  )}
                </CartForm>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RelatedProductCard({product}: {product: any}) {
  const variantUrl = useVariantUrl(product.handle);
  const image = product.featuredImage;

  return (
    <Link to={variantUrl} prefetch="intent" className="group block">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-100 mb-3">
        {image && (
          <Image
            alt={image.altText || product.title}
            data={image}
            aspectRatio="1/1"
            sizes="(min-width: 768px) 25vw, 50vw"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        )}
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

function ProductAccordion() {
  const [openItem, setOpenItem] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenItem(openItem === id ? null : id);
  };

  const items = [
    {
      id: 'why-love',
      icon: '♨',
      title: "Why you'll love this",
      content:
        '<ul><li>✓ 99.7% pure copper — nothing between you and the metal</li><li>✓ The lid doubles as your morning drinking glass</li><li>✓ Hand-hammered by artisans in India</li><li>✓ Looks considered on a bedside table, bench, or workspace</li><li>✓ Naturally antimicrobial surface</li></ul>',
    },
    {
      id: 'dimensions',
      icon: '📐',
      title: 'Dimensions & Weight',
      content:
        '<p>Height: 25cm | Diameter: 9cm</p><p>Capacity: 950ml</p><p>Weight: 420g</p><p>Material: 99.7% Pure Copper</p>',
    },
    {
      id: 'care',
      icon: '🧽',
      title: 'Care & Cleaning',
      content:
        '<p>Hand wash with mild soap and warm water. Dry immediately with a soft cloth.</p><p>To maintain shine, polish with lemon juice and salt paste. Rinse and dry thoroughly.</p><p>Avoid dishwashers, abrasive sponges, and harsh chemicals.</p><p>The natural patina is a sign of authenticity — embrace it or polish it away.</p>',
    },
    {
      id: 'shipping',
      icon: '📦',
      title: 'Shipping and Delivery',
      content:
        '<p>Ships from Sydney within 2 business days.</p><p>Standard delivery: 3-7 business days</p><p>Express delivery: 1-3 business days</p><p>Free shipping on orders over A$99</p><p>International shipping available to select countries.</p>',
    },
  ];

  return (
    <div className="mt-6 border-t border-gray-200">
      {items.map((item) => (
        <div key={item.id} className="border-b border-gray-200">
          <button
            type="button"
            onClick={() => toggle(item.id)}
            className="w-full flex items-center justify-between py-4 text-left"
          >
            <div className="flex items-center gap-3">
              <span className="text-base">{item.icon}</span>
              <span className="text-sm font-medium text-copper">
                {item.title}
              </span>
            </div>
            <span
              className={`text-lg text-gray-400 transition-transform duration-200 ${
                openItem === item.id ? 'rotate-45' : ''
              }`}
            >
              +
            </span>
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ${
              openItem === item.id ? 'max-h-96 pb-4' : 'max-h-0'
            }`}
          >
            <div
              className="text-sm text-gray-600 leading-relaxed pl-9"
              dangerouslySetInnerHTML={{__html: item.content}}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function ExpandableDescription({
  descriptionHtml,
}: {
  descriptionHtml: string;
}) {
  const [expanded, setExpanded] = useState(false);

  const fallbackDescription = `<p>Handcrafted from 99.7% pure copper, this piece is designed for those who appreciate the beauty of traditional craftsmanship combined with modern functionality.</p><p><strong>Key Features:</strong></p><ul><li>✓ 99.7% pure copper — unlined interior, nothing between you and the metal</li><li>✓ Hand-hammered by skilled artisans in India</li><li>✓ Naturally antimicrobial — copper eliminates bacteria on contact</li><li>✓ Develops a unique, beautiful patina over time</li><li>✓ Ships from Sydney in 2 business days</li></ul><p><strong>Care Instructions:</strong></p><p>Hand wash with mild soap and warm water. To maintain shine, polish with a mixture of lemon juice and salt. Avoid dishwashers and harsh chemicals. The natural patina that develops over time is a sign of authenticity and can be preserved or polished away based on your preference.</p><p><strong>Dimensions:</strong></p><p>Height: 25cm | Capacity: 950ml | Weight: 420g</p>`;

  const content = descriptionHtml?.trim() ? descriptionHtml : fallbackDescription;

  return (
    <div className="mt-8 border-t border-gray-200 pt-6">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900 mb-3">
        Description
      </h3>
      <div
        className={`text-sm text-gray-600 leading-relaxed overflow-hidden transition-all duration-300 ${
          expanded ? 'max-h-[2000px]' : 'max-h-24'
        }`}
        dangerouslySetInnerHTML={{__html: content}}
      />
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="mt-2 text-sm font-medium text-copper hover:underline"
      >
        {expanded ? 'Show less' : 'Read more'}
      </button>
    </div>
  );
}

const PRODUCT_VARIANT_FRAGMENT = `#graphql
  fragment ProductVariant on ProductVariant {
    availableForSale
    compareAtPrice {
      amount
      currencyCode
    }
    id
    image {
      __typename
      id
      url
      altText
      width
      height
    }
    price {
      amount
      currencyCode
    }
    product {
      title
      handle
    }
    selectedOptions {
      name
      value
    }
    sku
    title
    unitPrice {
      amount
      currencyCode
    }
  }
` as const;

const PRODUCT_FRAGMENT = `#graphql
  fragment Product on Product {
    id
    title
    vendor
    handle
    descriptionHtml
    description
    encodedVariantExistence
    encodedVariantAvailability
    images(first: 10) {
      nodes {
        id
        url
        altText
        width
        height
      }
    }
    options {
      name
      optionValues {
        name
        firstSelectableVariant {
          ...ProductVariant
        }
        swatch {
          color
          image {
            previewImage {
              url
            }
          }
        }
      }
    }
    selectedOrFirstAvailableVariant(selectedOptions: $selectedOptions, ignoreUnknownOptions: true, caseInsensitiveMatch: true) {
      ...ProductVariant
    }
    adjacentVariants (selectedOptions: $selectedOptions) {
      ...ProductVariant
    }
    seo {
      description
      title
    }
  }
  ${PRODUCT_VARIANT_FRAGMENT}
` as const;

const PRODUCT_QUERY = `#graphql
  query Product(
    $country: CountryCode
    $handle: String!
    $language: LanguageCode
    $selectedOptions: [SelectedOptionInput!]!
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      ...Product
    }
  }
  ${PRODUCT_FRAGMENT}
` as const;

const RELATED_PRODUCTS_QUERY = `#graphql
  query RelatedProducts($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    products(first: 4, sortKey: BEST_SELLING) {
      nodes {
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
    }
  }
` as const;

const BUNDLE_PRODUCTS_QUERY = `#graphql
  query BundleProducts($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    products(first: 4, sortKey: BEST_SELLING) {
      nodes {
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
        variants(first: 1) {
          nodes {
            id
            availableForSale
          }
        }
      }
    }
  }
` as const;
