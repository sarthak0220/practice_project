import {Link} from 'react-router';
import {Image, Money} from '@shopify/hydrogen';
import type {
  ProductItemFragment,
  CollectionItemFragment,
  RecommendedProductFragment,
} from 'storefrontapi.generated';
import {useVariantUrl} from '~/lib/variants';

export function ProductItem({
  product,
  loading,
}: {
  product:
    | CollectionItemFragment
    | ProductItemFragment
    | RecommendedProductFragment;
  loading?: 'eager' | 'lazy';
}) {
  const variantUrl = useVariantUrl(product.handle);
  const image = product.featuredImage;
  const secondImage = (product as any).images?.nodes?.[1] || null;

  return (
    <Link
      className="group block"
      key={product.id}
      prefetch="intent"
      to={variantUrl}
    >
      <div className="aspect-square rounded-xl overflow-hidden bg-gray-100 mb-3 border-2 border-transparent group-hover:border-copper transition-all duration-300 relative">
        {image && (
          <Image
            alt={image.altText || product.title}
            aspectRatio="1/1"
            data={image}
            loading={loading}
            sizes="(min-width: 45em) 400px, 100vw"
            className={`w-full h-full object-cover transition-opacity duration-500 ${secondImage ? 'group-hover:opacity-0' : 'group-hover:scale-105 transition-transform'}`}
          />
        )}
        {secondImage && (
          <Image
            alt={secondImage.altText || product.title}
            aspectRatio="1/1"
            data={secondImage}
            loading="lazy"
            sizes="(min-width: 45em) 400px, 100vw"
            className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
        )}
      </div>
      <h4 className="text-sm font-medium text-gray-900 group-hover:text-copper transition-colors">{product.title}</h4>
      <span className="text-sm text-gray-600 mt-1 block">
        <Money data={product.priceRange.minVariantPrice} />
      </span>
    </Link>
  );
}
