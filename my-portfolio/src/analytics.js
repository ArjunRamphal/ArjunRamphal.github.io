// Initialise Google Analytics (GA4) without inline scripts so CSP can drop 'unsafe-inline' in script-src.
const GA_MEASUREMENT_ID = 'G-R4GB0RY9RZ';

if (typeof window !== 'undefined' && import.meta.env.PROD) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID);
}
