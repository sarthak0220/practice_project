import {Suspense} from 'react';
import {Await, NavLink, useAsyncValue} from 'react-router';
import {
  type CartViewPayload,
  useAnalytics,
  useOptimisticCart,
} from '@shopify/hydrogen';
import type {HeaderQuery, CartApiQueryFragment} from 'storefrontapi.generated';
import {useAside} from '~/components/Aside';

interface HeaderProps {
  header: HeaderQuery;
  cart: Promise<CartApiQueryFragment | null>;
  isLoggedIn: Promise<boolean>;
  publicStoreDomain: string;
}

export type Viewport = 'desktop' | 'mobile';

export function Header({
  header,
  isLoggedIn,
  cart,
  publicStoreDomain,
}: HeaderProps) {
  const {shop, menu} = header;
  return (
    <header className="bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <NavLink prefetch="intent" to="/" className="flex items-center gap-2">
          <span className="text-copper text-xl">✦</span>
          <span className="text-xl font-semibold tracking-tight font-serif text-gray-900">
            Copper
          </span>
        </NavLink>

        {/* Center Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <NavLink
            to="/collections"
            prefetch="intent"
            className={({isActive}) =>
              `text-sm font-medium transition-colors ${isActive ? 'text-copper' : 'text-gray-700 hover:text-copper'}`
            }
          >
            Shop
          </NavLink>
          <NavLink
            to="/pages/why-copper"
            prefetch="intent"
            className={({isActive}) =>
              `text-sm font-medium transition-colors ${isActive ? 'text-copper' : 'text-gray-700 hover:text-copper'}`
            }
          >
            Why Copper
          </NavLink>
          <NavLink
            to="/pages/our-story"
            prefetch="intent"
            className={({isActive}) =>
              `text-sm font-medium transition-colors ${isActive ? 'text-copper' : 'text-gray-700 hover:text-copper'}`
            }
          >
            Our Story
          </NavLink>
        </nav>

        {/* Right CTAs */}
        <div className="flex items-center gap-4">
          <SearchToggle />
          <NavLink
            prefetch="intent"
            to="/account"
            className="text-sm text-gray-700 hover:text-copper transition-colors hidden sm:block"
          >
            <Suspense fallback="Sign in">
              <Await resolve={isLoggedIn} errorElement="Sign in">
                {(isLoggedIn) => (isLoggedIn ? 'Account' : 'Sign in')}
              </Await>
            </Suspense>
          </NavLink>
          <CartToggle cart={cart} />
          <MobileMenuToggle />
        </div>
      </div>
    </header>
  );
}

export function HeaderMenu({
  menu,
  primaryDomainUrl,
  viewport,
  publicStoreDomain,
}: {
  menu: HeaderProps['header']['menu'];
  primaryDomainUrl: HeaderProps['header']['shop']['primaryDomain']['url'];
  viewport: Viewport;
  publicStoreDomain: HeaderProps['publicStoreDomain'];
}) {
  const {close} = useAside();

  if (viewport === 'mobile') {
    return (
      <nav className="flex flex-col gap-4 p-4" role="navigation">
        <NavLink
          end
          onClick={close}
          prefetch="intent"
          to="/"
          className="text-lg font-medium text-gray-900 hover:text-copper"
        >
          Home
        </NavLink>
        <NavLink
          onClick={close}
          prefetch="intent"
          to="/collections"
          className="text-lg font-medium text-gray-900 hover:text-copper"
        >
          Shop
        </NavLink>
        <NavLink
          onClick={close}
          prefetch="intent"
          to="/pages/why-copper"
          className="text-lg font-medium text-gray-900 hover:text-copper"
        >
          Why Copper
        </NavLink>
        <NavLink
          onClick={close}
          prefetch="intent"
          to="/pages/our-story"
          className="text-lg font-medium text-gray-900 hover:text-copper"
        >
          Our Story
        </NavLink>
        <NavLink
          onClick={close}
          prefetch="intent"
          to="/account"
          className="text-lg font-medium text-gray-900 hover:text-copper"
        >
          Account
        </NavLink>
      </nav>
    );
  }

  return null;
}

function MobileMenuToggle() {
  const {open} = useAside();
  return (
    <button
      className="md:hidden text-gray-700 hover:text-copper transition-colors"
      onClick={() => open('mobile')}
      aria-label="Open menu"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="w-6 h-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
        />
      </svg>
    </button>
  );
}

function SearchToggle() {
  const {open} = useAside();
  return (
    <button
      className="text-gray-700 hover:text-copper transition-colors"
      onClick={() => open('search')}
      aria-label="Search"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="w-5 h-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
        />
      </svg>
    </button>
  );
}

function CartBadge({count}: {count: number}) {
  const {open} = useAside();
  const {publish, shop, cart, prevCart} = useAnalytics();

  return (
    <button
      className="relative text-gray-700 hover:text-copper transition-colors"
      onClick={() => {
        open('cart');
        publish('cart_viewed', {
          cart,
          prevCart,
          shop,
          url: window.location.href || '',
        } as CartViewPayload);
      }}
      aria-label={`Cart (${count} items)`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="w-5 h-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
        />
      </svg>
      {count > 0 && (
        <span className="absolute -top-1 -right-1 bg-copper text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
          {count}
        </span>
      )}
    </button>
  );
}

function CartToggle({cart}: Pick<HeaderProps, 'cart'>) {
  return (
    <Suspense fallback={<CartBadge count={0} />}>
      <Await resolve={cart}>
        <CartBanner />
      </Await>
    </Suspense>
  );
}

function CartBanner() {
  const originalCart = useAsyncValue() as CartApiQueryFragment | null;
  const cart = useOptimisticCart(originalCart);
  return <CartBadge count={cart?.totalQuantity ?? 0} />;
}
