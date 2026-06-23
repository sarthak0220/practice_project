import {HydratedRouter} from 'react-router/dom';
import {startTransition, StrictMode} from 'react';
import {hydrateRoot} from 'react-dom/client';
import {NonceProvider} from '@shopify/hydrogen';

if (!window.location.origin.includes('webcache.googleusercontent.com')) {
  startTransition(() => {
    // Extract nonce from existing script tags
    const existingNonce =
      document.querySelector<HTMLScriptElement>('script[nonce]')?.nonce;

    hydrateRoot(
      document,
      <StrictMode>
        <NonceProvider value={existingNonce}>
          <HydratedRouter />
        </NonceProvider>
      </StrictMode>,
    );
  });

  // ProveSource Social Proof
  (function (o: any, i: any) {
    if ((window as any).provesrc) return;
    (window as any).provesrc = {
      dq: [],
      display: function () {
        this.dq.push(arguments);
      },
    };
    (o as any)._provesrcAsyncInit = function () {
      (window as any).provesrc.init({
        apiKey:
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhY2NvdW50SWQiOiI2YTM4ZjhkZjVhYTZkNGJjODk3M2E5YzgiLCJpYXQiOjE3ODIxMTg2MjR9.6WND9pmF7xaHzWR5VFycmxPPvWeIbKBLen0RduWngHA',
        v: '0.0.4',
      });
    };
    const r = i.createElement('script');
    r.type = 'text/javascript';
    r.async = true;
    r.charset = 'UTF-8';
    r.src = 'https://cdn.provesrc.com/provesrc.js';
    const e = i.getElementsByTagName('script')[0];
    e.parentNode.insertBefore(r, e);
  })(window, document);
}
