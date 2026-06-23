import {useEffect, useState} from 'react';
import {CartForm, type OptimisticCartLineInput, Money, useOptimisticCart} from '@shopify/hydrogen';
import type {FetcherWithComponents} from 'react-router';
import type {MoneyV2} from '@shopify/hydrogen/storefront-api-types';
import {useAside} from './Aside';
import {useRouteLoaderData} from 'react-router';
import type {RootLoader} from '~/root';
import {Suspense} from 'react';
import {Await, useAsyncValue} from 'react-router';

export function StickyAddToCart({
  selectedVariant,
  price,
  title,
}: {
  selectedVariant: any;
  price?: MoneyV2;
  title: string;
}) {
  const [visible, setVisible] = useState(true);
  const {open} = useAside();
  const rootData = useRouteLoaderData<RootLoader>('root');

  useEffect(() => {
    const handleScroll = () => {
      const mainButton = document.getElementById('main-add-to-cart');
      if (!mainButton) {
        setVisible(true);
        return;
      }

      const rect = mainButton.getBoundingClientRect();
      if (rect.top >= 0 && rect.bottom <= window.innerHeight) {
        setVisible(false);
      } else {
        setVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll, {passive: true});
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!selectedVariant) return null;

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 px-4 sm:px-6 py-3 transition-transform duration-300 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-gray-500 truncate">{title}</p>
          {price && (
            <span className="text-sm font-bold text-copper">
              <Money data={price} />
            </span>
          )}
        </div>
        <Suspense fallback={<AddToCartOnly selectedVariant={selectedVariant} open={open} />}>
          <Await resolve={rootData?.cart}>
            {(cart) => (
              <StickyBarActions
                cart={cart}
                selectedVariant={selectedVariant}
                open={open}
              />
            )}
          </Await>
        </Suspense>
      </div>
    </div>
  );
}

function StickyBarActions({
  cart,
  selectedVariant,
  open,
}: {
  cart: any;
  selectedVariant: any;
  open: (type: string) => void;
}) {
  const optimisticCart = useOptimisticCart(cart);
  
  // Find if this variant is already in the cart
  const cartLine = optimisticCart?.lines?.nodes?.find(
    (line: any) => line.merchandise?.id === selectedVariant.id,
  );

  const quantity = cartLine?.quantity ?? 0;

  if (quantity > 0 && cartLine) {
    return (
      <div className="flex items-center gap-3">
        {/* Quantity controls */}
        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
          {quantity === 1 ? (
            // Delete button when qty is 1
            <CartForm
              route="/cart"
              inputs={{lineIds: [cartLine.id]}}
              action={CartForm.ACTIONS.LinesRemove}
            >
              {(fetcher: FetcherWithComponents<any>) => (
                <button
                  type="submit"
                  disabled={fetcher.state !== 'idle'}
                  className="px-3 py-2 text-gray-500 hover:text-red-500 transition-colors"
                  aria-label="Remove from cart"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                  </svg>
                </button>
              )}
            </CartForm>
          ) : (
            // Minus button when qty > 1
            <CartForm
              route="/cart"
              inputs={{
                lines: [{id: cartLine.id, quantity: quantity - 1}],
              }}
              action={CartForm.ACTIONS.LinesUpdate}
            >
              {(fetcher: FetcherWithComponents<any>) => (
                <button
                  type="submit"
                  disabled={fetcher.state !== 'idle'}
                  className="px-3 py-2 text-gray-500 hover:text-gray-900 transition-colors"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
              )}
            </CartForm>
          )}

          <span className="px-3 py-2 text-sm font-medium min-w-[2rem] text-center">
            {quantity}
          </span>

          {/* Plus button */}
          <CartForm
            route="/cart"
            inputs={{
              lines: [{id: cartLine.id, quantity: quantity + 1}],
            }}
            action={CartForm.ACTIONS.LinesUpdate}
          >
            {(fetcher: FetcherWithComponents<any>) => (
              <button
                type="submit"
                disabled={fetcher.state !== 'idle'}
                className="px-3 py-2 text-gray-500 hover:text-gray-900 transition-colors"
                aria-label="Increase quantity"
              >
                +
              </button>
            )}
          </CartForm>
        </div>

        {/* Checkout button */}
        <a
          href={optimisticCart?.checkoutUrl || '/cart'}
          className="bg-copper text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-copper-dark transition-colors"
        >
          Checkout
        </a>
      </div>
    );
  }

  return <AddToCartOnly selectedVariant={selectedVariant} open={open} />;
}

function AddToCartOnly({
  selectedVariant,
  open,
}: {
  selectedVariant: any;
  open: (type: string) => void;
}) {
  return (
    <CartForm
      route="/cart"
      inputs={{
        lines: [
          {
            merchandiseId: selectedVariant.id,
            quantity: 1,
            selectedVariant,
          },
        ],
      }}
      action={CartForm.ACTIONS.LinesAdd}
    >
      {(fetcher: FetcherWithComponents<any>) => (
        <button
          type="submit"
          onClick={() => open('cart')}
          disabled={
            !selectedVariant.availableForSale || fetcher.state !== 'idle'
          }
          className="bg-copper text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-copper-dark transition-colors disabled:opacity-50"
        >
          {selectedVariant.availableForSale ? 'Add to Cart' : 'Sold Out'}
        </button>
      )}
    </CartForm>
  );
}
