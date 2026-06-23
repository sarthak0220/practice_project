import {type FetcherWithComponents} from 'react-router';
import {CartForm, type OptimisticCartLineInput, useOptimisticCart} from '@shopify/hydrogen';
import {Suspense} from 'react';
import {Await, useAsyncValue, useRouteLoaderData} from 'react-router';
import type {RootLoader} from '~/root';

export function AddToCartButton({
  analytics,
  children,
  disabled,
  lines,
  onClick,
}: {
  analytics?: unknown;
  children: React.ReactNode;
  disabled?: boolean;
  lines: Array<OptimisticCartLineInput>;
  onClick?: () => void;
}) {
  const rootData = useRouteLoaderData<RootLoader>('root');
  const variantId = lines[0]?.merchandiseId;

  return (
    <Suspense fallback={<AddButton analytics={analytics} children={children} disabled={disabled} lines={lines} onClick={onClick} />}>
      <Await resolve={rootData?.cart}>
        {(cart) => (
          <CartAwareButton
            cart={cart}
            variantId={variantId}
            analytics={analytics}
            children={children}
            disabled={disabled}
            lines={lines}
            onClick={onClick}
          />
        )}
      </Await>
    </Suspense>
  );
}

function CartAwareButton({
  cart,
  variantId,
  analytics,
  children,
  disabled,
  lines,
  onClick,
}: {
  cart: any;
  variantId: string;
  analytics?: unknown;
  children: React.ReactNode;
  disabled?: boolean;
  lines: Array<OptimisticCartLineInput>;
  onClick?: () => void;
}) {
  const optimisticCart = useOptimisticCart(cart);

  const cartLine = optimisticCart?.lines?.nodes?.find(
    (line: any) => line.merchandise?.id === variantId,
  );

  const quantity = cartLine?.quantity ?? 0;

  if (quantity > 0 && cartLine) {
    return (
      <div className="w-full space-y-3">
        <div className="flex items-center justify-center border-2 border-copper rounded-lg">
          {quantity === 1 ? (
            <CartForm
              route="/cart"
              inputs={{lineIds: [cartLine.id]}}
              action={CartForm.ACTIONS.LinesRemove}
            >
              {(fetcher: FetcherWithComponents<any>) => (
                <button
                  type="submit"
                  disabled={fetcher.state !== 'idle'}
                  className="px-4 py-3 text-red-500 hover:text-red-700 transition-colors"
                  aria-label="Remove from cart"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                  </svg>
                </button>
              )}
            </CartForm>
          ) : (
            <CartForm
              route="/cart"
              inputs={{lines: [{id: cartLine.id, quantity: quantity - 1}]}}
              action={CartForm.ACTIONS.LinesUpdate}
            >
              {(fetcher: FetcherWithComponents<any>) => (
                <button
                  type="submit"
                  disabled={fetcher.state !== 'idle'}
                  className="px-4 py-3 text-copper hover:text-copper-dark transition-colors text-lg font-medium"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
              )}
            </CartForm>
          )}

          <span className="flex-1 text-center py-3 font-medium text-copper">
            {quantity} in cart
          </span>

          <CartForm
            route="/cart"
            inputs={{lines: [{id: cartLine.id, quantity: quantity + 1}]}}
            action={CartForm.ACTIONS.LinesUpdate}
          >
            {(fetcher: FetcherWithComponents<any>) => (
              <button
                type="submit"
                disabled={fetcher.state !== 'idle'}
                className="px-4 py-3 text-copper hover:text-copper-dark transition-colors text-lg font-medium"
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
          className="block w-full text-center py-3 px-6 bg-copper text-white font-medium uppercase tracking-wider text-sm rounded-lg hover:bg-copper-dark transition-colors"
        >
          Checkout
        </a>
      </div>
    );
  }

  return <AddButton analytics={analytics} children={children} disabled={disabled} lines={lines} onClick={onClick} />;
}

function AddButton({
  analytics,
  children,
  disabled,
  lines,
  onClick,
}: {
  analytics?: unknown;
  children: React.ReactNode;
  disabled?: boolean;
  lines: Array<OptimisticCartLineInput>;
  onClick?: () => void;
}) {
  return (
    <CartForm route="/cart" inputs={{lines}} action={CartForm.ACTIONS.LinesAdd}>
      {(fetcher: FetcherWithComponents<any>) => (
        <>
          <input
            name="analytics"
            type="hidden"
            value={JSON.stringify(analytics)}
          />
          <button
            type="submit"
            onClick={onClick}
            disabled={disabled ?? fetcher.state !== 'idle'}
            className="w-full py-3 px-6 border-2 border-copper text-copper font-medium uppercase tracking-wider text-sm rounded-lg hover:bg-copper hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {children}
          </button>
        </>
      )}
    </CartForm>
  );
}
