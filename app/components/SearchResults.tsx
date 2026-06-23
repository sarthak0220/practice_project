import {Link} from 'react-router';
import {Image, Money, Pagination} from '@shopify/hydrogen';
import {urlWithTrackingParams, type RegularSearchReturn} from '~/lib/search';

type SearchItems = RegularSearchReturn['result']['items'];
type PartialSearchResult<ItemType extends keyof SearchItems> = Pick<
  SearchItems,
  ItemType
> &
  Pick<RegularSearchReturn, 'term'>;

type SearchResultsProps = RegularSearchReturn & {
  children: (args: SearchItems & {term: string}) => React.ReactNode;
};

export function SearchResults({
  term,
  result,
  children,
}: Omit<SearchResultsProps, 'error' | 'type'>) {
  if (!result?.total) {
    return null;
  }

  return children({...result.items, term});
}

SearchResults.Articles = SearchResultsArticles;
SearchResults.Pages = SearchResultsPages;
SearchResults.Products = SearchResultsProducts;
SearchResults.Empty = SearchResultsEmpty;

function SearchResultsArticles({
  term,
  articles,
}: PartialSearchResult<'articles'>) {
  if (!articles?.nodes.length) {
    return null;
  }

  return (
    <div className="mt-12">
      <h2 className="text-xl font-serif text-gray-900 mb-4">Articles</h2>
      <div className="space-y-3">
        {articles?.nodes?.map((article) => {
          const articleUrl = urlWithTrackingParams({
            baseUrl: `/blogs/${article.handle}`,
            trackingParams: article.trackingParameters,
            term,
          });

          return (
            <Link
              key={article.id}
              prefetch="intent"
              to={articleUrl}
              className="block p-4 rounded-lg border border-gray-200 hover:border-copper hover:bg-gray-50 transition-colors"
            >
              <p className="text-sm font-medium text-gray-900">{article.title}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function SearchResultsPages({term, pages}: PartialSearchResult<'pages'>) {
  if (!pages?.nodes.length) {
    return null;
  }

  return (
    <div className="mt-12">
      <h2 className="text-xl font-serif text-gray-900 mb-4">Pages</h2>
      <div className="space-y-3">
        {pages?.nodes?.map((page) => {
          const pageUrl = urlWithTrackingParams({
            baseUrl: `/pages/${page.handle}`,
            trackingParams: page.trackingParameters,
            term,
          });

          return (
            <Link
              key={page.id}
              prefetch="intent"
              to={pageUrl}
              className="block p-4 rounded-lg border border-gray-200 hover:border-copper hover:bg-gray-50 transition-colors"
            >
              <p className="text-sm font-medium text-gray-900">{page.title}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}


function SearchResultsProducts({
  term,
  products,
}: PartialSearchResult<'products'>) {
  if (!products?.nodes.length) {
    return null;
  }

  return (
    <div>
      <h2 className="text-xl font-serif text-gray-900 mb-6">Products</h2>
      <Pagination connection={products}>
        {({nodes, isLoading, NextLink, PreviousLink}) => {
          return (
            <div>
              <div className="flex justify-center mb-6">
                <PreviousLink className="px-4 py-2 text-sm font-medium text-copper hover:underline">
                  {isLoading ? 'Loading...' : <span>← Load previous</span>}
                </PreviousLink>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {nodes.map((product) => {
                  const productUrl = urlWithTrackingParams({
                    baseUrl: `/products/${product.handle}`,
                    trackingParams: product.trackingParameters,
                    term,
                  });

                  const price =
                    product?.selectedOrFirstAvailableVariant?.price;
                  const image =
                    product?.selectedOrFirstAvailableVariant?.image;

                  return (
                    <Link
                      key={product.id}
                      prefetch="intent"
                      to={productUrl}
                      className="group block"
                    >
                      <div className="aspect-square rounded-xl overflow-hidden bg-gray-100 mb-3 border-2 border-transparent group-hover:border-copper transition-all duration-300">
                        {image && (
                          <Image
                            data={image}
                            alt={product.title}
                            aspectRatio="1/1"
                            sizes="(min-width: 45em) 400px, 100vw"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        )}
                      </div>
                      <h4 className="text-sm font-medium text-gray-900 group-hover:text-copper transition-colors">
                        {product.title}
                      </h4>
                      <span className="text-sm text-gray-600 mt-1 block">
                        {price && <Money data={price} />}
                      </span>
                    </Link>
                  );
                })}
              </div>
              <div className="flex justify-center mt-8">
                <NextLink className="px-6 py-2.5 bg-copper text-white text-sm font-medium rounded-full hover:bg-copper/90 transition-colors">
                  {isLoading ? 'Loading...' : <span>Load more</span>}
                </NextLink>
              </div>
            </div>
          );
        }}
      </Pagination>
    </div>
  );
}

function SearchResultsEmpty() {
  return (
    <div className="text-center py-12">
      <p className="text-gray-500 text-lg">No results found. Try a different search.</p>
    </div>
  );
}
