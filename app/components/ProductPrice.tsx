import {Money} from '@shopify/hydrogen';
import type {MoneyV2} from '@shopify/hydrogen/storefront-api-types';

export function ProductPrice({
  price,
  compareAtPrice,
}: {
  price?: MoneyV2;
  compareAtPrice?: MoneyV2 | null;
}) {
  return (
    <div aria-label="Price" className="flex items-center gap-3" role="group">
      {compareAtPrice ? (
        <>
          <span className="text-2xl font-bold text-copper">
            {price ? <Money data={price} /> : null}
          </span>
          <s className="text-lg text-gray-400">
            <Money data={compareAtPrice} />
          </s>
        </>
      ) : price ? (
        <span className="text-2xl font-bold text-copper">
          <Money data={price} />
        </span>
      ) : (
        <span>&nbsp;</span>
      )}
    </div>
  );
}
